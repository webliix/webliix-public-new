import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ExternalLink,
  Sparkles,
  Laptop,
  CheckCircle2,
  ArrowUpRight,
  ArrowRight,
  Zap,
  Globe,
  Award,
  Layers,
  ShoppingBag,
  Compass
} from 'lucide-react';
import WebliixCard from '../components/ui/WebliixCard';
import WebliixButton from '../components/ui/WebliixButton';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { getCloudinarySrcSet } from '../utils/cloudinary';

// Project Images (Cloudinary CDN URLs with automatic format & quality)
const peoriaImg = 'https://res.cloudinary.com/vhth8clt/image/upload/f_auto,q_auto/v1788985054/Peoria-Home-Cleaning-Services-Professional-Residential-Commercial-Cleaners-09-10-2026_01_46_AM.png';
const ramjiEventsImg = 'https://res.cloudinary.com/vhth8clt/image/upload/f_auto,q_auto/v1789332530/Best-Wedding-Planners-Luxury-Caterers-in-Greater-Noida-Ramji-Events-09-14-2026_02_17_AM.png';
const sunsdustImg = 'https://res.cloudinary.com/vhth8clt/image/upload/f_auto,q_auto/v1789080714/sunsdust-website-image.png';
const auraDrishtiImg = 'https://res.cloudinary.com/vhth8clt/image/upload/f_auto,q_auto/v1791558638/Auradrisht-website.png';
const kitchen9Img = 'https://res.cloudinary.com/vhth8clt/image/upload/f_auto,q_auto/v1791558476/Kitchen-9-Village.png';
const sarswatiImg = 'https://res.cloudinary.com/vhth8clt/image/upload/f_auto,q_auto/v1789080786/sarswati.png';

