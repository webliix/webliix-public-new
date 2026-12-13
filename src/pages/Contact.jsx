import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Send, MessageSquare, CheckCircle, Sparkles, Clock, Star } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

import GlassCard from '../components/spatial/GlassCard';
import SpatialButton from '../components/ui/SpatialButton';
import WebliixIcon from '../components/ui/WebliixIcon';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { useModal } from '../context/ModalContext';
import {
  WebliixInput,
  WebliixTextarea,
  WebliixSelect,
  WebliixCheckbox,
  WebliixFieldGroup,
  netlifyEncode,
} from '../components/ui/WebliixInput';
import { submitPublicLead } from '../services/leadService';
import { BotShieldFields, useBotProtection } from '../components/ui/BotShieldFields';

const FORM_NAME = 'contact-inquiry';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    service: 'Webliix LaunchKit',
    message: '',
  });
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [consentError, setConsentError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { showToast } = useModal();
  const botProtection = useBotProtection();

  const socialLinks = [
    {
      name: 'Instagram',
      href: siteConfig.brand.socials.instagram,
      svg: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      ),
    },
    {
      name: 'LinkedIn',
      href: siteConfig.brand.socials.linkedin,
      svg: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
        </svg>
      ),
    },
    {
      name: 'Facebook',
      href: siteConfig.brand.socials.facebook,
      svg: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
        </svg>
      ),
    },
  ];

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!privacyConsent) {
      const msg = 'Please agree to the Privacy Policy before submitting your inquiry.';
      setConsentError(msg);
      showToast(msg, 'error');
      return;
    }
    setConsentError('');
    const check = botProtection.validateHuman();
    if (!check.valid) return;
    setSubmitting(true);
    try {
      await submitPublicLead({
        name: formData.name,
        email: formData.email,
        phone: formData.mobile,
        serviceRequested: formData.service,
        requirements: formData.message,
        source: 'CONTACT_PAGE',
        page: '/contact',
        ...botProtection.getBotPayload(),
      });
      botProtection.resetProtection();
      setPrivacyConsent(false);
      setSubmitted(true);
      showToast('Thank you! Your inquiry has been received. Our team will review your project details and reach out within 2 to 4 business hours.', 'success');
    } catch (err) {
      showToast(err.message || 'Unable to submit your message right now. Please check your connection and try again, or chat with us on WhatsApp at +91 93101 81569.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen pt-24 sm:pt-28 pb-14 sm:pb-20 px-4 sm:px-6 max-w-7xl mx-auto space-y-10 sm:space-y-12">
      <Helmet>
        <title>Contact Webliix | Book a Free Website &amp; SEO Consultation</title>
        <meta name="description" content="Connect with Webliix digital engineers. Request a free quote, discuss project scope, or schedule a strategy call for website development, Shopify stores, or Google SEO." />
        <meta name="keywords" content="contact Webliix, hire web developer India, website design quote, SEO consultation, Shopify expert contact, web agency contact" />
        <link rel="canonical" href="https://webliix.com/contact" />
        <meta property="og:title" content={`Contact Us | Free Website & SEO Consultation | ${siteConfig.brand.name}`} />
        <meta property="og:description" content="Connect with Webliix engineers to build high-converting websites, local SEO engines, or custom software platforms." />
        <meta property="og:url" content="https://webliix.com/contact" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://webliix.com/og-image.jpg" />
        <meta property="og:site_name" content="Webliix" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`Contact Us | Free Website & SEO Consultation | ${siteConfig.brand.name}`} />
        <meta name="twitter:description" content="Connect with Webliix engineers to build high-converting websites, local SEO engines, or custom software platforms." />
        <meta name="twitter:image" content="https://webliix.com/og-image.jpg" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",
            "@id": "https://webliix.com/contact#webpage",
            "url": "https://webliix.com/contact",
            "name": "Contact Webliix | Free Consultation & Web Project Quote",
            "description": "Get in touch with Webliix to start your website, SEO, or software development project.",
            "isPartOf": {
              "@type": "WebSite",
              "@id": "https://webliix.com/#website",
              "url": "https://webliix.com",
              "name": "Webliix"
            },
            "mainEntity": {
              "@type": "Organization",
              "name": "Webliix",
              "url": "https://webliix.com",
              "telephone": "+91-9310181569",
              "email": "support@webliix.com",
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+91-9310181569",
                "contactType": "sales",
                "areaServed": ["IN", "US", "CA", "DE", "GB"],
                "availableLanguage": ["English", "Hindi"]
              }
            }
          })}
        </script>
      </Helmet>

      <Breadcrumbs />

      {/* Header */}
      <div className="!mt-4 sm:!mt-6 text-center max-w-3xl mx-auto space-y-4">

        <h1 className="text-[28px] sm:text-5xl lg:text-6xl font-display font-extrabold text-theme-text leading-tight">
          Contact Webliix: <span className="text-shimmer">Book Your Free Project Consultation</span>
        </h1>
        <p className="text-theme-muted text-[15px] sm:text-lg">
          Connect with Webliix engineers to build high-converting business websites, Shopify stores, local SEO engines, or custom software platforms.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-start">
        {/* Contact Details & Social Channels */}
        <div className="space-y-6">
          <GlassCard className="p-5 sm:p-8 space-y-6 border border-theme-border">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-theme-border/60 pb-3">
              <div>
                <h3 className="text-xl font-display font-bold text-theme-text">Direct Channels</h3>
                <span className="text-xs font-mono font-bold text-theme-primary block mt-0.5">{siteConfig.brand.tagline}</span>
              </div>
              <span className="px-3 py-1 theme-rounded-badge text-[11px] font-mono font-bold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 flex items-center gap-1 self-start sm:self-auto">
                <Clock className="w-3 h-3" /> SLA &lt; 2 Hrs
              </span>
            </div>

            <div className="space-y-4 text-sm text-theme-text">
              <a href={`tel:${siteConfig.brand.contactPhone.replace(/\s+/g, '')}`} className="flex items-center gap-3.5 sm:gap-4 p-3.5 sm:p-4 theme-rounded-card glass-spatial border border-theme-border/60 hover:border-theme-primary transition group">
                <WebliixIcon icon={Phone} variant="badge" size="md" className="group-hover:scale-110 shrink-0" />
                <div className="min-w-0">
                  <span className="text-xs text-theme-muted block">Call Direct / WhatsApp</span>
                  <span className="font-mono font-bold text-sm sm:text-base break-words">{siteConfig.brand.contactPhone}</span>
                </div>
              </a>
              <a href={`mailto:${siteConfig.brand.contactEmail}`} className="flex items-center gap-3.5 sm:gap-4 p-3.5 sm:p-4 theme-rounded-card glass-spatial border border-theme-border/60 hover:border-theme-primary transition group">
                <WebliixIcon icon={Mail} variant="badge" size="md" className="group-hover:scale-110 shrink-0" />
                <div className="min-w-0">
                  <span className="text-xs text-theme-muted block">Email Inquiry</span>
                  <span className="font-mono font-bold text-sm sm:text-base break-all sm:break-normal">{siteConfig.brand.contactEmail}</span>
                </div>
              </a>
              <div className="flex items-center gap-3.5 sm:gap-4 p-3.5 sm:p-4 theme-rounded-card glass-spatial border border-theme-border/60">
                <WebliixIcon icon={MapPin} variant="badge" size="md" className="shrink-0" />
                <div className="min-w-0">
                  <span className="text-xs text-theme-muted block">Headquarters</span>
                  <span className="font-semibold text-sm sm:text-base">{siteConfig.brand.address}</span>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="pt-2">
              <span className="text-xs font-mono font-semibold text-theme-primary uppercase tracking-wider block mb-3">Official Social Channels</span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {socialLinks.map((social) => (
                  <a key={social.name} href={social.href} target="_blank" rel="noopener noreferrer"
                    className="p-3 theme-rounded-btn glass-spatial border border-theme-border/80 hover:border-theme-primary hover:text-theme-primary text-theme-text text-xs font-semibold flex items-center justify-center gap-2 transition group">
                    <span className="group-hover:scale-110 transition-transform">{social.svg}</span>
                    <span>{social.name}</span>
                  </a>
                ))}
              </div>
            </div>


          </GlassCard>

          {/* WhatsApp Direct */}
          <GlassCard className="p-6 border border-emerald-500/40 shadow-spatial space-y-3 text-center">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-400">Instant WhatsApp Support</span>
            <p className="text-xs text-theme-muted">Need immediate answers? Chat directly with our lead project architect on WhatsApp.</p>
            <div className="pt-2">
              <a href={`https://wa.me/${siteConfig.brand.contactPhone.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="inline-block w-full">
                <SpatialButton variant="primary" className="w-full bg-emerald-600 hover:bg-emerald-500 shadow-none" icon={MessageSquare}>
                  Chat on WhatsApp Now
                </SpatialButton>
              </a>
            </div>
          </GlassCard>

          {/* Client Feedback Card */}
          <GlassCard className="p-6 border border-theme-border shadow-spatial space-y-3 text-center">
            <div className="flex items-center justify-center gap-1 text-amber-400">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            </div>
            <h4 className="text-base font-display font-bold text-theme-text">
              Worked With Webliix?
            </h4>
            <p className="text-xs text-theme-muted leading-relaxed">
              Share your honest review and experience. Your feedback helps us continually improve and guide future clients.
            </p>
            <div className="pt-2">
              <Link to="/feedback" className="inline-block w-full">
                <SpatialButton variant="ghost" className="w-full">
                  Share Your Feedback &rarr;
                </SpatialButton>
              </Link>
            </div>
          </GlassCard>
        </div>

        {/* Form */}
        <GlassCard className="p-8 sm:p-10 border border-theme-border shadow-spatial-lg">
          {submitted ? (
            <div className="text-center py-12 space-y-4">
              <div className="w-16 h-16 rounded-full bg-theme-primary/15 border border-theme-primary/40 text-theme-primary shadow-spatial mx-auto flex items-center justify-center">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-display font-bold text-theme-text">Inquiry Received!</h3>
              <p className="text-theme-muted text-sm max-w-sm mx-auto">Thank you! Your message has been received. Our team will review your project details and get back to you within 2 to 4 business hours.</p>
              <button
                type="button"
                onClick={() => {
                  setPrivacyConsent(false);
                  setConsentError('');
                  setSubmitted(false);
                }}
                className="text-xs font-mono text-theme-primary hover:underline pt-4 block mx-auto"
              >
                Submit another inquiry
              </button>
            </div>
          ) : (
            <>
              {/* Netlify detection form (hidden) */}
              <form name={FORM_NAME} data-netlify="true" netlify-honeypot="bot-field" hidden>
                <input type="text"  name="name"    />
                <input type="tel"   name="mobile"  />
                <input type="email" name="email"   />
                <input type="text"  name="service" />
                <textarea          name="message" />
                <input type="checkbox" name="privacyConsent" />
              </form>

              <form name={FORM_NAME} method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={handleSubmit} className="space-y-4">
                <input type="hidden" name="form-name" value={FORM_NAME} />
                <input type="hidden" name="bot-field" />

                <h3 className="text-2xl font-display font-bold text-theme-text mb-2">Send a Message</h3>

                <WebliixFieldGroup label="Full Name" htmlFor="ct-name" required>
                  <WebliixInput id="ct-name" required type="text" name="name" maxLength={100} value={formData.name} onChange={handleChange} placeholder="Your Name" autoComplete="name" />
                </WebliixFieldGroup>

                <WebliixFieldGroup label="Mobile Number (WhatsApp)" htmlFor="ct-mobile" required>
                  <WebliixInput id="ct-mobile" required type="tel" name="mobile" maxLength={20} value={formData.mobile} onChange={handleChange} placeholder="+91 93101 81569" autoComplete="tel" />
                </WebliixFieldGroup>

                <WebliixFieldGroup label="Email Address" htmlFor="ct-email" required>
                  <WebliixInput id="ct-email" required type="email" name="email" maxLength={100} value={formData.email} onChange={handleChange} placeholder="contact@webliix.com" autoComplete="email" />
                </WebliixFieldGroup>


                <WebliixFieldGroup label="Interested Solution" htmlFor="ct-service">
                  <WebliixSelect id="ct-service" name="service" aria-label="Interested Solution" value={formData.service} onChange={handleChange}>
                    {siteConfig.services.map((s) => (
                      <option key={s.id} value={s.title}>{s.title}</option>
                    ))}
                  </WebliixSelect>
                </WebliixFieldGroup>

                <WebliixFieldGroup label="Project Details" htmlFor="ct-message" required hint={`${formData.message.length}/3000`}>
                  <WebliixTextarea id="ct-message" required rows={4} name="message" maxLength={3000} value={formData.message} onChange={handleChange} placeholder="Tell us about your business goals and timeline..." />
                </WebliixFieldGroup>

                <BotShieldFields protection={botProtection} idPrefix="contact" />

                <div className="space-y-1">
                  <WebliixCheckbox
                    id="ct-privacy-consent"
                    name="privacyConsent"
                    checked={privacyConsent}
                    aria-invalid={Boolean(consentError)}
                    aria-describedby={consentError ? 'ct-privacy-error' : undefined}
                    onChange={(e) => {
                      const next = e.target.checked;
                      setPrivacyConsent(next);
                      if (next) setConsentError('');
                    }}
                    label={
                      <span>
                        I agree to the{' '}
                        <Link
                          to="/privacy-policy"
                          onClick={(e) => e.stopPropagation()}
                          className="text-theme-primary font-semibold underline underline-offset-2 hover:opacity-85"
                        >
                          Privacy Policy
                        </Link>{' '}
                        and consent to Webliix contacting me regarding this inquiry.{' '}
                        <span className="text-theme-primary font-semibold">*</span>
                      </span>
                    }
                  />
                  {consentError && (
                    <p id="ct-privacy-error" role="alert" className="text-xs text-rose-400 pl-8 font-medium">
                      {consentError}
                    </p>
                  )}
                </div>

                <SpatialButton type="submit" variant="primary" className="w-full mt-2" icon={Send} disabled={submitting}>
                  {submitting ? 'Sending…' : 'Submit Inquiry Now'}
                </SpatialButton>
              </form>
            </>
          )}
        </GlassCard>
      </div>
    </div>
  );
}
