import React from 'react';

/**
 * ServiceCardVectors — Engaging, Theme-Adaptive Technical Vector Artwork
 * ──────────────────────────────────────────────────────────────────────
 * Clean, lightweight SVG illustrations for core service cards:
 * - LaunchKit (Rocket trajectory + Verified Domain)
 * - E-Commerce (Shopify checkout + UPI/Cards +42% conversion spike)
 * - Website Development & Boring Site Redesign (PageSpeed 99 + Redesign Before/After)
 * - Custom Web Apps & SaaS (Full-Stack API terminal + Database nodes)
 * - Mobile App Development (Smartphone wireframe + native components)
 * - Custom Software & 24/7 Care (Maintenance gears + 99.9% uptime heartbeat)
 */

export function ServiceCardVector({ serviceId }) {
  switch (serviceId) {
    case 'brand-launchkit':
      return (
        <div className="w-full h-24 my-1 rounded-xl bg-theme-bg/50 border border-theme-border/50 p-2 flex items-center justify-between overflow-hidden relative group-hover:border-theme-primary/40 transition-colors">
          <svg className="w-full h-full text-theme-text" viewBox="0 0 280 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Background grid dots */}
            <defs>
              <pattern id="grid-dots-launch" width="16" height="16" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1" className="fill-theme-border/60" />
              </pattern>
            </defs>
            <rect width="280" height="80" fill="url(#grid-dots-launch)" opacity="0.4" />
            
            {/* Rocket Trajectory Curve */}
            <path d="M20 65 Q 90 60, 140 38 T 250 18" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" className="text-theme-border" />
            <path d="M20 65 Q 90 60, 140 38" stroke="currentColor" strokeWidth="2" className="text-theme-primary" />
            
            {/* Milestone Points */}
            <circle cx="50" cy="62" r="3.5" className="fill-theme-card stroke-theme-primary" strokeWidth="1.5" />
            <circle cx="140" cy="38" r="4.5" className="fill-theme-primary" />
            <circle cx="220" cy="22" r="3.5" className="fill-theme-card stroke-theme-primary" strokeWidth="1.5" />

            {/* Launch telemetry pill */}
            <g transform="translate(155, 14)">
              <rect width="90" height="20" rx="10" className="fill-theme-card stroke-theme-primary/60" strokeWidth="1" />
              <circle cx="10" cy="10" r="3" className="fill-emerald-400" />
              <text x="18" y="13" fontSize="8" fontFamily="monospace" fontWeight="bold" className="fill-theme-text">5-DAY LIVE</text>
            </g>

            {/* Code & Domain verified badge */}
            <g transform="translate(25, 12)">
              <rect width="96" height="18" rx="4" className="fill-theme-card/90 stroke-theme-border" strokeWidth="1" />
              <text x="8" y="12" fontSize="7.5" fontFamily="monospace" className="fill-theme-muted font-bold">100% OWNERSHIP</text>
            </g>

            {/* Trajectory rocket accent */}
            <g transform="translate(136, 32) rotate(-35)">
              <path d="M0 0 L12 4 L0 8 L3 4 Z" className="fill-theme-primary" />
            </g>
          </svg>
        </div>
      );

    case 'quick-ecommerce':
      return (
        <div className="w-full h-24 my-1 rounded-xl bg-theme-bg/50 border border-theme-border/50 p-2 flex items-center justify-between overflow-hidden relative group-hover:border-theme-primary/40 transition-colors">
          <svg className="w-full h-full text-theme-text" viewBox="0 0 280 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Checkout Mini Card */}
            <rect x="15" y="14" width="130" height="52" rx="8" className="fill-theme-card stroke-theme-border/80" strokeWidth="1" />
            <rect x="25" y="24" width="40" height="6" rx="3" className="fill-theme-primary" />
            <rect x="25" y="34" width="60" height="4" rx="2" className="fill-theme-border" />
            <rect x="25" y="42" width="50" height="4" rx="2" className="fill-theme-border/60" />
            
            {/* Payment Icons Pill */}
            <g transform="translate(25, 51)">
              <rect width="28" height="9" rx="2.5" className="fill-theme-border/30" />
              <text x="4" y="7" fontSize="6" fontFamily="monospace" fontWeight="bold" className="fill-theme-text">UPI</text>
              <rect x="32" y="0" width="30" height="9" rx="2.5" className="fill-theme-border/30" />
              <text x="36" y="7" fontSize="6" fontFamily="monospace" fontWeight="bold" className="fill-theme-text">CARD</text>
            </g>

            {/* Conversion Growth Spike Vector */}
            <g transform="translate(160, 10)">
              <rect width="105" height="60" rx="8" className="fill-theme-card/90 stroke-theme-border" strokeWidth="1" />
              {/* Upward Curve */}
              <path d="M12 45 C 30 42, 45 32, 60 25 S 85 15, 92 10" stroke="currentColor" strokeWidth="2" className="text-emerald-400" />
              <polygon points="90,8 96,10 93,16" className="fill-emerald-400" />
              {/* Stat badge */}
              <text x="12" y="20" fontSize="8" fontFamily="monospace" fontWeight="bold" className="fill-theme-muted">SHOPIFY ROI</text>
              <text x="12" y="36" fontSize="13" fontFamily="monospace" fontWeight="900" className="fill-emerald-400">+42%</text>
              <text x="54" y="36" fontSize="7.5" fontFamily="sans-serif" className="fill-theme-muted">SALES</text>
            </g>
          </svg>
        </div>
      );

    case 'website-dev':
      return (
        <div className="w-full h-24 my-1 rounded-xl bg-theme-bg/50 border border-theme-border/50 p-2 flex items-center justify-between overflow-hidden relative group-hover:border-theme-primary/40 transition-colors">
          <svg className="w-full h-full text-theme-text" viewBox="0 0 280 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Outdated site wireframe */}
            <g opacity="0.6">
              <rect x="15" y="16" width="70" height="48" rx="5" className="fill-theme-card stroke-red-400/40" strokeWidth="1" />
              <line x1="15" y1="26" x2="85" y2="26" stroke="currentColor" strokeWidth="0.8" className="text-theme-border" />
              <rect x="22" y="32" width="24" height="4" rx="2" className="fill-theme-border/60" />
              <rect x="22" y="39" width="40" height="3" rx="1.5" className="fill-theme-border/40" />
              <text x="22" y="55" fontSize="6.5" fontFamily="monospace" className="fill-red-400 font-bold">SLOW • 32%</text>
            </g>

            {/* Transform Arrow */}
            <g transform="translate(98, 36)">
              <path d="M0 4 H 18 M 14 0 L 18 4 L 14 8" stroke="currentColor" strokeWidth="1.5" className="text-theme-primary" />
            </g>

            {/* High-Converting Redesigned Platform */}
            <g transform="translate(130, 12)">
              <rect width="135" height="56" rx="8" className="fill-theme-card stroke-theme-primary/60 shadow-sm" strokeWidth="1.2" />
              {/* Window dots */}
              <circle cx="10" cy="10" r="2" className="fill-red-400" />
              <circle cx="16" cy="10" r="2" className="fill-amber-400" />
              <circle cx="22" cy="10" r="2" className="fill-emerald-400" />
              
              <rect x="35" y="7" width="55" height="6" rx="3" className="fill-theme-primary/20" />
              
              {/* Speed Score & Result Pill */}
              <g transform="translate(10, 22)">
                <rect width="52" height="26" rx="4" className="fill-emerald-400/10 stroke-emerald-400/30" strokeWidth="1" />
                <text x="6" y="12" fontSize="7" fontFamily="monospace" fontWeight="bold" className="fill-emerald-400">PAGESPEED</text>
                <text x="6" y="22" fontSize="10" fontFamily="monospace" fontWeight="900" className="fill-emerald-400">99 / 100</text>
              </g>

              <g transform="translate(68, 22)">
                <text x="4" y="11" fontSize="7" fontFamily="monospace" fontWeight="bold" className="fill-theme-text">REDESIGNED</text>
                <text x="4" y="21" fontSize="8" fontFamily="monospace" fontWeight="bold" className="fill-theme-primary">LEADS 3X</text>
              </g>
            </g>
          </svg>
        </div>
      );

    case 'web-app-development':
      return (
        <div className="w-full h-24 my-1 rounded-xl bg-theme-bg/50 border border-theme-border/50 p-2 flex items-center justify-between overflow-hidden relative group-hover:border-theme-primary/40 transition-colors">
          <svg className="w-full h-full text-theme-text" viewBox="0 0 280 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Terminal Window Box */}
            <rect x="15" y="12" width="160" height="56" rx="6" className="fill-theme-card stroke-theme-border" strokeWidth="1" />
            <line x1="15" y1="24" x2="175" y2="24" stroke="currentColor" strokeWidth="0.8" className="text-theme-border" />
            <circle cx="25" cy="18" r="2" className="fill-theme-border" />
            <circle cx="32" cy="18" r="2" className="fill-theme-border" />
            <circle cx="39" cy="18" r="2" className="fill-theme-border" />
            <text x="48" y="20" fontSize="6.5" fontFamily="monospace" className="fill-theme-muted">app.service.ts</text>
            
            {/* Terminal Code Lines */}
            <text x="24" y="36" fontSize="7.5" fontFamily="monospace" className="fill-theme-primary font-bold">POST /api/v1/auth</text>
            <text x="24" y="48" fontSize="7.5" fontFamily="monospace" className="fill-emerald-400">200 OK • 18ms latency</text>
            <text x="24" y="59" fontSize="6.5" fontFamily="monospace" className="fill-theme-muted">role: "enterprise_admin"</text>

            {/* Cloud Backend Node Cluster */}
            <g transform="translate(190, 14)">
              <rect width="75" height="52" rx="6" className="fill-theme-card stroke-theme-border" strokeWidth="1" />
              <circle cx="18" cy="18" r="6" className="fill-theme-primary/20 stroke-theme-primary" strokeWidth="1" />
              <circle cx="56" cy="18" r="6" className="fill-theme-primary/20 stroke-theme-primary" strokeWidth="1" />
              <circle cx="37" cy="38" r="7" className="fill-theme-primary stroke-white" strokeWidth="1" />
              <line x1="22" y1="22" x2="33" y2="33" stroke="currentColor" strokeWidth="1.2" className="text-theme-border" />
              <line x1="52" y1="22" x2="41" y2="33" stroke="currentColor" strokeWidth="1.2" className="text-theme-border" />
              <text x="14" y="48" fontSize="6" fontFamily="monospace" className="fill-theme-muted font-bold">SAAS CLOUD</text>
            </g>
          </svg>
        </div>
      );

    case 'mobile-app-development':
      return (
        <div className="w-full h-24 my-1 rounded-xl bg-theme-bg/50 border border-theme-border/50 p-2 flex items-center justify-between overflow-hidden relative group-hover:border-theme-primary/40 transition-colors">
          <svg className="w-full h-full text-theme-text" viewBox="0 0 280 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Phone Frame 1 */}
            <g transform="translate(35, 8)">
              <rect width="44" height="64" rx="8" className="fill-theme-card stroke-theme-border" strokeWidth="1.2" />
              <rect x="14" y="4" width="16" height="3" rx="1.5" className="fill-theme-border" />
              <rect x="8" y="14" width="28" height="12" rx="3" className="fill-theme-primary/20 stroke-theme-primary/40" strokeWidth="0.8" />
              <rect x="8" y="30" width="28" height="6" rx="2" className="fill-theme-border/60" />
              <rect x="8" y="39" width="18" height="5" rx="2" className="fill-theme-border/40" />
              <circle cx="22" cy="56" r="3" className="fill-theme-primary" />
            </g>

            {/* Gesture Bridge */}
            <g transform="translate(95, 36)">
              <path d="M0 4 C 10 -2, 20 -2, 30 4" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" className="text-theme-primary" />
              <polygon points="28,2 34,4 30,8" className="fill-theme-primary" />
            </g>

            {/* Phone Frame 2 / Native Platform specs */}
            <g transform="translate(145, 12)">
              <rect width="115" height="56" rx="8" className="fill-theme-card stroke-theme-primary/50" strokeWidth="1" />
              <text x="12" y="18" fontSize="7.5" fontFamily="monospace" fontWeight="bold" className="fill-theme-text">NATIVE APP STACK</text>
              <g transform="translate(12, 25)">
                <rect width="42" height="12" rx="3" className="fill-theme-primary/10 stroke-theme-primary/30" strokeWidth="0.8" />
                <text x="6" y="9" fontSize="6.5" fontFamily="monospace" fontWeight="bold" className="fill-theme-primary">FLUTTER</text>
                <rect x="46" y="0" width="42" height="12" rx="3" className="fill-theme-border/30" />
                <text x="53" y="9" fontSize="6.5" fontFamily="monospace" fontWeight="bold" className="fill-theme-text">REACT N.</text>
              </g>
              <text x="12" y="48" fontSize="7" fontFamily="monospace" className="fill-emerald-400 font-bold">✓ iOS &amp; ANDROID SYNC</text>
            </g>
          </svg>
        </div>
      );

    case 'software-development':
    default:
      return (
        <div className="w-full h-24 my-1 rounded-xl bg-theme-bg/50 border border-theme-border/50 p-2 flex items-center justify-between overflow-hidden relative group-hover:border-theme-primary/40 transition-colors">
          <svg className="w-full h-full text-theme-text" viewBox="0 0 280 80" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* 24/7 Gear Engine & Shield */}
            <g transform="translate(25, 14)">
              <rect width="110" height="52" rx="8" className="fill-theme-card stroke-theme-border" strokeWidth="1" />
              {/* Spinning gear representation */}
              <circle cx="28" cy="26" r="14" className="stroke-theme-primary" strokeWidth="1.5" strokeDasharray="4 2" />
              <circle cx="28" cy="26" r="6" className="fill-theme-primary" />
              <text x="50" y="22" fontSize="7.5" fontFamily="monospace" fontWeight="bold" className="fill-theme-text">24/7 CARE</text>
              <text x="50" y="34" fontSize="7" fontFamily="monospace" className="fill-emerald-400 font-bold">● ACTIVE SCANS</text>
              <text x="50" y="44" fontSize="6.5" fontFamily="monospace" className="fill-theme-muted">AUTO BACKUP</text>
            </g>

            {/* Heartbeat Uptime Metric */}
            <g transform="translate(150, 14)">
              <rect width="105" height="52" rx="8" className="fill-theme-card stroke-theme-border" strokeWidth="1" />
              <text x="10" y="16" fontSize="7" fontFamily="monospace" fontWeight="bold" className="fill-theme-muted">SYSTEM UPTIME</text>
              <text x="10" y="32" fontSize="14" fontFamily="monospace" fontWeight="900" className="fill-emerald-400">99.9%</text>
              {/* Heartbeat Line */}
              <path d="M10 42 H 40 L 45 35 L 50 48 L 55 38 L 60 42 H 95" stroke="currentColor" strokeWidth="1.5" className="text-theme-primary" />
            </g>
          </svg>
        </div>
      );
  }
}

export default ServiceCardVector;
