import React from 'react';

/**
 * HeroBackgroundIllustration
 * ─────────────────────────────────────────────────────────────────────────────
 * Immersive, multi-layered isometric digital ecosystem illustration for the Hero.
 * - Architectural 3D isometric grid terrain & perspective lines
 * - Floating 3D web application & mobile device wireframes (Apps & Software)
 * - Cloud server nodes & high-speed data pipelines (0.4s Fast LCP)
 * - 3D Shopify e-commerce storefront, shopping cart & growth charts (+42% Sales)
 * - Floating code tags, tech badges, and security shields
 * - 100% theme-reactive using var(--color-primary), var(--color-border), etc.
 */
export default function HeroBackgroundIllustration() {
  return (
    <div
      className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0"
      aria-hidden="true"
    >
      {/* ── Soft Ambient Spatial Glow Orbs (Desktop only to prevent mobile GPU overdraw) ─── */}
      <div
        className="hidden md:block absolute -top-24 left-1/4 w-[500px] h-[500px] rounded-full opacity-20 blur-[120px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, var(--color-primary, #6366F1) 0%, transparent 70%)' }}
      />
      <div
        className="hidden md:block absolute top-1/3 -right-20 w-[450px] h-[450px] rounded-full opacity-15 blur-[100px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #06B6D4 0%, transparent 70%)' }}
      />
      <div
        className="hidden md:block absolute -bottom-10 left-10 w-[400px] h-[400px] rounded-full opacity-15 blur-[100px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, #10B981 0%, transparent 70%)' }}
      />

      {/* ── Main Perspective Isometric Canvas SVG ─────────────────────── */}
      <svg
        className="w-full h-full min-h-[640px] opacity-40 dark:opacity-45 transition-opacity duration-300"
        viewBox="0 0 1440 820"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          {/* Isometric Technical Grid Pattern */}
          <pattern id="heroIsoGrid" width="60" height="34.64" patternUnits="userSpaceOnUse">
            <path
              d="M 0,17.32 L 30,0 L 60,17.32 L 30,34.64 Z"
              fill="none"
              stroke="var(--color-primary, #6366F1)"
              strokeOpacity="0.09"
              strokeWidth="0.8"
            />
            <circle cx="30" cy="17.32" r="1" fill="var(--color-primary, #6366F1)" fillOpacity="0.2" />
          </pattern>

          {/* Glowing Linear Gradients for Circuits */}
          <linearGradient id="primaryCyanGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--color-primary, #6366F1)" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.3" />
          </linearGradient>

          <linearGradient id="emeraldGrowthGlow" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.4" />
          </linearGradient>

          <linearGradient id="wireframeFill" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--color-primary, #6366F1)" stopOpacity="0.12" />
            <stop offset="100%" stopColor="var(--color-primary, #6366F1)" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* ── 1. EXPANSIVE PERSPECTIVE ISOMETRIC FLOOR ── */}
        <g id="iso-ground-plane">
          {/* Bottom Isometric Diamond Horizon */}
          <polygon
            points="720,180 1440,560 720,860 0,560"
            fill="url(#heroIsoGrid)"
          />
          {/* Main Axis Ray Traces */}
          <line x1="720" y1="180" x2="1440" y2="560" stroke="var(--color-primary, #6366F1)" strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="6 6" />
          <line x1="720" y1="180" x2="0" y2="560" stroke="var(--color-primary, #6366F1)" strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="6 6" />
          <line x1="720" y1="180" x2="720" y2="820" stroke="var(--color-primary, #6366F1)" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="4 8" />
        </g>

        {/* ── 2. LEFT FLANK: WEB APPS & CUSTOM SOFTWARE STACK ── */}
        <g id="apps-software-cluster" transform="translate(40, 100)">
          {/* Ambient Wireframe Desktop Browser Window */}
          <g transform="translate(30, 40)">
            {/* 3D Browser Surface */}
            <polygon points="50,140 230,50 230,220 50,310" fill="url(#wireframeFill)" stroke="var(--color-primary, #6366F1)" strokeWidth="1.6" />
            {/* Top Chrome Bar */}
            <polygon points="50,140 230,50 230,76 50,166" fill="var(--color-primary, #6366F1)" fillOpacity="0.25" />
            <circle cx="70" cy="151" r="3.5" fill="#F43F5E" />
            <circle cx="82" cy="145" r="3.5" fill="#F59E0B" />
            <circle cx="94" cy="139" r="3.5" fill="#10B981" />
            <line x1="115" y1="128" x2="210" y2="80" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />

            {/* Simulated Code Lines */}
            <line x1="70" y1="185" x2="160" y2="140" stroke="#06B6D4" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="85" y1="205" x2="195" y2="150" stroke="var(--color-primary, #6366F1)" strokeWidth="2" strokeLinecap="round" />
            <line x1="85" y1="225" x2="150" y2="192" stroke="#10B981" strokeWidth="2" strokeLinecap="round" />
            <line x1="70" y1="245" x2="175" y2="192" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
            <line x1="70" y1="265" x2="130" y2="235" stroke="var(--color-primary, #6366F1)" strokeWidth="2" strokeLinecap="round" />
          </g>

          {/* Floating Mobile Smartphone Device Mockup Beside It */}
          <g transform="translate(180, 180)">
            {/* Device Body */}
            <polygon points="40,90 120,50 120,200 40,240" fill="var(--color-card, #0f172a)" fillOpacity="0.8" stroke="#06B6D4" strokeWidth="1.8" />
            {/* Screen Inner */}
            <polygon points="45,98 115,62 115,190 45,225" fill="#06B6D4" fillOpacity="0.08" stroke="#06B6D4" strokeWidth="0.8" />
            {/* App UI Header & Feed Blocks */}
            <polygon points="50,110 110,80 110,95 50,125" fill="#06B6D4" fillOpacity="0.3" />
            <polygon points="50,135 110,105 110,135 50,165" fill="var(--color-primary, #6366F1)" fillOpacity="0.2" />
            <circle cx="80" cy="215" r="4" stroke="#06B6D4" strokeWidth="1.2" />
          </g>

          {/* Floating Tech Pill: <React & Mobile /> */}
          <g transform="translate(70, 390)">
            <rect x="0" y="0" width="135" height="26" rx="6" transform="skewY(-14)" fill="var(--color-card, #0f172a)" stroke="#06B6D4" strokeWidth="1" />
            <text x="12" y="17" fill="#06B6D4" fontSize="10" fontFamily="monospace" fontWeight="bold" transform="skewY(-14)">
              &lt;React / Mobile&gt;
            </text>
          </g>
        </g>

        {/* ── 3. CENTER / INFRASTRUCTURE: CLOUD NODES & SPEED DIAL ── */}
        <g id="cloud-and-pipeline-cluster" transform="translate(560, 20)">
          {/* Isometric Server Racks with Blinking Status Nodes */}
          <g transform="translate(20, 80)">
            {/* Server Chassis 1 */}
            <polygon points="80,10 140,40 80,70 20,40" fill="url(#wireframeFill)" stroke="var(--color-primary, #6366F1)" strokeWidth="1.4" />
            <polygon points="20,40 80,70 80,130 20,100" fill="var(--color-primary, #6366F1)" fillOpacity="0.12" stroke="var(--color-primary, #6366F1)" strokeWidth="1.4" />
            <polygon points="80,70 140,40 140,100 80,130" fill="var(--color-primary, #6366F1)" fillOpacity="0.20" stroke="var(--color-primary, #6366F1)" strokeWidth="1.4" />
            {/* Server Unit Slots */}
            <line x1="28" y1="62" x2="72" y2="84" stroke="#06B6D4" strokeWidth="1.8" />
            <circle cx="75" cy="85" r="2" fill="#10B981" />
            <line x1="28" y1="78" x2="72" y2="100" stroke="#06B6D4" strokeWidth="1.8" />
            <circle cx="75" cy="101" r="2" fill="#10B981" />
            <line x1="28" y1="94" x2="72" y2="116" stroke="#06B6D4" strokeWidth="1.8" />
            <circle cx="75" cy="117" r="2" fill="#38BDF8" />
          </g>

          {/* Floating Speed & Performance Dial Widget (99 PageSpeed) */}
          <g transform="translate(190, 70)">
            <polygon points="60,10 120,40 60,70 0,40" fill="url(#wireframeFill)" stroke="#10B981" strokeWidth="1.4" />
            <polygon points="0,40 60,70 60,120 0,90" fill="#10B981" fillOpacity="0.1" stroke="#10B981" strokeWidth="1.4" />
            <polygon points="60,70 120,40 120,90 60,120" fill="#10B981" fillOpacity="0.18" stroke="#10B981" strokeWidth="1.4" />
            {/* Speedometer Arc */}
            <path d="M 30,55 A 35,20 0 0,1 90,25" stroke="#10B981" strokeWidth="2.5" strokeDasharray="4 3" fill="none" />
            <circle cx="60" cy="40" r="3" fill="#10B981" />
            <line x1="60" y1="40" x2="82" y2="28" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" />
            {/* Speed Badge */}
            <text x="32" y="75" fill="#10B981" fontSize="10" fontFamily="monospace" fontWeight="900" transform="skewY(24)">
              99 SCORE
            </text>
          </g>

          {/* Data Highway Beams Connecting Center to Sides */}
          <path
            d="M 100,190 Q 200,280 340,320"
            stroke="url(#primaryCyanGlow)"
            strokeWidth="2"
            strokeDasharray="6 6"
            fill="none"
          />
          <circle cx="210" cy="275" r="3.5" fill="#06B6D4">
            <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite" />
          </circle>
        </g>

        {/* ── 4. RIGHT FLANK: SHOPIFY E-COMMERCE & REVENUE GROWTH ── */}
        <g id="shopify-revenue-cluster" transform="translate(1020, 60)">
          {/* Floating Isometric Shopify Storefront / Checkout Tablet */}
          <g transform="translate(40, 60)">
            {/* Store Surface Base */}
            <polygon points="120,30 260,100 120,170 -20,100" fill="url(#wireframeFill)" stroke="var(--color-primary, #6366F1)" strokeWidth="1.8" />
            {/* Striped Canopy / Awning */}
            <polygon points="20,80 80,50 140,80 80,110" fill="#F43F5E" fillOpacity="0.25" stroke="#F43F5E" strokeWidth="1.2" />
            <polygon points="35,72 65,57 95,72 65,87" fill="#FFFFFF" fillOpacity="0.15" />
            
            {/* 3D Shopping Cart / Bag Vector */}
            <g transform="translate(150, 40)">
              <rect x="0" y="0" width="46" height="42" rx="8" fill="#10B981" fillOpacity="0.2" stroke="#10B981" strokeWidth="1.5" transform="skewY(-18)" />
              {/* Bag Handle */}
              <path d="M 12,0 C 12,-10 34,-10 34,0" stroke="#10B981" strokeWidth="1.8" fill="none" transform="skewY(-18)" />
              {/* Tag / Price Symbol */}
              <text x="14" y="26" fill="#10B981" fontSize="14" fontFamily="sans-serif" fontWeight="900" transform="skewY(-18)">
                ₹
              </text>
            </g>
          </g>

          {/* Dynamic 3D Ascending Growth Columns (+42% Shopify Sales) */}
          <g transform="translate(10, 220)">
            {/* Bar 1 */}
            <polygon points="20,120 45,105 45,135 20,150" fill="var(--color-primary, #6366F1)" fillOpacity="0.3" stroke="var(--color-primary, #6366F1)" strokeWidth="1" />
            <polygon points="45,105 70,120 70,150 45,135" fill="var(--color-primary, #6366F1)" fillOpacity="0.4" stroke="var(--color-primary, #6366F1)" strokeWidth="1" />
            <polygon points="20,120 45,105 70,120 45,135" fill="var(--color-primary, #6366F1)" fillOpacity="0.6" stroke="var(--color-primary, #6366F1)" strokeWidth="1" />

            {/* Bar 2 (Taller) */}
            <polygon points="65,95 90,80 90,135 65,150" fill="#06B6D4" fillOpacity="0.35" stroke="#06B6D4" strokeWidth="1" />
            <polygon points="90,80 115,95 115,150 90,135" fill="#06B6D4" fillOpacity="0.5" stroke="#06B6D4" strokeWidth="1" />
            <polygon points="65,95 90,80 115,95 90,110" fill="#06B6D4" fillOpacity="0.7" stroke="#06B6D4" strokeWidth="1" />

            {/* Bar 3 (Peak Surge) */}
            <polygon points="110,60 135,45 135,135 110,150" fill="#10B981" fillOpacity="0.45" stroke="#10B981" strokeWidth="1.2" />
            <polygon points="135,45 160,60 160,150 135,135" fill="#10B981" fillOpacity="0.6" stroke="#10B981" strokeWidth="1.2" />
            <polygon points="110,60 135,45 160,60 135,75" fill="#10B981" fillOpacity="0.85" stroke="#10B981" strokeWidth="1.2" />

            {/* Upward Growth Arrow Trajectory */}
            <path
              d="M 45,105 L 90,80 L 135,45 L 180,10"
              stroke="url(#emeraldGrowthGlow)"
              strokeWidth="2.5"
              strokeDasharray="4 3"
              fill="none"
            />
            <polygon points="180,10 168,14 175,22" fill="#10B981" />
            
            {/* Metric Floating Badge */}
            <g transform="translate(130, -5)">
              <rect x="0" y="0" width="85" height="22" rx="4" fill="var(--color-card, #0f172a)" stroke="#10B981" strokeWidth="1.2" />
              <text x="8" y="15" fill="#10B981" fontSize="9" fontFamily="monospace" fontWeight="900">
                +42% SALES
              </text>
            </g>
          </g>

          {/* 3D Security & Tech Care Shield Vector */}
          <g transform="translate(220, 260)">
            <path
              d="M 40,10 L 70,25 L 70,60 C 70,85 40,105 40,105 C 40,105 10,85 10,60 L 10,25 Z"
              fill="var(--color-card, #0f172a)"
              stroke="var(--color-primary, #6366F1)"
              strokeWidth="1.5"
            />
            <path
              d="M 40,25 L 58,35 L 58,58 C 58,74 40,88 40,88 C 40,88 22,74 22,58 L 22,35 Z"
              fill="var(--color-primary, #6366F1)"
              fillOpacity="0.2"
            />
            {/* Checkmark inside Shield */}
            <path d="M 28,52 L 36,60 L 52,44" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <text x="0" y="125" fill="#94A3B8" fontSize="8" fontFamily="monospace" fontWeight="bold">
              24/7 CARE
            </text>
          </g>
        </g>

        {/* ── 5. DISTRIBUTED DATA NODES & FLOATING MICRO TELEMETRY ── */}
        <g id="telemetry-and-particles">
          {/* Left Circuit Path */}
          <path d="M 0,420 L 120,420 L 200,460 L 320,460" stroke="var(--color-primary, #6366F1)" strokeWidth="1.2" strokeOpacity="0.3" strokeDasharray="4 6" fill="none" />
          <circle cx="120" cy="420" r="3" fill="var(--color-primary, #6366F1)" />
          <circle cx="320" cy="460" r="3" fill="#06B6D4" />

          {/* Right Circuit Path */}
          <path d="M 1440,380 L 1320,380 L 1240,420 L 1100,420" stroke="#10B981" strokeWidth="1.2" strokeOpacity="0.3" strokeDasharray="4 6" fill="none" />
          <circle cx="1320" cy="380" r="3" fill="#10B981" />
          <circle cx="1100" cy="420" r="3" fill="#06B6D4" />

          {/* Floating Isometric Polyhedra Prisms */}
          <polygon points="480,520 510,505 540,520 510,535" fill="var(--color-primary, #6366F1)" fillOpacity="0.3" stroke="var(--color-primary, #6366F1)" strokeWidth="1" />
          <polygon points="480,520 510,535 510,565 480,550" fill="var(--color-primary, #6366F1)" fillOpacity="0.15" stroke="var(--color-primary, #6366F1)" strokeWidth="1" />
          <polygon points="540,520 510,535 510,565 540,550" fill="var(--color-primary, #6366F1)" fillOpacity="0.45" stroke="var(--color-primary, #6366F1)" strokeWidth="1" />

          <polygon points="980,480 1005,465 1030,480 1005,495" fill="#06B6D4" fillOpacity="0.3" stroke="#06B6D4" strokeWidth="1" />
          <polygon points="980,480 1005,495 1005,520 980,505" fill="#06B6D4" fillOpacity="0.15" stroke="#06B6D4" strokeWidth="1" />
          <polygon points="1030,480 1005,495 1005,520 1030,505" fill="#06B6D4" fillOpacity="0.45" stroke="#06B6D4" strokeWidth="1" />
        </g>
      </svg>
    </div>
  );
}
