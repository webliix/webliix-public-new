import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Printer, List, ShieldCheck, FileText } from 'lucide-react';
import WebliixCard from '../ui/WebliixCard';
import WebliixButton from '../ui/WebliixButton';
import WebliixIcon from '../ui/WebliixIcon';
import Breadcrumbs from '../ui/Breadcrumbs';
import { siteConfig } from '../../config/siteConfig';

export default function LegalLayout({
  title,
  subtitle,
  categoryTag = 'Legal & Compliance',
  lastUpdated = 'May 2, 2026',
  seoTitle,
  seoDescription,
  canonicalPath,
  tableOfContents = [],
  showAcceptPortalTerms = false,
  children
}) {
  const [activeSection, setActiveSection] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(() => {
    try {
      return localStorage.getItem('webliix_client_terms_accepted') === 'true';
    } catch {
      return false;
    }
  });

  const handlePrint = () => {
    window.print();
  };

  const handleAcceptTermsAndProceed = () => {
    try {
      localStorage.setItem('webliix_client_terms_accepted', 'true');
      localStorage.setItem('webliix_client_terms_accepted_at', new Date().toISOString());
    } catch (e) {
      console.error(e);
    }
    setAcceptedTerms(true);
    // Redirect to Client Portal
    const clientPortalUrl = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1'
      ? 'http://localhost:5174/login'
      : 'https://login.webliix.com';
    window.location.href = clientPortalUrl;
  };

  const scrollToSection = (id) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -100;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen pt-24 sm:pt-28 pb-14 sm:pb-20 px-4 sm:px-6 max-w-7xl mx-auto space-y-8 sm:space-y-10">
      <Helmet>
        <title>{seoTitle || `${title} | ${siteConfig.brand.name}`}</title>
        <meta name="description" content={seoDescription || subtitle} />
        <link rel="canonical" href={`https://webliix.com${canonicalPath}`} />
        <meta property="og:title" content={seoTitle || `${title} | ${siteConfig.brand.name}`} />
        <meta property="og:description" content={seoDescription || subtitle} />
        <meta property="og:url" content={`https://webliix.com${canonicalPath}`} />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://webliix.com/og-image.jpg" />
        <meta property="og:site_name" content="Webliix" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={seoTitle || `${title} | ${siteConfig.brand.name}`} />
        <meta name="twitter:description" content={seoDescription || subtitle} />
        <meta name="twitter:image" content="https://webliix.com/og-image.jpg" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "name": seoTitle || `${title} | ${siteConfig.brand.name}`,
            "description": seoDescription || subtitle,
            "url": `https://webliix.com${canonicalPath}`,
            "publisher": {
              "@type": "Organization",
              "name": "Webliix",
              "url": "https://webliix.com"
            }
          })}
        </script>
      </Helmet>

      {/* Dynamic Breadcrumb Navigation */}
      <Breadcrumbs />

      {/* Header Banner */}
      <div className="!mt-4 sm:!mt-6 text-center max-w-3xl mx-auto space-y-4">
        <span className="px-3.5 py-1.5 theme-rounded-badge glass-spatial border border-theme-primary/40 text-xs font-mono text-theme-primary font-semibold uppercase tracking-widest inline-flex items-center gap-1.5">
          <WebliixIcon icon={ShieldCheck} variant="inline" size="xs" color="primary" />
          {categoryTag} • Last Updated: {lastUpdated}
        </span>
        <h1 className="text-[28px] sm:text-4xl lg:text-5xl font-display font-extrabold text-theme-text leading-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-theme-muted text-sm sm:text-base leading-relaxed">
            {subtitle}
          </p>
        )}

        {/* Action Controls */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2 print:hidden">
          {showAcceptPortalTerms && (
            <WebliixButton
              variant="primary"
              size="sm"
              iconLeft={ShieldCheck}
              onClick={handleAcceptTermsAndProceed}
              className="font-bold shadow-md hover:scale-[1.02] transition-transform"
            >
              {acceptedTerms ? 'Terms Accepted • Open Client Portal' : 'Accept Terms to Use Client Portal'}
            </WebliixButton>
          )}

          <WebliixButton
            variant="ghost"
            size="sm"
            iconLeft={Printer}
            onClick={handlePrint}
          >
            Print / Save PDF
          </WebliixButton>

          {canonicalPath !== '/business-information' && (
            <Link to="/business-information">
              <WebliixButton
                variant="ghost"
                size="sm"
                iconLeft={FileText}
              >
                Business Information
              </WebliixButton>
            </Link>
          )}
        </div>
      </div>

      {/* Grid: Table of Contents + Content Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Table of Contents (Sticky on Desktop) */}
        {tableOfContents.length > 0 && (
          <aside className="lg:col-span-4 lg:sticky lg:top-28 print:hidden space-y-4">
            <WebliixCard variant="panel" className="p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-theme-border/60 pb-2.5">
                <span className="text-xs font-mono font-bold text-theme-primary uppercase tracking-wider flex items-center gap-1.5">
                  <WebliixIcon icon={List} variant="inline" size="xs" color="primary" /> Table of Contents
                </span>
                <span className="text-[10px] font-mono text-theme-muted">{tableOfContents.length} Sections</span>
              </div>
              
              <nav aria-label="Table of Contents Links" className="space-y-1 max-h-[60vh] overflow-y-auto pr-1 text-xs">
                {tableOfContents.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`w-full text-left px-3 py-2 rounded-xl transition-all font-mono text-xs flex items-center justify-between group ${
                      activeSection === item.id
                        ? 'bg-theme-primary/20 text-theme-primary font-bold border border-theme-primary/30'
                        : 'text-theme-muted hover:text-theme-text hover:bg-theme-border/20'
                    }`}
                  >
                    <span className="truncate pr-2">{item.title}</span>
                  </button>
                ))}
              </nav>
            </WebliixCard>
          </aside>
        )}

        {/* Main Content Area */}
        <main className={`${tableOfContents.length > 0 ? 'lg:col-span-8' : 'lg:col-span-12'}`}>
          <WebliixCard variant="standard" className="p-6 sm:p-10 space-y-8 text-theme-text leading-relaxed font-sans shadow-spatial-lg">
            {children}
          </WebliixCard>
        </main>
      </div>
    </div>
  );
}
