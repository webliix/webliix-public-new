import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Rocket,
  Globe,
  ExternalLink
} from 'lucide-react';
import { currentSpotlight } from '../config/spotlightConfig';
import { optimizeCloudinaryUrl } from '../utils/cloudinary';

export default function WebliixSpotlight({ spotlight = currentSpotlight }) {
  if (!spotlight || spotlight.active === false) {
    return null;
  }

  const isPrimaryExternal = spotlight.primaryCtaUrl?.startsWith('http');
  const isSecondaryExternal = spotlight.secondaryCtaUrl?.startsWith('http');

  return (
    <section
      aria-label="Webliix Spotlight"
      className="relative z-20 w-full overflow-hidden border-y border-[#C9E6B4]/25 py-8 sm:py-12 lg:py-14"
      style={{
        backgroundColor: '#172A21',
        color: '#F4F1E8'
      }}
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
        {/* Header Metadata Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#C9E6B4]/20">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C9E6B4] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C9E6B4]" />
            </span>
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#C9E6B4]">
              {spotlight.eyebrow || 'PROPRIETARY SAAS PRODUCT'}
            </span>
            <span className="hidden sm:inline-block text-[#C9E6B4]/40">•</span>
            <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-[#C9E6B4]/15 text-[#C9E6B4] border border-[#C9E6B4]/30">
              <Rocket className="w-3 h-3 text-[#C9E6B4]" />
              <span>{spotlight.badgeText || 'Restaurant Platform'}</span>
            </span>
          </div>
        </div>

        {/* Main 2-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Left Column: Smaller Responsive Logo, Headline, Description & CTAs */}
          <div className="lg:col-span-7 space-y-4 text-left">
            {spotlight.logoUrl && (
              <div className="w-full max-w-full overflow-hidden flex items-center pt-0.5 pb-1">
                <a
                  href={spotlight.primaryCtaUrl || 'https://veytable.webliix.com'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block max-w-full focus:outline-hidden hover:opacity-90 transition-opacity"
                  title={spotlight.logoAlt || 'Veytable'}
                >
                  <img
                    src={optimizeCloudinaryUrl(spotlight.logoUrl, { width: 400 })}
                    alt={spotlight.logoAlt || 'Veytable'}
                    width="400"
                    height="267"
                    className="h-8 sm:h-10 md:h-11 w-auto max-w-[200px] object-contain object-left drop-shadow-md"
                    loading="lazy"
                    decoding="async"
                  />
                </a>
              </div>
            )}

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-display font-extrabold text-[#F4F1E8] leading-[1.2] tracking-tight">
              {spotlight.title}
            </h2>

            <p className="text-xs sm:text-sm text-[#E1EAD9]/85 leading-relaxed max-w-xl">
              {spotlight.description}
            </p>

            {/* Action Buttons styled in Webliix Button System with Veytable Colors */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {spotlight.primaryCtaUrl && (
                isPrimaryExternal ? (
                  <a
                    href={spotlight.primaryCtaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block"
                  >
                    <button
                      type="button"
                      className="theme-rounded-btn group relative overflow-hidden inline-flex items-center justify-center font-display font-bold tracking-wide select-none whitespace-nowrap cursor-pointer touch-manipulation will-change-transform transition-all duration-200 ease-out min-h-[42px] sm:min-h-11 px-5 py-2.5 text-xs sm:text-sm bg-[#C9E6B4] text-[#172A21] border border-[#C9E6B4] hover:brightness-105 active:scale-[0.985] shadow-xs hover:shadow-sm"
                    >
                      <span className="relative z-10 inline-flex items-center justify-center gap-2">
                        <span>{spotlight.primaryCtaText || 'Explore Veytable'}</span>
                        <ExternalLink className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 text-[#172A21]" />
                      </span>
                    </button>
                  </a>
                ) : (
                  <Link
                    to={spotlight.primaryCtaUrl}
                    className="inline-block"
                  >
                    <button
                      type="button"
                      className="theme-rounded-btn group relative overflow-hidden inline-flex items-center justify-center font-display font-bold tracking-wide select-none whitespace-nowrap cursor-pointer touch-manipulation will-change-transform transition-all duration-200 ease-out min-h-[42px] sm:min-h-11 px-5 py-2.5 text-xs sm:text-sm bg-[#C9E6B4] text-[#172A21] border border-[#C9E6B4] hover:brightness-105 active:scale-[0.985] shadow-xs hover:shadow-sm"
                    >
                      <span className="relative z-10 inline-flex items-center justify-center gap-2">
                        <span>{spotlight.primaryCtaText || 'Explore Veytable'}</span>
                        <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 text-[#172A21]" />
                      </span>
                    </button>
                  </Link>
                )
              )}

              {spotlight.secondaryCtaUrl && (
                isSecondaryExternal ? (
                  <a
                    href={spotlight.secondaryCtaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block"
                  >
                    <button
                      type="button"
                      className="theme-rounded-btn group relative overflow-hidden inline-flex items-center justify-center font-display font-semibold tracking-wide select-none whitespace-nowrap cursor-pointer touch-manipulation will-change-transform transition-all duration-200 ease-out min-h-[42px] sm:min-h-11 px-5 py-2.5 text-xs sm:text-sm bg-transparent text-[#F4F1E8] border border-[#C9E6B4]/40 hover:border-[#C9E6B4] active:scale-[0.985]"
                    >
                      {/* Webliix signature slide-fill hover effect */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 origin-left bg-[#C9E6B4] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] rounded-[inherit]"
                        style={{ transformOrigin: 'left center' }}
                      />
                      <span className="relative z-10 inline-flex items-center justify-center gap-2 transition-colors duration-200 group-hover:text-[#172A21]">
                        <span>{spotlight.secondaryCtaText || 'View Product Details'}</span>
                        <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </span>
                    </button>
                  </a>
                ) : (
                  <Link
                    to={spotlight.secondaryCtaUrl}
                    className="inline-block"
                  >
                    <button
                      type="button"
                      className="theme-rounded-btn group relative overflow-hidden inline-flex items-center justify-center font-display font-semibold tracking-wide select-none whitespace-nowrap cursor-pointer touch-manipulation will-change-transform transition-all duration-200 ease-out min-h-[42px] sm:min-h-11 px-5 py-2.5 text-xs sm:text-sm bg-transparent text-[#F4F1E8] border border-[#C9E6B4]/40 hover:border-[#C9E6B4] active:scale-[0.985]"
                    >
                      {/* Webliix signature slide-fill hover effect */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 origin-left bg-[#C9E6B4] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] rounded-[inherit]"
                        style={{ transformOrigin: 'left center' }}
                      />
                      <span className="relative z-10 inline-flex items-center justify-center gap-2 transition-colors duration-200 group-hover:text-[#172A21]">
                        <span>{spotlight.secondaryCtaText || 'View Product Details'}</span>
                        <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </span>
                    </button>
                  </Link>
                )
              )}
            </div>
          </div>

          {/* Right Column: Clean Supporting Highlights Area */}
          <div className="lg:col-span-5">
            <div
              className="p-5 sm:p-6 rounded-2xl border border-[#C9E6B4]/20 space-y-3.5 shadow-md transition-colors duration-300"
              style={{
                backgroundColor: '#20281F'
              }}
            >
              <div className="flex items-center justify-between pb-2 border-b border-[#C9E6B4]/15">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-[#C9E6B4]/15 text-[#C9E6B4] border border-[#C9E6B4]/30">
                    <Sparkles className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#F4F1E8]">
                    Key Highlights
                  </span>
                </div>
              </div>

              {spotlight.highlights && spotlight.highlights.length > 0 ? (
                <ul className="space-y-3 text-xs">
                  {spotlight.highlights.map((item, idx) => {
                    if (typeof item === 'object' && item !== null && item.title) {
                      return (
                        <li key={idx} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#C9E6B4] shrink-0 mt-0.5" />
                          <div className="leading-snug">
                            <span className="font-semibold text-[#F4F1E8]">{item.title}</span>
                            {item.desc && (
                              <p className="text-[11px] text-[#E1EAD9]/80 mt-0.5 leading-relaxed">
                                {item.desc}
                              </p>
                            )}
                          </div>
                        </li>
                      );
                    }
                    return (
                      <li key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#C9E6B4] shrink-0 mt-0.5" />
                        <span className="leading-snug text-[#E1EAD9]">{item}</span>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="text-xs text-[#E1EAD9]/80 leading-relaxed">
                  Designed and built with modern frameworks, transparent pricing, and zero technical hassle.
                </div>
              )}

              <div className="pt-2.5 border-t border-[#C9E6B4]/15 flex items-center justify-between text-[11px] font-mono text-[#E1EAD9]/70">
                <span className="flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5 text-[#C9E6B4]" />
                  <span>veytable.webliix.com</span>
                </span>
                {isPrimaryExternal ? (
                  <a
                    href={spotlight.primaryCtaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#C9E6B4] hover:underline font-bold flex items-center gap-0.5"
                  >
                    <span>Explore</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                ) : (
                  <Link
                    to={spotlight.primaryCtaUrl || '/products'}
                    className="text-[#C9E6B4] hover:underline font-bold flex items-center gap-0.5"
                  >
                    <span>Explore</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
