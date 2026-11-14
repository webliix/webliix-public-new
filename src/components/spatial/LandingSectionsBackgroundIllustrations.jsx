import React from 'react';

/**
 * WhyUsBackgroundIllustration
 * ─────────────────────────────────────────────────────────────────────────────
 * Isometric architectural technology blueprint illustration for "Why Businesses Work With Webliix"
 */
export function WhyUsBackgroundIllustration() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0" aria-hidden="true">
      <svg
        className="w-full h-full opacity-20 dark:opacity-30"
        viewBox="0 0 1200 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id="whyUsGrid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="var(--color-primary, #6366F1)" strokeWidth="0.5" strokeOpacity="0.15" />
          </pattern>
        </defs>

        <rect width="100%" height="100%" fill="url(#whyUsGrid)" />

        {/* Left Side: Isometric Security & Uptime Fortress */}
        <g transform="translate(60, 120)">
          {/* Base Platform */}
          <polygon points="140,40 240,90 140,140 40,90" fill="var(--color-primary, #6366F1)" fillOpacity="0.08" stroke="var(--color-primary, #6366F1)" strokeWidth="1.2" />
          {/* Extruded Pillar */}
          <polygon points="40,90 140,140 140,200 40,150" fill="var(--color-primary, #6366F1)" fillOpacity="0.05" stroke="var(--color-primary, #6366F1)" strokeWidth="1" />
          <polygon points="140,140 240,90 240,150 140,200" fill="var(--color-primary, #6366F1)" fillOpacity="0.12" stroke="var(--color-primary, #6366F1)" strokeWidth="1" />
          {/* Central Holographic Shield */}
          <path d="M 140,65 L 175,80 L 175,110 C 175,130 140,145 140,145 C 140,145 105,130 105,110 L 105,80 Z" stroke="#10B981" strokeWidth="1.8" fill="#10B981" fillOpacity="0.1" />
          <circle cx="140" cy="105" r="8" fill="#10B981" fillOpacity="0.3" stroke="#10B981" strokeWidth="1.2" />
        </g>

        {/* Right Side: Search Ranking & Performance Growth Vector */}
        <g transform="translate(850, 100)">
          {/* Base Grid Plane */}
          <polygon points="150,30 260,85 150,140 40,85" fill="#06B6D4" fillOpacity="0.06" stroke="#06B6D4" strokeWidth="1.2" />
          {/* Ascending Trend Nodes */}
          <line x1="80" y1="95" x2="130" y2="70" stroke="#06B6D4" strokeWidth="2" strokeDasharray="3 3" />
          <line x1="130" y1="70" x2="180" y2="40" stroke="#10B981" strokeWidth="2.5" />
          <line x1="180" y1="40" x2="230" y2="15" stroke="#10B981" strokeWidth="2.5" />
          <circle cx="80" cy="95" r="4" fill="#06B6D4" />
          <circle cx="130" cy="70" r="4.5" fill="#06B6D4" />
          <circle cx="180" cy="40" r="5" fill="#10B981" />
          <circle cx="230" cy="15" r="5.5" fill="#10B981" />
          {/* Target Ring */}
          <circle cx="230" cy="15" r="10" stroke="#10B981" strokeWidth="1.2" strokeDasharray="2 2" />
        </g>

        {/* Center Connecting Circuit Wave */}
        <path
          d="M 280,240 C 450,290 650,160 850,210"
          stroke="var(--color-primary, #6366F1)"
          strokeWidth="1.5"
          strokeDasharray="6 8"
          strokeOpacity="0.25"
          fill="none"
        />
      </svg>
    </div>
  );
}

/**
 * ServicesBackgroundIllustration
 * ─────────────────────────────────────────────────────────────────────────────
 * Multi-node digital ecosystem background illustration for "Services & Solutions"
 */
