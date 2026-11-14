// ─────────────────────────────────────────────────────────────────────────────
// HOMEPAGE SPOTLIGHT CONTENT CONFIGURATION
// ─────────────────────────────────────────────────────────────────────────────
// Featured SaaS Product: Veytable
// Purpose: Spotlight Webliix's flagship restaurant operating platform.
// ─────────────────────────────────────────────────────────────────────────────

export const currentSpotlight = {
  // Content metadata
  id: 'spotlight-veytable',
  type: 'launch',
  active: true,

  // Eyebrow and badge (No "Coming Soon" badge)
  eyebrow: 'PROPRIETARY SAAS PRODUCT',
  badgeText: 'Restaurant Platform',

  // Lighter Brand Logo (white text, transparent PNG for dark background)
  logoUrl: 'https://res.cloudinary.com/vhth8clt/image/upload/v1793408243/veytable-logo-white-transparent.png',
  logoAlt: 'Veytable',

  // Main headline and editorial summary (no dashes, simple format)
  title: 'Restaurant Booking & QR Menu Software',
  description:
    'Manage restaurant table reservations, share digital menus and let guests place dine-in orders using QR codes. Everything your restaurant needs for a smoother guest experience in one platform.',

  // Call-to-action buttons
  primaryCtaText: 'Explore Veytable',
  primaryCtaUrl: 'https://veytable.webliix.com',
  secondaryCtaText: 'View Product Details',
  secondaryCtaUrl: '/products',

  // Visual highlights without dashes in clean structured format
  highlights: [
    {
      title: 'Online Table Reservations',
      desc: 'Let customers request a table online.'
    },
    {
      title: 'Digital QR Menu',
      desc: 'Let guests scan and view your menu on their phones.'
    },
    {
      title: 'QR Table Ordering',
      desc: 'Allow guests to select items and send orders from their tables.'
    },
    {
      title: 'Restaurant Management Dashboard',
      desc: 'Manage reservations, tables and incoming orders in one place.'
    }
  ]
};
