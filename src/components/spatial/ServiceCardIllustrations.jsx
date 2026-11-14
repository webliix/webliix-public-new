import React from 'react';

/**
 * ServiceCardIllustrations — Rich, Colorful Visual Illustrations for Service Cards
 * ─────────────────────────────────────────────────────────────────────────────
 * Handcrafted, high-detail SVG illustrations with layered depth, vibrant colors,
 * soft shadows, and clean modern product metaphors:
 * 1. brand-launchkit: Rocket launching into orbit + Verified SSL Shield + 5-Day Live Flag
 * 2. quick-ecommerce: 3D Shopping Cart + Mobile Checkout + UPI/Card + 42% Sales Chart
 * 3. website-dev: Outdated Boring Site transforming into Ultra-Fast 99 PageSpeed UI
 * 4. web-app-development: Layered SaaS Dashboard + Cloud Database + API Workflow
 * 5. mobile-app-development: Dual iOS/Android Devices with Floating Notifications
 * 6. software-development: 24/7 Cyber Shield + Precision Maintenance Gears + 99.9% ECG
 */

export function ServiceCardIllustration({ serviceId }) {
  switch (serviceId) {
    case 'brand-launchkit':
      return (
        <div className="w-full h-32 my-2 rounded-xl bg-gradient-to-br from-indigo-950/20 via-purple-950/15 to-transparent border border-indigo-500/20 p-2 flex items-center justify-center overflow-hidden relative group-hover:border-indigo-400/40 transition-all duration-300">
          <svg className="w-full h-full max-h-28" viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="rocketBody" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="60%" stopColor="#E0E7FF" />
                <stop offset="100%" stopColor="#A5B4FC" />
              </linearGradient>
              <linearGradient id="rocketFin" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F43F5E" />
                <stop offset="100%" stopColor="#BE123C" />
              </linearGradient>
              <linearGradient id="flameGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FBBF24" />
                <stop offset="50%" stopColor="#F97316" />
                <stop offset="100%" stopColor="#EF4444" />
              </linearGradient>
              <linearGradient id="badgeGradLaunch" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6366F1" />
                <stop offset="100%" stopColor="#4F46E5" />
              </linearGradient>
              <filter id="glowLaunch" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#6366F1" floodOpacity="0.3" />
              </filter>
            </defs>

            {/* Orbit Rings & Celestial Stars */}
            <ellipse cx="140" cy="65" rx="120" ry="38" stroke="#6366F1" strokeWidth="1" strokeDasharray="3 4" strokeOpacity="0.3" />
            <ellipse cx="140" cy="65" rx="75" ry="24" stroke="#8B5CF6" strokeWidth="1" strokeOpacity="0.25" />
            <circle cx="45" cy="25" r="2.5" fill="#FDE047" opacity="0.9" />
            <circle cx="280" cy="35" r="2" fill="#A78BFA" opacity="0.8" />
            <circle cx="85" cy="95" r="1.5" fill="#60A5FA" opacity="0.7" />
            <circle cx="250" cy="90" r="2" fill="#F472B6" opacity="0.8" />

            {/* Floating Verified Domain Badge Card (Left) */}
            <g transform="translate(18, 42)" filter="url(#glowLaunch)">
              <rect width="94" height="42" rx="8" fill="#0F172A" stroke="#38BDF8" strokeWidth="1.2" />
              <circle cx="20" cy="21" r="10" fill="#0284C7" fillOpacity="0.2" />
              <path d="M16 21 L19 24 L25 17" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <text x="36" y="18" fill="#F8FAFC" fontSize="8" fontFamily="monospace" fontWeight="bold">DOMAIN &amp; SSL</text>
              <text x="36" y="29" fill="#38BDF8" fontSize="7" fontFamily="monospace" fontWeight="bold">100% OWNED</text>
            </g>

            {/* Jet Exhaust Flame */}
            <g transform="translate(138, 56) rotate(45)">
              <path d="M-6 0 C-6 18, 0 28, 0 28 C0 28, 6 18, 6 0 Z" fill="url(#flameGrad)" />
              <path d="M-3 0 C-3 10, 0 16, 0 16 C0 10, 3 10, 3 0 Z" fill="#FEF08A" />
            </g>

            {/* Rocket Illustration */}
            <g transform="translate(160, 42) rotate(45)" filter="url(#glowLaunch)">
              {/* Fins */}
              <path d="M-14 20 L-20 32 L-8 30 Z" fill="url(#rocketFin)" />
              <path d="M14 20 L20 32 L8 30 Z" fill="url(#rocketFin)" />
              {/* Rocket Fuselage */}
              <path d="M0 -22 C12 -6, 12 24, 8 30 L-8 30 C-12 24, -12 -6, 0 -22 Z" fill="url(#rocketBody)" />
              {/* Porthole Window */}
              <circle cx="0" cy="2" r="5.5" fill="#38BDF8" stroke="#1E293B" strokeWidth="1.5" />
              <circle cx="-1.5" cy="0.5" r="1.8" fill="#FFFFFF" />
              {/* Nose Cone */}
              <path d="M0 -22 C-5 -12, -7 -4, -8 0 L8 0 C7 -4, 5 -12, 0 -22 Z" fill="url(#rocketFin)" />
            </g>

            {/* LaunchKit Turnkey Milestone Card (Right) */}
            <g transform="translate(205, 30)" filter="url(#glowLaunch)">
              <rect width="98" height="48" rx="8" fill="#0F172A" stroke="#818CF8" strokeWidth="1.2" />
              <rect x="8" y="10" width="82" height="14" rx="4" fill="url(#badgeGradLaunch)" />
              <text x="16" y="20" fill="#FFFFFF" fontSize="8" fontFamily="monospace" fontWeight="900" letterSpacing="0.5">5-DAY LAUNCH</text>
              <circle cx="16" cy="35" r="3.5" fill="#10B981" />
              <text x="25" y="38" fill="#10B981" fontSize="7.5" fontFamily="monospace" fontWeight="bold">GMB + BRANDING</text>
            </g>
          </svg>
        </div>
      );

    case 'quick-ecommerce':
      return (
        <div className="w-full h-32 my-2 rounded-xl bg-gradient-to-br from-emerald-950/20 via-cyan-950/15 to-transparent border border-emerald-500/20 p-2 flex items-center justify-center overflow-hidden relative group-hover:border-emerald-400/40 transition-all duration-300">
          <svg className="w-full h-full max-h-28" viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="cartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#10B981" />
                <stop offset="100%" stopColor="#059669" />
              </linearGradient>
              <linearGradient id="cardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1E293B" />
                <stop offset="100%" stopColor="#0F172A" />
              </linearGradient>
              <linearGradient id="growthChart" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#06B6D4" />
                <stop offset="100%" stopColor="#10B981" />
              </linearGradient>
              <filter id="glowEcom" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#10B981" floodOpacity="0.25" />
              </filter>
            </defs>

            {/* Background Data Wave */}
            <path d="M10 95 Q 80 85, 150 65 T 310 20" stroke="#10B981" strokeWidth="1.5" strokeDasharray="3 3" strokeOpacity="0.3" />

            {/* Mobile Storefront Card (Left) */}
            <g transform="translate(16, 16)" filter="url(#glowEcom)">
              <rect width="90" height="88" rx="10" fill="url(#cardGrad)" stroke="#334155" strokeWidth="1.2" />
              {/* Product Thumbnail */}
              <rect x="10" y="10" width="70" height="34" rx="6" fill="#0284C7" fillOpacity="0.15" stroke="#38BDF8" strokeWidth="0.8" />
              {/* Mini Sneaker/Product Icon */}
              <path d="M26 32 C32 24, 45 22, 54 26 L62 26 C64 30, 60 34, 48 34 Z" fill="#38BDF8" />
              <rect x="10" y="50" width="45" height="5" rx="2.5" fill="#F8FAFC" />
              <rect x="10" y="59" width="30" height="4" rx="2" fill="#64748B" />
              {/* Price Pill */}
              <rect x="10" y="68" width="70" height="13" rx="3.5" fill="url(#cartGrad)" />
              <text x="18" y="77" fill="#FFFFFF" fontSize="7" fontFamily="monospace" fontWeight="bold">1-CLICK CHECKOUT</text>
            </g>

            {/* 3D Shopping Cart & Coins (Center) */}
            <g transform="translate(125, 26)" filter="url(#glowEcom)">
              <circle cx="28" cy="30" r="28" fill="#10B981" fillOpacity="0.1" stroke="#10B981" strokeWidth="1" />
              {/* Shopping Cart Body */}
              <path d="M12 18 L18 18 L24 38 L42 38 L46 24 L20 24" stroke="#10B981" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="#10B981" fillOpacity="0.2" />
              <circle cx="26" cy="43" r="3" fill="#10B981" />
              <circle cx="40" cy="43" r="3" fill="#10B981" />
              {/* Floating Package in Cart */}
              <rect x="23" y="14" width="12" height="12" rx="2" fill="#F59E0B" transform="rotate(12 29 20)" />
              {/* Floating Gold Coin */}
              <circle cx="46" cy="14" r="7" fill="#FBBF24" stroke="#D97706" strokeWidth="1" />
              <text x="44" y="17" fill="#78350F" fontSize="8" fontFamily="monospace" fontWeight="bold">₹</text>
            </g>

            {/* Shopify +42% Sales Surge Card (Right) */}
            <g transform="translate(195, 20)" filter="url(#glowEcom)">
              <rect width="108" height="80" rx="10" fill="url(#cardGrad)" stroke="#10B981" strokeWidth="1.2" />
              <text x="12" y="18" fill="#94A3B8" fontSize="7.5" fontFamily="monospace" fontWeight="bold">SHOPIFY &amp; E-COM</text>
              <text x="12" y="38" fill="#10B981" fontSize="18" fontFamily="monospace" fontWeight="900">+42%</text>
              <text x="64" y="37" fill="#F8FAFC" fontSize="8" fontFamily="sans-serif" fontWeight="bold">SALES</text>
              
              {/* Trend Vector Bars */}
              <g transform="translate(12, 48)">
                <rect x="0" y="14" width="12" height="12" rx="2" fill="#334155" />
                <rect x="18" y="9" width="12" height="17" rx="2" fill="#0284C7" />
                <rect x="36" y="5" width="12" height="21" rx="2" fill="#06B6D4" />
                <rect x="54" y="0" width="12" height="26" rx="2" fill="url(#cartGrad)" />
                {/* Growth Arrow */}
                <path d="M4 14 L24 8 L42 5 L60 0" stroke="#FBBF24" strokeWidth="2" strokeLinecap="round" />
              </g>
            </g>
          </svg>
        </div>
      );

    case 'website-dev':
      return (
        <div className="w-full h-32 my-2 rounded-xl bg-gradient-to-br from-cyan-950/20 via-blue-950/15 to-transparent border border-cyan-500/20 p-2 flex items-center justify-center overflow-hidden relative group-hover:border-cyan-400/40 transition-all duration-300">
          <svg className="w-full h-full max-h-28" viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="speedGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#10B981" />
                <stop offset="100%" stopColor="#06B6D4" />
              </linearGradient>
              <linearGradient id="modernWindow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1E293B" />
                <stop offset="100%" stopColor="#0F172A" />
              </linearGradient>
              <filter id="glowWeb" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#06B6D4" floodOpacity="0.25" />
              </filter>
            </defs>

            {/* Transformation Arrow (Center) */}
            <g transform="translate(112, 54)">
              <circle cx="16" cy="0" r="14" fill="#0284C7" fillOpacity="0.15" stroke="#38BDF8" strokeWidth="1" />
              <path d="M10 0 L20 0 M16 -4 L20 0 L16 4" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <text x="4" y="24" fill="#38BDF8" fontSize="7" fontFamily="monospace" fontWeight="bold">REDESIGN</text>
            </g>

            {/* Outdated Dull Site (Left) */}
            <g transform="translate(14, 18)" opacity="0.65">
              <rect width="90" height="78" rx="8" fill="#18181B" stroke="#71717A" strokeWidth="1.2" />
              {/* Broken Window Header */}
              <rect x="0" y="0" width="90" height="16" rx="8" fill="#27272A" />
              <circle cx="12" cy="8" r="2.5" fill="#EF4444" />
              <circle cx="20" cy="8" r="2.5" fill="#71717A" />
              <rect x="32" y="5" width="46" height="6" rx="3" fill="#3F3F46" />
              {/* Cluttered Old Layout */}
              <rect x="10" y="24" width="70" height="12" rx="2" fill="#3F3F46" />
              <rect x="10" y="40" width="32" height="20" rx="2" fill="#27272A" stroke="#52525B" strokeWidth="1" />
              <rect x="46" y="40" width="34" height="6" rx="2" fill="#52525B" />
              <rect x="46" y="49" width="28" height="4" rx="2" fill="#3F3F46" />
              <rect x="10" y="64" width="70" height="6" rx="2" fill="#EF4444" fillOpacity="0.2" />
              <text x="18" y="69" fill="#F87171" fontSize="5.5" fontFamily="monospace" fontWeight="bold">SLOW • 0 LEADS</text>
            </g>

            {/* High-Converting Modern Webliix Site (Right) */}
            <g transform="translate(150, 12)" filter="url(#glowWeb)">
              <rect width="154" height="92" rx="10" fill="url(#modernWindow)" stroke="#06B6D4" strokeWidth="1.4" />
              {/* Window Titlebar */}
              <rect x="0" y="0" width="154" height="18" rx="10" fill="#0F172A" />
              <circle cx="14" cy="9" r="3" fill="#EF4444" />
              <circle cx="23" cy="9" r="3" fill="#F59E0B" />
              <circle cx="32" cy="9" r="3" fill="#10B981" />
              <rect x="45" y="6" width="60" height="7" rx="3.5" fill="#0284C7" fillOpacity="0.25" />
              <text x="52" y="12" fill="#38BDF8" fontSize="6" fontFamily="monospace">webliix.com</text>

              {/* Modern Grid & Hero */}
              <rect x="12" y="26" width="68" height="18" rx="4" fill="url(#speedGrad)" />
              <text x="18" y="38" fill="#FFFFFF" fontSize="8" fontFamily="display" fontWeight="bold">CONVERTS 3X</text>

              {/* PageSpeed 99 Score Gauge */}
              <g transform="translate(88, 24)">
                <rect width="54" height="34" rx="6" fill="#10B981" fillOpacity="0.12" stroke="#10B981" strokeWidth="1" />
                <circle cx="27" cy="17" r="12" stroke="#10B981" strokeWidth="2.5" strokeDasharray="60 15" />
                <text x="20" y="20" fill="#10B981" fontSize="10" fontFamily="monospace" fontWeight="900">99</text>
                <text x="9" y="30" fill="#10B981" fontSize="5" fontFamily="monospace" fontWeight="bold">PAGESPEED</text>
              </g>

              {/* Interactive Features Strip */}
              <g transform="translate(12, 50)">
                <rect x="0" y="0" width="40" height="32" rx="4" fill="#0284C7" fillOpacity="0.15" stroke="#0284C7" strokeWidth="0.8" />
                <text x="6" y="12" fill="#38BDF8" fontSize="6" fontFamily="monospace" fontWeight="bold">REACT/NEXT</text>
                <text x="6" y="24" fill="#F8FAFC" fontSize="7" fontFamily="monospace" fontWeight="bold">0.4s LOAD</text>

                <rect x="45" y="0" width="85" height="32" rx="4" fill="#10B981" fillOpacity="0.12" stroke="#10B981" strokeWidth="0.8" />
                <text x="51" y="12" fill="#10B981" fontSize="6.5" fontFamily="monospace" fontWeight="bold">LEAD MAGNET ACTIVE</text>
                <text x="51" y="24" fill="#F8FAFC" fontSize="7.5" fontFamily="sans-serif" fontWeight="bold">+145% Revenue</text>
              </g>
            </g>
          </svg>
        </div>
      );

    case 'web-app-development':
      return (
        <div className="w-full h-32 my-2 rounded-xl bg-gradient-to-br from-violet-950/20 via-purple-950/15 to-transparent border border-violet-500/20 p-2 flex items-center justify-center overflow-hidden relative group-hover:border-violet-400/40 transition-all duration-300">
          <svg className="w-full h-full max-h-28" viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="cloudGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#6D28D9" />
              </linearGradient>
              <filter id="glowApp" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#8B5CF6" floodOpacity="0.25" />
              </filter>
            </defs>

            {/* Cloud Backend Server Cylinders (Right) */}
            <g transform="translate(205, 18)" filter="url(#glowApp)">
              <rect width="98" height="84" rx="8" fill="#0F172A" stroke="#8B5CF6" strokeWidth="1.2" />
              {/* Server Stack 1 */}
              <g transform="translate(12, 12)">
                <rect width="74" height="16" rx="4" fill="#1E1B4B" stroke="#6366F1" strokeWidth="0.8" />
                <circle cx="8" cy="8" r="2.5" fill="#10B981" />
                <circle cx="16" cy="8" r="2.5" fill="#38BDF8" />
                <text x="26" y="11" fill="#C7D2FE" fontSize="6.5" fontFamily="monospace">POSTGRES DB</text>
              </g>
              {/* Server Stack 2 */}
              <g transform="translate(12, 34)">
                <rect width="74" height="16" rx="4" fill="#1E1B4B" stroke="#8B5CF6" strokeWidth="0.8" />
                <circle cx="8" cy="8" r="2.5" fill="#10B981" />
                <circle cx="16" cy="8" r="2.5" fill="#A855F7" />
                <text x="26" y="11" fill="#E9D5FF" fontSize="6.5" fontFamily="monospace">NODE / JAVA API</text>
              </g>
              {/* Server Stack 3 */}
              <g transform="translate(12, 56)">
                <rect width="74" height="16" rx="4" fill="#1E1B4B" stroke="#06B6D4" strokeWidth="0.8" />
                <circle cx="8" cy="8" r="2.5" fill="#10B981" />
                <circle cx="16" cy="8" r="2.5" fill="#06B6D4" />
                <text x="26" y="11" fill="#BAE6FD" fontSize="6.5" fontFamily="monospace">AWS CLOUD DOCKER</text>
              </g>
            </g>

            {/* Connecting Data Bus Lines */}
            <path d="M165 42 L205 42 M165 65 L205 65" stroke="#A78BFA" strokeWidth="1.5" strokeDasharray="3 3" />

            {/* Full-Stack Code & SaaS Dashboard (Left) */}
            <g transform="translate(16, 12)" filter="url(#glowApp)">
              <rect width="150" height="94" rx="10" fill="#0F172A" stroke="#6366F1" strokeWidth="1.2" />
              {/* Terminal Title */}
              <rect x="0" y="0" width="150" height="18" rx="10" fill="#1E1B4B" />
              <circle cx="12" cy="9" r="2.5" fill="#EF4444" />
              <circle cx="20" cy="9" r="2.5" fill="#F59E0B" />
              <circle cx="28" cy="9" r="2.5" fill="#10B981" />
              <text x="38" y="12" fill="#A5B4FC" fontSize="6.5" fontFamily="monospace">saas-core.tsx</text>

              {/* Interactive Code Lines with Syntax Colors */}
              <g transform="translate(12, 26)">
                <text x="0" y="10" fill="#F43F5E" fontSize="7.5" fontFamily="monospace" fontWeight="bold">const</text>
                <text x="30" y="10" fill="#F8FAFC" fontSize="7.5" fontFamily="monospace">app = createSaaS();</text>
                
                <text x="0" y="24" fill="#38BDF8" fontSize="7.5" fontFamily="monospace" fontWeight="bold">POST</text>
                <text x="26" y="24" fill="#A78BFA" fontSize="7.5" fontFamily="monospace">/api/v1/auth/jwt</text>
                
                <rect x="0" y="32" width="126" height="24" rx="4" fill="#1E293B" stroke="#334155" strokeWidth="0.8" />
                <circle cx="10" cy="44" r="3" fill="#10B981" />
                <text x="18" y="42" fill="#10B981" fontSize="7" fontFamily="monospace" fontWeight="bold">STATUS: 200 OK</text>
                <text x="18" y="51" fill="#94A3B8" fontSize="6.5" fontFamily="monospace">Latency: 14ms • Scalable</text>
              </g>
            </g>
          </svg>
        </div>
      );

    case 'mobile-app-development':
      return (
        <div className="w-full h-32 my-2 rounded-xl bg-gradient-to-br from-pink-950/20 via-purple-950/15 to-transparent border border-pink-500/20 p-2 flex items-center justify-center overflow-hidden relative group-hover:border-pink-400/40 transition-all duration-300">
          <svg className="w-full h-full max-h-28" viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="phoneScreen" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1E293B" />
                <stop offset="100%" stopColor="#0F172A" />
              </linearGradient>
              <linearGradient id="appPill" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#EC4899" />
                <stop offset="100%" stopColor="#BE185D" />
              </linearGradient>
              <filter id="glowMobile" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#EC4899" floodOpacity="0.25" />
              </filter>
            </defs>

            {/* Smartphone 1 (Left: iOS style) */}
            <g transform="translate(30, 8)" filter="url(#glowMobile)">
              <rect width="64" height="102" rx="14" fill="#020617" stroke="#EC4899" strokeWidth="1.5" />
              <rect x="4" y="4" width="56" height="94" rx="10" fill="url(#phoneScreen)" />
              {/* Dynamic Island */}
              <rect x="22" y="8" width="20" height="5" rx="2.5" fill="#000000" />
              {/* App UI Header */}
              <circle cx="16" cy="24" r="5" fill="#EC4899" />
              <rect x="26" y="21" width="28" height="5" rx="2" fill="#F8FAFC" />
              {/* App Feed Cards */}
              <rect x="8" y="34" width="48" height="20" rx="4" fill="#334155" />
              <rect x="8" y="58" width="48" height="24" rx="4" fill="#1E293B" stroke="#475569" strokeWidth="0.8" />
              {/* Floating Action Button */}
              <circle cx="48" cy="74" r="5" fill="url(#appPill)" />
              <text x="46" y="77" fill="#FFFFFF" fontSize="7" fontWeight="bold">+</text>
            </g>

            {/* Touch Interaction Gesture Wave (Center) */}
            <g transform="translate(108, 48)">
              <circle cx="14" cy="14" r="14" stroke="#F43F5E" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
              <circle cx="14" cy="14" r="8" fill="#F43F5E" fillOpacity="0.2" />
              <circle cx="14" cy="14" r="3" fill="#F43F5E" />
            </g>

            {/* Smartphone 2 (Right: Android & Store specs) */}
            <g transform="translate(150, 14)" filter="url(#glowMobile)">
              <rect width="145" height="88" rx="10" fill="url(#phoneScreen)" stroke="#A855F7" strokeWidth="1.2" />
              <text x="14" y="20" fill="#F8FAFC" fontSize="8" fontFamily="display" fontWeight="bold">CROSS-PLATFORM APPS</text>
              <text x="14" y="32" fill="#EC4899" fontSize="7" fontFamily="monospace" fontWeight="bold">FLUTTER &amp; REACT NATIVE</text>

              {/* App Store & Play Store Pills */}
              <g transform="translate(14, 40)">
                <rect width="56" height="18" rx="4" fill="#0F172A" stroke="#38BDF8" strokeWidth="1" />
                <text x="6" y="12" fill="#38BDF8" fontSize="6.5" fontFamily="monospace" fontWeight="bold">APPLE STORE</text>

                <rect x="62" y="0" width="56" height="18" rx="4" fill="#0F172A" stroke="#10B981" strokeWidth="1" />
                <text x="68" y="12" fill="#10B981" fontSize="6.5" fontFamily="monospace" fontWeight="bold">PLAY STORE</text>
              </g>

              {/* Push Notification Banner */}
              <g transform="translate(14, 64)">
                <rect width="118" height="16" rx="4" fill="url(#appPill)" />
                <text x="8" y="11" fill="#FFFFFF" fontSize="6.5" fontFamily="monospace" fontWeight="bold">PUSH NOTIFICATIONS LIVE</text>
              </g>
            </g>
          </svg>
        </div>
      );

    case 'software-development':
    default:
      return (
        <div className="w-full h-32 my-2 rounded-xl bg-gradient-to-br from-amber-950/20 via-orange-950/15 to-transparent border border-amber-500/20 p-2 flex items-center justify-center overflow-hidden relative group-hover:border-amber-400/40 transition-all duration-300">
          <svg className="w-full h-full max-h-28" viewBox="0 0 320 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#D97706" />
              </linearGradient>
              <filter id="glowCare" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#F59E0B" floodOpacity="0.25" />
              </filter>
            </defs>

            {/* Interlocking Gears & 24/7 Security Shield (Left) */}
            <g transform="translate(24, 16)" filter="url(#glowCare)">
              {/* Security Shield */}
              <path d="M42 8 L72 16 C72 44, 42 66, 42 66 C42 66, 12 44, 12 16 Z" fill="#1E293B" stroke="url(#shieldGrad)" strokeWidth="2" />
              {/* Gear inside Shield */}
              <circle cx="42" cy="35" r="14" stroke="#FBBF24" strokeWidth="2.5" strokeDasharray="6 3" />
              <circle cx="42" cy="35" r="6" fill="#F59E0B" />
              <path d="M42 27 L42 43 M34 35 L50 35" stroke="#FFFFFF" strokeWidth="1.5" />
              {/* 24/7 Badge */}
              <rect x="22" y="70" width="40" height="12" rx="3" fill="#D97706" />
              <text x="27" y="79" fill="#FFFFFF" fontSize="7" fontFamily="monospace" fontWeight="900">24/7 CARE</text>
            </g>

            {/* 99.9% High Availability Dashboard (Right) */}
            <g transform="translate(118, 16)" filter="url(#glowCare)">
              <rect width="180" height="86" rx="10" fill="#0F172A" stroke="#F59E0B" strokeWidth="1.2" />
              {/* Header */}
              <text x="14" y="20" fill="#F8FAFC" fontSize="8" fontFamily="display" fontWeight="bold">ENTERPRISE SYSTEM CARE</text>
              <text x="14" y="32" fill="#F59E0B" fontSize="7" fontFamily="monospace" fontWeight="bold">PROACTIVE HEALTH MONITORING</text>

              {/* Uptime Metric */}
              <g transform="translate(14, 40)">
                <text x="0" y="16" fill="#10B981" fontSize="20" fontFamily="monospace" fontWeight="900">99.9%</text>
                <text x="64" y="14" fill="#94A3B8" fontSize="7" fontFamily="monospace">UPTIME SLA</text>
              </g>

              {/* Active Heartbeat ECG Line */}
              <path d="M14 68 H 65 L 72 58 L 78 76 L 85 64 L 92 68 H 166" stroke="#10B981" strokeWidth="2" strokeLinecap="round" />
              <circle cx="166" cy="68" r="3" fill="#10B981" />

              <g transform="translate(14, 74)">
                <circle cx="4" cy="4" r="2.5" fill="#10B981" />
                <text x="10" y="7" fill="#CBD5E1" fontSize="6.5" fontFamily="monospace">Auto Backups • Daily Security Audits</text>
              </g>
            </g>
          </svg>
        </div>
      );
  }
}

export default ServiceCardIllustration;