// Client Logos from Cloudinary
const client1 = 'https://res.cloudinary.com/vhth8clt/image/upload/f_auto,q_auto/v1791157273/client1.jpg';
const client2 = 'https://res.cloudinary.com/vhth8clt/image/upload/f_auto,q_auto/v1791157261/client2.png';
const client3 = 'https://res.cloudinary.com/vhth8clt/image/upload/f_auto,q_auto/v1791157266/client3.png';
const client4 = 'https://res.cloudinary.com/vhth8clt/image/upload/f_auto,q_auto/v1791157219/client4.png';
const client5 = 'https://res.cloudinary.com/vhth8clt/image/upload/f_auto,q_auto/v1791157230/client5.jpg';
const client6 = 'https://res.cloudinary.com/vhth8clt/image/upload/f_auto,q_auto/v1791157228/client6.png';
const client7 = 'https://res.cloudinary.com/vhth8clt/image/upload/f_auto,q_auto/v1791157255/client7.png';
const client8 = 'https://res.cloudinary.com/vhth8clt/image/upload/f_auto,q_auto/v1791157217/client8.png';
const auradrishtiLogo = 'https://res.cloudinary.com/vhth8clt/image/upload/f_auto,q_auto/v1791157248/Auradrishti.png';
const sunsdustLogo = 'https://res.cloudinary.com/vhth8clt/image/upload/f_auto,q_auto/v1791157262/sunsdust.png';
const ghomesLogo = 'https://res.cloudinary.com/vhth8clt/image/upload/f_auto,q_auto/v1791157239/ghomes.png';
const kitchen9Logo = 'https://res.cloudinary.com/vhth8clt/image/upload/f_auto,q_auto/v1791157279/kitchen9village.png';
const loanheavenLogo = 'https://res.cloudinary.com/vhth8clt/image/upload/f_auto,q_auto/v1791157247/loanheaven.png';
const connectifyLogo = 'https://res.cloudinary.com/vhth8clt/image/upload/f_auto,q_auto/v1791157237/connectify.png';
const janaushadiLogo = 'https://res.cloudinary.com/vhth8clt/image/upload/f_auto,q_auto/v1791157233/janaushadi.jpg';
const thehubLogo = 'https://res.cloudinary.com/vhth8clt/image/upload/f_auto,q_auto/v1791157260/thehub.png';
const peoriaLogo = 'https://res.cloudinary.com/vhth8clt/image/upload/f_auto,q_auto/v1788985903/peoria.png';

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('all');

  // Primary Portfolio Items with rich internal service and case study links
  const portfolioItems = [
    {
      id: 'peoria',
      category: 'Home Cleaning Service',
      tagType: 'seo',
      title: 'Peoria Home Cleaning Services',
      description: 'A modern, high-converting service booking website engineered for residential and commercial cleaning with local SEO optimization and targeted search ad campaigns.',
      image: peoriaImg,
      link: 'https://peoria-webliix.netlify.app/',
      metrics: 'Online Booking & Local SEO',
      serviceLink: '/seo',
      serviceName: 'Local SEO & Web Dev',
      highlights: ['Instant Booking Engine', 'Local Citations', '4.9/5 Reviews']
    },
    {
      id: 'ramji',
      category: 'Wedding & Luxury Event',
      tagType: 'branding',
      title: 'Ramji Events & Luxury Caterers',
      description: 'A premier event and wedding planning website featuring end-to-end luxury event coordination, bespoke catering menus, decor galleries, and direct booking inquiries.',
      image: ramjiEventsImg,
      link: 'https://ramji-events.netlify.app/',
      metrics: 'Wedding & Luxury Catering',
      serviceLink: '/branding-design',
      serviceName: 'Branding & UI/UX',
      highlights: ['Menu Builder', 'Visual Decor Gallery', 'VIP Inquiry Flow']
    },
    {
      id: 'sunsdust',
      category: 'Industrial Manufacturing',
      tagType: 'web',
      title: 'Sunsdust Commercial Pvt. Ltd.',
      description: 'Manufacturer & Supplier of ESE Lightning Arresters, Surge Protection Devices, GI & Copper Bonded Earth Electrodes. Trusted across 28+ states in India.',
      image: sunsdustImg,
      link: 'https://sunsdust-webliix-2.netlify.app/',
      metrics: 'Trusted Across 28+ States',
      serviceLink: '/website-development',
      serviceName: 'Website Development',
      highlights: ['Product Spec Sheets', 'Pan-India Distribution', 'Mobile Optimized']
    },
    {
      id: 'auradrishti',
      category: 'CCTV & Security Solutions',
      tagType: 'seo',
      title: 'Aura Drishti Surveillance Systems',
      description: 'A professional CCTV camera installation, servicing, and surveillance equipment sales company with custom responsive web design, local SEO, and lead campaigns.',
      image: auraDrishtiImg,
      link: 'https://auradrishti-webliix.netlify.app/',
      metrics: '4.9/5 Rating • 3x GMB Visits',
      serviceLink: '/seo',
      serviceName: 'Local SEO & GMB',
      highlights: ['Local Map Pack Dominance', 'Click-to-WhatsApp', 'Service Estimator']
    },
    {
      id: 'kitchen9',
      category: 'Cloud Kitchen & Food Store',
      tagType: 'ecommerce',
      title: 'Kitchen 9 Village Cloud Kitchen',
      description: 'Authentic Indian vegetarian cuisine crafted with traditional recipes, premium ingredients, and strict hygiene standards. Fast and reliable ordering for Siliguri.',
      image: kitchen9Img,
      link: 'https://kitchen9-webliix.netlify.app',
      metrics: '+180% Direct Orders',
      serviceLink: '/ecommerce-store',
      serviceName: 'E-Commerce Store',
      highlights: ['Direct WhatsApp Orders', 'Dynamic Digital Menu', 'Zero Platform Fees']
    },
    {
      id: 'saraswati',
      category: 'Corporate Portfolio',
      tagType: 'web',
      title: 'Saraswati Enterprises',
      description: 'A complete modern website redesign to enhance user experience, showcase industrial equipment, and deliver lightning-fast loading speeds.',
      image: sarswatiImg,
      link: 'https://latifcodes.github.io/Saraswati-Enterprise/',
      metrics: '100% Mobile Responsive',
      serviceLink: '/website-development',
      serviceName: 'Website Development',
      highlights: ['0.4s Fast Page Load', 'Clean Architecture', 'Lead Capture Form']
    }
  ];

  const categories = [
    { id: 'all', label: 'All Projects', count: portfolioItems.length },
    { id: 'web', label: 'Websites & Apps', count: 2 },
    { id: 'ecommerce', label: 'E-Commerce & Food', count: 1 },
    { id: 'seo', label: 'Local SEO & GMB', count: 2 },
    { id: 'branding', label: 'Branding & UI/UX', count: 1 }
  ];

  const filteredItems = activeCategory === 'all'
    ? portfolioItems
    : portfolioItems.filter(item => item.tagType === activeCategory);

  // Client Logos Array for Branding Marquee
  const clientLogos = [
    peoriaLogo,
    client1,
    client2,
    client3,
    client4,
    client5,
    client6,
    client7,
    client8,
    auradrishtiLogo,
    sunsdustLogo,
    kitchen9Logo,
    thehubLogo
  ];

  // Trusted Partner Showcase Matrix
  const clients = [
    {
      name: 'Peoria Home Cleaning',
      logo: peoriaLogo,
      services: ['Web Development', 'Search Engine Optimization', 'Advertising']
    },
    {
      name: 'Aura Drishti',
      logo: auradrishtiLogo,
      services: ['Advertising', 'Web Development', 'Social Media Management', 'Branding', 'Graphic Design']
    },
    {
      name: 'Sunsdust Commercial pvt. ltd.',
      logo: sunsdustLogo,
      services: ['Advertising', 'Web Development', 'Social Media Management', 'Branding', 'Graphic Design']
    },
    {
      name: 'G Homes Furnishing',
      logo: ghomesLogo,
      services: ['Advertising']
    },
    {
      name: 'Kitchen 9 Village',
      logo: kitchen9Logo,
      services: ['Website Development']
    },
    {
      name: 'Loan Heaven',
      logo: loanheavenLogo,
      services: ['Advertising', 'Website Maintenance']
    },
    {
      name: 'Connectify',
      logo: connectifyLogo,
      services: ['Advertising', 'Website Maintenance', 'Social Media Management', 'Graphic Design']
    },
    {
      name: 'Jan Aushadhi Kendra',
      logo: janaushadiLogo,
      services: ['Advertising']
    },
    {
      name: 'The Hub Solution',
      logo: thehubLogo,
      services: ['Advertising', 'Social Media Management']
    }
  ];

  return (
    <div className="relative min-h-screen pt-24 sm:pt-28 lg:pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16 sm:space-y-20">
      <Helmet>
        <title>Web Design &amp; Development Portfolio | Client Case Studies | Webliix</title>
        <meta
          name="description"
          content="Explore our curated showcase of live business websites, e-commerce storefronts, web applications, and SEO growth case studies built by Webliix digital architects."
        />
        <meta
          name="keywords"
          content="web design portfolio, branding samples, ecommerce site showcase, SEO results, India USA website agency, Webliix client projects"
        />
        <link rel="canonical" href="https://webliix.com/portfolio" />
        <meta property="og:title" content="Our Work | Website, Branding & Marketing Projects | Webliix" />
        <meta property="og:description" content="Explore custom business websites, Shopify stores, and SEO projects delivering verified growth." />
        <meta property="og:url" content="https://webliix.com/portfolio" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://webliix.com/og-image.jpg" />
        <meta property="og:site_name" content="Webliix" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Our Work | Website, Branding & Marketing Projects | Webliix" />
        <meta name="twitter:description" content="Explore custom business websites, Shopify stores, and SEO projects delivering verified growth." />
        <meta name="twitter:image" content="https://webliix.com/og-image.jpg" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "@id": "https://webliix.com/portfolio#webpage",
            "url": "https://webliix.com/portfolio",
            "name": "Webliix Portfolio: Client Websites & Projects",
            "description": "Featured portfolio of custom websites, branding, and local SEO projects built by Webliix.",
            "isPartOf": {
              "@type": "WebSite",
              "@id": "https://webliix.com/#website",
              "url": "https://webliix.com",
              "name": "Webliix"
            },
            "mainEntity": {
              "@type": "ItemList",
              "itemListElement": portfolioItems.map((item, index) => ({
                "@type": "CreativeWork",
                "position": index + 1,
                "name": item.title,
                "description": item.description,
                "genre": item.category,
                "url": item.link
              }))
            }
          })}
        </script>
      </Helmet>

      {/* Dynamic Breadcrumbs */}
      <Breadcrumbs />

      {/* ═══════════════════════════════════════════════════════════════
          REDESIGNED HERO SECTION (Zero Text Gradients, Theme Cohesive)
          ═══════════════════════════════════════════════════════════════ */}
      <div className="relative text-center max-w-3xl mx-auto space-y-4 pt-2">
        <h1 className="text-[28px] sm:text-5xl lg:text-6xl font-display font-extrabold text-theme-text leading-[1.15] tracking-tight">
          Selected Client Work &amp; <span className="text-theme-primary">Digital Case Studies</span>
        </h1>
        <p className="text-theme-muted text-[15px] sm:text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
          Explore high-converting business websites, custom software, and Shopify e-commerce platforms engineered by{' '}
          <span className="font-bold text-theme-primary">Webliix</span> to turn visitors into paying customers.
        </p>

        {/* Quick Capabilities Highlights Bar */}
        <div className="pt-2 flex flex-wrap justify-center items-center gap-3 sm:gap-6 text-xs font-mono text-theme-muted">
          <span className="flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-theme-primary" />
            <span>95+ PageSpeed Scores</span>
          </span>
          <span className="text-theme-border hidden sm:inline">•</span>
          <span className="flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-theme-primary" />
            <span>100% Code Ownership</span>
          </span>
          <span className="text-theme-border hidden sm:inline">•</span>
          <span className="flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-theme-primary" />
            <span>120+ Brands Delivered</span>
          </span>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════
          INTERACTIVE CATEGORY FILTER TABS
          ═══════════════════════════════════════════════════════════════ */}
      <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
        {categories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-semibold transition-all duration-200 cursor-pointer flex items-center gap-1.5 ${
                isActive
                  ? 'bg-theme-primary text-white shadow-xs font-bold scale-[1.02]'
                  : 'bg-theme-card/70 text-theme-muted hover:text-theme-text hover:bg-theme-card border border-theme-border/60'
              }`}
            >
              <span>{cat.label}</span>
              <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${isActive ? 'bg-white/20 text-white' : 'bg-theme-primary/10 text-theme-primary'}`}>
                {cat.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* ═══════════════════════════════════════════════════════════════
          PORTFOLIO WEBSITE PROJECTS GRID (Modern Spatial Layout)
          ═══════════════════════════════════════════════════════════════ */}
      <section className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
              >
                <WebliixCard
                  variant="panel"
                  className="p-5 sm:p-6 space-y-5 flex flex-col justify-between h-full group border border-theme-border/80 hover:border-theme-primary/60 transition-all duration-300 hover:shadow-spatial"
                >
                  <div className="space-y-4">
                    {/* Modern Browser Chrome Frame */}
                    <div className="theme-rounded-card overflow-hidden border border-theme-border/80 bg-theme-bg/60 shadow-inner">
                      {/* Browser Window Titlebar */}
                      <div className="px-3.5 py-2 border-b border-theme-border/60 flex items-center justify-between text-xs font-mono text-theme-muted bg-theme-card/60">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block" />
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block" />
                        </div>
                        <span className="text-[11px] font-mono text-theme-primary font-semibold truncate max-w-[180px] sm:max-w-[260px]">
                          {item.link.replace('https://', '')}
                        </span>
                        <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-bold font-mono">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          LIVE
                        </span>
                      </div>

                      {/* Clean Image Container with Smooth Zoom on Hover */}
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block aspect-[16/9] sm:aspect-[2/1] max-h-56 sm:max-h-64 w-full overflow-hidden relative bg-theme-bg"
                        aria-label={`Open live preview of ${item.title}`}
                      >
                        <img
                          src={item.image}
                          srcSet={getCloudinarySrcSet(item.image, [480, 768, 1024, 1440])}
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px"
                          alt={`${item.title} - Website Case Study by Webliix`}
                          width="800"
                          height="450"
                          loading={index < 2 ? undefined : "lazy"}
                          fetchPriority={index < 2 ? "high" : undefined}
                          decoding="async"
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        />
                      </a>
                    </div>

                    {/* Content Details */}
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-theme-primary/10 text-theme-primary border border-theme-primary/20">
                          {item.category}
                        </span>
                        <span className="text-[11px] font-mono font-bold text-emerald-400">
                          {item.metrics}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-display font-bold text-theme-text group-hover:text-theme-primary transition-colors">
                        <a href={item.link} target="_blank" rel="noopener noreferrer" className="hover:underline">
                          {item.title}
                        </a>
                      </h3>

                      <p className="text-theme-muted text-xs sm:text-sm leading-relaxed">
                        {item.description}
                      </p>

                      {/* Key Highlights Pill Strip */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {item.highlights.map((hl, hIdx) => (
                          <span
                            key={hIdx}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono bg-theme-bg/60 border border-theme-border/60 text-theme-muted"
                          >
                            <CheckCircle2 className="w-2.5 h-2.5 text-theme-primary shrink-0" />
                            <span>{hl}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Action Bar with Preserved Links */}
                  <div className="pt-4 border-t border-theme-border/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-1.5 text-xs font-mono">
                      <span className="text-theme-muted">Service:</span>
                      <Link
                        to={item.serviceLink}
                        className="text-theme-primary font-semibold hover:underline flex items-center gap-1 group/link"
                      >
                        <span>{item.serviceName}</span>
                        <ArrowRight className="w-3 h-3 group-hover/link:translate-x-0.5 transition-transform" />
                      </Link>
                    </div>

                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto"
                    >
                      <WebliixButton variant="primary" icon={ExternalLink} size="sm" className="w-full sm:w-auto font-bold shadow-xs">
                        Live Preview
                      </WebliixButton>
                    </a>
                  </div>
                </WebliixCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          OUR BRANDING WORK (Clean Endless Marquee)
          ═══════════════════════════════════════════════════════════════ */}
      <section className="space-y-6 pt-4 border-t border-theme-border/60">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-theme-primary font-bold">
            Brand Identities
          </span>
          <h2 className="text-2xl sm:text-4xl font-display font-bold text-theme-text">
            Our Branding Work
          </h2>
          <p className="text-theme-muted text-xs sm:text-sm">
            Trusted by companies across India, USA, Canada, and Germany to craft memorable brand identities.
          </p>
        </div>

        {/* Looping Marquee */}
        <div className="relative w-full overflow-hidden py-2">
          <div className="flex w-max animate-scroll-slow items-center gap-4 sm:gap-6 px-4">
            {[...clientLogos, ...clientLogos].map((logo, index) => (
              <WebliixCard
                key={index}
                variant="panel"
                className="w-32 h-32 sm:w-40 sm:h-40 aspect-square shrink-0 p-3 bg-white border border-gray-200/80 shadow-sm theme-rounded-card flex items-center justify-center group hover:border-theme-primary/60 transition-all duration-300"
              >
                <img
                  src={logo}
                  alt={`Branding Logo ${index + 1}`}
                  width="112"
                  height="112"
                  loading="lazy"
                  decoding="async"
                  className="h-20 sm:h-24 max-h-[85%] max-w-[85%] object-contain mx-auto group-hover:scale-105 transition-transform duration-300"
                />
              </WebliixCard>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          CLIENT ECOSYSTEM & TRUSTED PARTNERS MATRIX
          ═══════════════════════════════════════════════════════════════ */}
      <section className="space-y-6 pt-4 border-t border-theme-border/60">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-theme-primary font-bold">
            Client Ecosystem
          </span>
          <h2 className="text-2xl sm:text-4xl font-display font-bold text-theme-text">
            Our Trusted Partners
          </h2>
          <p className="text-theme-muted text-xs sm:text-sm">
            Empowering growth through strategic web development, UI/UX, and search marketing with <span className="font-bold text-theme-primary">Webliix</span>.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {clients.map((client) => (
            <WebliixCard
              key={client.name}
              variant="panel"
              className="p-4 sm:p-5 space-y-3.5 border border-theme-border/80 hover:border-theme-primary/50 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-3">
                {/* Logo Container */}
                <div className="theme-rounded-card overflow-hidden border border-theme-border/60 bg-white p-2.5 shadow-xs flex items-center justify-center">
                  <div className="aspect-[16/9] sm:aspect-video w-full flex items-center justify-center relative">
                    <img
                      src={client.logo}
                      alt={`${client.name} logo`}
                      width="240"
                      height="120"
                      loading="lazy"
                      decoding="async"
                      className="h-24 sm:h-28 max-h-[92%] max-w-[92%] object-contain mx-auto group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </div>

                <h3 className="text-sm font-display font-bold text-center text-theme-text line-clamp-1">
                  {client.name}
                </h3>
              </div>

              <div className="flex flex-wrap justify-center gap-1.5 pt-2 border-t border-theme-border/40">
                {client.services.map((service, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-theme-primary/10 text-[10px] font-mono text-theme-primary border border-theme-primary/20 text-center"
                  >
                    <CheckCircle2 className="w-2.5 h-2.5 shrink-0" />
                    <span>{service}</span>
                  </span>
                ))}
              </div>
            </WebliixCard>
          ))}
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          FINAL CONVERSION BANNER (Links to /contact)
          ═══════════════════════════════════════════════════════════════ */}
      <WebliixCard
        variant="accent"
        accentColor="primary"
        className="p-8 sm:p-12 text-center space-y-5 theme-rounded-card border border-theme-primary/50 shadow-spatial-lg"
      >
        <span className="px-3 py-1 theme-rounded-badge bg-theme-primary/20 text-theme-primary text-xs font-mono font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" /> Stand Out From the Crowd
        </span>

        <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-theme-text max-w-2xl mx-auto leading-tight">
          Ready to Build a High-Converting Website or App for Your Brand?
        </h2>

        <p className="text-xs sm:text-sm text-theme-muted max-w-xl mx-auto leading-relaxed">
          We engineer custom platforms with live previews, 95+ PageSpeed scores, 100% source-code ownership, and transparent pricing.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link to="/contact">
            <WebliixButton variant="primary" size="lg" icon={ArrowUpRight}>
              Start Your Project
            </WebliixButton>
          </Link>
          <Link to="/services">
            <WebliixButton variant="ghost" size="lg" icon={ArrowRight} className="text-theme-primary">
              Explore Services
            </WebliixButton>
          </Link>
        </div>
      </WebliixCard>
    </div>
  );
}
