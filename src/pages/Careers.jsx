import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import {
  Briefcase,
  DollarSign,
  CheckCircle2,
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
  Zap,
  Award,
  ChevronDown,
  MessageCircle,
  Clock,
  FileCheck,
  Handshake,
  Send,
  AlertCircle,
  Code,
  Laptop,
  Palette,
  Search,
  Globe,
  HeartHandshake,
  MapPin
} from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import WebliixCard from '../components/ui/WebliixCard';
import WebliixButton from '../components/ui/WebliixButton';
import {
  WebliixInput,
  WebliixTextarea,
  WebliixSelect,
  WebliixCheckbox,
  WebliixFieldGroup
} from '../components/ui/WebliixInput';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import { fetchActiveJobOpenings, submitCareerApplication } from '../services/leadService';
import { useAudio } from '../context/AudioContext';
import { BotShieldFields, useBotProtection } from '../components/ui/BotShieldFields';

function resolveRoleIcon(opening) {
  const dept = String(opening?.department || '').toLowerCase();
  const title = String(opening?.title || '').toLowerCase();
  const type = String(opening?.applicationType || opening?.type || '').toLowerCase();
  if (type.includes('partner') || title.includes('partner')) return DollarSign;
  if (dept.includes('design') || title.includes('design') || title.includes('ui/ux')) return Palette;
  if (dept.includes('marketing') || dept.includes('seo') || title.includes('seo')) return Search;
  if (dept.includes('backend') || title.includes('full-stack') || title.includes('node')) return Laptop;
  if (dept.includes('engineering') || title.includes('react') || title.includes('frontend')) return Code;
  return Briefcase;
}

