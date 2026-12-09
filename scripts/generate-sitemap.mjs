import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SITEMAP_PATH = path.resolve(__dirname, '../public/sitemap.xml');

const SITE_ORIGIN = 'https://webliix.com';
const RAW_API = (process.env.VITE_API_BASE_URL || process.env.SITEMAP_API_URL || 'https://webliix-crm-backend.onrender.com').replace(/\/+$/, '');
const API_BASE = RAW_API.endsWith('/api/v1') ? RAW_API : `${RAW_API}/api/v1`;
const FETCH_TIMEOUT_MS = Number(process.env.SITEMAP_FETCH_TIMEOUT_MS || 10000);

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function toIsoDate(value) {
  if (!value) return new Date().toISOString().slice(0, 10);
  const str = String(value).trim();
  const match = str.match(/^\d{4}-\d{2}-\d{2}/);
  if (match) return match[0];
  const parsed = new Date(str);
  return Number.isNaN(parsed.getTime())
    ? new Date().toISOString().slice(0, 10)
    : parsed.toISOString().slice(0, 10);
}

function parseUrlBlocks(xmlText) {
  const blocks = [];
  const urlRegex = /<url>([\s\S]*?)<\/url>/g;
  let match;
  while ((match = urlRegex.exec(xmlText)) !== null) {
    const inner = match[1];
    const loc = inner.match(/<loc>(.*?)<\/loc>/)?.[1]?.trim();
    if (!loc) continue;
    const lastmod = inner.match(/<lastmod>(.*?)<\/lastmod>/)?.[1]?.trim();
    const changefreq = inner.match(/<changefreq>(.*?)<\/changefreq>/)?.[1]?.trim();
    const priority = inner.match(/<priority>(.*?)<\/priority>/)?.[1]?.trim();
    blocks.push({ loc, lastmod, changefreq, priority });
  }
  return blocks;
}

async function fetchWithTimeout(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    return await fetch(url, {
      signal: controller.signal,
      headers: { Accept: 'application/xml, application/json;q=0.9' },
    });
  } finally {
    clearTimeout(timer);
  }
}

async function fetchPublishedBlogEntries() {
  // Prefer backend's dedicated dynamic XML sitemap endpoint
  try {
    const res = await fetchWithTimeout(`${API_BASE}/public/blogs/sitemap.xml`);
    if (res.ok) {
      const xml = await res.text();
      const parsed = parseUrlBlocks(xml).filter((u) => u.loc.startsWith(`${SITE_ORIGIN}/blog/`));
      if (parsed.length > 0) return parsed;
    }
  } catch (err) {
    console.warn(`[sitemap] XML endpoint fetch skipped: ${err?.message || err}`);
  }

  // Fallback to paginated public blog JSON API
  try {
    const res = await fetchWithTimeout(`${API_BASE}/public/blogs?page=0&size=1000`);
    if (!res.ok) return [];
    const payload = await res.json();
    const posts = payload?.data?.content || payload?.content || payload?.data || [];
    if (!Array.isArray(posts)) return [];
    return posts
      .filter((post) => post?.slug)
      .map((post) => ({
        loc: `${SITE_ORIGIN}/blog/${String(post.slug).replace(/^\/+/, '')}`,
        lastmod: toIsoDate(post.updatedAt || post.publishedAt || post.createdAt),
        changefreq: 'weekly',
        priority: '0.85',
      }));
  } catch (err) {
    console.warn(`[sitemap] JSON blog API fetch skipped: ${err?.message || err}`);
    return [];
  }
}

function formatUrlBlock({ loc, lastmod, changefreq = 'monthly', priority = '0.8' }) {
  return [
    '  <url>',
    `    <loc>${escapeXml(loc)}</loc>`,
    `    <lastmod>${escapeXml(toIsoDate(lastmod))}</lastmod>`,
    `    <changefreq>${escapeXml(changefreq)}</changefreq>`,
    `    <priority>${escapeXml(priority)}</priority>`,
    '  </url>',
  ].join('\n');
}

async function main() {
  const existingXml = await readFile(SITEMAP_PATH, 'utf8');
  const existingEntries = parseUrlBlocks(existingXml);

  const staticEntries = [];
  const existingBlogMap = new Map();

  for (const entry of existingEntries) {
    if (entry.loc.startsWith(`${SITE_ORIGIN}/blog/`)) {
      existingBlogMap.set(entry.loc, entry);
    } else {
      staticEntries.push(entry);
    }
  }

  const liveBlogEntries = await fetchPublishedBlogEntries();
  if (liveBlogEntries.length === 0) {
    console.log('[sitemap] Using existing public/sitemap.xml entries (no live blog delta fetched).');
    return;
  }

  let addedCount = 0;
  for (const live of liveBlogEntries) {
    const prev = existingBlogMap.get(live.loc);
    if (!prev) addedCount += 1;
    existingBlogMap.set(live.loc, {
      loc: live.loc,
      lastmod: live.lastmod || prev?.lastmod || toIsoDate(),
      changefreq: prev?.changefreq || live.changefreq || 'weekly',
      priority: prev?.priority || live.priority || '0.85',
    });
  }

  // Sort blog articles newest first by lastmod, keeping stable order otherwise
  const mergedBlogs = Array.from(existingBlogMap.values()).sort((a, b) =>
    String(b.lastmod || '').localeCompare(String(a.lastmod || ''))
  );

  // Separate legal pages (last group) from core pages if present
  const legalPaths = new Set([
    `${SITE_ORIGIN}/legal`,
    `${SITE_ORIGIN}/privacy`,
    `${SITE_ORIGIN}/terms`,
    `${SITE_ORIGIN}/disclaimer`,
  ]);
  const coreEntries = staticEntries.filter((e) => !legalPaths.has(e.loc));
  const legalEntries = staticEntries.filter((e) => legalPaths.has(e.loc));

  const sections = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    '  <!-- Core Webliix Pages -->',
    ...coreEntries.map(formatUrlBlock),
    '',
    '  <!-- Published Articles -->',
    ...mergedBlogs.map(formatUrlBlock),
  ];

  if (legalEntries.length > 0) {
    sections.push('', '  <!-- Legal & Compliance -->', ...legalEntries.map(formatUrlBlock));
  }

  sections.push('</urlset>', '');
  await writeFile(SITEMAP_PATH, sections.join('\n'), 'utf8');
  console.log(
    `[sitemap] Synced ${mergedBlogs.length} blog URLs (${addedCount} new from backend) into public/sitemap.xml.`
  );
}

main().catch((err) => {
  console.warn(`[sitemap] Non-fatal sync error: ${err?.message || err}`);
});
