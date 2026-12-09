import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
  Zap,
  Code
} from 'lucide-react';

import { siteConfig } from '../config/siteConfig';
import GlassCard from '../components/spatial/GlassCard';
import WebliixCard from '../components/ui/WebliixCard';
import WebliixIcon from '../components/ui/WebliixIcon';
import WebliixButton from '../components/ui/WebliixButton';
import Breadcrumbs from '../components/ui/Breadcrumbs';

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('All');

  /*
   * Service categories are organized around customer search intent.
   * Existing service IDs and routes remain unchanged.
   */
  const categories = [
    'All',
    'Web Development',
    'E-Commerce',
    'SEO & Local Search',
    'Digital Marketing',
    'Branding & UI/UX',
    'Software & Applications',
    'Maintenance'
  ];

  const filterServiceMap = {
    'Web Development': [
      'website-dev',
      'web-app-development'
    ],

    'E-Commerce': [
      'quick-ecommerce'
    ],

    'SEO & Local Search': [
      'seo-gmb'
    ],

    'Digital Marketing': [
      'paid-advertising',
      'google-ads',
      'meta-ads'
    ],

    'Branding & UI/UX': [
      'brand-launchkit',
      'branding-design',
      'ui-ux-design'
    ],

    'Software & Applications': [
      'mobile-app-development',
      'software-development',
      'saas-development',
      'crm-erp-development'
    ],

    'Maintenance': [
      'website-maintenance'
    ]
  };

  const filteredServices =
    activeCategory === 'All'
      ? siteConfig.services
      : siteConfig.services.filter((service) =>
          filterServiceMap[activeCategory]?.includes(service.id)
        );

  const handleCategoryClick = (category) => {
    setActiveCategory(category);

    setTimeout(() => {
      let targetId = 'services-catalog';

      if (category !== 'All') {
        const firstServiceId = filterServiceMap[category]?.[0];

        if (firstServiceId) {
          targetId = `service-${firstServiceId}`;
        }
      }

      const targetElement =
        document.getElementById(targetId) ||
        document.getElementById('services-catalog');

      if (targetElement) {
        const navOffset = 90;
        const elementPosition =
          targetElement.getBoundingClientRect().top;

        const offsetPosition =
          elementPosition + window.pageYOffset - navOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }, 60);
  };

  return (
    <div className="relative min-h-screen pt-24 sm:pt-28 pb-14 sm:pb-20 px-4 sm:px-6 max-w-7xl mx-auto space-y-12 sm:space-y-16">

      <Helmet>
        <title>Web Design, SEO &amp; Custom Software Services | {siteConfig.brand.name}</title>

        <meta
          name="description"
          content="Explore Webliix digital agency services: custom website development, Shopify eCommerce, Google SEO & GMB, paid ads, UI/UX branding, and enterprise software solutions."
        />

        <meta
          name="keywords"
          content="website development services, ecommerce web design, local SEO company, Google Business Profile services, custom web application development, mobile app development, branding design agency, website maintenance services India"
        />

        <meta name="robots" content="index, follow, max-image-preview:large" />

        <link
          rel="canonical"
          href="https://webliix.com/services"
        />

        <meta property="og:title" content={`Web Design, SEO & Custom Software Services | ${siteConfig.brand.name}`} />
        <meta property="og:description" content="Explore Webliix digital agency services: custom website development, Shopify eCommerce, Google SEO & GMB, paid ads, UI/UX branding, and enterprise software solutions." />
        <meta property="og:url" content="https://webliix.com/services" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://webliix.com/og-image.jpg" />
        <meta property="og:site_name" content="Webliix" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`Web Design, SEO & Custom Software Services | ${siteConfig.brand.name}`} />
        <meta name="twitter:description" content="Explore Webliix digital agency services: custom website development, Shopify eCommerce, Google SEO & GMB, paid ads, UI/UX branding, and enterprise software solutions." />
        <meta name="twitter:image" content="https://webliix.com/og-image.jpg" />

        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ItemList',
            name: 'Webliix Digital Services',
            itemListElement: siteConfig.services
              .filter(service => service.link)
              .map((service, index) => ({
                '@type': 'ListItem',
                position: index + 1,
                name: service.title,
                url: `https://webliix.com${service.link}`
              }))
          })}
        </script>
      </Helmet>

      {/* Breadcrumbs */}
      <Breadcrumbs />

      {/* Hero */}
      <section className="!mt-4 sm:!mt-6 text-center max-w-4xl mx-auto space-y-5">

        <h1 className="text-[28px] sm:text-5xl lg:text-6xl font-display font-extrabold text-theme-text leading-tight">
          Web Design, SEO & Custom Software Development Services
        </h1>

        <p className="text-theme-muted text-[15px] sm:text-lg leading-relaxed">
          Webliix provides website design and development, e-commerce,
          search engine optimization, Google Business Profile services,
          digital marketing, branding, UI/UX design and custom software
          development for businesses, startups and organizations in India and
          international markets.
        </p>

        <p className="text-theme-muted text-sm sm:text-base leading-relaxed max-w-3xl mx-auto">
          Whether you need a new business website, an online store, stronger
          search visibility, paid advertising or a custom digital system,
          choose the service that matches your business goals.
        </p>

      </section>

      {/* Service Benefits */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">

        <WebliixCard
          variant="feature"
          className="p-6 text-center space-y-2.5 flex flex-col items-center"
        >
          <WebliixIcon icon={Zap} variant="badge" size="lg" />

          <h2 className="text-base font-display font-bold text-theme-text">
            Business-Focused Solutions
          </h2>

          <p className="text-xs text-theme-muted leading-relaxed">
            Practical digital solutions planned around your business goals,
            customers, services and online requirements.
          </p>
        </WebliixCard>

        <WebliixCard
          variant="feature"
          className="p-6 text-center space-y-2.5 flex flex-col items-center"
        >
          <WebliixIcon icon={Code} variant="badge" size="lg" />

          <h2 className="text-base font-display font-bold text-theme-text">
            Modern Web Technology
          </h2>

          <p className="text-xs text-theme-muted leading-relaxed">
            Responsive websites and applications built with modern
            development technologies and maintainable technical foundations.
          </p>
        </WebliixCard>

        <WebliixCard
          variant="feature"
          className="p-6 text-center space-y-2.5 flex flex-col items-center"
        >
          <WebliixIcon icon={ShieldCheck} variant="badge" size="lg" />

          <h2 className="text-base font-display font-bold text-theme-text">
            Ongoing Support
          </h2>

          <p className="text-xs text-theme-muted leading-relaxed">
            Ongoing website maintenance, technical support, updates and
            development are available after launch.
          </p>
        </WebliixCard>

      </div>

      {/* Service Categories */}
      <nav
        aria-label="Service categories"
        className="flex items-center justify-center flex-wrap gap-2 pt-2"
      >
        {categories.map((category) => (
          <WebliixButton
            key={category}
            variant="utility"
            size="sm"
            active={activeCategory === category}
            onClick={() => handleCategoryClick(category)}
          >
            {category}
          </WebliixButton>
        ))}
      </nav>

      {/* Main Services Catalog */}
      <section
        id="services-catalog"
        className="space-y-8 pt-4 scroll-mt-24"
      >

        <div className="text-center max-w-3xl mx-auto space-y-3">

          <span className="text-xs font-mono uppercase tracking-widest text-theme-primary font-bold">
            Webliix Services
          </span>

          <h2 className="text-3xl sm:text-4xl font-display font-bold text-theme-text">
            Website, SEO, E-Commerce & Software Services for Businesses
          </h2>

          <p className="text-theme-muted text-sm leading-relaxed">
            Explore business website development, e-commerce development,
            SEO and local search, digital advertising, branding, UI/UX design,
            custom software and ongoing website support. Choose the service
            that matches what your business needs now.
          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {filteredServices.map((service) => (
            <GlassCard
              id={`service-${service.id}`}
              key={service.id}
              className="p-6 sm:p-8 flex flex-col justify-between space-y-6 border border-theme-border/80 hover:border-theme-primary/60 transition-all duration-300 scroll-mt-24"
            >

              <div className="space-y-4">

                <div className="flex items-center justify-between">

                  <div className="p-3 theme-rounded-card bg-theme-primary/10 text-theme-primary border border-theme-primary/20 flex items-center justify-center">
                    <WebliixIcon icon={service.icon} size="xl" />
                  </div>

                  <span className="px-3 py-1 theme-rounded-badge text-xs font-mono font-bold bg-theme-primary/15 text-theme-primary border border-theme-primary/30">
                    {service.tag}
                  </span>

                </div>

                <h3 className="text-2xl font-display font-bold text-theme-text">
                  {service.link ? (
                    <Link to={service.link} className="hover:text-theme-primary transition-colors">
                      {service.title}
                    </Link>
                  ) : (
                    service.title
                  )}
                </h3>

                <p className="text-theme-muted text-xs sm:text-sm leading-relaxed">
                  {service.fullDesc}
                </p>

                <div className="pt-2 space-y-2">

                  <span className="text-xs font-mono font-bold text-theme-primary uppercase tracking-wider block">
                    Included Services
                  </span>

                  <ul className="space-y-2 text-xs text-theme-text">

                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2"
                      >
                        <CheckCircle2 className="w-4 h-4 text-theme-primary shrink-0" />

                        <span className="font-medium">
                          {feature}
                        </span>
                      </li>
                    ))}

                  </ul>

                </div>

              </div>

              <div className="pt-4 border-t border-theme-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">

                <div>
                  <span className="text-[10px] font-mono text-theme-muted block uppercase">
                    Starting Price
                  </span>

                  <span className="text-base font-mono font-extrabold text-theme-primary">
                    {service.startingPrice}
                  </span>
                </div>

                <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">

                  {service.link && (
                    <Link to={service.link} className="w-full sm:w-auto">
                      <WebliixButton
                        variant="ghost"
                        icon={ArrowUpRight}
                        size="sm"
                        className="w-full sm:w-auto justify-center"
                      >
                        Learn More
                      </WebliixButton>
                    </Link>
                  )}

                  <Link to="/contact" className="w-full sm:w-auto">
                    <WebliixButton
                      variant="primary"
                      icon={ArrowUpRight}
                      size="sm"
                      className="w-full sm:w-auto justify-center font-bold"
                    >
                      {service.id === 'brand-launchkit'
                        ? 'Explore LaunchKit'
                        : service.id === 'quick-ecommerce'
                        ? 'Book Store Launch'
                        : service.startingPrice === 'Custom Quote'
                        ? 'Get Free Quote'
                        : 'Book Service'}
                    </WebliixButton>
                  </Link>

                </div>

              </div>

            </GlassCard>
          ))}

        </div>

      </section>

      {/* Service Discovery Content */}
      <section
        id="service-help"
        className="text-center max-w-4xl mx-auto space-y-5 pt-4"
      >

        <span className="text-xs font-mono uppercase tracking-widest text-theme-primary font-bold">
          Find the Right Service
        </span>

        <h2 className="text-2xl sm:text-4xl font-display font-bold text-theme-text">
          Need a Website, SEO, Online Store or Custom Software?
        </h2>

        <p className="text-theme-muted text-sm sm:text-base leading-relaxed">
          Start with the service that matches your immediate requirement.
          Webliix can help with professional business websites, e-commerce
          stores, search engine optimization, Google Business Profile
          optimization, paid advertising, branding, mobile applications,
          SaaS products, CRM and ERP systems, and ongoing website support.
        </p>

        <p className="text-theme-muted text-sm leading-relaxed">
          Not sure which service fits your business? Tell us what you are
          trying to build, improve or sell, and we can discuss the scope,
          technology, timeline and estimated project cost.
        </p>

        <div className="flex justify-center pt-2">

          <Link to="/contact">
            <WebliixButton
              variant="primary"
              icon={ArrowUpRight}
              size="lg"
            >
              Discuss Your Project
            </WebliixButton>
          </Link>

        </div>

      </section>

    </div>
  );
}