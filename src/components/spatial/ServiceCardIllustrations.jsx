import React, { useEffect, useRef, useState } from 'react';

/**
 * ServiceCardIllustrations — Cloudinary-hosted, Theme & Corner-Reactive SVG Vectors
 * ──────────────────────────────────────────────────────────────────────────────────
 * Renders each service's Cloudinary SVG vector inline (after strict XML parsing and
 * tag/attribute sanitization) so CSS custom properties on :root (--color-primary,
 * --color-accent, --color-secondary, --color-card, --color-bg, --color-text,
 * --color-muted, --color-success, --radius-card, --radius-btn, --radius-badge,
 * --radius-input) and [data-corner-style] apply live across every theme preset.
 */

export const SERVICE_VECTOR_URLS = {
  'brand-launchkit': 'https://res.cloudinary.com/vhth8clt/image/upload/v1796905405/Launchkit.svg',
  'website-dev': 'https://res.cloudinary.com/vhth8clt/image/upload/v1796905405/website-development.svg',
  'quick-ecommerce': 'https://res.cloudinary.com/vhth8clt/image/upload/v1796905405/ecommerce-store.svg',
  'software-development': 'https://res.cloudinary.com/vhth8clt/image/upload/v1796905405/custom-software.svg',
  'web-app-development': 'https://res.cloudinary.com/vhth8clt/image/upload/v1796905405/custom-web-app.svg',
  'mobile-app-development': 'https://res.cloudinary.com/vhth8clt/image/upload/v1796905405/mobile-app.svg'
};

const SERVICE_VECTOR_LABELS = {
  'brand-launchkit': 'Webliix LaunchKit turnkey business launch illustration',
  'website-dev': 'High-speed responsive website development and 99 PageSpeed illustration',
  'quick-ecommerce': 'Online e-commerce store and 1-click checkout illustration',
  'software-development': 'Custom business software analytics and 99.9% uptime SLA shield illustration',
  'web-app-development': 'Custom full-stack web application API and database architecture illustration',
  'mobile-app-development': 'Cross-platform iOS and Android mobile application illustration'
};

const ALLOWED_SVG_TAGS = new Set([
  'svg',
  'style',
  'circle',
  'rect',
  'line',
  'polyline',
  'polygon',
  'path',
  'ellipse',
  'text',
  'tspan',
  'g',
  'defs',
  'lineargradient',
  'radialgradient',
  'stop',
  'title',
  'desc'
]);

const svgTemplateCache = new Map();
const inflightRequests = new Map();

function sanitizeSvgNodeTree(rawSvgText, label) {
  if (typeof window === 'undefined' || typeof DOMParser === 'undefined') return null;

  const parser = new DOMParser();
  const doc = parser.parseFromString(rawSvgText, 'image/svg+xml');
  if (doc.querySelector('parsererror')) return null;

  const root = doc.documentElement;
  if (!root || root.tagName.toLowerCase() !== 'svg') return null;

  const cleanElement = (el) => {
    const tag = el.tagName.toLowerCase();
    if (!ALLOWED_SVG_TAGS.has(tag)) {
      el.remove();
      return;
    }

    // Strip any event handlers or unsafe URLs from SVG attributes
    Array.from(el.attributes).forEach((attr) => {
      const name = attr.name.toLowerCase();
      const value = attr.value || '';
      if (
        name.startsWith('on') ||
        name === 'href' ||
        name === 'xlink:href' ||
        /javascript:|vbscript:|data:text\/html/i.test(value)
      ) {
        el.removeAttribute(attr.name);
      }
    });

    if (tag === 'style') {
      el.textContent = (el.textContent || '')
        .replace(/@import[^;]*;?/gi, '')
        .replace(/expression\s*\([^)]*\)/gi, '');
    }

    Array.from(el.children).forEach(cleanElement);
  };

  cleanElement(root);

  root.removeAttribute('width');
  root.removeAttribute('height');
  root.setAttribute('class', 'w-full h-full block select-none');
  root.setAttribute('preserveAspectRatio', 'xMidYMid meet');
  root.setAttribute('role', 'img');
  root.setAttribute('aria-label', label);

  return root;
}

function loadSanitizedSvg(url, label) {
  if (svgTemplateCache.has(url)) {
    return Promise.resolve(svgTemplateCache.get(url));
  }

  if (inflightRequests.has(url)) {
    return inflightRequests.get(url);
  }

  const request = fetch(url, { mode: 'cors', credentials: 'omit' })
    .then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.text();
    })
    .then((text) => {
      const sanitized = sanitizeSvgNodeTree(text, label);
      if (!sanitized) throw new Error('Invalid SVG markup');
      svgTemplateCache.set(url, sanitized);
      return sanitized;
    })
    .finally(() => {
      inflightRequests.delete(url);
    });

  inflightRequests.set(url, request);
  return request;
}

export function ServiceCardIllustration({ serviceId, title }) {
  const url = SERVICE_VECTOR_URLS[serviceId] || SERVICE_VECTOR_URLS['software-development'];
  const label = title ? `${title} vector illustration` : SERVICE_VECTOR_LABELS[serviceId] || 'Webliix service illustration';

  const containerRef = useRef(null);
  const svgMountRef = useRef(null);

  const [inView, setInView] = useState(() => svgTemplateCache.has(url));
  const [svgNode, setSvgNode] = useState(() => svgTemplateCache.get(url) || null);
  const [useImgFallback, setUseImgFallback] = useState(false);

  // Lazy-activate fetch slightly before the section scrolls into view to protect LCP
  useEffect(() => {
    if (inView) return undefined;
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '600px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [inView]);

  // Fetch & sanitize Cloudinary SVG once visible/cached
  useEffect(() => {
    if (!inView) return undefined;

    const cached = svgTemplateCache.get(url);
    if (cached) {
      setSvgNode(cached);
      setUseImgFallback(false);
      return undefined;
    }

    let cancelled = false;
    loadSanitizedSvg(url, label)
      .then((node) => {
        if (!cancelled) {
          setSvgNode(node);
          setUseImgFallback(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setUseImgFallback(true);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [inView, url, label]);

  // Mount sanitized SVG node cleanly into the DOM (no innerHTML / dangerouslySetInnerHTML)
  useEffect(() => {
    const mount = svgMountRef.current;
    if (!mount || !svgNode) return;
    const cloned = document.importNode(svgNode, true);
    cloned.setAttribute('aria-label', label);
    mount.replaceChildren(cloned);
  }, [svgNode, label]);

  return (
    <div
      ref={containerRef}
      className="webliix-service-svg relative w-full aspect-[20/13] max-h-44 sm:max-h-48 my-1 flex items-center justify-center overflow-hidden"
    >
      {svgNode ? (
        <div ref={svgMountRef} className="w-full h-full flex items-center justify-center" />
      ) : useImgFallback ? (
        <img
          src={url}
          alt={label}
          width="400"
          height="260"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-contain select-none"
        />
      ) : (
        <div
          aria-hidden="true"
          className="w-full h-full flex flex-col justify-between p-3 opacity-35 animate-pulse"
        >
          <div
            className="w-1/2 h-2.5 theme-rounded-input"
            style={{ backgroundColor: 'var(--color-accent, var(--color-primary))' }}
          />
          <div
            className="w-full flex-1 my-2 border theme-rounded-card"
            style={{ borderColor: 'var(--color-border)' }}
          />
          <div
            className="w-1/3 h-2 theme-rounded-input"
            style={{ backgroundColor: 'var(--color-muted)' }}
          />
        </div>
      )}
    </div>
  );
}

export default ServiceCardIllustration;
