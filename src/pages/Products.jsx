import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
  ExternalLink,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  CalendarCheck,
  UtensilsCrossed,
  QrCode,
  Smartphone,
  BellRing,
  LayoutDashboard,
  Zap,
  ShieldCheck,
  Globe,
  Clock
} from 'lucide-react';
import WebliixButton from '../components/ui/WebliixButton';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { optimizeCloudinaryUrl } from '../utils/cloudinary';

export default function Products() {
  const veytableUrl = 'https://veytable.webliix.com';
  const veytableLogo = 'https://res.cloudinary.com/vhth8clt/image/upload/v1793411376/Veytable_Green_Cutlery_Logo-1.png';
  const ogImageUrl = 'https://res.cloudinary.com/vhth8clt/image/upload/v1793408202/The_Complete_Restaurant_Experience._Digitally_Connected..png';

  // Scalable product registry — Engineered with compact horizontal cards to fit one desktop viewport height
  const products = [
    {
      id: 'veytable',
      name: 'Veytable',
      tagline: 'Restaurant Booking & QR Menu Software',
      category: 'Hospitality Tech & Dining Operations',
      status: 'Live WebApp',
      logoUrl: veytableLogo,
      externalUrl: veytableUrl,
      description:
        'Veytable is Webliix’s flagship restaurant operating system. It combines permanent table QR digital menus, online table reservations, 1-tap table-side waiter call alerts, and contactless QR dine-in ordering in one unified platform with zero mobile app downloads.',
      seoHighlights: [
        { label: 'Sub-100ms QR Scans', icon: Zap },
        { label: '0 App Installs (Instant Web)', icon: Globe },
        { label: 'Permanent QR Stands (/q/{token})', icon: QrCode },
        { label: 'Real-Time Waiter & Bill Alerts', icon: BellRing }
      ],
      features: [
        {
          id: 'feature-01',
          number: '01',
          stage: 'PRE-ARRIVAL',
          title: 'Online Table Reservations',
          description:
            'Accept online table booking requests with custom hours, time slots, and host review.',
          illustration:
            'https://res.cloudinary.com/vhth8clt/image/upload/f_auto,q_auto/v1793826457/01_online_table_reservations.png',
          icon: CalendarCheck,
          bullets: [
            'Custom opening hours & slots',
            'Direct link for website & socials',
            'Staff review for bookings & walk-ins'
          ]
        },
        {
          id: 'feature-02',
          number: '02',
          stage: 'MENU CATALOG',
          title: 'Digital Menu Management',
          description:
            'Update categories, dishes and prices instantly with 1-click sold-out toggles.',
          illustration:
            'https://res.cloudinary.com/vhth8clt/image/upload/f_auto,q_auto/v1793826453/02_digital_menu_catalog.png',
          icon: UtensilsCrossed,
          bullets: [
            'Instant price & dish description edits',
            '1-click sold-out toggles during shifts',
            'Permanent table QRs never need reprint'
          ]
        },
        {
          id: 'feature-03',
          number: '03',
          stage: 'TABLE ACCESS',
          title: 'Table QR Codes',
          description:
            'Dedicated QR stands for every table. Guests scan to open the digital menu in their browser.',
          illustration:
            'https://res.cloudinary.com/vhth8clt/image/upload/f_auto,q_auto/v1793826453/03_qr_table_access.png',
          icon: QrCode,
          bullets: [
            'Unique QR for each table & zone',
            'Instant mobile browser access (0 apps)',
            'Auto table recognition for dining sessions'
          ]
        },
        {
          id: 'feature-04',
          number: '04',
          stage: 'ORDER AT TABLE',
          title: 'QR Dine-In Ordering',
          description:
            'Where enabled, guests select dishes and send orders straight from their table.',
          illustration:
            'https://res.cloudinary.com/vhth8clt/image/upload/f_auto,q_auto/v1793826458/04_guest_ordering.png',
          icon: Smartphone,
          bullets: [
            'Direct guest order submission from phone',
            'Item customization & kitchen notes',
            'Real-time staff order queue visibility'
          ]
        },
        {
          id: 'feature-05',
          number: '05',
          stage: 'TABLE SERVICE',
          title: 'Table Service Requests',
          description:
            '1-tap guest buttons to request waitstaff assistance or the bill without waving.',
          illustration:
            'https://res.cloudinary.com/vhth8clt/image/upload/f_auto,q_auto/v1793826453/05_guest_staff_notifications.png',
          icon: BellRing,
          bullets: [
            '1-tap call staff assistance from browser',
            'Direct bill request alerting front-of-house',
            'In-person settlement per venue procedure'
          ]
        },
        {
          id: 'feature-06',
          number: '06',
          stage: 'OPERATIONS',
          title: 'Operations Dashboard',
          description:
            'Staff workspace keeping bookings, active tables, and incoming requests organised.',
          illustration:
            'https://res.cloudinary.com/vhth8clt/image/upload/f_auto,q_auto/v1793826452/06_restaurant_management_dashboard.png',
          icon: LayoutDashboard,
          bullets: [
            'Active dining session & table overview',
            'Incoming order queue & reservation sync',
            'Focused interface designed for busy shifts'
          ]
        }
      ]
    }
  ];

  // Comprehensive SEO JSON-LD Structured Data
  const jsonLdSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: 'Veytable',
        alternateName: 'Veytable Restaurant Operating Platform',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'All (Web / PWA / iOS & Android Browser)',
        url: veytableUrl,
        image: ogImageUrl,
        description:
          'Comprehensive restaurant QR digital menu, table reservation calendar, waiter calling system, and contactless dine-in ordering web application engineered by Webliix.',
        offers: {
          '@type': 'AggregateOffer',
          priceCurrency: 'INR',
          lowPrice: '1999',
          highPrice: '4999',
          offerCount: '2'
        },
        creator: {
          '@type': 'Organization',
          name: 'Webliix',
          url: 'https://webliix.com'
        },
        featureList: [
          'Permanent Table QR Locators (/q/{token})',
          'Instant Browser Digital Menu (Zero App Downloads)',
          'Pre-Arrival Table Reservation Slot Locking',
          'Table-Side Waiter & Bill Assistance Alerts',
          '1-Second Sold-Out & Price Toggles',
          'Real-Time Kitchen Order Queue Visibility'
        ]
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://webliix.com/'
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Products',
            item: 'https://webliix.com/products'
          }
        ]
      }
    ]
  };

  return (
    <div className="relative min-h-screen pt-24 sm:pt-28 pb-12 overflow-hidden">
      <Helmet>
        {/* SEO Title & Description with High-Intent Keywords */}
        <title>Veytable — Restaurant QR Menu, Table Booking & Dine-In Ordering Software | Webliix Products</title>
        <meta
          name="description"
          content="Explore Veytable by Webliix: the complete restaurant operating software. Instant contactless table QR digital menus, online table reservations, waiter call buttons, and QR dine-in ordering with zero app downloads."
        />
        <meta
          name="keywords"
          content="restaurant qr menu, digital restaurant menu, qr code dine-in ordering, online table reservations, restaurant floor management software, waiter call button system, contactless restaurant menu, hospitality pos software, veytable restaurant platform, webliix products"
        />
        <link rel="canonical" href="https://webliix.com/products" />

        {/* Open Graph / Social Sharing Meta */}
        <meta property="og:title" content="Veytable — Smart Restaurant QR Menu, Reservations & Dine-In Ordering" />
        <meta
          property="og:description"
          content="Modernize your dining room with Veytable: permanent table QR menus, online reservations, waiter call alerts, and contactless ordering in one platform."
        />
        <meta property="og:image" content={ogImageUrl} />
        <meta property="og:url" content="https://webliix.com/products" />
        <meta property="og:type" content="product" />
        <meta property="og:site_name" content="Webliix" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Veytable — Restaurant QR Menu & Dining Management Software" />
        <meta
          name="twitter:description"
          content="Instant table QR digital menus, online table bookings, and real-time waiter alerts with zero mobile app downloads."
        />
        <meta name="twitter:image" content={ogImageUrl} />

        {/* JSON-LD Schema */}
        <script type="application/ld+json">
          {JSON.stringify(jsonLdSchema)}
        </script>
      </Helmet>

      {/* Breadcrumbs Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-3">
        <Breadcrumbs />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Compact Page Header */}
        <section className="text-center max-w-3xl mx-auto space-y-2">
          <h1 className="text-[26px] sm:text-3xl lg:text-4xl font-display font-extrabold tracking-tight text-theme-text leading-tight">
            Proprietary Products &amp; Platforms
          </h1>
          <p className="text-sm sm:text-base text-theme-muted leading-relaxed">
            Purpose-built software engineered by Webliix to solve operational bottlenecks, streamline customer touchpoints, and power modern digital experiences.
          </p>
        </section>

        {/* Product Showcase Section — Compact Single-Viewport Desktop Architecture */}
        <div className="space-y-10">
          {products.map((product) => (
            <section
              key={product.id}
              className="p-4 sm:p-6 lg:p-7 rounded-3xl border border-theme-border/80 bg-theme-card/50 backdrop-blur-xl shadow-spatial-lg relative overflow-hidden"
            >
              {/* Product Header Bar */}
              <div className="pb-2.5 flex flex-col md:flex-row md:items-center justify-between gap-3">
                {/* Brand Logo & Info */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-3.5">
                  <div className="w-auto max-w-full overflow-hidden flex items-center shrink-0">
                    <a
                      href={product.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block hover:opacity-90 transition-opacity"
                      title={product.name}
                    >
                      <img
                        src={optimizeCloudinaryUrl(product.logoUrl, { width: 400 })}
                        alt={product.name}
                        width="400"
                        height="267"
                        className="h-8 sm:h-10 md:h-11 w-auto max-w-full object-contain object-left drop-shadow-sm"
                        loading="eager"
                        decoding="async"
                      />
                    </a>
                  </div>

                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-theme-primary px-2.5 py-0.5 rounded-full bg-theme-primary/10">
                        {product.category}
                      </span>
                      <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400">
                        {product.status}
                      </span>
                    </div>
                    <h2 className="text-sm sm:text-base font-display font-extrabold text-theme-text leading-tight">
                      {product.tagline}
                    </h2>
                  </div>
                </div>

                {/* Quick Action CTAs */}
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={product.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WebliixButton variant="primary" size="sm" icon={ExternalLink}>
                      Explore WebApp
                    </WebliixButton>
                  </a>
                  <Link to="/contact">
                    <WebliixButton variant="ghost" size="sm">
                      Request Demo
                    </WebliixButton>
                  </Link>
                </div>
              </div>

              {/* SEO Summary Strip — Clean & Borderless */}
              <div className="py-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-theme-muted">
                {product.seoHighlights.map((hl, hlIdx) => {
                  const HlIcon = hl.icon;
                  return (
                    <span key={hlIdx} className="flex items-center gap-1.5">
                      <HlIcon className="w-3.5 h-3.5 text-theme-primary" />
                      <span>{hl.label}</span>
                    </span>
                  );
                })}
              </div>

              {/* 6 Core Features Grid — Borderless, Soft Surfaces, Zero Image/Card Borders */}
              <div className="my-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {product.features.map((feat) => {
                  const FeatIcon = feat.icon;
                  return (
                    <div
                      key={feat.id}
                      className="flex flex-col xs:flex-row sm:flex-row items-start sm:items-center gap-3 p-3 sm:p-2.5 rounded-2xl bg-theme-bg/40 hover:bg-theme-bg/65 transition-all duration-200 group"
                    >
                      {/* 100% Visible Illustration Container (Clean, Borderless) */}
                      <div className="w-full sm:w-28 md:w-32 shrink-0 aspect-[16/9] sm:aspect-[4/3] bg-theme-card/60 rounded-xl flex items-center justify-center p-2 sm:p-1.5 overflow-hidden relative">
                        <img
                          src={feat.illustration}
                          alt={feat.title}
                          className="max-w-full max-h-full w-auto h-auto object-contain transition-transform duration-300 group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/80 text-[9px] font-mono font-bold text-white uppercase tracking-wider">
                          {feat.stage}
                        </div>
                      </div>

                      {/* Description & Details in front of the image — Borderless & Clean */}
                      <div className="flex-1 min-w-0 space-y-1.5">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[11px] font-mono font-bold text-theme-primary shrink-0">
                            F-{feat.number}
                          </span>
                          <h3 className="text-sm font-display font-bold text-theme-text leading-tight truncate" title={feat.title}>
                            {feat.title}
                          </h3>
                        </div>

                        <p className="text-xs sm:text-[13px] text-theme-muted leading-snug line-clamp-2" title={feat.description}>
                          {feat.description}
                        </p>

                        <div className="pt-0.5 flex flex-wrap gap-x-2.5 gap-y-1 text-[11px]">
                          {feat.bullets.slice(0, 2).map((bullet, bIdx) => (
                            <span key={bIdx} className="flex items-center gap-1 text-theme-muted">
                              <CheckCircle2 className="w-3 h-3 text-theme-primary shrink-0" />
                              <span className="truncate">{bullet}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Summary Strip — Clean & Borderless */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 text-xs">
                <p className="text-theme-muted text-[11px] sm:text-xs">
                  Full QR dine-in ordering, live table sessions, and online reservations in one unified system.
                </p>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px] text-theme-primary font-semibold">
                    veytable.webliix.com
                  </span>
                  <a
                    href={product.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-theme-primary hover:underline"
                  >
                    <span>Launch Platform</span>
                    <ArrowRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
