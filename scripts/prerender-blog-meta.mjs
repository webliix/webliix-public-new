import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  DEFAULT_API_ORIGIN,
  SITE_ORIGIN,
  injectBlogOgMeta,
  resolveBlogOgPayload,
} from '../src/utils/blogOgMeta.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.resolve(__dirname, '../dist');
const INDEX_HTML_PATH = path.join(DIST_DIR, 'index.html');

const RAW_API = (
  process.env.VITE_API_BASE_URL ||
  process.env.SITEMAP_API_URL ||
  DEFAULT_API_ORIGIN
).replace(/\/+$/, '');
const API_ORIGIN = RAW_API.replace(/\/api\/v1$/, '');
const API_V1 = `${API_ORIGIN}/api/v1`;
const FETCH_TIMEOUT_MS = Number(process.env.OG_PRERENDER_TIMEOUT_MS || 10000);

const STATIC_ROUTE_META = [
  {
    route: 'launch-kit',
    title: 'Webliix LaunchKit | Complete Website, Branding, GMB & Launch System',
    ogTitle: 'Webliix LaunchKit | All-In-One Business Digital Launch System',
    description:
      'Launch your business online in 7-14 days with Webliix LaunchKit: mobile-ready website, logo, business email, WhatsApp integration, Google Business Profile & local SEO.',
    ogImageUrl: `${SITE_ORIGIN}/og-launchkit.jpg`,
  },
  {
    route: 'products',
    title: 'Veytable Restaurant Software | QR Menus, Ordering & Reservations | Webliix',
    ogTitle: 'Veytable Restaurant Management Platform by Webliix',
    description:
      'Veytable powers contactless QR digital menus, table ordering sessions, online reservations, and live waiter/bill call alerts for modern restaurants.',
    ogImageUrl: `${SITE_ORIGIN}/og-image.jpg`,
  },
  {
    route: 'services',
    title: 'Web Design, SEO, SaaS & Paid Ads Services | Webliix',
    ogTitle: 'Webliix Digital Engineering & Growth Services',
    description:
      'Explore 13 specialized services from Webliix: custom websites, e-commerce stores, SaaS web apps, mobile apps, technical SEO, paid ads, and ongoing website care.',
    ogImageUrl: `${SITE_ORIGIN}/og-image.jpg`,
  },
  {
    route: 'portfolio',
    title: 'Client Portfolio & Case Studies | Webliix',
    ogTitle: 'Webliix Client Portfolio & Digital Transformations',
    description:
      'Explore live production websites, web platforms, and e-commerce builds engineered by Webliix for clients across India and globally.',
    ogImageUrl: `${SITE_ORIGIN}/og-image.jpg`,
  },
  {
    route: 'blog',
    title: 'Web Development, SEO & Digital Growth Insights Blog | Webliix',
    ogTitle: 'Webliix Knowledge Hub & Engineering Blog',
    description:
      'Actionable tutorials, architectural breakdowns, Google Ads tactics, and technical SEO guides published by the engineering and growth team at Webliix.',
    ogImageUrl: `${SITE_ORIGIN}/og-image.jpg`,
  },
  {
    route: 'feedback',
    title: 'Client Reviews & Verified Testimonials | Webliix',
    ogTitle: 'Client Feedback & Verified Testimonials | Webliix',
    description:
      'Read verified client reviews, satisfaction ratings, and testimonials from founders and business owners who built their digital platforms with Webliix.',
    ogImageUrl: `${SITE_ORIGIN}/og-image.jpg`,
  },
  {
    route: 'about',
    title: 'About Webliix | Full-Stack Web Engineering & Growth Agency',
    ogTitle: 'About Webliix Studio',
    description:
      'Learn about Webliix, our MSME-registered engineering studio, technical architecture standards, and product ecosystem including Veytable.',
    ogImageUrl: `${SITE_ORIGIN}/og-image.jpg`,
  },
  {
    route: 'contact',
    title: 'Contact Webliix | Book a Free Website & SEO Consultation',
    ogTitle: 'Contact Webliix | Free Consultation',
    description:
      'Connect with Webliix digital engineers for custom websites, Shopify/e-commerce stores, web apps, or SEO growth campaigns.',
    ogImageUrl: `${SITE_ORIGIN}/og-image.jpg`,
  },
  {
    route: 'careers',
    title: 'Careers & Partner Program | Webliix',
    ogTitle: 'Careers & Marketing Partner Program | Webliix',
    description:
      'Join Webliix across engineering, design, or our client referral & marketing partner program.',
    ogImageUrl: `${SITE_ORIGIN}/og-image.jpg`,
  },
  {
    route: 'seo',
    title: 'SEO & AI Search Optimization Services | Webliix',
    ogTitle: 'Technical SEO & AI Search Optimization | Webliix',
    description:
      'Rank higher on Google and get recommended across ChatGPT, Gemini, and AI Overviews with Webliix technical & local SEO engineering.',
    ogImageUrl: `${SITE_ORIGIN}/og-image.jpg`,
  },
  {
    route: 'ecommerce-store',
    title: 'E-Commerce Store & Shopify Development | Webliix',
    ogTitle: 'High-Converting E-Commerce Store Development | Webliix',
    description:
      'Launch a fast mobile-first online store with clean catalog architecture, payment integration, and conversion-focused checkout.',
    ogImageUrl: `${SITE_ORIGIN}/og-image.jpg`,
  },
  {
    route: 'website-development',
    title: 'Custom Website Development Services | Webliix',
    ogTitle: 'Custom Responsive Website Development | Webliix',
    description:
      'High-speed, mobile-first custom websites engineered for Core Web Vitals, search visibility, and lead generation.',
    ogImageUrl: `${SITE_ORIGIN}/og-image.jpg`,
  },
  {
    route: 'web-app-development',
    title: 'Custom Web App & SaaS Development | Webliix',
    ogTitle: 'Web App & SaaS Platform Engineering | Webliix',
    description:
      'Scalable custom portals, CRMs, multi-tenant SaaS products, and REST API architectures built by Webliix.',
    ogImageUrl: `${SITE_ORIGIN}/og-image.jpg`,
  },
  {
    route: 'mobile-app-development',
    title: 'iOS & Android Mobile App Development | Webliix',
    ogTitle: 'Cross-Platform Mobile App Development | Webliix',
    description:
      'Fast, intuitive iOS and Android mobile apps built for customer engagement, commerce, and business operations.',
    ogImageUrl: `${SITE_ORIGIN}/og-image.jpg`,
  },
  {
    route: 'branding-design',
    title: 'Branding & UI/UX Product Design | Webliix',
    ogTitle: 'Branding & UI/UX Design Studio | Webliix',
    description:
      'Distinctive visual identities, brand systems, logos, and modern conversion-oriented UI/UX design.',
    ogImageUrl: `${SITE_ORIGIN}/og-image.jpg`,
  },
  {
    route: 'website-maintenance',
    title: 'Website Maintenance, Security & Care Plans | Webliix',
    ogTitle: 'Managed Website Maintenance & Technical Support | Webliix',
    description:
      'Keep your website secure, backed up, fast, and updated with Webliix Essential, Business, and Enterprise care plans.',
    ogImageUrl: `${SITE_ORIGIN}/og-image.jpg`,
  },
  {
    route: 'paid-advertising',
    title: 'Paid Advertising & Performance Marketing | Webliix',
    ogTitle: 'ROI-Driven Paid Advertising Campaigns | Webliix',
    description:
      'Full-funnel Google Ads and Meta Ads management built to lower cost per lead and scale qualified customer acquisition.',
    ogImageUrl: `${SITE_ORIGIN}/og-image.jpg`,
  },
  {
    route: 'google-ads',
    title: 'Google Ads Management & PPC Agency | Webliix',
    ogTitle: 'High-Intent Google Ads & PPC Management | Webliix',
    description:
      'Capture active buyer searches with tightly structured Google Search, Shopping, and Local campaigns.',
    ogImageUrl: `${SITE_ORIGIN}/og-image.jpg`,
  },
  {
    route: 'meta-ads',
    title: 'Meta Ads (Facebook & Instagram) Agency | Webliix',
    ogTitle: 'Facebook & Instagram Performance Advertising | Webliix',
    description:
      'Creative-led Meta advertising funnels designed to generate consistent leads and online sales.',
    ogImageUrl: `${SITE_ORIGIN}/og-image.jpg`,
  },
];

