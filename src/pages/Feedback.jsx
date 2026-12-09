import React, { useState, useEffect, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import {
  Star,
  MessageSquare,
  Sparkles,
  CheckCircle2,
  Send,
  Lock,
  TrendingUp,
  Award,
  ExternalLink,
  Quote
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import WebliixButton from '../components/ui/WebliixButton';
import WebliixCard from '../components/ui/WebliixCard';
import WebliixIcon from '../components/ui/WebliixIcon';
import {
  WebliixInput,
  WebliixTextarea,
  WebliixSelect,
  WebliixCheckbox,
  WebliixFieldGroup,
  WebliixFormCard,
  netlifyEncode,
} from '../components/ui/WebliixInput';
import { submitPublicLead } from '../services/leadService';
import { getPublicReviews, submitPublicReview } from '../services/reviewService';
import { useModal } from '../context/ModalContext';
import { BotShieldFields, useBotProtection } from '../components/ui/BotShieldFields';

const FORM_NAME = 'client-feedback';

const SERVICE_OPTIONS = [
  { value: '',                     label: 'Select the service you used…' },
  { value: 'Webliix LaunchKit',    label: 'Webliix LaunchKit' },
  { value: 'Website Development',  label: 'Website Development' },
  { value: 'E-Commerce / Shopify', label: 'E-Commerce / Shopify' },
  { value: 'Google Business Profile', label: 'Google Business Profile (GMB)' },
  { value: 'Local SEO',            label: 'Local SEO' },
  { value: 'Web Application',      label: 'Web Application' },
  { value: 'Custom Software',      label: 'Custom Software' },
  { value: 'Website Redesign',     label: 'Website Redesign' },
  { value: 'Other',                label: 'Other / Multiple Services' },
];

const STAR_LABELS = ['', 'Poor', 'Fair', 'Good', 'Great', 'Excellent'];

// ─── Star Rating Component ───────────────────────────────────────────────────
function StarRating({ value, onChange }) {
  const [hovered, setHovered] = useState(0);
  const active = hovered || value;

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-1.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onChange(star)}
            onMouseEnter={() => setHovered(star)}
            onMouseLeave={() => setHovered(0)}
            aria-label={`Rate ${star} star${star !== 1 ? 's' : ''}`}
            className="p-1 rounded-lg transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-theme-primary/40"
          >
            <Star
              className={[
                'w-8 h-8 transition-all duration-150',
                star <= active
                  ? 'fill-theme-primary text-theme-primary scale-110'
                  : 'fill-transparent text-theme-border',
              ].join(' ')}
            />
          </button>
        ))}
        {active > 0 && (
          <span className="ml-2 text-sm font-semibold text-theme-primary font-mono">
            {STAR_LABELS[active]}
          </span>
        )}
      </div>
    </div>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────
