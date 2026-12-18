/**
 * Comprehensive Career Roadmaps & 5-Project Recommendation Seed Data for Pathfolio
 * Learning paths structured according to roadmap.sh engineering standards.
 */

// Helper to generate seed roadmaps from rich definition
const { CATEGORIES } = require('./constants');
const b1=require('./batches/batch1');
const b2=require('./batches/batch2');
const b3=require('./batches/batch3');
const b4=require('./batches/batch4');
const b5=require('./batches/batch5');
const b6=require('./batches/batch6');
const mergedMap=new Map();
[...b6,...b5,...b1,...b2,...b3,...b4].forEach(r=>mergedMap.set(r.slug,r));
const catOrder=new Map(CATEGORIES.map((c,i)=>[c,i]));
const roadmaps=Array.from(mergedMap.values()).sort((x,y)=>{const cx=catOrder.has(x.category)?catOrder.get(x.category):999;const cy=catOrder.has(y.category)?catOrder.get(y.category):999;return cx!==cy?cx-cy:x.title.localeCompare(y.title);});

const { deriveProjectDocs } = require('../services/projectDerivation');
const curatedCoreProjects = require('./curatedCoreProjects');
const { enrichProjectDoc } = require('./projectEnrichment');

const curatedSlugs = new Set(curatedCoreProjects.map(p => p.slug));
const derivedAndEnriched = roadmaps.flatMap(roadmap =>
  deriveProjectDocs(roadmap, curatedSlugs).map(doc => enrichProjectDoc(doc, roadmap))
);

const projects = [
  ...curatedCoreProjects,
  ...derivedAndEnriched
];

module.exports = {
  roadmaps,
  projects
};
