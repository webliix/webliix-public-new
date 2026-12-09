import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Globe,
  ArrowUpRight,
  HelpCircle,
  ChevronDown,
  Check,
  Clock,
  Code,
  Target,
  Sparkles,
  Rocket,
  Search
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { resolveUrl } from '../config/apiConfig';
import WebliixCard from '../components/ui/WebliixCard';
import WebliixIcon from '../components/ui/WebliixIcon';
import WebliixButton from '../components/ui/WebliixButton';
import WebliixSpotlight from '../components/WebliixSpotlight';
import ServiceCardIllustration from '../components/spatial/ServiceCardIllustrations';
import HeroBackgroundIllustration from '../components/spatial/HeroBackgroundIllustration';
import {
  WhyUsBackgroundIllustration,
  ServicesBackgroundIllustration,
  LaunchKitBackgroundIllustration,
  ProcessBackgroundIllustration,
  IndustryBackgroundIllustration
} from '../components/spatial/LandingSectionsBackgroundIllustrations';
import { useModal } from '../context/ModalContext';
import { optimizeCloudinaryUrl, getCloudinarySrcSet } from '../utils/cloudinary';

const HERO_CACHE_KEY = 'webliix_hero_cfg_v1';

const DEFAULT_HERO_CONFIG = {
  eyebrowText: 'Your technology partner, from idea to launch',
  headlinePrimary: 'Your idea. Expertly built.',
  headlineHighlight: 'Ready to grow.',
  enableRotatingPhrases: false,
  rotatingPhrases: [
    'Business Websites',
    'Shopify Stores',
    'Custom Web Apps',
    'Mobile Apps'
  ],
  subheadline:
    'We design and build websites, apps, and digital experiences with care. From the first sketch to continuous support, we make the process clear, dependable, and enjoyable.',
  proofItems: [
    'Free discovery call',
    'Clear scope and pricing',
    'Friendly expert support'
  ],
  primaryCtaText: 'Discuss your project',
  primaryCtaUrl: '/contact',
  primaryCtaVisible: true,
  secondaryCtaText: 'See what we build',
  secondaryCtaUrl: '/portfolio',
  secondaryCtaVisible: true,
  showSolutionStudio: true,
  solutionCardEyebrow: 'Solution Studio',
  solutionCardTitle: 'How can we help you?',
  solutionCardStatusLabel: 'Online',
  teamBadgeTitle: 'One expert team',
  teamBadgeSubtitle: 'With you from start to finish',
  solutionTabs: [
    {
      key: 'product',
      label: 'New product',
      kicker: 'Web & mobile products',
      title: 'Bring a new digital product to life.',
      stack: ['Product strategy', 'UX design', 'Development'],
      progress: 84,
      stat: '24h',
      statLabel: 'to hear from our team'
    },
    {
      key: 'commerce',
      label: 'Online store',
      kicker: 'E-commerce experiences',
      title: 'Create a store customers enjoy using.',
      stack: ['Store design', 'Shopify', 'Payments'],
      progress: 92,
      stat: '100%',
      statLabel: 'focused on your goals'
    },
    {
      key: 'scale',
      label: 'Improve existing',
      kicker: 'Website & software upgrades',
      title: 'Make your current platform work better.',
      stack: ['UX audit', 'Performance', 'Conversion'],
      progress: 78,
      stat: '3x',
      statLabel: 'faster page loads'
    }
  ],
  showBottomTicker: true,
  bottomBarLabel: 'Digital experiences for:',
  bottomBarTags: ['STARTUPS', 'COMMERCE', 'SERVICE BRANDS', 'OPERATIONS'],
  ownershipText: '100% Code & Domain Ownership',
  layout: 'split',
  textAlign: 'left',
  headlineSize: 'standard',
  minHeight: 'screen',
  backgroundType: 'theme',
  backgroundColor: '',
  accentColor: '',
  textColor: '',
  mutedTextColor: '',
  backgroundImageUrl: '',
  backgroundImageAlt: 'Webliix homepage hero backdrop',
  backgroundPosition: 'center',
  backgroundOverlayColor: '#07111F',
  backgroundOverlayOpacity: 65,
  showGridPattern: true
};