export default function Feedback() {
  const [form, setForm] = useState({
    name:        '',
    company:     '',
    email:       '',
    service:     '',
    rating:      0,
    feedback:    '',
    publishConsent: false,
  });
  const [step, setStep]         = useState('form'); // 'form' | 'success'
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors]     = useState({});
  const [reviews, setReviews]   = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [platformFilter, setPlatformFilter] = useState('ALL');
  const { showToast }           = useModal();
  const botProtection           = useBotProtection();

  useEffect(() => {
    let cancelled = false;
    async function loadReviews() {
      setReviewsLoading(true);
      try {
        const list = await getPublicReviews();
        if (!cancelled) {
          setReviews(Array.isArray(list) ? list : []);
        }
      } finally {
        if (!cancelled) setReviewsLoading(false);
      }
    }
    loadReviews();
    return () => {
      cancelled = true;
    };
  }, []);

  const reviewStats = useMemo(() => {
    if (!reviews.length) return { count: 0, average: '5.0' };
    const total = reviews.reduce((acc, item) => acc + (Number(item.rating) || 5), 0);
    return {
      count: reviews.length,
      average: (total / reviews.length).toFixed(1),
    };
  }, [reviews]);

  const availablePlatforms = useMemo(() => {
    const unique = Array.from(new Set(reviews.map((r) => r.platform).filter(Boolean)));
    return unique.length > 1 ? ['ALL', ...unique] : [];
  }, [reviews]);

  const displayedReviews = useMemo(() => {
    const sorted = [...reviews].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    if (platformFilter === 'ALL') return sorted;
    return sorted.filter((r) => r.platform === platformFilter);
  }, [reviews, platformFilter]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((p) => ({ ...p, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: '' }));
  };

  const handleRating = (val) => {
    setForm((p) => ({ ...p, rating: val }));
    if (errors.rating) setErrors((p) => ({ ...p, rating: '' }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name     = 'Please enter your name.';
    if (!form.service)        e.service  = 'Please select the service you received.';
    if (!form.rating)         e.rating   = 'Please select a star rating.';
    if (!form.feedback.trim()) e.feedback = 'Please share your feedback (min 20 chars).';
    else if (form.feedback.trim().length < 20)
                              e.feedback = 'Please share a bit more detail (min 20 characters).';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    const check = botProtection.validateHuman();
    if (!check.valid) return;

    setSubmitting(true);
    try {
      const botFields = botProtection.getBotPayload();
      await submitPublicReview({
        authorName: form.name,
        companyName: form.company,
        email: form.email,
        rating: form.rating,
        reviewText: form.feedback,
        platform: 'WEBSITE',
        serviceUsed: form.service,
        publishConsent: form.publishConsent,
        honeypot: botFields.honeypot,
        submissionTimestamp: botFields.submissionTimestamp,
      });

      const feedbackReq = `[Rating: ${form.rating}/5] [Publish Consent: ${form.publishConsent ? 'Yes' : 'No'}] ${form.feedback}`;
      await submitPublicLead({
        name: form.name,
        companyName: form.company,
        email: form.email,
        serviceRequested: form.service || 'Client Feedback',
        requirements: feedbackReq,
        source: 'CLIENT_FEEDBACK',
        page: '/feedback',
        ...botFields,
      });
      botProtection.resetProtection();
      setStep('success');
      if (showToast) {
        showToast('Thank you! Your feedback has been received.', 'success');
      }
    } catch (err) {
      if (showToast) {
        showToast(err.message || 'Unable to submit your feedback right now. Please check your connection and try again.', 'error');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen pt-24 sm:pt-28 pb-14 sm:pb-20 px-4 sm:px-6 max-w-7xl mx-auto space-y-10 sm:space-y-12">
      <Helmet>
        <title>Client Reviews &amp; Verified Testimonials | {siteConfig.brand.name}</title>
        <meta
          name="description"
          content="Read verified client reviews, satisfaction ratings, and testimonials from founders and business owners who built their digital platforms with Webliix."
        />
        <meta name="keywords" content="Webliix reviews, Webliix client feedback, Webliix ratings, website agency reviews" />
        <link rel="canonical" href="https://webliix.com/feedback" />
        <meta property="og:title" content={`Client Feedback & Reviews | ${siteConfig.brand.name}`} />
        <meta property="og:description" content="Share your experience working with Webliix. Verified client reviews and feedback." />
        <meta property="og:url" content="https://webliix.com/feedback" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://webliix.com/og-image.jpg" />
        <meta property="og:site_name" content="Webliix" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`Client Feedback & Reviews | ${siteConfig.brand.name}`} />
        <meta name="twitter:description" content="Share your experience working with Webliix. Verified client reviews and feedback." />
        <meta name="twitter:image" content="https://webliix.com/og-image.jpg" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://webliix.com/feedback#webpage",
            "url": "https://webliix.com/feedback",
            "name": "Webliix Client Feedback & Reviews",
            "description": "Client review submission portal and verified testimonials for Webliix.",
            ...(reviewStats.count > 0 ? {
              "mainEntity": {
                "@type": "Organization",
                "name": siteConfig.brand.name,
                "url": "https://webliix.com",
                "aggregateRating": {
                  "@type": "AggregateRating",
                  "ratingValue": reviewStats.average,
                  "reviewCount": reviewStats.count
                }
              }
            } : {}),
            "isPartOf": {
              "@type": "WebSite",
              "@id": "https://webliix.com/#website",
              "url": "https://webliix.com",
              "name": "Webliix"
            }
          })}
        </script>
      </Helmet>

      <Breadcrumbs />

      {step === 'success' ? (
        /* ── Success State ─────────────────────────────────────────────── */
        <div className="flex flex-col items-center text-center py-16 space-y-6 !mt-4 sm:!mt-6">
          <div className="w-20 h-20 rounded-full bg-theme-primary/15 border border-theme-primary/40 text-theme-primary shadow-spatial flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10 text-theme-primary" />
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-center gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  className={`w-6 h-6 ${s <= form.rating ? 'fill-theme-primary text-theme-primary' : 'fill-transparent text-theme-border'}`}
                />
              ))}
            </div>
            <h2 className="text-3xl font-display font-extrabold text-theme-text">
              Thank You, {form.name}!
            </h2>
            <p className="text-theme-muted text-base max-w-sm mx-auto">
              Your feedback has been received. It means the world to us and helps us
              serve our clients better.
            </p>
            {form.publishConsent && (
              <p className="text-xs text-theme-primary font-mono border border-theme-primary/30 rounded-xl px-4 py-2 inline-flex items-center gap-1.5 bg-theme-primary/10">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Your testimonial is queued for review and may appear on this page once approved</span>
              </p>
            )}
          </div>
          <WebliixButton variant="ghost" onClick={() => { setForm({ name: '', company: '', email: '', service: '', rating: 0, feedback: '', publishConsent: false }); setStep('form'); }}>
            Submit another response
          </WebliixButton>
        </div>
      ) : (
        /* ── Form State ─────────────────────────────────────────────────── */
        <>
          {/* Page Header */}
          <div className="text-center max-w-xl mx-auto mb-10 space-y-3 !mt-4 sm:!mt-6">

        <h1 className="text-[28px] sm:text-4xl lg:text-5xl font-display font-extrabold text-theme-text leading-tight">
              Client Reviews &amp; <span className="text-shimmer">Verified Project Testimonials</span>
            </h1>
            <p className="text-theme-muted text-[15px] sm:text-base">
              Worked with Webliix? We'd love to hear how it went. Your honest
              feedback helps us grow and helps others choose the right digital partner.
            </p>
          </div>

          {/* Netlify detection form (hidden) */}
          <form name={FORM_NAME} data-netlify="true" netlify-honeypot="bot-field" hidden>
            <input type="text"   name="name"           />
            <input type="text"   name="company"        />
            <input type="email"  name="email"          />
            <input type="text"   name="service"        />
            <input type="number" name="rating"         />
            <textarea            name="feedback"       />
            <input type="checkbox" name="publishConsent" />
          </form>

          <WebliixFormCard
            badge="Client Feedback"
            headerIcon={Sparkles}
            title="Rate your Webliix experience"
            subtitle="Takes less than 2 minutes. All fields except name, service, rating, and feedback are optional."
            variant="spatial"
          >
            <form
              name={FORM_NAME}
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              className="space-y-5"
            >
              <input type="hidden" name="form-name" value={FORM_NAME} />
              <input type="hidden" name="bot-field" />
              <input type="hidden" name="rating" value={form.rating} />

              {/* Star Rating */}
              <div className="space-y-1.5">
                <span className="block text-[11px] font-semibold text-theme-muted uppercase tracking-wider">
                  Overall Rating <span className="text-rose-400">*</span>
                </span>
                <StarRating value={form.rating} onChange={handleRating} />
                {errors.rating && (
                  <p className="text-[11px] text-rose-400 flex items-center gap-1">
                    <WebliixIcon icon="error" size="xs" color="error" />
                    {errors.rating}
                  </p>
                )}
              </div>

              {/* Service */}
              <WebliixFieldGroup
                label="Service Received"
                htmlFor="fb-service"
                required
                error={errors.service}
              >
                <WebliixSelect
                  id="fb-service"
                  name="service"
                  value={form.service}
                  onChange={handleChange}
                  options={SERVICE_OPTIONS}
                />
              </WebliixFieldGroup>

              {/* Name + Company */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <WebliixFieldGroup
                  label="Your Name"
                  htmlFor="fb-name"
                  required
                  error={errors.name}
                >
                  <WebliixInput
                    id="fb-name"
                    name="name"
                    type="text"
                    maxLength={100}
                    value={form.name}
                    onChange={handleChange}
                    placeholder="e.g. Priya Gupta"
                    autoComplete="name"
                  />
                </WebliixFieldGroup>

                <WebliixFieldGroup
                  label="Company / Business"
                  htmlFor="fb-company"
                  optional
                >
                  <WebliixInput
                    id="fb-company"
                    name="company"
                    type="text"
                    maxLength={150}
                    value={form.company}
                    onChange={handleChange}
                    placeholder="e.g. Green Leaf Exports"
                  />
                </WebliixFieldGroup>
              </div>

              {/* Email */}
              <WebliixFieldGroup
                label="Email Address"
                htmlFor="fb-email"
                optional
                hint="Only used if we need to follow up. Never shared publicly."
              >
                <WebliixInput
                  id="fb-email"
                  name="email"
                  type="email"
                  maxLength={100}
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </WebliixFieldGroup>

              {/* Feedback */}
              <WebliixFieldGroup
                label="Your Feedback"
                htmlFor="fb-feedback"
                required
                error={errors.feedback}
                hint={`${form.feedback.length}/1000 - Share what you liked or what we can improve.`}
              >
                <WebliixTextarea
                  id="fb-feedback"
                  name="feedback"
                  maxLength={1000}
                  value={form.feedback}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Tell us about your experience working with Webliix…"
                />
              </WebliixFieldGroup>

              {/* Testimonial Consent */}
              <WebliixCard variant="panel" className="p-4">
                <WebliixCheckbox
                  id="fb-consent"
                  name="publishConsent"
                  checked={form.publishConsent}
                  onChange={handleChange}
                  label="I consent to Webliix publishing my feedback (name, company, rating, and message) as a testimonial on their website and marketing materials. I understand my email address will never be published."
                />
              </WebliixCard>

              <BotShieldFields protection={botProtection} idPrefix="feedback" />

              <WebliixButton
                type="submit"
                variant="primary"
                fullWidth
                loading={submitting}
                icon={Send}
              >
                Submit Feedback
              </WebliixButton>
            </form>
          </WebliixFormCard>

          {/* Trust signals */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { icon: Lock, title: 'Private & Secure', desc: 'Your email is never published' },
              { icon: Star, title: 'Helps Others', desc: 'Honest reviews guide future clients' },
              { icon: TrendingUp, title: 'Drives Improvement', desc: 'Every response shapes our work' },
            ].map((item) => (
              <WebliixCard
                key={item.title}
                variant="feature"
                className="p-4 text-center space-y-2 flex flex-col items-center"
              >
                <div className="w-10 h-10 rounded-xl bg-theme-primary/10 border border-theme-primary/20 flex items-center justify-center text-theme-primary">
                  <item.icon className="w-5 h-5" />
                </div>
                <p className="text-sm font-semibold text-theme-text">{item.title}</p>
                <p className="text-xs text-theme-muted">{item.desc}</p>
              </WebliixCard>
            ))}
          </div>

        </>
      )}

      {/* ── Approved Client Reviews Loaded From Database ──────────────────── */}
      <section aria-labelledby="verified-reviews-heading" className="pt-4 sm:pt-8 space-y-6 border-t border-theme-border/60">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-theme-primary font-semibold">
              <MessageSquare className="w-3.5 h-3.5" />
              Verified Client Reviews
            </span>
            <h2 id="verified-reviews-heading" className="text-2xl sm:text-3xl font-display font-extrabold text-theme-text">
              What Clients Say About Working With Webliix
            </h2>
          </div>

          {reviewStats.count > 0 && (
            <div className="inline-flex items-center gap-3 px-4 py-2.5 theme-rounded-card glass-spatial border border-theme-border/80 self-start sm:self-auto">
              <div className="flex items-center gap-1 text-theme-primary">
                <Star className="w-4 h-4 fill-theme-primary text-theme-primary" />
                <span className="font-mono font-bold text-base text-theme-text">{reviewStats.average}</span>
              </div>
              <span className="text-xs text-theme-muted font-mono">
                / 5.0 ({reviewStats.count} {reviewStats.count === 1 ? 'review' : 'reviews'})
              </span>
            </div>
          )}
        </div>

        {availablePlatforms.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            {availablePlatforms.map((plat) => (
              <button
                key={plat}
                type="button"
                onClick={() => setPlatformFilter(plat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-semibold border transition-colors ${
                  platformFilter === plat
                    ? 'bg-theme-primary text-white border-theme-primary'
                    : 'glass-spatial border-theme-border/70 text-theme-muted hover:text-theme-text hover:border-theme-primary/50'
                }`}
              >
                {plat === 'ALL' ? 'All Platforms' : plat}
              </button>
            ))}
          </div>
        )}

        {reviewsLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3].map((n) => (
              <WebliixCard key={n} variant="spatial" className="p-6 space-y-4 animate-pulse">
                <div className="h-4 w-24 bg-theme-border/60 rounded" />
                <div className="h-16 w-full bg-theme-border/40 rounded" />
                <div className="h-4 w-36 bg-theme-border/60 rounded" />
              </WebliixCard>
            ))}
          </div>
        ) : displayedReviews.length === 0 ? (
          <WebliixCard variant="panel" className="p-8 text-center space-y-2">
            <p className="text-base font-semibold text-theme-text">
              Verified client testimonials will appear here once published.
            </p>
            <p className="text-xs sm:text-sm text-theme-muted max-w-md mx-auto">
              Be the first to share your experience above — consented feedback is reviewed and featured by our team.
            </p>
          </WebliixCard>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {displayedReviews.map((review) => {
              const ratingValue = Math.min(5, Math.max(1, Number(review.rating) || 5));
              return (
                <WebliixCard
                  key={review.id}
                  variant="spatial"
                  className="p-5 sm:p-6 flex flex-col justify-between gap-4 border border-theme-border/80"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-0.5" aria-label={`${ratingValue} out of 5 stars`}>
                        {[1, 2, 3, 4, 5].map((starIdx) => (
                          <Star
                            key={starIdx}
                            className={`w-4 h-4 ${
                              starIdx <= ratingValue
                                ? 'fill-theme-primary text-theme-primary'
                                : 'fill-transparent text-theme-border'
                            }`}
                          />
                        ))}
                      </div>
                      <div className="flex items-center gap-1.5">
                        {review.featured && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-amber-500/15 text-amber-500 border border-amber-500/30">
                            <Award className="w-3 h-3" /> Featured
                          </span>
                        )}
                        {review.platform && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-mono uppercase bg-theme-primary/10 text-theme-primary border border-theme-primary/25">
                            {review.platform}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="relative">
                      <Quote className="w-4 h-4 text-theme-primary/40 mb-1" />
                      <p className="text-sm text-theme-text/90 leading-relaxed whitespace-pre-line break-words">
                        {review.reviewText}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-theme-border/50 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-theme-text truncate">{review.authorName}</p>
                        {review.companyName && (
                          <p className="text-xs text-theme-muted truncate">{review.companyName}</p>
                        )}
                      </div>
                      {review.createdAt && (
                        <span className="text-[11px] font-mono text-theme-muted shrink-0">
                          {new Date(review.createdAt).toLocaleDateString()}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      {review.serviceUsed && (
                        <span className="text-[11px] font-mono text-theme-muted bg-theme-bg/60 px-2.5 py-0.5 rounded-md border border-theme-border/60">
                          {review.serviceUsed}
                        </span>
                      )}
                      {review.platformUrl && /^https?:\/\//i.test(review.platformUrl) && (
                        <a
                          href={review.platformUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-mono text-theme-primary hover:underline ml-auto"
                        >
                          Verify Source <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </WebliixCard>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
