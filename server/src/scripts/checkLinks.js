#!/usr/bin/env node
/**
 * Career Roadmap Resource Link Checker
 * Usage:
 *   node server/src/scripts/checkLinks.js [files...]
 * Defaults to server/src/seeds/seedData.js if no files are passed.
 */

const https = require('https');
const http = require('http');
const path = require('path');

const TIMEOUT_MS = 10000;
const CONCURRENCY = 8;
const MAX_REDIRECTS = 5;
const USER_AGENT = 'Pathfolio-LinkChecker/1.0 (+https://github.com/pathfolio; educational-career-roadmaps)';

function collectUrls(roadmaps) {
  const urlMap = new Map(); // url -> Set of locations
  for (const r of roadmaps) {
    const slug = r.slug || 'unknown';
    if (Array.isArray(r.recommendedResources)) {
      r.recommendedResources.forEach(res => {
        if (res && res.url) {
          if (!urlMap.has(res.url)) urlMap.set(res.url, new Set());
          urlMap.get(res.url).add(`${slug}:recommended`);
        }
      });
    }
    if (Array.isArray(r.levels)) {
      r.levels.forEach(lvl => {
        (lvl.topics || []).forEach(t => {
          (t.resources || []).forEach(res => {
            if (res && res.url) {
              if (!urlMap.has(res.url)) urlMap.set(res.url, new Set());
              urlMap.get(res.url).add(`${slug}:${t.id}`);
            }
          });
        });
      });
    }
  }
  return urlMap;
}

function requestOnce(urlStr, method, redirectsLeft) {
  return new Promise((resolve) => {
    let parsed;
    try {
      parsed = new URL(urlStr);
    } catch (err) {
      return resolve({ ok: false, status: 'INVALID_URL', error: err.message });
    }

    const client = parsed.protocol === 'http:' ? http : https;
    const req = client.request(
      parsed,
      {
        method,
        timeout: TIMEOUT_MS,
        headers: {
          'User-Agent': USER_AGENT,
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
        }
      },
      (res) => {
        const status = res.statusCode || 0;
        // Consume/discard response body to free socket
        res.resume();

        if (status >= 300 && status < 400 && res.headers.location) {
          if (redirectsLeft <= 0) {
            return resolve({ ok: false, status, error: 'Too many redirects' });
          }
          let nextUrl;
          try {
            nextUrl = new URL(res.headers.location, urlStr).toString();
          } catch {
            return resolve({ ok: false, status, error: `Bad redirect location: ${res.headers.location}` });
          }
          return resolve(requestOnce(nextUrl, method, redirectsLeft - 1));
        }

        if (status >= 200 && status < 400) {
          return resolve({ ok: true, status });
        }
        return resolve({ ok: false, status, error: `HTTP ${status}` });
      }
    );

    req.on('timeout', () => {
      req.destroy(new Error('Timeout after 10s'));
    });

    req.on('error', (err) => {
      resolve({ ok: false, status: 'ERR', error: err.message });
    });

    req.end();
  });
}

async function checkUrl(urlStr) {
  const headRes = await requestOnce(urlStr, 'HEAD', MAX_REDIRECTS);
  if (headRes.ok) return headRes;
  // Fallback to GET (many servers reject HEAD with 403/405/400 or drop connection)
  const getRes = await requestOnce(urlStr, 'GET', MAX_REDIRECTS);
  return getRes;
}

async function main() {
  const args = process.argv.slice(2);
  const files = args.length ? args : [path.join(__dirname, '../seeds/seedData.js')];

  let roadmaps = [];
  for (const f of files) {
    const abs = path.resolve(process.cwd(), f);
    const mod = require(abs);
    if (Array.isArray(mod)) roadmaps = roadmaps.concat(mod);
    else if (mod && Array.isArray(mod.roadmaps)) roadmaps = roadmaps.concat(mod.roadmaps);
    else if (mod && mod.slug) roadmaps.push(mod);
  }

  const urlMap = collectUrls(roadmaps);
  const urls = Array.from(urlMap.keys());
  console.log(`Checking ${urls.length} unique URL(s) from ${roadmaps.length} roadmap(s) (concurrency=${CONCURRENCY})...`);

  const failures = [];
  let index = 0;

  async function worker() {
    while (index < urls.length) {
      const i = index++;
      const url = urls[i];
      const result = await checkUrl(url);
      if (!result.ok) {
        failures.push({
          url,
          status: result.status,
          error: result.error,
          locations: Array.from(urlMap.get(url)).slice(0, 3).join(', ')
        });
      }
    }
  }

  const workers = Array.from({ length: Math.min(CONCURRENCY, urls.length || 1) }, () => worker());
  await Promise.all(workers);

  if (failures.length > 0) {
    console.error(`\n❌ Link check found ${failures.length} failure(s):\n`);
    console.table(failures);
    process.exit(1);
  }

  console.log(`OK — All ${urls.length} unique URL(s) returned 2xx/3xx.`);
  process.exit(0);
}

main();