function parseRequirementsList(raw) {
  if (!raw || typeof raw !== 'string') return [];
  return raw
    .split(/[;\n|]+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export default function Careers() {
  const { playSound } = useAudio();
  const botProtection = useBotProtection();
  const [appType, setAppType] = useState('job'); // 'job' | 'partner'
  const [openRoles, setOpenRoles] = useState([]);
  const [rolesLoading, setRolesLoading] = useState(true);
  const [rolesError, setRolesError] = useState('');
  const [selectedOpeningId, setSelectedOpeningId] = useState(null);
  const [selectedRole, setSelectedRole] = useState('');

  const [formData, setFormData] = useState({
    applicationType: 'Job / Internship Application',
    position: '',
    name: '',
    email: '',
    phone: '',
    location: '',
    experience: '1-3 Years',
    portfolioUrl: '',
    resumeLink: '',
    message: '',
    payoutMethod: 'Direct Bank Transfer / UPI',
    payoutDetails: '',
    clientLead: '',
    agreementAccepted: false
  });

  useEffect(() => {
    let active = true;
    setRolesLoading(true);
    setRolesError('');
    fetchActiveJobOpenings()
      .then((list) => {
        if (!active) return;
        setOpenRoles(list);
        const firstJob = list.find((r) => String(r.applicationType || '').toLowerCase() !== 'partner') || list[0];
        if (firstJob) {
          setSelectedRole(firstJob.title);
          setSelectedOpeningId(firstJob.id);
          setFormData((prev) => ({
            ...prev,
            position: prev.position || firstJob.title,
          }));
        } else {
          setSelectedRole('General Application');
          setFormData((prev) => ({ ...prev, position: prev.position || 'General Application' }));
        }
      })
      .catch((err) => {
        if (!active) return;
        setRolesError(err?.message || 'Unable to load current openings right now.');
        setFormData((prev) => ({ ...prev, position: prev.position || 'General Application' }));
      })
      .finally(() => {
        if (active) setRolesLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const [formStatus, setFormStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState('');
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleTypeSwitch = (type) => {
    setAppType(type);
    const matchingOpening = openRoles.find((r) =>
      type === 'partner'
        ? String(r.applicationType || '').toLowerCase() === 'partner'
        : String(r.applicationType || '').toLowerCase() !== 'partner'
    );
    setSelectedOpeningId(matchingOpening?.id || null);
    setFormData(prev => ({
      ...prev,
      applicationType: type === 'job' ? 'Job / Internship Application' : 'Growth & Business Partner Program',
      position: type === 'job' ? (selectedRole || matchingOpening?.title || 'General Application') : (matchingOpening?.title || 'Strategic Growth Partner')
    }));
    playSound('tab');
  };

  const handleRoleSelect = (role) => {
    const roleTitle = typeof role === 'string' ? role : role?.title || 'General Application';
    const isPartner = typeof role === 'object' && String(role?.applicationType || '').toLowerCase() === 'partner';
    setSelectedRole(roleTitle);
    setSelectedOpeningId(typeof role === 'object' ? role?.id || null : null);
    setFormData(prev => ({
      ...prev,
      applicationType: isPartner ? 'Growth & Business Partner Program' : 'Job / Internship Application',
      position: roleTitle
    }));
    setAppType(isPartner ? 'partner' : 'job');
    const formEl = document.getElementById('career-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (appType === 'partner' && !formData.agreementAccepted) {
      setErrorMessage('Please accept the Strategic Partner Service Agreement to proceed.');
      setFormStatus('error');
      playSound('error');
      return;
    }

    const check = botProtection.validateHuman();
    if (!check.valid) {
      playSound('error');
      return;
    }

    setFormStatus('submitting');
    setErrorMessage('');
    playSound('click');

    try {
      await submitCareerApplication({
        jobOpeningId: selectedOpeningId,
        jobTitle: formData.position || selectedRole || (appType === 'partner' ? 'Strategic Growth Partner' : 'General Application'),
        applicationType: appType,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        location: formData.location || 'Remote',
        experience: formData.experience,
        portfolioUrl: formData.portfolioUrl,
        resumeLink: formData.resumeLink,
        message: formData.message,
        payoutMethod: formData.payoutMethod,
        payoutDetails: formData.payoutDetails,
        clientLead: formData.clientLead,
        agreementAccepted: formData.agreementAccepted,
        ...botProtection.getBotPayload(),
      });
      botProtection.resetProtection();
      setFormStatus('success');
      playSound('success');
    } catch (err) {
      console.error('Application submission error:', err);
      setErrorMessage(err.message || 'Unable to submit your application right now. Please check your connection and try again, or connect directly on WhatsApp at +91 93101 81569.');
      setFormStatus('error');
      playSound('error');
    }
  };

  const jobTrackOpenings = openRoles.filter(
    (r) => String(r.applicationType || '').toLowerCase() !== 'partner'
  );

  const companyPerks = [
    {
      icon: Globe,
      title: 'Remote-First & Async Culture',
      desc: 'Work from wherever you are most productive. We respect your autonomy with flexible working hours and clear ownership.'
    },
    {
      icon: Zap,
      title: 'Modern Spatial Tech Stack',
      desc: 'No legacy maintenance. Build with Vite, React 19, TailwindCSS, WebGL canvas, and cutting-edge frontend architecture.'
    },
    {
      icon: DollarSign,
      title: 'Competitive Compensation & Revenue Share',
      desc: 'Fair, transparent compensation with additional performance revenue share opportunities across our service ecosystem.'
    },
    {
      icon: HeartHandshake,
      title: 'Rapid Mentorship & Growth',
      desc: 'Work directly alongside our founding engineers and designers to accelerate your professional craft and leadership.'
    },
    {
      icon: Award,
      title: 'High-Visibility Projects',
      desc: 'Your code and design ship directly to real-world clients across India, the US, Canada, and Europe.'
    },
    {
      icon: Clock,
      title: 'Prompt Payouts & Zero Red Tape',
      desc: 'Direct milestone-based payouts via Bank Transfer or UPI with zero corporate delays or endless approvals.'
    }
  ];

  const hiringSteps = [
    {
      num: '01',
      title: 'Apply Online',
      desc: 'Submit the application form below with your portfolio or partner background in under 2 minutes.'
    },
    {
      num: '02',
      title: 'Quick 48-Hour Review',
      desc: 'Our team reviews your background and work samples. We respond to every relevant submission within 48 hours.'
    },
    {
      num: '03',
      title: 'Strategic Discussion',
      desc: 'A friendly, collaborative video or voice chat focusing on your background, problem-solving approach, and goals.'
    },
    {
      num: '04',
      title: 'Offer & Onboarding',
      desc: 'Receive your formal agreement or partner credentials and start collaborating immediately.'
    }
  ];

  const faqs = [
    {
      q: 'Can I apply if I am a student or recent graduate?',
      a: 'Yes! We value practical portfolio proof, curiosity, and code quality over formal degrees. If you have built impressive personal projects in React, Node, or Figma, we would love to see your work.'
    },
    {
      q: 'How does the Growth & Referral Partner Program operate?',
      a: 'When you introduce a qualified client who requires a website, e-commerce store, or custom software solution, Webliix leads the technical discovery, scoping, and development. Upon confirmed project milestones, revenue-share compensation is distributed directly to your designated account.'
    },
    {
      q: 'What is the working arrangement at Webliix?',
      a: 'We operate as a remote-first, agile agency. Roles can be full-time, contract, or project-based with flexible working schedules.'
    },
    {
      q: 'How quickly do you respond to applications?',
      a: 'We review all submissions within 2 business days. If there is a mutual fit, our team reaches out directly via WhatsApp or email to schedule a conversation.'
    }
  ];

  return (
    <div className="relative min-h-screen pt-24 sm:pt-28 pb-14 sm:pb-20 px-4 sm:px-6 max-w-7xl mx-auto space-y-12 sm:space-y-20">
      <Helmet>
        <title>Careers &amp; Agency Partner Program | Join Webliix</title>
        <meta
          name="description"
          content="Join Webliix as a developer, designer, or growth partner. Explore remote careers, collaborative culture, high-impact client projects, and recurring partner revenue shares."
        />
        <meta name="keywords" content="Webliix careers, web developer jobs India, remote React developer, partner program, digital marketing partnership" />
        <link rel="canonical" href="https://webliix.com/careers" />
        <meta property="og:title" content={`Careers & Growth Partner Program | ${siteConfig.brand.name}`} />
        <meta property="og:description" content="Join our web development, SEO, and strategic partner teams. Remote-first culture and high-impact projects." />
        <meta property="og:url" content="https://webliix.com/careers" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://webliix.com/og-image.jpg" />
        <meta property="og:site_name" content="Webliix" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={`Careers & Growth Partner Program | ${siteConfig.brand.name}`} />
        <meta name="twitter:description" content="Join our web development, SEO, and strategic partner teams. Remote-first culture and high-impact projects." />
        <meta name="twitter:image" content="https://webliix.com/og-image.jpg" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": "https://webliix.com/careers#webpage",
            "url": "https://webliix.com/careers",
            "name": "Careers & Growth Partner Program at Webliix",
            "description": "Career opportunities and strategic growth partner program at Webliix.",
            "isPartOf": {
              "@type": "WebSite",
              "@id": "https://webliix.com/#website",
              "url": "https://webliix.com",
              "name": "Webliix"
            }
          })}
        </script>
      </Helmet>

      {/* Dynamic Breadcrumbs */}
      <Breadcrumbs />

      {/* Hero Header */}
      <div className="!mt-4 sm:!mt-6 text-center max-w-3xl mx-auto space-y-4">

        <h1 className="text-[28px] sm:text-5xl lg:text-6xl font-display font-extrabold text-theme-text leading-tight">
          Careers &amp; Agency Growth Partner Program at <span className="text-shimmer">Webliix</span>
        </h1>
        <p className="text-theme-muted text-[15px] sm:text-lg leading-relaxed">
          Join an agile engineering and design collective. Whether you want to craft high-performance code, design spatial interfaces, or collaborate as a strategic growth partner, thrive with us.
        </p>

        {/* Hero CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <a href="#open-roles">
            <WebliixButton variant="primary" size="lg" icon={ArrowUpRight}>
              View Open Roles
            </WebliixButton>
          </a>
          <a href="#career-form">
            <WebliixButton variant="secondary" size="lg" icon={Handshake}>
              Partner Network
            </WebliixButton>
          </a>
        </div>
      </div>

      {/* Stats Summary Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <WebliixCard variant="stat" className="p-5 sm:p-6 text-center border border-theme-border">
          <div className="text-3xl sm:text-5xl font-display font-extrabold text-theme-primary mb-1">
            100%
          </div>
          <div className="text-xs uppercase tracking-wider font-semibold text-theme-muted">
            Remote &amp; Async
          </div>
        </WebliixCard>

        <WebliixCard variant="stat" className="p-5 sm:p-6 text-center border border-theme-border">
          <div className="text-3xl sm:text-5xl font-display font-extrabold text-theme-primary mb-1">
            Revenue
          </div>
          <div className="text-xs uppercase tracking-wider font-semibold text-theme-muted">
            Share Distribution
          </div>
        </WebliixCard>

        <WebliixCard variant="stat" className="p-5 sm:p-6 text-center border border-theme-border">
          <div className="text-3xl sm:text-5xl font-display font-extrabold text-theme-primary mb-1">
            48h
          </div>
          <div className="text-xs uppercase tracking-wider font-semibold text-theme-muted">
            Response Guarantee
          </div>
        </WebliixCard>

        <WebliixCard variant="stat" className="p-5 sm:p-6 text-center border border-theme-border">
          <div className="text-3xl sm:text-5xl font-display font-extrabold text-theme-primary mb-1">
            Global
          </div>
          <div className="text-xs uppercase tracking-wider font-semibold text-theme-muted">
            Client Impact
          </div>
        </WebliixCard>
      </div>


      {/* WHY JOIN WEBLIIX CULTURE & PERKS */}
      <section className="space-y-8 pt-4">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-theme-primary font-bold">
            Life at Webliix
          </span>
          <h2 className="text-2xl sm:text-4xl font-display font-bold text-theme-text">
            Why You’ll Love Working With Us
          </h2>
          <p className="text-theme-muted text-xs sm:text-sm">
            We operate without corporate bureaucracy. High autonomy, rapid execution, and rewarding compensation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companyPerks.map((perk, i) => (
            <WebliixCard key={i} variant="feature" className="p-6 space-y-3">
              <span className="p-3 theme-rounded-card bg-theme-primary/15 border border-theme-primary/30 text-theme-primary inline-block">
                <perk.icon className="w-5 h-5" />
              </span>
              <h3 className="text-lg font-display font-bold text-theme-text">
                {perk.title}
              </h3>
              <p className="text-xs sm:text-sm text-theme-muted leading-relaxed">
                {perk.desc}
              </p>
            </WebliixCard>
          ))}
        </div>
      </section>

      {/* OPEN POSITIONS SECTION */}
      <section id="open-roles" className="space-y-8 pt-4">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-theme-primary font-bold">
            Join the Team
          </span>
          <h2 className="text-2xl sm:text-4xl font-display font-bold text-theme-text">
            Open Positions &amp; Partner Roles
          </h2>
          <p className="text-theme-muted text-xs sm:text-sm">
            Explore current opportunities across engineering, product design, and growth.
          </p>
        </div>

        {rolesLoading ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((idx) => (
              <div
                key={idx}
                className="p-6 sm:p-8 theme-rounded-card glass-spatial border border-theme-border/60 animate-pulse space-y-4"
              >
                <div className="h-5 w-1/3 bg-theme-primary/20 rounded" />
                <div className="h-7 w-2/3 bg-theme-border/40 rounded" />
                <div className="h-16 w-full bg-theme-border/30 rounded" />
                <div className="h-10 w-36 bg-theme-primary/20 rounded ml-auto" />
              </div>
            ))}
          </div>
        ) : rolesError ? (
          <WebliixCard variant="panel" className="p-6 text-center space-y-3 border border-theme-border/70">
            <p className="text-sm text-theme-muted">{rolesError}</p>
            <WebliixButton
              variant="secondary"
              size="sm"
              onClick={() => {
                setRolesLoading(true);
                setRolesError('');
                fetchActiveJobOpenings()
                  .then((list) => setOpenRoles(list))
                  .catch((err) => setRolesError(err?.message || 'Unable to load current openings right now.'))
                  .finally(() => setRolesLoading(false));
              }}
            >
              Retry Loading Roles
            </WebliixButton>
          </WebliixCard>
        ) : openRoles.length === 0 ? (
          <WebliixCard variant="panel" className="p-8 text-center space-y-3 border border-theme-border/70">
            <h3 className="text-lg font-display font-bold text-theme-text">
              No Scheduled Openings Right Now
            </h3>
            <p className="text-xs sm:text-sm text-theme-muted max-w-lg mx-auto">
              You can still submit a general application or join our Strategic Growth Partner Network using the application portal below.
            </p>
          </WebliixCard>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {openRoles.map((role) => {
              const RoleIcon = resolveRoleIcon(role);
              const reqItems = parseRequirementsList(role.requirements);
              const roleTag = role.department || (role.applicationType === 'partner' ? 'Strategic Partner' : 'Webliix Team');
              return (
                <WebliixCard
                  key={role.id}
                  variant="featured"
                  className="p-6 sm:p-8 flex flex-col justify-between space-y-6 border border-theme-border/80 hover:border-theme-primary transition-all duration-300"
                >
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="p-3 theme-rounded-card bg-theme-primary/15 border border-theme-primary/30 text-theme-primary shrink-0">
                          <RoleIcon className="w-6 h-6" />
                        </span>
                        <div>
                          <span className="px-2.5 py-0.5 theme-rounded-badge text-[10px] font-mono font-bold uppercase tracking-wider bg-theme-primary/15 text-theme-primary border border-theme-primary/30">
                            {roleTag}
                          </span>
                          <h3 className="text-xl font-display font-bold text-theme-text mt-1">
                            {role.title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-theme-muted">
                      <span className="flex items-center gap-1">
                        <Briefcase className="w-3.5 h-3.5 text-theme-primary" /> {role.type}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-theme-primary" /> {role.location}
                      </span>
                      {role.experience && (
                        <>
                          <span>•</span>
                          <span>Exp: {role.experience}</span>
                        </>
                      )}
                    </div>

                    {role.description && (
                      <p className="text-xs sm:text-sm text-theme-muted leading-relaxed">
                        {role.description}
                      </p>
                    )}

                    {reqItems.length > 0 && (
                      <div className="space-y-2 pt-2 border-t border-theme-border/40">
                        <span className="text-[11px] font-mono font-bold text-theme-primary uppercase tracking-wider block">
                          What We Look For:
                        </span>
                        <ul className="space-y-1.5 text-xs text-theme-text">
                          {reqItems.map((req, j) => (
                            <li key={j} className="flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-theme-primary shrink-0 mt-0.5" />
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-theme-border/60 flex flex-wrap items-center justify-between gap-3">
                    <span className="text-[11px] font-mono text-theme-muted">
                      {role.compensation || '48-hour response guarantee'}
                    </span>
                    <WebliixButton
                      variant="primary"
                      size="sm"
                      icon={ArrowUpRight}
                      onClick={() => handleRoleSelect(role)}
                    >
                      {role.applicationType === 'partner' ? 'Join as Partner' : 'Apply for Role'}
                    </WebliixButton>
                  </div>
                </WebliixCard>
              );
            })}
          </div>
        )}
      </section>

      {/* HIRING PROCESS */}
      <section className="space-y-8 pt-4">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-theme-primary font-bold">
            Transparent Workflow
          </span>
          <h2 className="text-2xl sm:text-4xl font-display font-bold text-theme-text">
            Our 4-Stage Hiring Journey
          </h2>
          <p className="text-theme-muted text-xs sm:text-sm">
            Simple, respectful, and fast. No endless round of bureaucratic tests.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {hiringSteps.map((step, idx) => (
            <WebliixCard key={idx} variant="feature" className="p-6 space-y-3">
              <span className="text-2xl font-mono font-extrabold text-theme-primary">{step.num}</span>
              <h3 className="text-lg font-display font-bold text-theme-text">{step.title}</h3>
              <p className="text-xs text-theme-muted leading-relaxed">{step.desc}</p>
            </WebliixCard>
          ))}
        </div>
      </section>

      {/* DUAL APPLICATION FORM SECTION */}
      <section id="career-form" className="max-w-3xl mx-auto pt-6">
        <WebliixCard variant="accent" accentColor="primary" className="p-6 sm:p-10 border border-theme-primary/50 shadow-spatial space-y-8">
          
          {/* Header & Toggle Tabs */}
          <div className="text-center space-y-4 pb-4 border-b border-theme-border/60">
            <span className="px-3 py-1 theme-rounded-badge bg-theme-primary/20 text-theme-primary text-xs font-mono font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
              <FileCheck className="w-3.5 h-3.5" /> Application Portal
            </span>
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-theme-text">
              Join Webliix as a Team Member or Partner
            </h2>

            {/* Mode Switcher */}
            <div className="flex items-center justify-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => handleTypeSwitch('job')}
                className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 theme-rounded-btn text-xs font-mono font-bold transition ${
                  appType === 'job'
                    ? 'bg-theme-primary text-white shadow-spatial'
                    : 'glass-spatial text-theme-muted hover:text-theme-text border border-theme-border/60'
                }`}
              >
                <Briefcase className="w-3.5 h-3.5" />
                Job / Internship Role
              </button>
              <button
                type="button"
                onClick={() => handleTypeSwitch('partner')}
                className={`inline-flex items-center justify-center gap-1.5 px-4 py-2 theme-rounded-btn text-xs font-mono font-bold transition ${
                  appType === 'partner'
                    ? 'bg-theme-primary text-white shadow-spatial'
                    : 'glass-spatial text-theme-muted hover:text-theme-text border border-theme-border/60'
                }`}
              >
                <Handshake className="w-3.5 h-3.5" />
                Strategic Growth Partner
              </button>
            </div>
          </div>

          {formStatus === 'success' ? (
            <div className="p-8 text-center space-y-6 theme-rounded-card glass-spatial border border-theme-primary/40 shadow-spatial">
              <div className="w-16 h-16 theme-rounded-badge bg-theme-primary/15 border border-theme-primary/40 text-theme-primary shadow-spatial mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-display font-bold text-theme-text">
                  Application Received!
                </h3>
                <p className="text-sm text-theme-muted max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-theme-text">{formData.name}</strong>. Your submission for <strong className="text-theme-primary">{formData.position}</strong> has been logged. Our team will review your application within 48 hours.
                </p>
              </div>

              <div className="p-4 theme-rounded-card bg-theme-primary/10 border border-theme-primary/20 text-xs font-mono text-theme-primary max-w-md mx-auto flex items-center justify-center gap-2">
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>Want to fast-track your submission? Reach out directly to our team coordinator on WhatsApp!</span>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <a
                  href={`https://wa.me/919310181569?text=Hi%20Webliix,%20I%20just%20submitted%20my%20application%20for%20${encodeURIComponent(formData.position)}%20(Name:%20${encodeURIComponent(formData.name)}).`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WebliixButton variant="primary" size="lg" icon={MessageCircle}>
                    Message Desk on WhatsApp
                  </WebliixButton>
                </a>
                <WebliixButton
                  variant="ghost"
                  size="lg"
                  onClick={() => {
                    setFormStatus('idle');
                    setFormData({
                      applicationType: 'Job / Internship Application',
                      position: 'Frontend React / UI Engineer',
                      name: '',
                      email: '',
                      phone: '',
                      location: '',
                      experience: '1-3 Years',
                      portfolioUrl: '',
                      resumeLink: '',
                      message: '',
                      payoutMethod: 'Direct Bank Transfer / UPI',
                      payoutDetails: '',
                      clientLead: '',
                      agreementAccepted: false
                    });
                  }}
                >
                  Submit Another Application
                </WebliixButton>
              </div>
            </div>
          ) : (
            <form
              name="careers-and-partner-application"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              {/* Hidden Netlify Form Config */}
              <input type="hidden" name="form-name" value="careers-and-partner-application" />
              <input type="hidden" name="bot-field" />
              <input type="hidden" name="applicationType" value={formData.applicationType} />

              {/* Role Selection */}
              {appType === 'job' ? (
                <WebliixFieldGroup label="Position You Are Applying For" required htmlFor="app-position">
                  <WebliixSelect
                    id="app-position"
                    name="position"
                    required
                    value={formData.position}
                    onChange={(e) => {
                      const val = e.target.value;
                      const match = jobTrackOpenings.find((r) => r.title === val);
                      setSelectedOpeningId(match?.id || null);
                      setFormData((prev) => ({ ...prev, position: val }));
                    }}
                  >
                    {jobTrackOpenings.map((r) => (
                      <option key={r.id} value={r.title}>
                        {r.title}
                      </option>
                    ))}
                    <option value="General Technical Inquiries / Other">General Technical Inquiries / Other</option>
                  </WebliixSelect>
                </WebliixFieldGroup>
              ) : (
                <div className="p-3.5 theme-rounded-card bg-theme-primary/10 border border-theme-primary/20 text-xs font-mono text-theme-primary flex items-center gap-2">
                  <DollarSign className="w-4 h-4 shrink-0" />
                  <span>Registering as a <strong>Strategic Growth &amp; Referral Partner</strong></span>
                </div>
              )}

              {/* Basic Contact Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <WebliixFieldGroup label="Full Name" required htmlFor="app-name">
                  <WebliixInput
                    id="app-name"
                    name="name"
                    type="text"
                    required
                    maxLength={100}
                    placeholder="e.g. Rahul Sharma"
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                </WebliixFieldGroup>

                <WebliixFieldGroup label="Email Address" required htmlFor="app-email">
                  <WebliixInput
                    id="app-email"
                    name="email"
                    type="email"
                    required
                    maxLength={100}
                    placeholder="rahul@example.com"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </WebliixFieldGroup>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <WebliixFieldGroup label="WhatsApp / Phone Number" required htmlFor="app-phone">
                  <WebliixInput
                    id="app-phone"
                    name="phone"
                    type="tel"
                    required
                    maxLength={50}
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={handleInputChange}
                  />
                </WebliixFieldGroup>

                <WebliixFieldGroup label="Your City & State" required htmlFor="app-location">
                  <WebliixInput
                    id="app-location"
                    name="location"
                    type="text"
                    required
                    maxLength={150}
                    placeholder="e.g. Delhi NCR, Bangalore, Pune"
                    value={formData.location}
                    onChange={handleInputChange}
                  />
                </WebliixFieldGroup>
              </div>

              {/* Job Specific Fields */}
              {appType === 'job' && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <WebliixFieldGroup label="Experience Level" required htmlFor="app-experience">
                      <WebliixSelect
                        id="app-experience"
                        name="experience"
                        required
                        value={formData.experience}
                        onChange={handleInputChange}
                      >
                        <option value="Student / Fresher">Student / Fresher / Self-Taught</option>
                        <option value="1-3 Years">1 - 3 Years</option>
                        <option value="3-5 Years">3 - 5 Years</option>
                        <option value="5+ Years">5+ Years Senior / Lead</option>
                      </WebliixSelect>
                    </WebliixFieldGroup>

                    <WebliixFieldGroup
                      label="Portfolio / GitHub / LinkedIn URL"
                      required
                      htmlFor="app-portfolio"
                      hint="Link to your live projects, GitHub repository, or design portfolio."
                    >
                      <WebliixInput
                        id="app-portfolio"
                        name="portfolioUrl"
                        type="url"
                        required
                        maxLength={2048}
                        placeholder="https://github.com/yourhandle OR portfolio URL"
                        value={formData.portfolioUrl}
                        onChange={handleInputChange}
                      />
                    </WebliixFieldGroup>
                  </div>

                  <WebliixFieldGroup
                    label="Resume / CV Link (Google Drive, Dropbox, Notion)"
                    optional
                    htmlFor="app-resume"
                    hint="Ensure public link sharing is enabled so our team can review."
                  >
                    <WebliixInput
                      id="app-resume"
                      name="resumeLink"
                      type="url"
                      maxLength={2048}
                      placeholder="https://drive.google.com/your-resume-link"
                      value={formData.resumeLink}
                      onChange={handleInputChange}
                    />
                  </WebliixFieldGroup>

                  <WebliixFieldGroup
                    label="Brief Note / What Excites You About Joining Webliix?"
                    optional
                    htmlFor="app-message"
                  >
                    <WebliixTextarea
                      id="app-message"
                      name="message"
                      rows={3}
                      maxLength={5000}
                      placeholder="Tell us about a project you are proud of, or what technologies you love building with..."
                      value={formData.message}
                      onChange={handleInputChange}
                    />
                  </WebliixFieldGroup>
                </>
              )}

              {/* Marketing Partner Specific Fields */}
              {appType === 'partner' && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <WebliixFieldGroup label="Preferred Revenue Distribution Method" required htmlFor="partner-payout-method">
                      <WebliixSelect
                        id="partner-payout-method"
                        name="payoutMethod"
                        required
                        value={formData.payoutMethod}
                        onChange={handleInputChange}
                      >
                        <option value="Direct Bank Transfer / UPI">Direct Bank Transfer / UPI</option>
                        <option value="NEFT / IMPS Account Transfer">NEFT / IMPS Account Transfer</option>
                        <option value="International Wire / PayPal">International Wire / PayPal</option>
                      </WebliixSelect>
                    </WebliixFieldGroup>

                    <WebliixFieldGroup
                      label="Account Details / UPI ID for Distributions"
                      required
                      htmlFor="partner-payout-details"
                    >
                      <WebliixInput
                        id="partner-payout-details"
                        name="payoutDetails"
                        type="text"
                        required
                        maxLength={500}
                        placeholder="e.g. rahul@oksbi OR Account + IFSC"
                        value={formData.payoutDetails}
                        onChange={handleInputChange}
                      />
                    </WebliixFieldGroup>
                  </div>

                  <WebliixFieldGroup
                    label="Prospective Project / Client Lead Details"
                    optional
                    htmlFor="partner-client-lead"
                    hint="If you have an active client project to introduce, please provide brief context or requirements."
                  >
                    <WebliixTextarea
                      id="partner-client-lead"
                      name="clientLead"
                      rows={3}
                      maxLength={5000}
                      placeholder="e.g. Corporate business seeking custom web application & SEO services. Contact: 9811XXXXXX"
                      value={formData.clientLead}
                      onChange={handleInputChange}
                    />
                  </WebliixFieldGroup>

                  {/* Strategic Partnership Agreement Box */}
                  <div className="p-4 theme-rounded-card glass-spatial border border-theme-primary/30 space-y-3 bg-theme-primary/5">
                    <span className="text-xs font-mono font-bold text-theme-primary uppercase tracking-wider flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4" /> Strategic Partner Terms &amp; Scope:
                    </span>
                    <p className="text-xs text-theme-muted leading-relaxed">
                      By submitting this form, you register as a verified Webliix Strategic Partner. You become eligible for contractual revenue-share distributions for every confirmed client introduction upon receipt of verified client milestones.
                    </p>

                    <WebliixCheckbox
                      id="agreementAccepted"
                      name="agreementAccepted"
                      checked={formData.agreementAccepted}
                      onChange={handleInputChange}
                      label="I accept the Webliix Strategic Growth & Partner Service Agreement."
                    />
                  </div>
                </>
              )}

              {/* Error display */}
              {errorMessage && (
                <div className="p-3 theme-rounded-card bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-mono flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <BotShieldFields protection={botProtection} idPrefix="careers" />

              {/* Submit Button */}
              <WebliixButton
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                loading={formStatus === 'submitting'}
                disabled={formStatus === 'submitting'}
                icon={Send}
              >
                {formStatus === 'submitting'
                  ? 'Submitting Details...'
                  : appType === 'job'
                  ? 'Submit Application to Webliix'
                  : 'Activate Strategic Partner Account'}
              </WebliixButton>
            </form>
          )}
        </WebliixCard>
      </section>

      {/* FAQ SECTION */}
      <section className="space-y-6 pt-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-mono uppercase tracking-widest text-theme-primary font-bold">
            Frequently Asked Questions
          </span>
          <h2 className="text-2xl sm:text-4xl font-display font-bold text-theme-text">
            Careers &amp; Opportunities FAQ
          </h2>
          <p className="text-theme-muted text-xs sm:text-sm">
            Everything you need to know about working with or partnering with Webliix.
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="theme-rounded-card glass-spatial border border-theme-border/60 overflow-hidden transition-colors"
            >
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 hover:text-theme-primary transition-colors"
              >
                <span className="text-sm sm:text-base font-display font-bold text-theme-text">
                  {faq.q}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-theme-primary shrink-0 transition-transform duration-200 ${
                    openFaq === idx ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openFaq === idx && (
                <div className="px-4 sm:px-5 pb-5 text-xs sm:text-sm text-theme-muted leading-relaxed border-t border-theme-border/40 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* FINAL WHATSAPP CTA */}
      <WebliixCard
        variant="accent"
        accentColor="primary"
        className="p-8 sm:p-12 text-center space-y-6 theme-rounded-card border border-theme-primary/50 shadow-spatial-lg"
      >
        <span className="px-3 py-1 theme-rounded-badge bg-theme-primary/20 text-theme-primary text-xs font-mono font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5" /> Direct Contact
        </span>

        <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-theme-text max-w-2xl mx-auto">
          Have Questions About Joining the Webliix Team?
        </h2>

        <p className="text-sm sm:text-base text-theme-muted max-w-xl mx-auto">
          Reach out directly to our Founders &amp; Engineering Leads on WhatsApp to discuss openings, projects, or collaborations.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <a
            href="https://wa.me/919310181569?text=Hi%20Webliix,%20I'm%20interested%20in%20career%20and%20partnership%20opportunities."
            target="_blank"
            rel="noopener noreferrer"
          >
            <WebliixButton variant="primary" size="lg" icon={MessageCircle}>
              Chat with Hiring Team on WhatsApp
            </WebliixButton>
          </a>
          <a href="#career-form">
            <WebliixButton variant="secondary" size="lg" icon={ArrowUpRight}>
              Fill Application Form
            </WebliixButton>
          </a>
        </div>
      </WebliixCard>
    </div>
  );
}
