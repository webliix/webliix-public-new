export const SITE_ORIGIN = 'https://webliix.com';
export const DEFAULT_API_ORIGIN = 'https://webliix-crm-backend.onrender.com';
export const DEFAULT_OG_IMAGE = `${SITE_ORIGIN}/og-image.jpg`;

export function escapeHtmlAttr(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Resolves a stored server image link (full URL or relative path) into an absolute HTTPS URL.
 */
export function resolveBlogImageUrl(rawSrc, apiOrigin = DEFAULT_API_ORIGIN) {
  if (!rawSrc || typeof rawSrc !== 'string') return '';
  const cleanOrigin = String(apiOrigin || DEFAULT_API_ORIGIN).replace(/\/+$/, '');
  const trimmed = rawSrc.trim();
  if (!trimmed) return '';

  const rewritten = trimmed.replace(
    /http:\/\/localhost:(8082|8080|5173)/g,
    cleanOrigin
  );

  if (rewritten.startsWith('http://') || rewritten.startsWith('https://')) {
    return rewritten;
  }
  if (rewritten.startsWith('/images/')) {
    return `${SITE_ORIGIN}${rewritten}`;
  }
  const cleanPath = rewritten.startsWith('/') ? rewritten : `/${rewritten}`;
  return `${cleanOrigin}${cleanPath}`;
}

export function detectImageMimeType(imageUrl) {
  const url = String(imageUrl || '');
  if (url.includes('/image/upload/') && url.includes('f_jpg')) {
    return 'image/jpeg';
  }
  const cleanPath = url.split(/[?#]/)[0].toLowerCase();
  if (cleanPath.endsWith('.png')) return 'image/png';
  if (cleanPath.endsWith('.webp')) return 'image/webp';
  if (cleanPath.endsWith('.gif')) return 'image/gif';
  return 'image/jpeg';
}

const CLOUDINARY_MARKER = '/image/upload/';

/**
 * Ensures Cloudinary-hosted blog cover images are delivered as crawler-compatible
 * 1200x630 JPEGs (<300KB) for WhatsApp, Facebook, LinkedIn, and X/Twitter previews,
 * while preserving the exact underlying asset stored on the server.
 */
export function toOgShareImageUrl(imageUrl) {
  if (!imageUrl || typeof imageUrl !== 'string') return DEFAULT_OG_IMAGE;
  if (imageUrl.toLowerCase().includes('.svg')) return imageUrl;
  if (!imageUrl.includes('res.cloudinary.com') || !imageUrl.includes(CLOUDINARY_MARKER)) {
    return imageUrl;
  }

  const idx = imageUrl.indexOf(CLOUDINARY_MARKER);
  const base = imageUrl.slice(0, idx + CLOUDINARY_MARKER.length);
  const rest = imageUrl.slice(idx + CLOUDINARY_MARKER.length);
  const segments = rest.split('/');
  const first = segments[0] || '';
  const isVersionOrFile = /^v\d+$/.test(first) || (!first.includes(',') && !first.includes('_') && segments.length <= 2);
  const assetPath = isVersionOrFile ? rest : segments.slice(1).join('/');

  return `${base}w_1200,h_630,c_fill,g_auto,f_jpg,q_80/${assetPath}`;
}

/**
 * Builds normalized Open Graph / Twitter metadata from a blog post payload,
 * strictly prioritizing the blog's stored cover image link from the server.
 */
export function resolveBlogOgPayload(post, fallbackSlug = '', options = {}) {
  const siteOrigin = (options.siteOrigin || SITE_ORIGIN).replace(/\/+$/, '');
  const apiOrigin = (options.apiOrigin || DEFAULT_API_ORIGIN).replace(/\/+$/, '');

  const slug = String(post?.slug || fallbackSlug || '').replace(/^\/+/, '');
  const rawImage =
    post?.coverImageUrl ||
    post?.coverImage ||
    post?.featuredImage ||
    post?.ogImageUrl ||
    '';

  const resolvedCover = resolveBlogImageUrl(rawImage, apiOrigin);
  const ogImageUrl = resolvedCover ? toOgShareImageUrl(resolvedCover) : `${siteOrigin}/og-image.jpg`;

  const rawTitle = post?.seoTitle || post?.title || 'Webliix Knowledge Hub';
  const title = post?.seoTitle
    ? String(post.seoTitle)
    : `${rawTitle} | Webliix Knowledge Hub`;

  const description = String(
    post?.seoDescription ||
      post?.summary ||
      post?.excerpt ||
      'Technical insights, architecture breakdowns, and growth strategies by Webliix.'
  );

  const canonicalUrl = post?.canonicalUrl || `${siteOrigin}/blog/${slug}`;

  return {
    title,
    ogTitle: String(rawTitle),
    description,
    canonicalUrl,
    ogImageUrl,
    ogImageAlt: String(post?.coverImageAlt || rawTitle),
    ogImageType: detectImageMimeType(ogImageUrl),
  };
}

function replaceOrInjectTag(html, pattern, replacement) {
  if (pattern.test(html)) {
    return html.replace(pattern, () => replacement);
  }
  return html.replace(/<\/head>/i, () => `  ${replacement}\n  </head>`);
}

/**
 * Updates built index.html head meta tags with blog-specific OG/Twitter/canonical tags,
 * preserving data-rh="true" so react-helmet-async reconciles cleanly on hydration.
 */
export function injectBlogOgMeta(html, payload) {
  const title = escapeHtmlAttr(payload.title);
  const ogTitle = escapeHtmlAttr(payload.ogTitle || payload.title);
  const desc = escapeHtmlAttr(payload.description);
  const canonical = escapeHtmlAttr(payload.canonicalUrl);
  const image = escapeHtmlAttr(payload.ogImageUrl);
  const imageAlt = escapeHtmlAttr(payload.ogImageAlt || payload.ogTitle || payload.title);
  const imageType = escapeHtmlAttr(payload.ogImageType || 'image/jpeg');

  let out = html;
  out = replaceOrInjectTag(
    out,
    /<title[^>]*>[\s\S]*?<\/title>/i,
    `<title data-rh="true">${title}</title>`
  );
  out = replaceOrInjectTag(
    out,
    /<meta[^>]*name=["']description["'][^>]*>/i,
    `<meta data-rh="true" name="description" content="${desc}" />`
  );
  out = replaceOrInjectTag(
    out,
    /<link[^>]*rel=["']canonical["'][^>]*>/i,
    `<link data-rh="true" rel="canonical" href="${canonical}" />`
  );
  out = replaceOrInjectTag(
    out,
    /<meta[^>]*property=["']og:type["'][^>]*>/i,
    `<meta data-rh="true" property="og:type" content="article" />`
  );
  out = replaceOrInjectTag(
    out,
    /<meta[^>]*property=["']og:url["'][^>]*>/i,
    `<meta data-rh="true" property="og:url" content="${canonical}" />`
  );
  out = replaceOrInjectTag(
    out,
    /<meta[^>]*property=["']og:title["'][^>]*>/i,
    `<meta data-rh="true" property="og:title" content="${ogTitle}" />`
  );
  out = replaceOrInjectTag(
    out,
    /<meta[^>]*property=["']og:description["'][^>]*>/i,
    `<meta data-rh="true" property="og:description" content="${desc}" />`
  );
  out = replaceOrInjectTag(
    out,
    /<meta[^>]*property=["']og:image["'][^>]*>/i,
    `<meta data-rh="true" property="og:image" content="${image}" />`
  );
  out = replaceOrInjectTag(
    out,
    /<meta[^>]*property=["']og:image:secure_url["'][^>]*>/i,
    `<meta data-rh="true" property="og:image:secure_url" content="${image}" />`
  );
  out = replaceOrInjectTag(
    out,
    /<meta[^>]*property=["']og:image:type["'][^>]*>/i,
    `<meta data-rh="true" property="og:image:type" content="${imageType}" />`
  );
  out = replaceOrInjectTag(
    out,
    /<meta[^>]*property=["']og:image:alt["'][^>]*>/i,
    `<meta data-rh="true" property="og:image:alt" content="${imageAlt}" />`
  );
  out = replaceOrInjectTag(
    out,
    /<meta[^>]*name=["']twitter:url["'][^>]*>/i,
    `<meta data-rh="true" name="twitter:url" content="${canonical}" />`
  );
  out = replaceOrInjectTag(
    out,
    /<meta[^>]*name=["']twitter:title["'][^>]*>/i,
    `<meta data-rh="true" name="twitter:title" content="${ogTitle}" />`
  );
  out = replaceOrInjectTag(
    out,
    /<meta[^>]*name=["']twitter:description["'][^>]*>/i,
    `<meta data-rh="true" name="twitter:description" content="${desc}" />`
  );
  out = replaceOrInjectTag(
    out,
    /<meta[^>]*name=["']twitter:image["'][^>]*>/i,
    `<meta data-rh="true" name="twitter:image" content="${image}" />`
  );
  out = replaceOrInjectTag(
    out,
    /<meta[^>]*name=["']twitter:image:alt["'][^>]*>/i,
    `<meta data-rh="true" name="twitter:image:alt" content="${imageAlt}" />`
  );

  return out;
}
