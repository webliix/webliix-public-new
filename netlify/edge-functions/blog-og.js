import {
  DEFAULT_API_ORIGIN,
  SITE_ORIGIN,
  injectBlogOgMeta,
  resolveBlogOgPayload,
} from '../../src/utils/blogOgMeta.js';

const CRAWLER_UA_PATTERN =
  /bot|crawl|spider|slurp|mediapartners|facebookexternalhit|facebot|whatsapp|twitterbot|linkedinbot|slackbot|discordbot|telegrambot|pinterest|skypeuripreview|applebot|embedly|iframely|opengraph|vkshare|outbrain|quora link preview|redditbot|curl|wget|python|node|undici|axios|postman|insomnia|java\/|go-http-client|httpunit/i;

const FETCH_TIMEOUT_MS = 4000;

async function fetchBlogPostBySlug(slug, apiOrigin) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);
  try {
    const res = await fetch(
      `${apiOrigin}/api/v1/public/blogs/${encodeURIComponent(slug)}`,
      {
        signal: controller.signal,
        headers: { Accept: 'application/json' },
      }
    );
    if (!res.ok) return null;
    const json = await res.json();
    return json?.data || (json?.slug ? json : null);
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export default async (request, context) => {
  const url = new URL(request.url);
  const pathMatch = url.pathname.match(/^\/blog\/([^/]+)\/?$/i);

  // Only handle individual /blog/<slug> article routes (skip /blog index and static files)
  if (!pathMatch) {
    return context.next();
  }

  const slug = pathMatch[1];
  if (!slug || /\.[a-z0-9]{2,5}$/i.test(slug)) {
    return context.next();
  }

  const userAgent = request.headers.get('user-agent') || '';
  const forceMeta = url.searchParams.has('og');
  if (!forceMeta && userAgent && !CRAWLER_UA_PATTERN.test(userAgent)) {
    return context.next();
  }

  const apiOrigin = (
    globalThis.Netlify?.env?.get('VITE_API_BASE_URL') || DEFAULT_API_ORIGIN
  )
    .replace(/\/+$/, '')
    .replace(/\/api\/v1$/, '');

  const [baseRes, post] = await Promise.all([
    context.next(),
    fetchBlogPostBySlug(slug, apiOrigin),
  ]);

  if (!post) {
    return baseRes;
  }

  const contentType = baseRes.headers.get('content-type') || '';
  if (!contentType.includes('text/html')) {
    return baseRes;
  }

  const html = await baseRes.text();
  const ogPayload = resolveBlogOgPayload(post, slug, {
    siteOrigin: SITE_ORIGIN,
    apiOrigin,
  });
  const updatedHtml = injectBlogOgMeta(html, ogPayload);

  const headers = new Headers(baseRes.headers);
  headers.set('content-type', 'text/html; charset=utf-8');
  headers.delete('content-length');

  return new Response(updatedHtml, {
    status: baseRes.status,
    headers,
  });
};