async function fetchPublishedPosts() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(`${API_V1}/public/blogs?page=0&size=1000`, {
      signal: controller.signal,
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return [];
    const payload = await res.json();
    const posts = payload?.data?.content || payload?.content || payload?.data || [];
    return Array.isArray(posts) ? posts : [];
  } catch (err) {
    console.warn(`[blog-og] Build-time blog fetch skipped: ${err?.message || err}`);
    return [];
  } finally {
    clearTimeout(timer);
  }
}

async function writeRouteMetaHtml(baseHtml, routePath, payload) {
  const html = injectBlogOgMeta(baseHtml, payload);
  const outDir = path.join(DIST_DIR, routePath);
  await mkdir(outDir, { recursive: true });
  await writeFile(path.join(outDir, 'index.html'), html, 'utf8');
}

async function main() {
  const baseHtml = await readFile(INDEX_HTML_PATH, 'utf8');

  // 1. Pre-render public core route meta shells (fixes /launch-kit and page-level sharing)
  let staticCount = 0;
  for (const page of STATIC_ROUTE_META) {
    await writeRouteMetaHtml(baseHtml, page.route, {
      title: page.title,
      ogTitle: page.ogTitle || page.title,
      description: page.description,
      canonicalUrl: `${SITE_ORIGIN}/${page.route}`,
      ogImageUrl: page.ogImageUrl,
      ogImageAlt: page.ogTitle || page.title,
      ogImageType: 'image/jpeg',
    });
    staticCount += 1;
  }

  // 2. Pre-render published blog article meta shells with optimized cover images
  const posts = await fetchPublishedPosts();
  let blogCount = 0;
  for (const post of posts) {
    const slug = String(post?.slug || '').trim().replace(/^\/+|\/+$/g, '');
    if (!slug || !/^[a-z0-9._-]+$/i.test(slug)) continue;

    const ogPayload = resolveBlogOgPayload(post, slug, {
      siteOrigin: SITE_ORIGIN,
      apiOrigin: API_ORIGIN,
    });
    await writeRouteMetaHtml(baseHtml, path.join('blog', slug), ogPayload);
    blogCount += 1;
  }

  console.log(
    `[blog-og] Pre-rendered OG metadata HTML for ${staticCount} static routes and ${blogCount} blog routes.`
  );
}

main().catch((err) => {
  console.warn(`[blog-og] Non-fatal pre-render error: ${err?.message || err}`);
});
