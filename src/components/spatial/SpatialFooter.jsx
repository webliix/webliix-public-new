import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Award, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '../../config/siteConfig';
import { businessConfig } from '../../config/businessConfig';
import { useTheme } from '../../context/ThemeContext';
import { WebliixInput, netlifyEncode } from '../ui/WebliixInput';
import WebliixButton from '../ui/WebliixButton';

import { resolveUrl } from '../../config/apiConfig';

export default function SpatialFooter() {
  const { currentTheme } = useTheme();
  const [subscribeEmail, setSubscribeEmail] = useState('');
  const [subscribing, setSubscribing] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [subscribeHoneypot, setSubscribeHoneypot] = useState('');
  const [footerLoadedAt] = useState(() => Date.now());

  const handleFooterSubscribe = async (e) => {
    e.preventDefault();
    if (!subscribeEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(subscribeEmail)) return;
    setSubscribing(true);
    try {
      const endpoint = resolveUrl('/api/v1/public/newsletter/subscribe');
      await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          email: subscribeEmail,
          name: 'Footer Subscriber',
          sourcePage: window.location.pathname || '/',
          honeypot: subscribeHoneypot,
          submissionTimestamp: footerLoadedAt,
        }),
      });

      // Also trigger static form fallback for Netlify if running static build
      await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: netlifyEncode({
          'form-name': 'newsletter-subscribe',
          email: subscribeEmail,
          interest: 'general',
          name: 'Footer Subscriber',
          agree: 'true',
        }),
      }).catch(() => {});
    } catch { /* ignore error in UI transition */ }
    setSubscribed(true);
    setSubscribing(false);
  };

  const logoSrc = currentTheme.isDark === false
    ? siteConfig.brand.logoLight
    : siteConfig.brand.logoDark;
  const isTightLogoSvg = typeof logoSrc === 'string' && logoSrc.endsWith('.svg');


  const socialLinks = [
    {
      name: 'LinkedIn',
      href: siteConfig.brand.socials.linkedin,
      svg: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
        </svg>
      )
    },
    {
      name: 'Instagram',
      href: siteConfig.brand.socials.instagram,
      svg: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      )
    },
    {
      name: 'Facebook',
      href: siteConfig.brand.socials.facebook,
      svg: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
        </svg>
      )
    },
  ];

  return (
    <footer className="relative z-10 webliix-footer-surface mt-0 pt-10 sm:pt-16 pb-10 sm:pb-12 px-4 sm:px-6">
      {/* Hidden Netlify detection form */}
      <form name="newsletter-subscribe" data-netlify="true" netlify-honeypot="bot-field" hidden>
        <input type="email" name="email" />
        <input type="text" name="name" />
        <input type="text" name="interest" />
        <input type="checkbox" name="agree" />
      </form>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        
        {/* Brand Overview, Social Handles & Subscribe Input */}
        <div className="lg:col-span-2 space-y-4">
          <Link to="/" className="inline-flex flex-col items-start group gap-2 pt-0.5 pb-1">
            <img
              src={logoSrc}
              alt={siteConfig.brand.name}
              width={isTightLogoSvg ? 101 : 300}
              height={isTightLogoSvg ? 26 : 86}
              loading="lazy"
              decoding="async"
              className={`w-auto object-contain transition-transform group-hover:scale-105 ${
                isTightLogoSvg
                  ? 'h-[22px] sm:h-[24px] lg:h-[26px]'
                  : 'h-16 sm:h-[78px] lg:h-[86px]'
              }`}
            />
            <span className="block font-mono text-[11px] sm:text-xs font-bold text-theme-primary tracking-wide">
              {siteConfig.brand.tagline}
            </span>
          </Link>
          <p className="text-theme-muted text-xs sm:text-sm max-w-sm leading-relaxed">
            WEBLIIX is your trusted digital technology partner for custom web engineering, local SEO engines, branding, and software development.
          </p>

          {/* Contact & Support Email Details */}
          <div className="space-y-1.5 text-xs">
            <div className="flex items-center gap-2 text-theme-muted">
              <Mail className="w-3.5 h-3.5 text-theme-primary shrink-0" />
              <span>Customer Support:</span>
              <a
                href="mailto:support@webliix.com"
                className="text-theme-text font-mono font-medium hover:text-theme-primary transition"
              >
                support@webliix.com
              </a>
            </div>
            <div className="flex items-center gap-2 text-theme-muted">
              <Mail className="w-3.5 h-3.5 text-theme-primary shrink-0" />
              <span>Inquiries:</span>
              <a
                href={`mailto:${siteConfig.brand.contactEmail}`}
                className="text-theme-text font-mono font-medium hover:text-theme-primary transition"
              >
                {siteConfig.brand.contactEmail}
              </a>
            </div>
          </div>

          {/* Udyam MSME Compliance Badge */}
          <Link to="/business-information" className="inline-flex items-center gap-2 px-3 py-1.5 theme-rounded-btn bg-theme-primary/15 text-theme-primary border border-theme-primary/30 text-xs font-mono font-semibold hover:bg-theme-primary hover:text-white transition">
            <Award className="w-4 h-4 shrink-0" />
            <span>Udyam Reg. No. {businessConfig.udyamNumber}</span>
          </Link>

          {/* Social Media Handles */}
          <div className="pt-1">
            <span className="text-xs font-mono font-semibold text-theme-primary uppercase tracking-wider block mb-2">
              Connect With Us
            </span>
            <div className="flex items-center gap-2">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="p-2.5 theme-rounded-btn glass-spatial border border-theme-border/80 hover:border-theme-primary hover:text-theme-primary text-theme-muted transition group"
                >
                  <span className="group-hover:scale-110 transition-transform block">
                    {social.svg}
                  </span>
                </a>
              ))}
            </div>
          </div>


          {/* Compact Subscribe Input & Button */}
          <div className="pt-2 max-w-sm">
            {subscribed ? (
              <div className="flex items-center gap-2 py-2 px-3 theme-rounded-btn bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                <span>Thank you for subscribing!</span>
              </div>

            ) : (
              <form
                name="newsletter-subscribe"
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                onSubmit={handleFooterSubscribe}
                className="flex items-center gap-2"
              >
                <input type="hidden" name="form-name" value="newsletter-subscribe" />
                <input
                  type="text"
                  name="website_url"
                  tabIndex={-1}
                  autoComplete="new-password"
                  aria-hidden="true"
                  value={subscribeHoneypot}
                  onChange={(e) => setSubscribeHoneypot(e.target.value)}
                  style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', opacity: 0 }}
                />
                <input type="hidden" name="interest" value="general" />
                <input type="hidden" name="name" value="Footer Subscriber" />
                <input type="hidden" name="agree" value="true" />

                <div className="relative w-full">
                  <WebliixInput
                    type="email"
                    name="email"
                    required
                    value={subscribeEmail}
                    onChange={(e) => setSubscribeEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full text-xs py-2.5 px-3"
                  />
                </div>
                <WebliixButton
                  type="submit"
                  variant="primary"
                  size="sm"
                  loading={subscribing}
                  disabled={subscribing}
                  className="shrink-0 min-h-[44px]"
                >
                  Subscribe
                </WebliixButton>
              </form>
            )}
          </div>
        </div>


        {/* Core Solutions Links */}
        <div className="space-y-3">
          <h3 className="text-sm font-display font-bold text-theme-text uppercase tracking-wider">
            Solutions
          </h3>
          <ul className="space-y-2 text-xs text-theme-muted">
            <li>
              <Link to="/products" className="hover:text-theme-primary transition-colors flex items-center gap-1 group">
                <span className="group-hover:translate-x-1 transition-transform font-semibold" style={{ color: 'var(--color-success, #34d399)' }}>Veytable Restaurant Platform</span>
              </Link>
            </li>
            <li>
              <Link to="/launch-kit" className="hover:text-theme-primary transition-colors flex items-center gap-1 group">
                <span className="group-hover:translate-x-1 transition-transform">Webliix LaunchKit</span>
              </Link>
            </li>
            <li>
              <Link to="/paid-advertising" className="hover:text-theme-primary transition-colors flex items-center gap-1 group">
                <span className="group-hover:translate-x-1 transition-transform">Paid Advertising Overview</span>
              </Link>
            </li>
            <li>
              <Link to="/google-ads" className="hover:text-theme-primary transition-colors flex items-center gap-1 group">
                <span className="group-hover:translate-x-1 transition-transform">Google Ads Management</span>
              </Link>
            </li>
            <li>
              <Link to="/meta-ads" className="hover:text-theme-primary transition-colors flex items-center gap-1 group">
                <span className="group-hover:translate-x-1 transition-transform">Meta (FB &amp; IG) Ads</span>
              </Link>
            </li>
            <li>
              <Link to="/website-development" className="hover:text-theme-primary transition-colors flex items-center gap-1 group">
                <span className="group-hover:translate-x-1 transition-transform">Website Development</span>
              </Link>
            </li>
            <li>
              <Link to="/ecommerce-store" className="hover:text-theme-primary transition-colors flex items-center gap-1 group">
                <span className="group-hover:translate-x-1 transition-transform">E-Commerce Store Launch</span>
              </Link>
            </li>
            <li>
              <Link to="/web-app-development" className="hover:text-theme-primary transition-colors flex items-center gap-1 group">
                <span className="group-hover:translate-x-1 transition-transform">Custom Web Applications</span>
              </Link>
            </li>
            <li>
              <Link to="/mobile-app-development" className="hover:text-theme-primary transition-colors flex items-center gap-1 group">
                <span className="group-hover:translate-x-1 transition-transform">Mobile App Development</span>
              </Link>
            </li>
            <li>
              <Link to="/seo" className="hover:text-theme-primary transition-colors flex items-center gap-1 group">
                <span className="group-hover:translate-x-1 transition-transform">SEO &amp; Local Dominance</span>
              </Link>
            </li>
            <li>
              <Link to="/branding-design" className="hover:text-theme-primary transition-colors flex items-center gap-1 group">
                <span className="group-hover:translate-x-1 transition-transform">Branding &amp; UI/UX Design</span>
              </Link>
            </li>
            <li>
              <Link to="/website-maintenance" className="hover:text-theme-primary transition-colors flex items-center gap-1 group">
                <span className="group-hover:translate-x-1 transition-transform">Website Maintenance</span>
              </Link>
            </li>
          </ul>
        </div>


        {/* Quick Navigation */}
        <div className="space-y-3">
          <h3 className="text-sm font-display font-bold text-theme-text uppercase tracking-wider">
            Company
          </h3>
          <ul className="space-y-2 text-xs text-theme-muted">
            <li><Link to="/" className="hover:text-theme-primary transition">Home</Link></li>
            <li><Link to="/about" className="hover:text-theme-primary transition">About Us</Link></li>
            <li><Link to="/services" className="hover:text-theme-primary transition">Services</Link></li>
            <li><Link to="/portfolio" className="hover:text-theme-primary transition">Portfolio Showcase</Link></li>
            <li><a href="https://login.webliix.com" target="_blank" rel="noopener noreferrer" className="hover:text-theme-primary transition">Client Portal ↗</a></li>
            <li><Link to="/careers" className="hover:text-theme-primary transition">Careers</Link></li>
            <li><Link to="/blog" className="hover:text-theme-primary transition">Knowledge Hub</Link></li>
            <li><Link to="/contact" className="hover:text-theme-primary transition">Contact Us</Link></li>
            <li><Link to="/feedback" className="hover:text-theme-primary transition">Client Reviews</Link></li>
          </ul>
        </div>



        {/* Business & Legal Area */}
        <div className="space-y-3">
          <h3 className="text-sm font-display font-bold text-theme-text uppercase tracking-wider">
            Business & Legal
          </h3>
          <ul className="space-y-2 text-xs text-theme-muted">
            <li><Link to="/business-information" className="hover:text-theme-primary transition flex items-center gap-1"><span>Business Information</span></Link></li>
            <li><Link to="/privacy-policy" className="hover:text-theme-primary transition">Privacy Policy</Link></li>
            <li><Link to="/terms-and-conditions" className="hover:text-theme-primary transition">Terms & Conditions</Link></li>
            <li><Link to="/refund-cancellation" className="hover:text-theme-primary transition">Refund & Cancellation</Link></li>
            <li><Link to="/disclaimer" className="hover:text-theme-primary transition">Disclaimer</Link></li>
          </ul>


          <div className="pt-2 text-[11px] font-mono text-theme-muted space-y-1">
            <p className="text-theme-text font-bold">Udyam Registered Micro Enterprise</p>
            {businessConfig.gstRegistered && businessConfig.gstin && (
              <p className="text-theme-primary">GSTIN: {businessConfig.gstin}</p>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Bar & Legal */}
      <div className="max-w-7xl mx-auto pt-12 mt-10 border-t border-theme-border/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-theme-muted">
        <div>
          © {new Date().getFullYear()} WEBLIIX ({businessConfig.udyamNumber}). All rights reserved.
        </div>
        <div className="flex items-center gap-6">
          <Link to="/privacy-policy" className="hover:text-theme-primary transition">Privacy</Link>
          <Link to="/terms-and-conditions" className="hover:text-theme-primary transition">Terms</Link>
          <Link to="/refund-cancellation" className="hover:text-theme-primary transition">Refunds</Link>
          <Link to="/disclaimer" className="hover:text-theme-primary transition">Disclaimer</Link>
        </div>
      </div>
    </footer>
  );
}
