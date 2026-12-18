/**
 * Database Seeder Script for Pathfolio
 * Populates MongoDB Atlas or local MongoDB with Career Roadmaps and Project Recommendations.
 *
 * Usage:
 *   npm run seed
 *   or node server/src/scripts/seedAtlas.js
 */

const mongoose = require('mongoose');
const dns = require('dns');
const env = require('../config/environment');
const { sanitizeMongoUri, getTargetDbInfo } = require('../config/database');
const CareerRoadmap = require('../models/CareerRoadmap');
const ProjectRecommendation = require('../models/ProjectRecommendation');
const UserProjectProgress = require('../models/UserProjectProgress');
const seedData = require('../seeds/seedData');
const { upsertRoadmapsMongo, upsertProjectsMongo } = require('../services/roadmapSeeder');

// Ensure reliable DNS resolution for MongoDB Atlas SRV records on Windows networks
try {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
} catch {}


async function seedDatabase() {
  console.log('====================================================');
  console.log('        Pathfolio Database Seed Utility');
  console.log('====================================================');

  const uri = env.MONGODB_URI;
  const { host, dbName, isAtlas } = getTargetDbInfo(uri);
  const sanitized = sanitizeMongoUri(uri);

  console.log(`Target Type     : ${isAtlas ? 'MongoDB Atlas Cloud' : 'Local MongoDB'}`);
  console.log(`Target Host     : ${host}`);
  console.log(`Target Database : ${dbName}`);
  console.log(`Sanitized URI   : ${sanitized}`);
  console.log('----------------------------------------------------');

  if (uri.includes('<') && uri.includes('>')) {
    console.warn('⚠️ WARNING: Your MONGODB_URI appears to contain placeholder brackets (e.g. <db_password>).');
    console.warn('   Please replace "<db_password>" with your actual MongoDB Atlas password in .env.');
    console.log('----------------------------------------------------');
  }

  try {
    console.log('⏳ Connecting to database...');
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: isAtlas ? 10000 : 3500,
      dbName: dbName || 'pathfolio'
    });

    console.log('✅ Connected successfully.');
    console.log('----------------------------------------------------');

    const isDryRun = process.argv.includes('--dry-run');
    if (isDryRun) {
      const existingRoadmaps = await CareerRoadmap.find({}, { slug: 1, version: 1 }).lean();
      const roadmapMap = new Map(existingRoadmaps.map(d => [d.slug, d.version || 0]));
      const toInsertR = seedData.roadmaps.filter(r => !roadmapMap.has(r.slug)).length;
      const toUpdateR = seedData.roadmaps.filter(r => roadmapMap.has(r.slug) && roadmapMap.get(r.slug) !== (r.version || 1)).length;
      const existingProjects = await ProjectRecommendation.find({}, { slug: 1 }).lean();
      const projSet = new Set(existingProjects.map(p => p.slug));
      const toInsertP = seedData.projects.filter(p => !projSet.has(p.slug)).length;
      const toUpdateP = seedData.projects.filter(p => projSet.has(p.slug)).length;
      console.log(`🔍 DRY RUN (no writes performed, user collections untouched):`);
      console.log(`   - Roadmaps: ${toInsertR} to insert, ${toUpdateR} to update, ${seedData.roadmaps.length - toInsertR - toUpdateR} unchanged`);
      console.log(`   - Projects: ${toInsertP} to insert, ${toUpdateP} existing slugs to upsert`);
      await mongoose.connection.close(false);
      process.exit(0);
    }

    // 1. Idempotent Upsert Career Roadmaps
    console.log(`🌱 Upserting ${seedData.roadmaps.length} Career Roadmaps...`);
    const roadmapStats = await upsertRoadmapsMongo(seedData.roadmaps);
    const totalRoadmapsInDb = await CareerRoadmap.countDocuments();
    console.log(`✅ Career Roadmaps synced (total in DB: ${totalRoadmapsInDb}, inserted: ${roadmapStats.upserted}, updated: ${roadmapStats.modified}, unchanged: ${roadmapStats.skipped}).`);

    // 2. Idempotent Upsert Project Recommendations
    console.log(`🌱 Upserting ${seedData.projects.length} Project Recommendations...`);
    const projectStats = await upsertProjectsMongo(seedData.projects);
    const totalProjectsInDb = await ProjectRecommendation.countDocuments();
    console.log(`✅ Project Recommendations synced (total in DB: ${totalProjectsInDb}, inserted: ${projectStats.upserted}, updated: ${projectStats.modified}, unchanged: ${projectStats.skipped}).`);

    // 3. Sync Indexes
    console.log('⚙️ Synchronizing collection indexes...');
    await CareerRoadmap.syncIndexes();
    await ProjectRecommendation.syncIndexes();
    await UserProjectProgress.syncIndexes();
    console.log('✅ Collection indexes synchronized.');

    console.log('====================================================');
    console.log('🎉 DATABASE SEEDING COMPLETED SUCCESSFULLY!');
    console.log('====================================================');

    await mongoose.connection.close(false);
    process.exit(0);

  } catch (error) {
    console.error(`❌ Seeding failed: ${error.message}`);
    if (mongoose.connection && mongoose.connection.readyState !== 0) {
      await mongoose.connection.close(false);
    }
    process.exit(1);
  }
}

seedDatabase();