export function ServicesBackgroundIllustration() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0" aria-hidden="true">
      <svg
        className="w-full h-full opacity-20 dark:opacity-28"
        viewBox="0 0 1300 700"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Soft Radial Ambient Behind Services */}
        <defs>
          <radialGradient id="servicesRadial" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--color-primary, #6366F1)" stopOpacity="0.12" />
            <stop offset="100%" stopColor="transparent" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="650" cy="350" r="450" fill="url(#servicesRadial)" />

        {/* Ambient Floating Digital Constellation Nodes */}
        {/* Web Node 1 (Top Left) */}
        <g transform="translate(100, 80)">
          <polygon points="60,20 110,45 60,70 10,45" stroke="var(--color-primary, #6366F1)" strokeWidth="1.2" fill="var(--color-primary, #6366F1)" fillOpacity="0.05" />
          <line x1="60" y1="20" x2="60" y2="5" stroke="var(--color-primary, #6366F1)" strokeWidth="1" />
          <circle cx="60" cy="5" r="2.5" fill="var(--color-primary, #6366F1)" />
        </g>

        {/* Shopify E-Commerce Node 2 (Top Right) */}
        <g transform="translate(1080, 90)">
          <rect x="20" y="20" width="55" height="50" rx="8" transform="rotate(15 47 45)" stroke="#10B981" strokeWidth="1.2" fill="#10B981" fillOpacity="0.06" />
          <circle cx="47" cy="45" r="14" stroke="#10B981" strokeWidth="1" strokeDasharray="3 3" />
        </g>

        {/* App & SaaS Node 3 (Bottom Left) */}
        <g transform="translate(80, 480)">
          <circle cx="50" cy="50" r="35" stroke="#06B6D4" strokeWidth="1" strokeDasharray="4 6" />
          <polygon points="50,25 72,62 28,62" stroke="#06B6D4" strokeWidth="1.2" fill="#06B6D4" fillOpacity="0.08" />
        </g>

        {/* 24/7 Tech Care Node 4 (Bottom Right) */}
        <g transform="translate(1120, 460)">
          <polygon points="50,15 85,50 50,85 15,50" stroke="#F59E0B" strokeWidth="1.2" fill="#F59E0B" fillOpacity="0.05" />
          <circle cx="50" cy="50" r="12" stroke="#F59E0B" strokeWidth="1" />
        </g>

        {/* Global Interconnecting Data Traces */}
        <path d="M 160,125 C 400,80 900,100 1100,135" stroke="var(--color-primary, #6366F1)" strokeWidth="1" strokeOpacity="0.2" strokeDasharray="5 5" fill="none" />
        <path d="M 130,515 C 380,560 880,540 1130,505" stroke="#06B6D4" strokeWidth="1" strokeOpacity="0.2" strokeDasharray="5 5" fill="none" />
        <line x1="650" y1="50" x2="650" y2="650" stroke="var(--color-primary, #6366F1)" strokeWidth="0.8" strokeOpacity="0.1" strokeDasharray="4 8" />
      </svg>
    </div>
  );
}

/**
 * LaunchKitBackgroundIllustration
 * ─────────────────────────────────────────────────────────────────────────────
 * Isometric speed runway, rocket trajectories, and stellar launch pathways.
 */
export function LaunchKitBackgroundIllustration() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0" aria-hidden="true">
      <svg
        className="w-full h-full opacity-25 dark:opacity-35"
        viewBox="0 0 1000 320"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Speed Runway Grid Horizon */}
        <g transform="translate(0, 160)">
          <line x1="0" y1="0" x2="1000" y2="0" stroke="var(--color-primary, #6366F1)" strokeWidth="1.5" strokeOpacity="0.3" />
          <line x1="100" y1="0" x2="0" y2="160" stroke="var(--color-primary, #6366F1)" strokeWidth="1" strokeOpacity="0.15" />
          <line x1="300" y1="0" x2="200" y2="160" stroke="var(--color-primary, #6366F1)" strokeWidth="1" strokeOpacity="0.15" />
          <line x1="500" y1="0" x2="500" y2="160" stroke="var(--color-primary, #6366F1)" strokeWidth="1" strokeOpacity="0.15" />
          <line x1="700" y1="0" x2="800" y2="160" stroke="var(--color-primary, #6366F1)" strokeWidth="1" strokeOpacity="0.15" />
          <line x1="900" y1="0" x2="1000" y2="160" stroke="var(--color-primary, #6366F1)" strokeWidth="1" strokeOpacity="0.15" />
        </g>

        {/* Rocket Launch Trajectory Arc */}
        <path
          d="M 120,240 Q 400,40 850,50"
          stroke="var(--color-primary, #6366F1)"
          strokeWidth="2.5"
          strokeDasharray="6 4"
          fill="none"
        />
        {/* Trajectory Milestone Particles */}
        <circle cx="280" cy="125" r="4" fill="#06B6D4" />
        <circle cx="520" cy="58" r="5" fill="#10B981" />
        <circle cx="850" cy="50" r="6" fill="var(--color-primary, #6366F1)" />

        {/* 5-Day Fast Badge Vector */}
        <g transform="translate(820, 20)">
          <polygon points="25,5 45,25 25,45 5,25" fill="#F59E0B" fillOpacity="0.2" stroke="#F59E0B" strokeWidth="1.5" />
          <circle cx="25" cy="25" r="4" fill="#F59E0B" />
        </g>
      </svg>
    </div>
  );
}

/**
 * ProcessBackgroundIllustration
 * ─────────────────────────────────────────────────────────────────────────────
 * Isometric pipeline & sequential assembly track for the 4-Step Process section
 */
