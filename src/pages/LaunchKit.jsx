import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Globe,
  Layout,
  Search,
  Target,
  Share2,
  Wrench,
  ShieldCheck,
  Rocket,
  Check,
  Palette,
  MapPin,
  PhoneCall,
  BarChart3,
  ShoppingCart,
  Zap,
  Award,
  Clock,
  HelpCircle
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import WebliixCard from '../components/ui/WebliixCard';
import WebliixButton from '../components/ui/WebliixButton';
import Breadcrumbs from '../components/ui/Breadcrumbs';

export default function LaunchKit() {
  const [openFaq, setOpenFaq] = useState(null);
  const [activeScenario, setActiveScenario] = useState(1);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const cleanPhone = siteConfig.brand.contactPhone.replace(/\D/g, '');
  const waUrl = `https://wa.me/${cleanPhone}?text=Hi%20Webliix,%20I'm%20interested%20in%20Webliix%20LaunchKit%20for%20my%20business.`;

  // 1. What Your Business Launch Can Include (8 Core Pillars)
  const whatEveryLaunchIncludes = [
    {
      icon: Palette,
      title: 'Brand Identity',
      items: 'Logo • Colours • Fonts • Brand Kit'
    },
    {
      icon: Layout,
      title: 'Business Website',
      items: 'Responsive • Fast • Mobile-First • Clear CTAs'
    },
    {
      icon: MapPin,
      title: 'Google Presence',
      items: 'Business Profile • Maps • Search Console'
    },
    {
      icon: Search,
      title: 'SEO Foundation',
      items: 'Keyword Research • On-Page SEO • Schema'
    },
    {
      icon: PhoneCall,
      title: 'Customer Enquiries',
      items: 'WhatsApp • Click-to-Call • Lead Forms'
    },
    {
      icon: BarChart3,
      title: 'Analytics & Tracking',
      items: 'GA4 Setup • Conversion Events • Insights'
    },
    {
      icon: Share2,
      title: 'Social Profiles',
      items: 'Profiles • Covers • Starter Digital Assets'
    },
    {
      icon: Rocket,
      title: 'Launch & Care',
      items: 'SSL • Domain Setup • Post-Launch Support'
    }
  ];

  // 2. High-Conversion "Which Business Launch Package Fits Your Needs?" Scenarios
  const whatDoYouNeedOptions = [
    {
      id: 0,
      situation: 'Starting a new business or venture?',
      recommendation: '01 Essential Launch',
      price: 'Starting @ ₹9,999',
      badge: 'Get Online Fast',
      desc: 'Start with the essentials: a professional mobile-friendly website, brand setup, Google Business Profile setup, and core contact enquiry options.'
    },
    {
      id: 1,
      situation: 'Need a stronger brand identity & website?',
      recommendation: '02 Professional Launch',
      price: 'Starting @ ₹19,999',
      badge: 'Most Popular',
      desc: 'Combine a complete visual identity kit, multi-page website, high-converting lead capture sections, and a deep local SEO foundation.'
    },
    {
      id: 2,
      situation: 'Need a complete business growth system?',
      recommendation: '03 Business Pro',
      price: 'Starting @ ₹34,999',
      badge: 'Scale Operations',
      desc: 'Expanded website architecture with dedicated service pages, location-focused content, blog setup, analytics tracking, and CRM-ready lead flows.'
    },
    {
      id: 3,
      situation: 'Want to sell products online with checkout?',
      recommendation: '04 E-Commerce Launch',
      price: 'Starting @ ₹29,999',
      badge: 'Online Storefront',
      desc: 'Launch a high-converting store with product catalogs, shopping cart, UPI/NetBanking payment integration, and mobile checkout.'
    }
  ];

  // 3. Core LaunchKit Packages
  const packages = [
    {
      id: 'essential',
      number: '01',
      name: '01 Essential',
      intent: 'Get Online',
      price: '₹9,999',
      priceLabel: 'Starting @',
      popular: false,
      badge: 'ESSENTIAL SETUP',
      desc: 'A practical turnkey website package for startups, solo professionals, and local businesses that need a clean, credible online presence.',
      delivery: '5–7 working days',
      support: 'Launch support included',
      ctaText: 'Get Started with Essential',
      sections: [
        {
          title: 'Brand Foundation',
          items: [
            'Logo design or logo refinement',
            'Brand colour palette & typography',
            'Light & dark logo versions',
            'Basic brand usage assets'
          ]
        },
        {
          title: 'Business Website',
          items: [
            'Professional responsive website',
            'Up to 3–5 custom pages',
            'Mobile-first responsive layout',
            'WhatsApp & click-to-call buttons',
            'Interactive contact enquiry form',
            'Google Maps integration'
          ]
        },
        {
          title: 'Google & SEO Foundation',
          items: [
            'Google Business Profile setup',
            'Basic keyword & search intent research',
            'On-page SEO metadata (titles & descriptions)',
            'XML Sitemap & Robots.txt generation',
            'Google Search Console & GA4 setup'
          ]
        },
        {
          title: 'Technical & Domain',
          items: [
            'Domain & SSL HTTPS connection',
            'Business email setup support',
            '100% code & domain ownership'
          ]
        }
      ]
    },
    {
      id: 'professional',
      number: '02',
      name: '02 Professional',
      intent: 'Build Your Brand',
      price: '₹19,999',
      priceLabel: 'Starting @',
      popular: true,
      badge: 'MOST POPULAR',
      desc: 'For ambitious businesses that need a distinguished brand identity, richer service pages, and an authoritative local search foundation.',
      subnote: 'Everything in Essential, plus:',
      delivery: '7–10 working days',
      support: '90 days post-launch support',
      ctaText: 'Build My Professional Brand',
      sections: [
        {
          title: 'Complete Brand Starter Kit',
          items: [
            'Professional logo design & vector source files',
            'Primary & secondary colour system',
            'Business card & letterhead designs',
            'Social media profile & cover assets',
            'Digital brand style guide'
          ]
        },
        {
          title: 'Business Website Platform',
          items: [
            'Up to 7–10 custom responsive pages',
            'Custom UI design with high-converting CTA sections',
            'Dedicated service & portfolio showcase sections',
            'Customer reviews & testimonial showcase',
            'Direct WhatsApp lead capture workflow',
            'Speed-optimized 95+ PageSpeed architecture'
          ]
        },
        {
          title: 'Local SEO & GMB Optimization',
          items: [
            'Local keyword research & service mapping',
            'Google Business Profile complete optimization',
            'LocalBusiness & Organization structured schema',
            'Internal linking & search intent optimization',
            'Search Console conversion tracking setup'
          ]
        },
        {
          title: 'Content & Strategy',
          items: [
            'SEO-focused content structure',
            'Homepage conversion optimization',
            '90 days dedicated launch support'
          ]
        }
      ]
    },
    {
      id: 'business-pro',
      number: '03',
      name: '03 Business Pro',
      intent: 'Build to Grow',
      price: '₹34,999',
      priceLabel: 'Starting @',
      popular: false,
      badge: 'GROWTH SYSTEM',
      desc: 'For established enterprises requiring broad multi-service architecture, location-focused pages, CRM-ready lead tracking, and priority support.',
      subnote: 'Everything in Professional, plus:',
      delivery: '12–18 working days',
      support: '180 days post-launch support',
      ctaText: 'Launch My Growth System',
      sections: [
        {
          title: 'Enterprise Brand Identity',
          items: [
            'Complete multi-format logo suite',
            'Comprehensive brand guidelines document',
            'Business stationery & digital collateral',
            'Social media kit + 3 branded post templates',
            'Print-ready & vector design files'
          ]
        },
        {
          title: 'Expanded Website Architecture',
          items: [
            'Up to 12–15 bespoke responsive pages',
            'Multi-service category architecture',
            'Location-targeted pages for local search',
            'Advanced multi-step enquiry & quote forms',
            'Integrated blog / article publication system',
            'Client portal or gated content readiness'
          ]
        },
        {
          title: 'Advanced SEO & Visibility',
          items: [
            'Deep competitor keyword analysis',
            'Complete JSON-LD rich snippet integration',
            'Local search citation indexing guidance',
            'Google Analytics 4 custom event tracking',
            'Core Web Vitals tuning (98+ PageSpeed)'
          ]
        },
        {
          title: 'Growth & CRM Automation',
          items: [
            'CRM-ready lead routing & notifications',
            'Google Ads & Meta Pixel conversion tags',
            '180 days dedicated technical care'
          ]
        }
      ]
    },
    {
      id: 'ecommerce',
      number: '04',
      name: '04 E-Commerce',
      intent: 'Sell Online',
      price: '₹29,999',
      priceLabel: 'Starting @',
      popular: false,
      badge: 'ONLINE STORE',
      desc: 'For product brands wanting a high-converting storefront on Shopify, WooCommerce, or custom React with payment gateway integration.',
      delivery: '10–14 working days',
      support: '60 days post-launch support',
      ctaText: 'Start Selling Online',
      subnote: 'Online Store Includes:',
      sections: [
        {
          title: 'Store Architecture & Checkout',
          items: [
            'Professional Shopify / custom store setup',
            'Mobile-first responsive product storefront',
            'Initial setup for up to 25 products',
            'Product categories, filters & search',
            'Shopping cart & streamlined 1-click checkout'
          ]
        },
        {
          title: 'Payments & Operations',
          items: [
            'Razorpay, UPI, Cards & NetBanking integration',
            'Automated order email confirmations',
            'Shipping rates & tax rules configuration',
            'WhatsApp direct order inquiry button'
          ]
        },
        {
          title: 'E-Commerce SEO & Tracking',
          items: [
            'Product schema markup & rich snippets',
            'GA4 e-commerce purchase tracking',
            'Google Search Console store indexing',
            '60 days dedicated store maintenance support'
          ]
        }
      ]
    }
  ];

  // 4. Package Comparison Table
  const comparisonTable = [
    { feature: 'Starting Price', essential: '₹9,999', professional: '₹19,999', businessPro: '₹34,999', ecommerce: '₹29,999' },
    { feature: 'Core Pages Included', essential: '3–5 Pages', professional: '7–10 Pages', businessPro: '12–15 Pages', ecommerce: 'Storefront + Catalog' },
    { feature: 'Brand Design', essential: 'Logo & Colors', professional: 'Brand Starter Kit', businessPro: 'Full Brand System', ecommerce: 'Store Brand Kit' },
    { feature: 'Mobile-First Responsive UI', essential: 'Included', professional: 'Included', businessPro: 'Included', ecommerce: 'Included' },
    { feature: 'Google Business Profile', essential: 'Setup', professional: 'Optimization', businessPro: 'Full Optimization', ecommerce: 'Setup' },
    { feature: 'Technical & On-Page SEO', essential: 'Basic Setup', professional: 'Expanded Foundation', businessPro: 'Advanced Schema', ecommerce: 'Product SEO' },
    { feature: 'Customer Enquiry Flow', essential: 'Standard Form + WA', professional: 'Advanced Flow + WA', businessPro: 'CRM-Ready Flow', ecommerce: 'Cart + Checkout' },
    { feature: 'Payment Gateway', essential: 'Add-on', professional: 'Add-on', businessPro: 'Add-on', ecommerce: 'Included (UPI/Cards)' },
    { feature: 'Analytics & Search Console', essential: 'Included', professional: 'Events Included', businessPro: 'Full Pixel Tracking', ecommerce: 'Purchase Tracking' },
    { feature: '100% Code & Domain Rights', essential: 'Yes (100%)', professional: 'Yes (100%)', businessPro: 'Yes (100%)', ecommerce: 'Yes (100%)' },
    { feature: 'Post-Launch Support', essential: 'Launch Support', professional: '90 Days Included', businessPro: '180 Days Included', ecommerce: '60 Days Included' },
    { feature: 'Delivery Turnaround', essential: '5–7 Days', professional: '7–10 Days', businessPro: '12–18 Days', ecommerce: '10–14 Days' }
  ];

  // 5. 5-Day Launch Process Visual Blueprint
  const processRoadmap = [
    { day: 'Day 01', title: 'Discovery & Blueprint', desc: 'We align on your business goals, target audience, brand aesthetic, and finalize project scope.' },
    { day: 'Day 02', title: 'Brand Identity & Layouts', desc: 'Our designers craft your custom logo, typography, color palette, and high-fidelity wireframes.' },
    { day: 'Day 03', title: 'Development & Build', desc: 'We build your responsive platform with clean, modern code, fast asset delivery, and mobile-first UX.' },
    { day: 'Day 04', title: 'Google SEO & Tracking', desc: 'We configure page metadata, Google Business Profile, structured data schemas, GA4, and forms.' },
    { day: 'Day 05', title: 'Live Launch & Ownership', desc: 'Domain connection, SSL activation, live QA testing, and complete 100% handover of all credentials.' }
  ];

  // 6. Modular Add-Ons
  const addonCategories = [
    {
      category: 'Branding & Creative',
      icon: Palette,
      items: [
        { name: 'Custom Logo Suite', price: '₹2,999' },
        { name: 'Brand Identity Kit', price: '₹6,999' },
        { name: 'Full Digital Brand Book', price: '₹9,999' }
      ]
    },
    {
      category: 'Website Additions',
      icon: Layout,
      items: [
        { name: 'Additional Page', price: '₹999 / page' },
        { name: 'High-Converting Landing Page', price: '₹2,999' },
        { name: 'Blog / Article CMS System', price: '₹4,999' }
      ]
    },
    {
      category: 'Google & Growth',
      icon: Search,
      items: [
        { name: 'Local SEO Package', price: '₹7,999 / mo' },
        { name: 'Google Ads PPC Setup', price: '₹7,999 / mo' },
        { name: 'Meta Ads Management', price: '₹7,999 / mo' }
      ]
    },
    {
      category: '24/7 Tech Care',
      icon: Wrench,
      items: [
        { name: 'Website Maintenance Plan', price: '₹1,999 / mo' },
        { name: 'Daily Cloud Backup & Scans', price: 'Included in Care' },
        { name: 'Ongoing Speed Optimization', price: 'Included in Care' }
      ]
    }
  ];

  // 7. FAQs
  const faqs = [
    {
      q: 'How much does a Webliix LaunchKit package cost?',
      a: 'LaunchKit packages start at ₹9,999 for the Essential setup. The final investment depends on the tier chosen, number of custom pages, e-commerce features, and any additional modular services.'
    },
    {
      q: 'Can Webliix deliver my website and branding together?',
      a: 'Yes! That is the core superpower of LaunchKit. We coordinate your logo design, color typography, responsive website development, and Google presence under one coordinated project.'
    },
    {
      q: 'Do I get 100% ownership of my website and code?',
      a: 'Yes, 100%. Upon completion, you receive complete access and ownership of domain records, website source code, design assets, and account credentials with zero lock-in fees.'
    },
    {
      q: 'Do LaunchKit packages include Google Business Profile & SEO?',
      a: 'Yes. All tiers include an SEO foundation suitable for their scope: keyword research, on-page metadata, XML sitemaps, Google Search Console, and Google Business Profile setup or optimization.'
    },
    {
      q: 'Can I customise a LaunchKit package with extra features?',
      a: 'Absolutely. LaunchKit packages serve as transparent baselines. You can add extra pages, e-commerce checkouts, blog CMS, payment gateways, or advertising campaigns as modular add-ons.'
    },
    {
      q: 'Do you provide support after the website goes live?',
      a: 'Yes. Every LaunchKit includes post-launch support ranging from standard launch assistance to 90 or 180 days of dedicated maintenance depending on the selected package.'
    }
  ];

  const canonicalUrl = `${siteConfig.brand.website || 'https://webliix.com'}/launch-kit`;

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Website Design, Branding & SEO Launch Packages | Webliix',
    provider: {
      '@type': 'Organization',
      name: siteConfig.brand.name,
      url: 'https://webliix.com',
      logo: 'https://webliix.com/logo.png',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: siteConfig.brand.contactPhone,
        contactType: 'customer support'
      }
    },
    serviceType: 'Business Website Design, Branding & SEO Launch Packages',
    description: 'Turnkey business website packages combining branding, responsive web development, Google Business Profile optimization, and local SEO foundations.',
    offers: packages.map(pkg => ({
      '@type': 'Offer',
      name: pkg.name,
      price: pkg.price.replace(/[^\d]/g, ''),
      priceCurrency: 'INR',
      description: pkg.desc
    }))
  };

  return (
    <div className="relative min-h-screen pt-24 sm:pt-28 lg:pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16 sm:space-y-20">
      <Helmet>
        <title>Webliix LaunchKit: Turnkey Business Website &amp; Branding Packages</title>
        <meta
          name="description"
          content="Launch your business online in 5-10 days with Webliix LaunchKit. Complete turnkey packages combining website development, brand identity, Google Business Profile, and local SEO."
        />
        <meta
          name="keywords"
          content="Webliix LaunchKit, business website packages, startup website design, Google Business Profile setup, turnkey business launch package, affordable website design India, logo and branding package"
        />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content="Webliix LaunchKit | Turnkey Website, Branding & Local SEO Packages" />
        <meta property="og:description" content="Complete turnkey packages combining professional website development, brand identity, and Google SEO foundations." />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:type" content="service" />
        <meta property="og:image" content="https://webliix.com/og-launchkit.jpg" />
        <meta property="og:image:alt" content="Webliix LaunchKit Turnkey Business Website & Branding Packages" />
        <meta property="og:site_name" content="Webliix" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Webliix LaunchKit | Turnkey Website, Branding & Local SEO Packages" />
        <meta name="twitter:description" content="Complete turnkey packages combining professional website development, brand identity, and Google SEO foundations." />
        <meta name="twitter:image" content="https://webliix.com/og-launchkit.jpg" />
        <script type="application/ld+json">
          {JSON.stringify(serviceSchema)}
        </script>
      </Helmet>

      {/* Dynamic Breadcrumbs */}
      <Breadcrumbs />

      {/* ═══════════════════════════════════════════════════════════════
          REDESIGNED HERO SECTION (Theme Cohesive, Zero Text Gradients)
          ═══════════════════════════════════════════════════════════════ */}
      <section className="relative text-center max-w-3xl mx-auto space-y-5 pt-2">
        <h1 className="text-[28px] sm:text-5xl lg:text-6xl font-display font-extrabold text-theme-text leading-[1.14] tracking-tight">
          Everything Your Business Needs to <span className="text-theme-primary">Launch &amp; Grow Online</span>
        </h1>

        <p className="text-theme-muted text-[15px] sm:text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
          From custom brand identity and domain setup to high-converting responsive web development and Google Business Profile optimization — delivered fast with 100% code ownership.
        </p>

        {/* 4 Value Pillars Ribbon */}
        <div className="pt-2 flex flex-wrap justify-center items-center gap-3 sm:gap-6 text-xs font-mono text-theme-muted">
          <span className="flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-theme-primary" />
            <span>5–10 Day Fast Delivery</span>
          </span>
          <span className="text-theme-border hidden sm:inline">•</span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-theme-primary" />
            <span>100% Code &amp; Domain Rights</span>
          </span>
          <span className="text-theme-border hidden sm:inline">•</span>
          <span className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-theme-primary" />
            <span>Google Profile &amp; Local SEO</span>
          </span>
        </div>

        {/* Direct CTAs to Contact & Packages */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-3">
          <a href="#launchkit-packages">
            <WebliixButton variant="primary" size="lg" icon={ArrowRight} className="w-full sm:w-auto font-bold shadow-xs">
              View Starting Packages
            </WebliixButton>
          </a>
          <Link to="/contact">
            <WebliixButton variant="ghost" size="lg" icon={ArrowUpRight} className="w-full sm:w-auto text-theme-primary font-semibold">
              Book Free Consultation
            </WebliixButton>
          </Link>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          WHAT EVERY LAUNCHKIT INCLUDES (8 Core Pillars Grid)
          ═══════════════════════════════════════════════════════════════ */}
      <section className="space-y-6 pt-4 border-t border-theme-border/60">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-theme-primary font-bold">
            Full-Spectrum Deliverables
          </span>
          <h2 className="text-2xl sm:text-4xl font-display font-bold text-theme-text">
            What Every Business Launch Can Include
          </h2>
          <p className="text-theme-muted text-xs sm:text-sm">
            Everything is engineered under one roof to ensure cohesive branding, peak performance, and organic search discoverability.
          </p>
        </div>

        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {whatEveryLaunchIncludes.map((item, idx) => {
            const Icon = item.icon;
            return (
              <WebliixCard
                key={idx}
                variant="panel"
                className="p-4 sm:p-5 space-y-2.5 border border-theme-border/80 hover:border-theme-primary/60 transition-all duration-300 group"
              >
                <div className="w-9 h-9 rounded-xl bg-theme-primary/10 text-theme-primary flex items-center justify-center group-hover:bg-theme-primary group-hover:text-white transition-colors duration-200">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="text-sm sm:text-base font-display font-bold text-theme-text group-hover:text-theme-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-[13px] font-mono text-theme-muted leading-relaxed">
                  {item.items}
                </p>
              </WebliixCard>
            );
          })}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          INTERACTIVE SCENARIO SELECTOR
          ═══════════════════════════════════════════════════════════════ */}
      <section className="space-y-6 pt-4 border-t border-theme-border/60">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-theme-primary font-bold">
            Tailored Recommendations
          </span>
          <h2 className="text-2xl sm:text-4xl font-display font-bold text-theme-text">
            Which LaunchKit Package Fits Your Stage?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {whatDoYouNeedOptions.map((opt) => {
            const isSelected = activeScenario === opt.id;
            return (
              <WebliixCard
                key={opt.id}
                variant="panel"
                onClick={() => setActiveScenario(opt.id)}
                className={`p-5 space-y-3 cursor-pointer border transition-all duration-300 flex flex-col justify-between ${
                  isSelected
                    ? 'border-theme-primary bg-theme-primary/[0.06] shadow-spatial'
                    : 'border-theme-border/80 hover:border-theme-primary/50'
                }`}
              >
                <div className="space-y-2">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider inline-block ${
                    isSelected ? 'bg-theme-primary text-white' : 'bg-theme-primary/10 text-theme-primary'
                  }`}>
                    {opt.badge}
                  </span>
                  <h3 className="text-sm font-display font-bold text-theme-text">
                    {opt.situation}
                  </h3>
                  <p className="text-xs text-theme-muted leading-relaxed">
                    {opt.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-theme-border/40 flex items-center justify-between text-xs">
                  <span className="font-display font-bold text-theme-primary">
                    {opt.recommendation}
                  </span>
                  <span className="font-mono text-xs text-theme-muted">
                    {opt.price}
                  </span>
                </div>
              </WebliixCard>
            );
          })}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          MAIN LAUNCHKIT PACKAGES (4 TIERS - DIRECT LINKS TO /CONTACT)
          ═══════════════════════════════════════════════════════════════ */}
      <section id="launchkit-packages" className="space-y-8 pt-4 border-t border-theme-border/60 scroll-mt-24">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-theme-primary font-bold">
            Transparent Starting Packages
          </span>
          <h2 className="text-2xl sm:text-4xl font-display font-bold text-theme-text">
            Choose Your Business Launch Package
          </h2>
          <p className="text-theme-muted text-xs sm:text-sm">
            Clear deliverables with zero hidden lock-in fees. All packages include source-code ownership and post-launch support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
          {packages.map((pkg) => (
            <WebliixCard
              key={pkg.id}
              variant="panel"
              className={`p-6 sm:p-7 flex flex-col justify-between space-y-6 border transition-all duration-300 relative ${
                pkg.popular
                  ? 'border-theme-primary shadow-spatial-lg bg-theme-primary/[0.04]'
                  : 'border-theme-border/80 hover:border-theme-primary/60 hover:shadow-spatial'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="px-3 py-1 rounded-full text-[10px] font-mono font-black uppercase tracking-wider bg-theme-primary text-white shadow-xs">
                    ★ Most Popular
                  </span>
                </div>
              )}

              <div className="space-y-5">
                <div className="space-y-2 border-b border-theme-border/60 pb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-theme-muted font-bold">
                      TIER {pkg.number}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-theme-primary/10 text-theme-primary border border-theme-primary/20">
                      {pkg.delivery}
                    </span>
                  </div>

                  <h3 className="text-2xl font-display font-bold text-theme-text">
                    {pkg.name}
                  </h3>

                  <div className="flex items-baseline gap-1.5 pt-1">
                    <span className="text-xs font-mono text-theme-muted">{pkg.priceLabel}</span>
                    <span className="text-3xl font-display font-extrabold text-theme-primary">
                      {pkg.price}
                    </span>
                  </div>

                  <p className="text-xs text-theme-muted leading-relaxed pt-1">
                    {pkg.desc}
                  </p>
                </div>

                {/* Package Sections and Checkmark List */}
                <div className="space-y-4 text-xs">
                  {pkg.sections.map((sec, sIdx) => (
                    <div key={sIdx} className="space-y-2">
                      <span className="font-mono text-[10px] font-bold text-theme-primary uppercase tracking-wider block">
                        {sec.title}
                      </span>
                      <ul className="space-y-1.5">
                        {sec.items.map((item, iIdx) => (
                          <li key={iIdx} className="flex items-start gap-2 text-theme-text/90">
                            <Check className="w-3.5 h-3.5 text-theme-primary shrink-0 mt-0.5" />
                            <span className="text-[11px] leading-snug">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Direct CTA button to /contact (No standalone form) */}
              <div className="pt-4 border-t border-theme-border/60 space-y-2">
                <Link to="/contact" className="block w-full">
                  <WebliixButton
                    variant={pkg.popular ? 'primary' : 'ghost'}
                    size="md"
                    fullWidth
                    icon={ArrowUpRight}
                    className="font-bold justify-center shadow-xs"
                  >
                    {pkg.ctaText}
                  </WebliixButton>
                </Link>
                <div className="text-[10px] font-mono text-theme-muted text-center flex items-center justify-center gap-1">
                  <Clock className="w-3 h-3 text-theme-primary" />
                  <span>{pkg.support}</span>
                </div>
              </div>
            </WebliixCard>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          5-DAY LAUNCH PROCESS TIMELINE
          ═══════════════════════════════════════════════════════════════ */}
      <section className="space-y-6 pt-4 border-t border-theme-border/60">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-theme-primary font-bold">
            Execution Blueprint
          </span>
          <h2 className="text-2xl sm:text-4xl font-display font-bold text-theme-text">
            Our 5-Day Fast Turnaround Process
          </h2>
          <p className="text-theme-muted text-xs sm:text-sm">
            A structured workflow designed for rapid launch without cutting corners on speed, code quality, or SEO.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
          {processRoadmap.map((step, idx) => (
            <WebliixCard
              key={idx}
              variant="panel"
              className="p-4 sm:p-5 space-y-3 border border-theme-border/80 hover:border-theme-primary/60 transition-all duration-300 relative group"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-theme-primary px-2 py-0.5 rounded bg-theme-primary/10">
                  {step.day}
                </span>
                <span className="w-6 h-6 rounded-full bg-theme-card border border-theme-border text-[11px] font-mono font-bold flex items-center justify-center text-theme-muted">
                  {idx + 1}
                </span>
              </div>
              <h3 className="text-sm font-display font-bold text-theme-text group-hover:text-theme-primary transition-colors">
                {step.title}
              </h3>
              <p className="text-[11px] text-theme-muted leading-relaxed">
                {step.desc}
              </p>
            </WebliixCard>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          PACKAGE COMPARISON TABLE MATRIX
          ═══════════════════════════════════════════════════════════════ */}
      <section className="space-y-6 pt-4 border-t border-theme-border/60">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-theme-primary font-bold">
            Detailed Comparison
          </span>
          <h2 className="text-2xl sm:text-4xl font-display font-bold text-theme-text">
            Compare LaunchKit Packages
          </h2>
        </div>

        <div className="theme-rounded-card overflow-hidden border border-theme-border/80 bg-theme-card/60 glass-spatial">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-theme-border/60 bg-theme-primary/5 text-theme-text font-mono">
                  <th className="p-3.5 sm:p-4 font-bold">Feature</th>
                  <th className="p-3.5 sm:p-4 font-bold text-center">01 Essential</th>
                  <th className="p-3.5 sm:p-4 font-bold text-center text-theme-primary">02 Professional</th>
                  <th className="p-3.5 sm:p-4 font-bold text-center">03 Business Pro</th>
                  <th className="p-3.5 sm:p-4 font-bold text-center">04 E-Commerce</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-theme-border/40 font-mono text-[11px]">
                {comparisonTable.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-theme-primary/[0.03] transition-colors">
                    <td className="p-3 sm:p-4 font-sans font-semibold text-theme-text">{row.feature}</td>
                    <td className="p-3 sm:p-4 text-center text-theme-muted">{row.essential}</td>
                    <td className="p-3 sm:p-4 text-center font-bold text-theme-primary bg-theme-primary/[0.04]">{row.professional}</td>
                    <td className="p-3 sm:p-4 text-center text-theme-muted">{row.businessPro}</td>
                    <td className="p-3 sm:p-4 text-center text-theme-muted">{row.ecommerce}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          MODULAR ADD-ONS & SERVICE EXPANSION
          ═══════════════════════════════════════════════════════════════ */}
      <section className="space-y-6 pt-4 border-t border-theme-border/60">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-theme-primary font-bold">
            Modular Flexibility
          </span>
          <h2 className="text-2xl sm:text-4xl font-display font-bold text-theme-text">
            Optional LaunchKit Add-Ons
          </h2>
          <p className="text-theme-muted text-xs sm:text-sm">
            Easily expand your scope with modular additions tailored to your exact growth requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {addonCategories.map((cat, cIdx) => {
            const Icon = cat.icon;
            return (
              <WebliixCard
                key={cIdx}
                variant="panel"
                className="p-5 space-y-3.5 border border-theme-border/80"
              >
                <div className="flex items-center gap-2 pb-2 border-b border-theme-border/40">
                  <div className="p-1.5 rounded-lg bg-theme-primary/10 text-theme-primary">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-display font-bold text-theme-text">
                    {cat.category}
                  </h3>
                </div>

                <ul className="space-y-2 text-xs">
                  {cat.items.map((it, iIdx) => (
                    <li key={iIdx} className="flex items-center justify-between text-[11px] gap-2">
                      <span className="text-theme-text/90 font-medium truncate">{it.name}</span>
                      <span className="font-mono text-theme-primary font-bold shrink-0">{it.price}</span>
                    </li>
                  ))}
                </ul>
              </WebliixCard>
            );
          })}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          FREQUENTLY ASKED QUESTIONS ACCORDION
          ═══════════════════════════════════════════════════════════════ */}
      <section className="space-y-6 pt-4 border-t border-theme-border/60 max-w-4xl mx-auto">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-theme-primary font-bold flex items-center justify-center gap-1">
            <HelpCircle className="w-3.5 h-3.5" /> Frequently Asked Questions
          </span>
          <h2 className="text-2xl sm:text-4xl font-display font-bold text-theme-text">
            Everything You Need to Know
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <WebliixCard key={idx} variant="panel" className="p-4 sm:p-5 border border-theme-border">
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between text-left gap-4 cursor-pointer"
                >
                  <h3 className="text-sm font-display font-bold text-theme-text">{faq.q}</h3>
                  <ChevronDown className={`w-4 h-4 text-theme-primary shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="pt-3 border-t border-theme-border/60 mt-3 text-xs text-theme-muted leading-relaxed"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </WebliixCard>
            );
          })}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          FINAL CONVERSION BANNER (DIRECT LINK TO /CONTACT)
          ═══════════════════════════════════════════════════════════════ */}
      <WebliixCard
        variant="accent"
        accentColor="primary"
        className="p-8 sm:p-12 text-center space-y-5 theme-rounded-card border border-theme-primary/50 shadow-spatial-lg"
      >
        <span className="px-3 py-1 theme-rounded-badge bg-theme-primary/20 text-theme-primary text-xs font-mono font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" /> Ready in 5 to 10 Days
        </span>

        <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-theme-text max-w-2xl mx-auto leading-tight">
          Ready to Launch Your Business Website &amp; Brand?
        </h2>

        <p className="text-xs sm:text-sm text-theme-muted max-w-xl mx-auto leading-relaxed">
          Tell us about your business goals and preferred launch timeline. We will recommend the exact LaunchKit tier that fits your stage with transparent upfront scope.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link to="/contact">
            <WebliixButton variant="primary" size="lg" icon={ArrowUpRight} className="font-bold shadow-xs">
              Start Your LaunchKit Project
            </WebliixButton>
          </Link>
          <a href={waUrl} target="_blank" rel="noopener noreferrer">
            <WebliixButton variant="ghost" size="lg" icon={PhoneCall} className="text-theme-primary">
              Chat on WhatsApp
            </WebliixButton>
          </a>
        </div>
      </WebliixCard>
    </div>
  );
}