export default function Home() {
  const [heroConfig, setHeroConfig] = useState(() => {
    try {
      const cached = sessionStorage.getItem(HERO_CACHE_KEY);
      if (cached) {
        return { ...DEFAULT_HERO_CONFIG, ...JSON.parse(cached) };
      }
    } catch {}
    return DEFAULT_HERO_CONFIG;
  });
  const [currentServiceIndex, setCurrentServiceIndex] = useState(0);

  // Hydrate CRM-managed hero config in background without blocking initial paint
  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 4500);

    fetch(resolveUrl('/api/v1/public/hero'), { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        const data = payload?.data;
        if (data && typeof data === 'object') {
          const merged = { ...DEFAULT_HERO_CONFIG, ...data };
          setHeroConfig(merged);
          try {
            sessionStorage.setItem(HERO_CACHE_KEY, JSON.stringify(merged));
          } catch {}
        }
      })
      .catch(() => {})
      .finally(() => clearTimeout(timeoutId));

    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, []);

  const rotatingPhrases = heroConfig.rotatingPhrases?.length
    ? heroConfig.rotatingPhrases
    : DEFAULT_HERO_CONFIG.rotatingPhrases;

  useEffect(() => {
    if (!heroConfig.enableRotatingPhrases || rotatingPhrases.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentServiceIndex((prev) => (prev + 1) % rotatingPhrases.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [heroConfig.enableRotatingPhrases, rotatingPhrases.length]);

  const solutionTabs = heroConfig.solutionTabs?.length
    ? heroConfig.solutionTabs
    : DEFAULT_HERO_CONFIG.solutionTabs;

  const [activeProcessStep, setActiveProcessStep] = useState(0);
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [selectedSolutionIndex, setSelectedSolutionIndex] = useState(0);
  const activeSolution = solutionTabs[selectedSolutionIndex] || solutionTabs[0] || DEFAULT_HERO_CONFIG.solutionTabs[0];
  const { openModal } = useModal();


  

  const handleOpenServiceModal = (service) => {
    openModal({
      title: service.title,
      content: (
        <div className="space-y-4">
          <p className="text-theme-muted text-sm leading-relaxed">{service.fullDesc}</p>
          <div className="p-4 rounded-2xl glass-spatial border border-theme-primary/30 space-y-2">
            <span className="text-xs font-semibold text-theme-primary uppercase tracking-wider block mb-2">Key Deliverables</span>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-theme-text">
              {service.features.map(feat => (
                <li key={feat} className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-theme-primary shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex items-center justify-between pt-2">
            <span className="text-sm font-mono font-bold text-theme-primary">
              {service.startingPrice}
            </span>
            <Link to="/contact">
              <WebliixButton variant="primary" icon={ArrowUpRight}>
                Book Consultation
              </WebliixButton>
            </Link>
          </div>
        </div>
      )
    });
  };

  const faqs = [
    {
      q: 'How fast can my website be launched?',
      a: 'Webliix LaunchKit is designed for a fast business launch. It can include a professional website, brand identity, domain setup, Google Business Profile support and essential launch setup. Delivery time depends on the final scope and the material provided.'
    },
    {
      q: 'Do I get 100% ownership of my website and code?',
      a: 'Yes, absolutely. Once final deliverables are approved, you hold 100% ownership of all domain records, source code, design graphics, and account credentials with zero hidden platform lock-in fees.'
    },
    {
      q: 'What is included in the Google My Business (GMB) Local SEO setup?',
      a: 'We can help eligible businesses set up or optimize their Google Business Profile, improve business information consistency, structure local service information, and build a foundation for relevant local searches. Specific rankings are not guaranteed.'
    },
    {
      q: 'Can Webliix build custom e-commerce stores with online payments?',
      a: 'Yes. We build e-commerce websites using Shopify, WooCommerce or custom web technologies, with product catalogs, mobile-friendly shopping experiences, payment integration, checkout and order workflows according to the project scope.'
    },
    {
      q: 'Do you provide support after the website goes live?',
      a: 'Post-launch support is available according to the selected package or maintenance plan. Support can include technical fixes, content updates, performance checks and ongoing website maintenance.'
    }
  ];

  const whyChooseUs = [
    {
      iconComponent: Clock,
      title: 'Clear Project Delivery',
      desc: 'We plan the website scope, content, development and launch process around your business requirements and agreed project timeline.'
    },
    {
      iconComponent: Code,
      title: 'Custom Website Development',
      desc: 'Modern, maintainable website and application development using technologies selected for your project requirements, performance and scalability.'
    },
    {
      iconComponent: Target,
      title: 'SEO-Ready Website Foundations',
      desc: 'Search-friendly page structure, metadata, internal linking, technical SEO and Google Business Profile support where appropriate.'
    },
    {
      iconComponent: ShieldCheck,
      title: 'Transparent Pricing & Ownership',
      desc: 'Clear project scope and pricing with source-code and domain ownership arrangements explained before and during delivery.'
    }
  ];

  const industryCapabilities = [
    { name: 'Startups & SMEs', desc: 'Business websites, landing pages and digital foundations for new and growing companies', link: '/launch-kit', linkText: 'Explore LaunchKit' },
    { name: 'Local Showrooms & Retail', desc: 'Business websites, product showcases, local search foundations and online storefronts', link: '/ecommerce-store', linkText: 'E-Commerce Solutions' },
    { name: 'Real Estate & Builders', desc: 'Property showcase websites, project pages, lead forms and location-focused content', link: '/website-development', linkText: 'Web Development' },
    { name: 'Clinics & Healthcare', desc: 'Professional websites, service information, appointment enquiries and local search optimization', link: '/seo', linkText: 'Local SEO & GMB' },
    { name: 'Education & Coaching', desc: 'Course, student portals, enquiry pages and custom interactive web platform architecture', link: '/web-app-development', linkText: 'Custom Web Apps' },
    { name: 'Restaurants & Cafes', desc: 'Menus, location information, digital menus and targeted social ad campaigns', link: '/paid-advertising', linkText: 'Paid Ads Management' }
  ];

  // ─────────────────────────────────────────────────────────────────────────
  // Comprehensive SEO Structured Data JSON-LD Schemas (Google Rich Snippets)
  // ─────────────────────────────────────────────────────────────────────────
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://webliix.com/#organization',
    name: siteConfig.brand.name,
    alternateName: 'Webliix Digital Agency',
    url: 'https://webliix.com',
    logo: 'https://webliix.com/logo.png',
    description: 'Webliix provides website development, e-commerce, SEO, digital marketing, branding and custom software solutions for businesses in India and international markets.',
    foundingDate: siteConfig.brand.founded || '2025',
    founders: [
      {
        '@type': 'Person',
        name: 'Himanshu Sharma',
        jobTitle: 'Managing Director'
      },
      {
        '@type': 'Person',
        name: 'Abdul Latif',
        jobTitle: 'Technical Lead'
      }
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: '1st Floor, Hotel Raj Inn, Tetri, Naugachia Road',
      addressLocality: 'Naugachia',
      addressRegion: 'Bihar',
      postalCode: '853204',
      addressCountry: 'IN'
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: siteConfig.brand.contactPhone,
      contactType: 'customer service',
      areaServed: ['IN', 'US', 'CA', 'DE'],
      availableLanguage: ['English', 'Hindi']
    },
    sameAs: [
      siteConfig.brand.socials.linkedin,
      siteConfig.brand.socials.instagram,
      siteConfig.brand.socials.facebook
    ]
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': 'https://webliix.com/#website',
    url: 'https://webliix.com',
    name: siteConfig.brand.name,
    description: 'Website development, SEO and digital solutions for businesses in India and international markets',
    publisher: {
      '@id': 'https://webliix.com/#organization'
    },
    potentialAction: {
      '@type': 'SearchAction',
      target: 'https://webliix.com/blog?keyword={search_term_string}',
      'query-input': 'required name=search_term_string'
    }
  };

  const professionalServiceSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': 'https://webliix.com/#localservice',
    name: 'Webliix - Website Development & Digital Services',
    image: 'https://webliix.com/logo.png',
    url: 'https://webliix.com',
    telephone: siteConfig.brand.contactPhone,
    priceRange: '₹9,999 - ₹49,999',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '1st Floor, Hotel Raj Inn, Tetri, Naugachia Road',
      addressLocality: 'Naugachia',
      addressRegion: 'Bihar',
      postalCode: '853204',
      addressCountry: 'IN'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: '25.3900',
      longitude: '87.0989'
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '20:00'
      }
    ],
    areaServed: [
      { '@type': 'Country', name: 'India' },
      { '@type': 'City', name: 'Delhi' },
      { '@type': 'City', name: 'Noida' },
      { '@type': 'City', name: 'Greater Noida' },
      { '@type': 'City', name: 'Gurgaon' },
      { '@type': 'City', name: 'Mumbai' },
      { '@type': 'City', name: 'Bangalore' },
      { '@type': 'Country', name: 'United States' },
      { '@type': 'Country', name: 'Canada' },
      { '@type': 'Country', name: 'Germany' }
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Webliix Core Digital Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Webliix LaunchKit (Turnkey Business Website & Branding)',
            description: 'Business launch package combining responsive website development, branding, Google Business Profile support and SEO foundations.'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Custom Web & Application Development',
            description: 'Custom web applications and business software built with modern frontend, backend, database and cloud technologies according to project requirements.'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Google Business Profile (GMB) & Local SEO Optimization',
            description: 'Google Business Profile support and local SEO services focused on improving business information, relevance and visibility for appropriate local searches; rankings are not guaranteed.'
          }
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Shopify & WooCommerce E-Commerce Development',
            description: 'E-commerce website development with product catalogs, mobile-friendly storefronts, checkout and payment integration according to project scope.'
          }
        }
      ]
    }
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.a
      }
    }))
  };

  return (
    <div className="relative min-h-screen pb-16">
      {/* ADVANCED SEO METADATA & SCHEMA.ORG INJECTION */}
      <Helmet>
        <title>Webliix | Web Design, SEO & Custom Software Development Agency</title>
        <meta
          name="description"
          content="Webliix is a full-service digital agency building high-performance business websites, Shopify stores, custom web apps, and Google SEO that turn traffic into revenue."
        />
        <meta
          name="keywords"
          content="website development India, web design agency NCR, local SEO services, Google Business Profile optimization, GMB ranking, ecommerce website development, custom web applications, SaaS development, mobile app development, Webliix LaunchKit, website maintenance"
        />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <link rel="canonical" href="https://webliix.com/" />
        
        {/* Open Graph / Facebook / LinkedIn */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://webliix.com/" />
        <meta property="og:title" content="Webliix | Web Design, SEO & Custom Software Development Agency" />
        <meta property="og:description" content="Webliix is a full-service digital agency building high-performance business websites, Shopify stores, custom web apps, and Google SEO that turn traffic into revenue." />
        <meta property="og:image" content="https://webliix.com/og-image.jpg" />
        <meta property="og:site_name" content="Webliix" />
        <meta property="og:locale" content="en_IN" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content="https://webliix.com/" />
        <meta name="twitter:title" content="Webliix | Web Design, SEO & Custom Software Development Agency" />
        <meta name="twitter:description" content="Webliix is a full-service digital agency building high-performance business websites, Shopify stores, custom web apps, and Google SEO that turn traffic into revenue." />
        <meta name="twitter:image" content="https://webliix.com/og-image.jpg" />

        {/* Structured Data JSON-LD: ProfessionalService & FAQPage (Organization & WebSite provided by index.html) */}
        <script type="application/ld+json">
          {JSON.stringify(professionalServiceSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
      </Helmet>

      {/* ═══════════════════════════════════════════════════════════════
          CRM-MANAGED MODERN SPATIAL HERO SECTION
          ═══════════════════════════════════════════════════════════════ */}
      {(() => {
        const isCentered = heroConfig.layout === 'centered' || !heroConfig.showSolutionStudio;
        const alignCenter = heroConfig.layout === 'centered' || heroConfig.textAlign === 'center';
        const minHeightClass =
          heroConfig.minHeight === 'compact'
            ? 'min-h-[60vh]'
            : heroConfig.minHeight === 'relaxed'
              ? 'min-h-[75vh]'
              : 'min-h-[100dvh]';
        const headlineSizeClass =
          heroConfig.headlineSize === 'display'
            ? 'text-[34px] sm:text-5xl md:text-6xl lg:text-[58px]'
            : heroConfig.headlineSize === 'compact'
              ? 'text-[26px] sm:text-3xl md:text-4xl lg:text-[42px]'
              : 'text-[30px] sm:text-4xl md:text-5xl lg:text-[52px]';
        const heroBgStyle =
          heroConfig.backgroundType === 'solid' && heroConfig.backgroundColor
            ? { backgroundColor: heroConfig.backgroundColor }
            : undefined;
        const primaryUrl = heroConfig.primaryCtaUrl || '/contact';
        const secondaryUrl = heroConfig.secondaryCtaUrl || '/portfolio';
        const isPrimaryExternal = primaryUrl.startsWith('http');
        const isSecondaryExternal = secondaryUrl.startsWith('http');
        const highlightPhrase = heroConfig.enableRotatingPhrases
          ? rotatingPhrases[currentServiceIndex % rotatingPhrases.length]
          : heroConfig.headlineHighlight;
        const accentStyle = heroConfig.accentColor ? { color: heroConfig.accentColor } : undefined;
        const textStyle = heroConfig.textColor ? { color: heroConfig.textColor } : undefined;
        const mutedStyle = heroConfig.mutedTextColor ? { color: heroConfig.mutedTextColor } : undefined;

        return (
          <section
            style={heroBgStyle}
            className={`relative ${minHeightClass} flex flex-col justify-between pt-20 sm:pt-28 md:pt-32 pb-8 sm:pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden bg-theme-bg`}
          >
            {/* Background Image Mode */}
            {heroConfig.backgroundType === 'image' && heroConfig.backgroundImageUrl && (
              <>
                <img
                  src={optimizeCloudinaryUrl(heroConfig.backgroundImageUrl, { width: 1600 })}
                  srcSet={getCloudinarySrcSet(heroConfig.backgroundImageUrl, [640, 1024, 1440])}
                  sizes="100vw"
                  alt={heroConfig.backgroundImageAlt || 'Homepage hero backdrop'}
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none z-0"
                  style={{ objectPosition: heroConfig.backgroundPosition || 'center' }}
                />
                <div
                  className="absolute inset-0 pointer-events-none z-0"
                  style={{
                    backgroundColor: heroConfig.backgroundOverlayColor || '#07111F',
                    opacity: Math.max(0, Math.min(95, Number(heroConfig.backgroundOverlayOpacity ?? 65))) / 100
                  }}
                />
              </>
            )}

            {/* Vector Grid Backdrop */}
            {heroConfig.showGridPattern !== false && <HeroBackgroundIllustration />}

            {/* Desktop Ambient Theme Glows (Hidden on mobile for fast paint) */}
            {heroConfig.showGridPattern !== false && (
              <>
                <div className="hidden md:block absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-theme-primary/10 blur-3xl pointer-events-none -z-10" />
                <div className="hidden md:block absolute bottom-1/4 right-1/4 translate-x-1/3 translate-y-1/3 w-80 h-80 rounded-full bg-theme-secondary/10 blur-3xl pointer-events-none -z-10" />
                <div className="hero-grid-plane hidden md:block" aria-hidden="true" />
              </>
            )}

            <div className="max-w-7xl w-full mx-auto my-auto relative z-10 py-6 sm:py-10">
              <div className={isCentered ? 'max-w-3xl mx-auto' : 'grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-14 items-center'}>
                {/* HERO COPY COLUMN */}
                <div className={`${isCentered ? '' : 'lg:col-span-6 xl:col-span-6'} space-y-6 ${alignCenter ? 'text-center flex flex-col items-center' : 'text-left'}`}>
                  {/* Eyebrow Tag */}
                  <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full border border-theme-border/80 bg-theme-card/80 text-xs font-mono text-theme-muted max-w-full" style={mutedStyle}>
                    <Sparkles className="w-3.5 h-3.5 text-theme-primary shrink-0" style={accentStyle} />
                    <span className="truncate">{heroConfig.eyebrowText}</span>
                  </div>

                  {/* Headline */}
                  <h1 className={`${headlineSizeClass} font-display font-extrabold text-theme-text leading-[1.12] tracking-tight`} style={textStyle}>
                    {heroConfig.headlinePrimary}{' '}
                    {highlightPhrase && (
                      <span className="text-theme-primary block sm:inline" style={accentStyle}>
                        {highlightPhrase}
                      </span>
                    )}
                  </h1>

                  {/* Subheadline */}
                  <p className="text-theme-muted text-[15px] sm:text-base md:text-lg leading-relaxed max-w-xl" style={mutedStyle}>
                    {heroConfig.subheadline}
                  </p>

                  {/* Hero Action Buttons */}
                  <div className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-3.5 pt-1 ${alignCenter ? 'justify-center w-full sm:w-auto' : ''}`}>
                    {heroConfig.primaryCtaVisible !== false && (
                      isPrimaryExternal ? (
                        <a href={primaryUrl} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                          <button
                            type="button"
                            style={heroConfig.accentColor ? { backgroundColor: heroConfig.accentColor } : undefined}
                            className="btn-polygon-clipped w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 text-sm font-display font-bold text-white bg-theme-primary shadow-sm hover:shadow-spatial cursor-pointer"
                          >
                            <span>{heroConfig.primaryCtaText}</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </a>
                      ) : (
                        <Link to={primaryUrl} className="w-full sm:w-auto">
                          <button
                            type="button"
                            style={heroConfig.accentColor ? { backgroundColor: heroConfig.accentColor } : undefined}
                            className="btn-polygon-clipped w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 text-sm font-display font-bold text-white bg-theme-primary shadow-sm hover:shadow-spatial cursor-pointer"
                          >
                            <span>{heroConfig.primaryCtaText}</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </Link>
                      )
                    )}

                    {heroConfig.secondaryCtaVisible !== false && (
                      isSecondaryExternal ? (
                        <a href={secondaryUrl} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                          <button
                            type="button"
                            style={textStyle}
                            className="btn-slide-fill w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 text-sm font-display font-semibold text-theme-text border border-theme-border/80 hover:border-theme-primary bg-theme-card/60 cursor-pointer"
                          >
                            <span>{heroConfig.secondaryCtaText}</span>
                          </button>
                        </a>
                      ) : (
                        <Link to={secondaryUrl} className="w-full sm:w-auto">
                          <button
                            type="button"
                            style={textStyle}
                            className="btn-slide-fill w-full sm:w-auto min-h-[46px] inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 text-sm font-display font-semibold text-theme-text border border-theme-border/80 hover:border-theme-primary bg-theme-card/60 cursor-pointer"
                          >
                            <span>{heroConfig.secondaryCtaText}</span>
                          </button>
                        </Link>
                      )
                    )}
                  </div>

                  {/* Proof Row Checks */}
                  <div className={`pt-2 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs sm:text-sm font-mono text-theme-muted ${alignCenter ? 'justify-center' : ''}`} style={mutedStyle}>
                    {(heroConfig.proofItems || DEFAULT_HERO_CONFIG.proofItems).map((proof, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-theme-primary shrink-0 stroke-[2.5]" style={accentStyle} />
                        <span>{proof}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* INTERACTIVE SOLUTION STUDIO COLUMN */}
                {!isCentered && heroConfig.showSolutionStudio !== false && (
                  <div className="lg:col-span-6 xl:col-span-6 relative flex flex-col items-center lg:items-end w-full">
                    <div className="relative w-full max-w-[500px]">
                      {/* Floating Metric Badge: Top Right */}
                      <div className="hidden sm:flex absolute -top-5 -right-3 z-20 items-center gap-3 px-4 py-2.5 rounded-xl border border-theme-border/80 bg-theme-card shadow-spatial">
                        <div>
                          <span className="text-[10px] font-mono text-theme-muted uppercase tracking-wider block">A simple first step</span>
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-xl font-display font-extrabold text-theme-primary" style={accentStyle}>{activeSolution.stat}</span>
                            <span className="text-[11px] font-mono text-theme-muted">{activeSolution.statLabel}</span>
                          </div>
                        </div>
                      </div>

                      {/* Interactive Workspace Studio Card */}
                      <div className="relative w-full rounded-2xl border border-theme-border/80 bg-theme-card p-5 sm:p-7 shadow-2xl overflow-hidden text-left space-y-5">
                        <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-theme-primary" />
                        <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-theme-primary" />
                        <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-theme-primary" />
                        <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-theme-primary" />

                        <div className="flex items-center justify-between pb-3 border-b border-theme-border/50">
                          <div>
                            <span className="text-[10px] font-mono text-theme-primary uppercase tracking-widest block font-bold" style={accentStyle}>
                              {heroConfig.solutionCardEyebrow}
                            </span>
                            <h2 className="text-sm sm:text-base font-display font-bold text-theme-text">
                              {heroConfig.solutionCardTitle}
                            </h2>
                          </div>
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[11px] font-mono text-emerald-400">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                            <span>{heroConfig.solutionCardStatusLabel || 'Online'}</span>
                          </div>
                        </div>

                        <div role="tablist" aria-label="Solution Studio categories" className="grid grid-cols-3 gap-1.5 sm:gap-2">
                          {solutionTabs.slice(0, 3).map((sol, idx) => {
                            const isActive = selectedSolutionIndex === idx;
                            return (
                              <button
                                key={sol.key || idx}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                onClick={() => setSelectedSolutionIndex(idx)}
                                style={isActive && heroConfig.accentColor ? { backgroundColor: heroConfig.accentColor, borderColor: heroConfig.accentColor } : undefined}
                                className={`min-h-[44px] py-2 px-1.5 sm:px-2.5 text-[11px] sm:text-xs leading-tight font-mono font-medium rounded-lg transition-colors duration-200 border cursor-pointer flex items-center justify-center text-center ${
                                  isActive
                                    ? 'bg-theme-primary text-white border-theme-primary shadow-xs'
                                    : 'bg-theme-bg/50 border-theme-border/60 text-theme-muted hover:text-theme-text hover:border-theme-primary/50'
                                }`}
                              >
                                {sol.label}
                              </button>
                            );
                          })}
                        </div>

                        <div className="space-y-4 pt-1">
                          <div>
                            <span className="text-[11px] font-mono text-theme-primary font-semibold tracking-wide uppercase" style={accentStyle}>
                              {activeSolution.kicker}
                            </span>
                            <h3 className="text-base sm:text-lg font-display font-bold text-theme-text mt-1 leading-snug">
                              {activeSolution.title}
                            </h3>
                          </div>

                          <div className="flex flex-wrap gap-1.5">
                            {(activeSolution.stack || []).map((item, idx) => (
                              <span
                                key={idx}
                                className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-theme-primary/10 border border-theme-primary/25 text-theme-text font-medium"
                              >
                                {item}
                              </span>
                            ))}
                          </div>

                          <div className="space-y-1.5 pt-2">
                            <div className="flex items-center justify-between text-xs font-mono text-theme-muted">
                              <span>Project match &amp; delivery speed</span>
                              <span className="text-theme-primary font-bold" style={accentStyle}>{activeSolution.progress}%</span>
                            </div>
                            <div className="w-full h-2 rounded-full bg-theme-bg border border-theme-border/40 overflow-hidden">
                              <div
                                className="h-full bg-theme-primary transition-all duration-500 ease-out"
                                style={{
                                  width: `${activeSolution.progress}%`,
                                  ...(heroConfig.accentColor ? { backgroundColor: heroConfig.accentColor } : {})
                                }}
                              />
                            </div>
                          </div>
                        </div>

                        <div className="sm:hidden pt-3 border-t border-theme-border/40 flex items-center justify-between text-xs font-mono">
                          <span className="text-theme-muted">First response time:</span>
                          <span className="text-theme-primary font-bold" style={accentStyle}>{activeSolution.stat} {activeSolution.statLabel}</span>
                        </div>
                      </div>

                      {/* Floating Metric Badge: Bottom Left */}
                      <div className="hidden sm:flex absolute -bottom-5 -left-4 z-20 items-center gap-3 px-4 py-2.5 rounded-xl border border-theme-border/80 bg-theme-card shadow-spatial">
                        <div className="flex -space-x-2">
                          <div className="w-7 h-7 rounded-full bg-theme-primary/20 border-2 border-theme-card flex items-center justify-center text-[10px] font-mono font-bold text-theme-primary">UX</div>
                          <div className="w-7 h-7 rounded-full bg-theme-secondary/20 border-2 border-theme-card flex items-center justify-center text-[10px] font-mono font-bold text-theme-secondary">FE</div>
                          <div className="w-7 h-7 rounded-full bg-emerald-500/20 border-2 border-theme-card flex items-center justify-center text-[10px] font-mono font-bold text-emerald-400">BE</div>
                        </div>
                        <div>
                          <span className="text-xs font-display font-bold text-theme-text block leading-none">{heroConfig.teamBadgeTitle}</span>
                          <span className="text-[10px] font-mono text-theme-muted">{heroConfig.teamBadgeSubtitle}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* BOTTOM INDUSTRY TICKER */}
            {heroConfig.showBottomTicker !== false && (
              <div className="w-full max-w-7xl mx-auto pt-8 border-t border-theme-border/40 relative z-10">
                <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-theme-muted" style={mutedStyle}>
                  <span className="font-semibold text-theme-text/80 uppercase tracking-wider" style={textStyle}>
                    {heroConfig.bottomBarLabel}
                  </span>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-bold tracking-widest text-theme-muted/90">
                    {(heroConfig.bottomBarTags || DEFAULT_HERO_CONFIG.bottomBarTags).map((tag, idx, arr) => (
                      <React.Fragment key={idx}>
                        <span className="hover:text-theme-primary transition-colors">{tag}</span>
                        {idx < arr.length - 1 && <span className="text-theme-primary" style={accentStyle}>•</span>}
                      </React.Fragment>
                    ))}
                  </div>
                  <div className="hidden md:flex items-center gap-2 text-theme-primary font-semibold" style={accentStyle}>
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>{heroConfig.ownershipText}</span>
                  </div>
                </div>
              </div>
            )}
          </section>
        );
      })()}

      {/* FULL-WIDTH WEBLIIX SPOTLIGHT BANNER */}
      <WebliixSpotlight />

      {/* WRAPPER FOR SECTIONS BELOW HERO (Solid theme bg without multi-thousand-px backdrop-filter blur to prevent mobile blank tiles) */}
      <div className="relative z-10 bg-theme-bg">
      {/* CLIENT LOGOS SHOWCASE TICKER */}
      <section className="relative z-10 py-10 border-y border-theme-border/40 bg-theme-card/30 overflow-hidden">
        <div className="text-center mb-6 text-[11px] font-mono text-theme-muted uppercase tracking-widest font-semibold">
          120+ Projects Delivered Across Business &amp; Digital Sectors
        </div>
        
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-4 items-center">
            {siteConfig.clients.map((client, idx) => (
              <WebliixCard
                key={idx}
                variant="panel"
                className="p-2 sm:p-3 h-16 sm:h-20 lg:h-24 bg-white border border-gray-200/80 shadow-sm theme-rounded-card group hover:border-theme-primary/60 transition-all flex items-center justify-center overflow-hidden"
              >
                <img
                  src={optimizeCloudinaryUrl(client.logo, { width: 240 })}
                  srcSet={`${optimizeCloudinaryUrl(client.logo, { width: 120 })} 120w, ${optimizeCloudinaryUrl(client.logo, { width: 240 })} 240w`}
                  sizes="(max-width: 640px) 120px, 120px"
                  alt={`${client.name} - Webliix Client`}
                  width="120"
                  height="56"
                  loading="lazy"
                  decoding="async"
                  className="w-auto h-auto max-h-11 sm:max-h-14 max-w-[85%] object-contain mx-auto group-hover:scale-105 transition-all duration-300"
                />
              </WebliixCard>
            ))}
          </div>
        </div>
      </section>

      {/* STATS METRICS SECTION */}
      <section className="deferred-section relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {siteConfig.stats.map((stat, i) => (
            <WebliixCard key={i} variant="stat" className="p-4 sm:p-5 group">
              <div className="text-2xl sm:text-4xl font-display font-extrabold text-theme-primary mb-1 group-hover:scale-105 transition-transform">
                {stat.value}{stat.suffix}
              </div>
              <div className="text-[11px] sm:text-xs uppercase tracking-wider font-semibold text-theme-muted">
                {stat.label}
              </div>
            </WebliixCard>
          ))}
        </div>

      </section>

      {/* INFORMATIVE SECTION: WHY CHOOSE WEBLIIX */}
      <section className="deferred-section relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 overflow-hidden rounded-3xl my-4 sm:my-6">
        <WhyUsBackgroundIllustration />
        <div className="relative z-10">
          <div className="text-center max-w-xl mx-auto mb-8 sm:mb-10 space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-theme-primary font-semibold">
              Competitive Advantage
            </span>
            <h2 className="text-2xl sm:text-4xl font-display font-bold text-theme-text">
              Why Businesses Work With Webliix
            </h2>
            <p className="text-theme-muted text-sm sm:text-base">
              We combine website development, search-friendly foundations and practical digital services around the needs of your business and customers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            {whyChooseUs.map((item, idx) => (
              <WebliixCard key={idx} variant="feature" className="p-5 sm:p-6 flex gap-4 items-start group">
                <WebliixIcon icon={item.iconComponent} variant="badge" size="lg" className="group-hover:scale-110" />
                <div className="space-y-1.5">
                  <h3 className="text-base font-display font-bold text-theme-text group-hover:text-theme-primary transition-colors">{item.title}</h3>
                  <p className="text-[13px] sm:text-sm text-theme-muted leading-relaxed">{item.desc}</p>
                </div>
              </WebliixCard>
            ))}
          </div>
        </div>
      </section>

      {/* CORE SERVICES */}
      <section className="deferred-section relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 overflow-hidden rounded-3xl my-4 sm:my-6">
        <ServicesBackgroundIllustration />
        <div className="relative z-10">
          <div className="text-center max-w-xl mx-auto mb-8 sm:mb-10 space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-theme-primary font-semibold">
              Services &amp; Solutions
            </span>
            <h2 className="text-2xl sm:text-4xl font-display font-bold text-theme-text">
              Website Development, SEO &amp; Digital Services
            </h2>
            <p className="text-theme-muted text-sm sm:text-base">
              Explore websites, e-commerce, SEO, advertising, branding and custom software solutions built around your business requirements.
            </p>
          </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {siteConfig.services.slice(0, 6).map((service) => (
            <WebliixCard
              key={service.id}
              variant="featured"
              className="p-5 sm:p-6 flex flex-col justify-between space-y-4 group hover:border-theme-primary/60 transition-all duration-300"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-xl bg-theme-primary/10 text-theme-primary group-hover:bg-theme-primary group-hover:text-white transition-colors duration-200">
                    <WebliixIcon icon={service.icon} size="md" />
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-theme-primary/15 text-theme-primary border border-theme-primary/30">
                    {service.tag}
                  </span>
                </div>
                <h3 className="text-base font-display font-bold text-theme-text group-hover:text-theme-primary transition-colors">
                  <Link to={service.link || '/services'} className="hover:underline">
                    {service.title}
                  </Link>
                </h3>
                <p className="text-theme-muted text-[13px] sm:text-sm leading-relaxed">
                  {service.shortDesc}
                </p>
                <ServiceCardIllustration serviceId={service.id} />
              </div>

              <div className="pt-3 border-t border-theme-border flex items-center justify-between text-xs gap-2">
                <span className="font-mono font-bold text-theme-primary">
                  {service.startingPrice}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleOpenServiceModal(service)}
                    className="text-theme-muted hover:text-theme-text text-[11px] font-mono font-semibold transition-colors"
                  >
                    Quick View
                  </button>
                  <Link
                    to={service.link || '/services'}
                    className="text-theme-primary font-semibold flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                  >
                    Details <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </WebliixCard>
          ))}
        </div>

        {/* View All Services Action */}
        <div className="mt-10 flex justify-center">
          <Link to="/services">
            <WebliixButton variant="primary" icon={ArrowRight} size="md" className="px-8 py-3.5 shadow-spatial font-bold hover:scale-[1.02] transition-transform">
              View All Services &amp; Solutions
            </WebliixButton>
          </Link>
        </div>
        </div>
      </section>

      {/* WEBLIIX LAUNCHKIT SHOWCASE BANNER */}
      <section className="deferred-section relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 overflow-hidden rounded-3xl my-4 sm:my-6">
        <LaunchKitBackgroundIllustration />
        <div className="relative z-10">
          <WebliixCard variant="accent" accentColor="primary" className="p-5 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 border border-theme-primary/50 shadow-spatial">
            <div className="space-y-3 max-w-2xl text-center md:text-left">
              <span className="px-3 py-1 rounded-full bg-theme-primary/15 text-theme-primary text-xs font-mono font-bold border border-theme-primary/30 inline-flex items-center gap-1.5">
                <WebliixIcon icon={Rocket} variant="inline" size="xs" color="primary" /> Turnkey Business Launch Kit
              </span>
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-theme-text">
                Webliix LaunchKit: Complete Business Launch Package
              </h3>
              <p className="text-theme-muted text-[13px] sm:text-sm leading-relaxed">
                A practical business launch package combining website development, branding, Google Business Profile support, WhatsApp integration and SEO foundations, starting from ₹9,999.
              </p>
            </div>
            <div className="shrink-0 w-full md:w-auto">
              <Link to="/launch-kit" className="block w-full md:w-auto">
                <WebliixButton variant="primary" icon={ArrowRight} size="md" className="w-full md:w-auto">
                  Explore LaunchKit
                </WebliixButton>
              </Link>
            </div>
          </WebliixCard>
        </div>
      </section>

      {/* INDUSTRY CAPABILITIES & SEO KEYWORD COVERAGE */}
      <section className="deferred-section relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 overflow-hidden rounded-3xl my-4 sm:my-6">
        <IndustryBackgroundIllustration />
        <div className="relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-theme-primary font-semibold">
              Industry Solutions
            </span>
            <h2 className="text-2xl sm:text-4xl font-display font-bold text-theme-text">
              Website & Digital Solutions for Different Business Sectors
            </h2>
            <p className="text-theme-muted text-sm sm:text-base">
              Website, search and digital solutions can be adapted to the needs of different business types and customer journeys.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {industryCapabilities.map((ind, idx) => (
              <WebliixCard key={idx} variant="panel" className="p-5 flex flex-col justify-between space-y-3 border border-theme-border/70 hover:border-theme-primary/50 transition-colors group">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-theme-primary" />
                    <h3 className="text-base font-display font-bold text-theme-text group-hover:text-theme-primary transition-colors">{ind.name}</h3>
                  </div>
                  <p className="text-[13px] sm:text-sm text-theme-muted leading-relaxed pl-4">
                    {ind.desc}
                  </p>
                </div>
                <div className="pt-2 pl-4 border-t border-theme-border/40">
                  <Link to={ind.link} className="text-xs font-mono font-medium text-theme-primary inline-flex items-center gap-1 hover:underline py-1">
                    <span>{ind.linkText}</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </WebliixCard>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE 4-STEP BLUEPRINT WORKFLOW */}
      <section className="deferred-section relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 overflow-hidden rounded-3xl my-4 sm:my-6">
        <ProcessBackgroundIllustration />
        <div className="relative z-10">
          <div className="text-center max-w-xl mx-auto mb-8 sm:mb-10 space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-theme-primary font-semibold">
              Execution Blueprint
            </span>
            <h2 className="text-2xl sm:text-4xl font-display font-bold text-theme-text">
              Our 4-Step Website Development Process
            </h2>
            <p className="text-theme-muted text-sm sm:text-base">
              Explore how we take a project from discovery and planning through development, testing and launch.
            </p>
          </div>

          <WebliixCard variant="panel" className="p-5 sm:p-8 border border-theme-border space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 border-b border-theme-border/60 pb-4">
              {siteConfig.about.process.map((proc, index) => {
                const isActive = activeProcessStep === index;
                return (
                  <WebliixButton
                    key={proc.step}
                    variant="utility"
                    active={isActive}
                    onClick={() => setActiveProcessStep(index)}
                    className="flex-col items-start h-auto p-3 text-left w-full"
                  >
                    <span className={`text-xs font-mono font-bold block ${isActive ? "text-theme-primary" : "text-theme-text/90"}`}>{proc.step}</span>
                    <span className="text-xs font-display font-bold">{proc.title}</span>
                  </WebliixButton>
                );
              })}
            </div>

            <div key={activeProcessStep} className="space-y-4 animate-fade-fast">
              <div className="flex items-center gap-3">
                <span className="text-2xl font-mono font-extrabold text-theme-primary">
                  {siteConfig.about.process[activeProcessStep].step}
                </span>
                <h3 className="text-xl font-display font-bold text-theme-text">
                  {siteConfig.about.process[activeProcessStep].title} Phase
                </h3>
              </div>
              <p className="text-theme-muted text-sm leading-relaxed max-w-2xl">
                {siteConfig.about.process[activeProcessStep].desc}
              </p>
            </div>
          </WebliixCard>
        </div>
      </section>

      {/* FEATURED CLIENT PROJECTS */}
      <section className="deferred-section relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10 gap-4">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-theme-primary font-semibold">
              Selected Work
            </span>
            <h2 className="text-2xl sm:text-4xl font-display font-bold text-theme-text mt-1">
              Selected Website & Digital Projects
            </h2>
          </div>
          <Link to="/portfolio">
            <WebliixButton variant="ghost" size="sm" icon={ArrowRight}>
              View All Projects
            </WebliixButton>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {siteConfig.portfolio.slice(0, 6).map((item) => (
            <a
              key={item.id}
              href={item.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="block group h-full"
            >
              <WebliixCard variant="featured" className="p-4 sm:p-5 space-y-3 h-full flex flex-col justify-between border border-theme-border/80 hover:border-theme-primary/60 transition-all duration-300 hover:shadow-spatial">
                <div className="space-y-3">
                  <div className="theme-rounded-card overflow-hidden border border-theme-border/60 bg-white p-2 shadow-sm flex items-center justify-center">
                    <div className="aspect-[16/9] sm:aspect-video w-full flex items-center justify-center relative">
                      <img
                        src={item.image}
                        srcSet={getCloudinarySrcSet(item.image, [360, 640, 800])}
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
                        alt={`${item.title} - Website Project by Webliix`}
                        width="360"
                        height="200"
                        loading="lazy"
                        decoding="async"
                        className="h-32 sm:h-36 max-h-[96%] max-w-[96%] object-contain mx-auto group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-theme-primary px-2 py-0.5 rounded-full bg-theme-primary/10 border border-theme-primary/20">
                        {item.category}
                      </span>
                      <span className="text-[11px] font-mono text-theme-success font-bold">
                        {item.metrics}
                      </span>
                    </div>

                    <h3 className="text-base font-display font-bold text-theme-text group-hover:text-theme-primary transition-colors line-clamp-1">
                      {item.title}
                    </h3>

                    <p className="text-theme-muted text-[13px] sm:text-sm line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-theme-border/40 flex flex-wrap gap-1.5">
                  {item.deliveredServices?.slice(0, 3).map((srv, sIdx) => (
                    <span
                      key={sIdx}
                      className="text-[11px] font-mono text-theme-muted px-2 py-0.5 rounded bg-theme-card/60 border border-theme-border/40"
                    >
                      {srv}
                    </span>
                  ))}
                </div>
              </WebliixCard>
            </a>
          ))}
        </div>
      </section>

      {/* INTERACTIVE FAQ ACCORDION SECTION */}
      <section className="deferred-section relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-theme-primary font-semibold flex items-center justify-center gap-1">
            <HelpCircle className="w-3.5 h-3.5" /> Frequently Asked Questions
          </span>
          <h2 className="text-2xl sm:text-4xl font-display font-bold text-theme-text">
            Website Development & Digital Service FAQs
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = expandedFaq === idx;
            return (
              <WebliixCard key={idx} variant="panel" className="p-4 sm:p-5 border border-theme-border">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setExpandedFaq(isOpen ? null : idx)}
                  className="w-full min-h-[44px] flex items-center justify-between text-left gap-4 py-1 cursor-pointer"
                >
                  <h3 className="text-sm sm:text-base font-display font-bold text-theme-text">{faq.q}</h3>
                  <ChevronDown className={`w-4 h-4 text-theme-primary shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="pt-3 border-t border-theme-border/60 mt-3 text-[13px] sm:text-sm text-theme-muted leading-relaxed animate-fade-fast">
                    {faq.a}
                  </div>
                )}
              </WebliixCard>
            );
          })}
        </div>
      </section>

      {/* ECOSYSTEM INTERNAL LINKING DIRECTORY (SEO & DISCOVERY) */}
      <section className="deferred-section relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="text-center max-w-xl mx-auto mb-8 space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-theme-primary font-semibold">
            Digital Ecosystem
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-theme-text">
            Explore All Webliix Solutions &amp; Platforms
          </h2>
          <p className="text-theme-muted text-sm sm:text-base">
            Quickly navigate our core development services, marketing channels, portfolio showcases, and business resources.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <WebliixCard variant="panel" className="p-4 sm:p-5 space-y-2.5 border border-theme-border/70 hover:border-theme-primary/50 transition-colors">
            <h3 className="text-xs font-mono font-bold text-theme-primary uppercase tracking-wider flex items-center gap-1.5">
              <Code className="w-3.5 h-3.5" /> Web &amp; Applications
            </h3>
            <ul className="space-y-1.5 text-[13px] sm:text-xs text-theme-muted">
              <li><Link to="/website-development" className="min-h-[44px] py-2 px-2 -mx-2 rounded-md hover:text-theme-primary hover:bg-theme-primary/10 transition-colors flex items-center justify-between">Website Development <ArrowRight className="w-3 h-3" /></Link></li>
              <li><Link to="/ecommerce-store" className="min-h-[44px] py-2 px-2 -mx-2 rounded-md hover:text-theme-primary hover:bg-theme-primary/10 transition-colors flex items-center justify-between">E-Commerce Stores <ArrowRight className="w-3 h-3" /></Link></li>
              <li><Link to="/web-app-development" className="min-h-[44px] py-2 px-2 -mx-2 rounded-md hover:text-theme-primary hover:bg-theme-primary/10 transition-colors flex items-center justify-between">Custom Web Apps <ArrowRight className="w-3 h-3" /></Link></li>
              <li><Link to="/mobile-app-development" className="min-h-[44px] py-2 px-2 -mx-2 rounded-md hover:text-theme-primary hover:bg-theme-primary/10 transition-colors flex items-center justify-between">Mobile Applications <ArrowRight className="w-3 h-3" /></Link></li>
            </ul>
          </WebliixCard>

          <WebliixCard variant="panel" className="p-4 sm:p-5 space-y-2.5 border border-theme-border/70 hover:border-theme-primary/50 transition-colors">
            <h3 className="text-xs font-mono font-bold text-theme-primary uppercase tracking-wider flex items-center gap-1.5">
              <Search className="w-3.5 h-3.5" /> Search &amp; Growth
            </h3>
            <ul className="space-y-1.5 text-[13px] sm:text-xs text-theme-muted">
              <li><Link to="/seo" className="min-h-[44px] py-2 px-2 -mx-2 rounded-md hover:text-theme-primary hover:bg-theme-primary/10 transition-colors flex items-center justify-between">Local SEO &amp; GMB <ArrowRight className="w-3 h-3" /></Link></li>
              <li><Link to="/paid-advertising" className="min-h-[44px] py-2 px-2 -mx-2 rounded-md hover:text-theme-primary hover:bg-theme-primary/10 transition-colors flex items-center justify-between">Paid Advertising <ArrowRight className="w-3 h-3" /></Link></li>
              <li><Link to="/google-ads" className="min-h-[44px] py-2 px-2 -mx-2 rounded-md hover:text-theme-primary hover:bg-theme-primary/10 transition-colors flex items-center justify-between">Google Ads PPC <ArrowRight className="w-3 h-3" /></Link></li>
              <li><Link to="/meta-ads" className="min-h-[44px] py-2 px-2 -mx-2 rounded-md hover:text-theme-primary hover:bg-theme-primary/10 transition-colors flex items-center justify-between">Meta &amp; Social Ads <ArrowRight className="w-3 h-3" /></Link></li>
            </ul>
          </WebliixCard>

          <WebliixCard variant="panel" className="p-4 sm:p-5 space-y-2.5 border border-theme-border/70 hover:border-theme-primary/50 transition-colors">
            <h3 className="text-xs font-mono font-bold text-theme-primary uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" /> Turnkey &amp; Design
            </h3>
            <ul className="space-y-1.5 text-[13px] sm:text-xs text-theme-muted">
              <li><Link to="/launch-kit" className="min-h-[44px] py-2 px-2 -mx-2 rounded-md hover:text-theme-primary hover:bg-theme-primary/10 transition-colors flex items-center justify-between">Webliix LaunchKit <ArrowRight className="w-3 h-3" /></Link></li>
              <li><Link to="/branding-design" className="min-h-[44px] py-2 px-2 -mx-2 rounded-md hover:text-theme-primary hover:bg-theme-primary/10 transition-colors flex items-center justify-between">Branding &amp; UI/UX <ArrowRight className="w-3 h-3" /></Link></li>
              <li><Link to="/website-maintenance" className="min-h-[44px] py-2 px-2 -mx-2 rounded-md hover:text-theme-primary hover:bg-theme-primary/10 transition-colors flex items-center justify-between">Website Maintenance <ArrowRight className="w-3 h-3" /></Link></li>
              <li><Link to="/feedback" className="min-h-[44px] py-2 px-2 -mx-2 rounded-md hover:text-theme-primary hover:bg-theme-primary/10 transition-colors flex items-center justify-between">Client Reviews <ArrowRight className="w-3 h-3" /></Link></li>
            </ul>
          </WebliixCard>

          <WebliixCard variant="panel" className="p-4 sm:p-5 space-y-2.5 border border-theme-border/70 hover:border-theme-primary/50 transition-colors">
            <h3 className="text-xs font-mono font-bold text-theme-primary uppercase tracking-wider flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5" /> Proof &amp; Company
            </h3>
            <ul className="space-y-1.5 text-[13px] sm:text-xs text-theme-muted">
              <li><Link to="/portfolio" className="min-h-[44px] py-2 px-2 -mx-2 rounded-md hover:text-theme-primary hover:bg-theme-primary/10 transition-colors flex items-center justify-between">Portfolio Showcase <ArrowRight className="w-3 h-3" /></Link></li>
              <li><Link to="/feedback" className="min-h-[44px] py-2 px-2 -mx-2 rounded-md hover:text-theme-primary hover:bg-theme-primary/10 transition-colors flex items-center justify-between">Client Feedback &amp; Reviews <ArrowRight className="w-3 h-3" /></Link></li>
              <li><Link to="/blog" className="min-h-[44px] py-2 px-2 -mx-2 rounded-md hover:text-theme-primary hover:bg-theme-primary/10 transition-colors flex items-center justify-between">SEO Knowledge Hub <ArrowRight className="w-3 h-3" /></Link></li>
              <li><Link to="/careers" className="min-h-[44px] py-2 px-2 -mx-2 rounded-md hover:text-theme-primary hover:bg-theme-primary/10 transition-colors flex items-center justify-between">Partner Program <ArrowRight className="w-3 h-3" /></Link></li>
            </ul>
          </WebliixCard>
        </div>
      </section>

      {/* FINAL CTA BANNER */}
      <section className="deferred-section relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <WebliixCard variant="accent" accentColor="primary" className="p-6 sm:p-12 text-center space-y-5 border border-theme-primary/50 shadow-spatial-lg">
          <h2 className="text-2xl sm:text-5xl font-display font-bold text-theme-text max-w-2xl mx-auto leading-tight">
            Ready to Build Your <span className="text-theme-primary font-extrabold">Digital Presence?</span>
          </h2>
          <p className="text-theme-muted text-sm max-w-md mx-auto">
            Tell us what you want to build, improve or launch. We can discuss your requirements, scope, timeline and estimated project cost.
          </p>
          <div className="pt-2 flex justify-center">
            <Link to="/contact">
              <WebliixButton variant="primary" icon={ArrowUpRight} size="lg">
                Talk to Us
              </WebliixButton>
            </Link>
          </div>
        </WebliixCard>
      </section>
      </div>
    </div>
  );
}