export function ProcessBackgroundIllustration() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0" aria-hidden="true">
      <svg
        className="w-full h-full opacity-20 dark:opacity-30"
        viewBox="0 0 1100 450"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Step Connecting Highway Pipeline (1 -> 2 -> 3 -> 4) */}
        <path
          d="M 100,225 L 360,225 L 640,225 L 980,225"
          stroke="var(--color-primary, #6366F1)"
          strokeWidth="2"
          strokeDasharray="8 6"
          strokeOpacity="0.3"
        />

        {/* Node Gate 1 */}
        <circle cx="160" cy="225" r="18" stroke="var(--color-primary, #6366F1)" strokeWidth="1.5" fill="var(--color-primary, #6366F1)" fillOpacity="0.08" />
        <circle cx="160" cy="225" r="6" fill="var(--color-primary, #6366F1)" />

        {/* Node Gate 2 */}
        <circle cx="430" cy="225" r="18" stroke="#06B6D4" strokeWidth="1.5" fill="#06B6D4" fillOpacity="0.08" />
        <circle cx="430" cy="225" r="6" fill="#06B6D4" />

        {/* Node Gate 3 */}
        <circle cx="700" cy="225" r="18" stroke="#10B981" strokeWidth="1.5" fill="#10B981" fillOpacity="0.08" />
        <circle cx="700" cy="225" r="6" fill="#10B981" />

        {/* Node Gate 4 */}
        <circle cx="950" cy="225" r="18" stroke="#F59E0B" strokeWidth="1.5" fill="#F59E0B" fillOpacity="0.08" />
        <circle cx="950" cy="225" r="6" fill="#F59E0B" />

        {/* Technical Coordinate Annotations */}
        <text x="135" y="260" fill="var(--color-primary, #6366F1)" fontSize="9" fontFamily="monospace" fontWeight="bold">PHASE.01</text>
        <text x="405" y="260" fill="#06B6D4" fontSize="9" fontFamily="monospace" fontWeight="bold">PHASE.02</text>
        <text x="675" y="260" fill="#10B981" fontSize="9" fontFamily="monospace" fontWeight="bold">PHASE.03</text>
        <text x="925" y="260" fill="#F59E0B" fontSize="9" fontFamily="monospace" fontWeight="bold">PHASE.04</text>
      </svg>
    </div>
  );
}

/**
 * IndustryBackgroundIllustration
 * ─────────────────────────────────────────────────────────────────────────────
 * Isometric industry wireframe silhouettes (Retail shop, Tech tower, Clinic cross, E-com)
 */
export function IndustryBackgroundIllustration() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0" aria-hidden="true">
      <svg
        className="w-full h-full opacity-18 dark:opacity-25"
        viewBox="0 0 1200 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Isometric City Grid Horizon */}
        <g transform="translate(100, 80)">
          {/* Building 1 (Tech Hub Tower) */}
          <polygon points="80,40 130,65 130,220 80,195" fill="var(--color-primary, #6366F1)" fillOpacity="0.05" stroke="var(--color-primary, #6366F1)" strokeWidth="1" />
          <polygon points="130,65 180,40 180,195 130,220" fill="var(--color-primary, #6366F1)" fillOpacity="0.12" stroke="var(--color-primary, #6366F1)" strokeWidth="1" />
          <polygon points="80,40 130,65 180,40 130,15" fill="var(--color-primary, #6366F1)" fillOpacity="0.18" stroke="var(--color-primary, #6366F1)" strokeWidth="1" />
        </g>

        {/* Building 2 (Retail & Commerce Storefront) */}
        <g transform="translate(900, 140)">
          <polygon points="70,50 140,85 140,190 70,155" fill="#10B981" fillOpacity="0.06" stroke="#10B981" strokeWidth="1" />
          <polygon points="140,85 210,50 210,155 140,190" fill="#10B981" fillOpacity="0.14" stroke="#10B981" strokeWidth="1" />
          <polygon points="70,50 140,85 210,50 140,15" fill="#10B981" fillOpacity="0.2" stroke="#10B981" strokeWidth="1" />
          {/* Awning Lines */}
          <line x1="85" y1="95" x2="135" y2="120" stroke="#10B981" strokeWidth="1.5" />
          <line x1="145" y1="120" x2="195" y2="95" stroke="#10B981" strokeWidth="1.5" />
        </g>

        {/* Subtle Horizontal Perspective Grid */}
        <line x1="0" y1="360" x2="1200" y2="360" stroke="var(--color-primary, #6366F1)" strokeWidth="0.8" strokeOpacity="0.15" strokeDasharray="4 6" />
        <line x1="0" y1="420" x2="1200" y2="420" stroke="var(--color-primary, #6366F1)" strokeWidth="0.8" strokeOpacity="0.12" strokeDasharray="4 6" />
      </svg>
    </div>
  );
}
