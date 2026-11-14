import React, { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * WebliixIsometricShowcase — Modern 3D Isometric Digital Growth Architecture
 * ─────────────────────────────────────────────────────────────────────────────
 * Designed according to reference illustration + service vectors:
 * - 3D Isometric Grid Floor
 * - 3D Extruded Pie Chart (conversion & traffic distribution)
 * - 3D Extruded Growth Columns (+42% Shopify Sales, +145% Leads)
 * - 3D Undulating Revenue Wave Ribbon
 * - 3D Tech Gear Engine (24/7 Care & Maintenance)
 * - Vector Card: Shopify & Mobile E-Commerce Checkout
 * - Vector Card: Custom Web Apps & Software Stack
 * - Vector Card: Redesign Transformation (Old Slow Site -> 99 PageSpeed)
 * - 100% Vector SVG, solid theme colors, zero blurry gradients
 */
export default function WebliixIsometricShowcase() {
  const [hoveredBar, setHoveredBar] = useState(null);

  return (
    <div className="relative w-full max-w-[360px] sm:max-w-[460px] lg:max-w-[520px] xl:max-w-[580px] mx-auto select-none flex items-center justify-center p-1 transform-gpu">
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="w-full relative"
      >
        <svg
          viewBox="0 0 780 570"
          className="w-full h-auto drop-shadow-xl overflow-visible"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* DEFINITIONS & TECHNICAL PATTERNS */}
          <defs>
            {/* Isometric Grid Pattern */}
            <pattern id="isoGrid" width="60" height="34.64" patternUnits="userSpaceOnUse">
              <path
                d="M 0,17.32 L 30,0 L 60,17.32 L 30,34.64 Z"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.08"
                strokeWidth="1"
              />
              <path
                d="M 30,0 L 30,34.64 M 0,17.32 L 60,17.32"
                fill="none"
                stroke="currentColor"
                strokeOpacity="0.04"
                strokeWidth="1"
              />
            </pattern>
          </defs>

          {/* ═══════════════════════════════════════════════════════════════
              1. ISOMETRIC BASE GRID PLANE (Clean Technical Foundation)
              ═══════════════════════════════════════════════════════════════ */}
          <g className="text-theme-primary">
            {/* Base Rhombus Ground */}
            <polygon
              points="390,110 740,312 390,514 40,312"
              className="fill-theme-card/50 stroke-theme-border/60"
              strokeWidth="1.5"
            />
            {/* Technical Grid Overlay */}
            <polygon
              points="390,110 740,312 390,514 40,312"
              fill="url(#isoGrid)"
            />
            {/* Outer Coordinate Bounds */}
            <line x1="390" y1="110" x2="740" y2="312" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" strokeDasharray="6 6" />
            <line x1="40" y1="312" x2="390" y2="514" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" strokeDasharray="6 6" />
          </g>

          {/* ═══════════════════════════════════════════════════════════════
              2. VECTOR CARD: CUSTOM SOFTWARE & APPS WIDGET (Top Left)
              ═══════════════════════════════════════════════════════════════ */}
          <g className="transition-transform duration-300 hover:-translate-y-1 cursor-pointer">
            {/* Isometric Shadow */}
            <polygon points="175,185 285,122 285,225 175,288" fill="rgba(0,0,0,0.12)" />
            {/* Board Surface */}
            <polygon
              points="170,175 275,115 275,215 170,275"
              className="fill-theme-card stroke-theme-border/80"
              strokeWidth="2"
            />
            {/* Header: Coral Accent Bar */}
            <polygon
              points="170,175 275,115 275,133 170,193"
              fill="#F43F5E"
            />
            {/* Window Dots */}
            <circle cx="182" cy="182" r="2.5" fill="#FFFFFF" opacity="0.9" />
            <circle cx="190" cy="177" r="2.5" fill="#FFFFFF" opacity="0.9" />
            <circle cx="198" cy="172" r="2.5" fill="#FFFFFF" opacity="0.9" />

            {/* Custom Code & App Stack Vector Representation */}
            <text x="210" y="162" fill="#FFFFFF" className="font-mono text-[8px] font-bold" transform="skewY(-30)">
              APPS &amp; SAAS
            </text>

            {/* Terminal Vector Lines */}
            <rect x="220" y="185" width="45" height="4" rx="2" fill="#38BDF8" transform="skewY(-30)" />
            <rect x="220" y="195" width="35" height="4" rx="2" fill="#6366F1" transform="skewY(-30)" />
            <rect x="220" y="205" width="28" height="4" rx="2" fill="#10B981" transform="skewY(-30)" />

            {/* Mini Donut Chart in Vector Card */}
            <ellipse cx="195" cy="225" rx="13" ry="7.5" fill="#F43F5E" opacity="0.3" />
            <ellipse cx="195" cy="225" rx="10" ry="5.5" fill="#38BDF8" />
            <ellipse cx="195" cy="225" rx="5" ry="3" className="fill-theme-card" />
          </g>

          {/* ═══════════════════════════════════════════════════════════════
              2.5. 3D ISOMETRIC RESPONSIVE MULTI-DEVICE WEBSITE ILLUSTRATION
              ═══════════════════════════════════════════════════════════════ */}
          <g className="cursor-pointer transition-transform duration-300 hover:-translate-y-1.5">
            {/* Soft Ambient Ground Shadow for the Responsive Screen Stack */}
            <polygon points="290,265 470,175 470,270 290,360" fill="rgba(0,0,0,0.16)" filter="blur(4px)" />

            {/* ─── DESKTOP MONITOR DISPLAY (Isometric 30-deg Left Surface) ─── */}
            <polygon
              points="280,160 440,80 440,230 280,310"
              className="fill-theme-card stroke-theme-primary/80"
              strokeWidth="2"
            />
            {/* Desktop Window Titlebar */}
            <polygon points="280,160 440,80 440,105 280,185" fill="#1E293B" />
            <circle cx="295" cy="172" r="3" fill="#EF4444" />
            <circle cx="305" cy="167" r="3" fill="#F59E0B" />
            <circle cx="315" cy="162" r="3" fill="#10B981" />
            {/* URL Bar */}
            <polygon points="330,154 425,106 425,116 330,164" fill="#334155" />
            <text x="340" y="148" fill="#38BDF8" className="font-mono text-[8px] font-bold" transform="skewY(-26.5)">
              webliix.com/live
            </text>

            {/* Desktop Website Hero Banner */}
            <polygon points="295,195 425,130 425,175 295,240" fill="#0284C7" fillOpacity="0.15" stroke="#0284C7" strokeWidth="1" />
            <rect x="305" y="195" width="45" height="6" rx="2" fill="#38BDF8" transform="skewY(-26.5)" />
            <rect x="305" y="206" width="60" height="4" rx="2" fill="#F8FAFC" opacity="0.8" transform="skewY(-26.5)" />
            {/* Desktop 3 Responsive Grid Cards */}
            <polygon points="300,248 335,230 335,270 300,288" fill="#1E293B" stroke="#475569" strokeWidth="0.8" />
            <polygon points="345,225 380,208 380,248 345,265" fill="#1E293B" stroke="#475569" strokeWidth="0.8" />
            <polygon points="390,203 425,185 425,225 390,243" fill="#1E293B" stroke="#475569" strokeWidth="0.8" />

            {/* ─── TABLET DISPLAY (Overlapping Mid Screen) ─── */}
            <polygon
              points="380,170 470,125 470,245 380,290"
              className="fill-theme-card stroke-cyan-400"
              strokeWidth="1.5"
            />
            {/* Tablet Header Bar */}
            <polygon points="380,170 470,125 470,140 380,185" fill="#0E7490" />
            <circle cx="425" cy="148" r="2" fill="#FFFFFF" opacity="0.9" />
            {/* Tablet Responsive 2-Col Layout */}
            <polygon points="390,195 425,177 425,235 390,253" fill="#06B6D4" fillOpacity="0.15" stroke="#06B6D4" strokeWidth="0.8" />
            <polygon points="432,174 462,159 462,217 432,232" fill="#06B6D4" fillOpacity="0.15" stroke="#06B6D4" strokeWidth="0.8" />

            {/* ─── MOBILE SMARTPHONE (Frontmost Responsive Screen) ─── */}
            <polygon
              points="445,200 495,175 495,285 445,310"
              fill="#0F172A"
              stroke="#10B981"
              strokeWidth="2"
            />
            {/* Phone Notch */}
            <polygon points="465,190 475,185 475,190 465,195" fill="#000000" />
            {/* Mobile Hamburger & Header */}
            <polygon points="450,208 490,188 490,198 450,218" fill="#10B981" fillOpacity="0.2" />
            <rect x="454" y="208" width="10" height="2" fill="#10B981" transform="skewY(-26.5)" />
            {/* Mobile Single-Column Stack */}
            <polygon points="452,224 488,206 488,246 452,264" fill="#10B981" fillOpacity="0.12" stroke="#10B981" strokeWidth="0.8" />
            <circle cx="470" cy="235" r="5" fill="#10B981" />
            {/* Mobile CTA Button */}
            <polygon points="452,272 488,254 488,264 452,282" fill="#10B981" />
            <text x="456" y="267" fill="#FFFFFF" className="font-mono text-[5px] font-black" transform="skewY(-26.5)">
              BUY NOW
            </text>

            {/* ─── RESPONSIVE VERIFIED BADGE PILL ─── */}
            <g transform="translate(340, 75)">
              <rect width="135" height="24" rx="12" fill="#0F172A" stroke="#10B981" strokeWidth="1.2" />
              <circle cx="12" cy="12" r="4" fill="#10B981" />
              <text x="22" y="15" fill="#F8FAFC" className="font-mono text-[8.5px] font-extrabold tracking-wider">
                100% RESPONSIVE • 99 CWV
              </text>
            </g>
          </g>

          {/* ═══════════════════════════════════════════════════════════════
              3. 3D ISOMETRIC EXTRUDED PIE CHART (Center Platform)
              ═══════════════════════════════════════════════════════════════ */}
          <g className="transition-transform duration-300">
            {/* Base Cylinder Depth (Extrusion) */}
            <path
              d="M 270,300 C 270,335 340,360 420,360 C 500,360 570,335 570,300 L 570,340 C 570,375 500,400 420,400 C 340,400 270,375 270,340 Z"
              fill="#CBD5E1"
              className="dark:fill-[#1E293B]"
            />
            {/* Cylinder Front Wall Right (Shaded Side) */}
            <path
              d="M 420,360 C 500,360 570,335 570,300 L 570,340 C 570,375 500,400 420,400 Z"
              fill="#94A3B8"
              className="dark:fill-[#0F172A]"
            />

            {/* Cylinder Top Ellipse (Main 70% Slice) */}
            <ellipse
              cx="420"
              cy="300"
              rx="150"
              ry="85"
              fill="#F8FAFC"
              className="dark:fill-[#334155] stroke-theme-border/60"
              strokeWidth="1.5"
            />

            {/* Extruded Blue Sliced Sector (30% Wedge - Lifted/Accent) */}
            <g className="cursor-pointer transition-transform duration-300 hover:translate-x-1 hover:-translate-y-2">
              <polygon
                points="420,290 540,265 540,305 420,330"
                fill="#2563EB"
              />
              <polygon
                points="420,330 540,305 520,355 420,370"
                fill="#1D4ED8"
              />
              <path
                d="M 420,290 L 540,265 C 555,280 550,300 520,320 L 420,290 Z"
                fill="#38BDF8"
                stroke="#60A5FA"
                strokeWidth="1"
              />
            </g>

            {/* Center Axis Pillar Accent */}
            <ellipse cx="420" cy="298" rx="8" ry="4.5" fill="#64748B" opacity="0.6" />
          </g>

          {/* ═══════════════════════════════════════════════════════════════
              4. 3D ISOMETRIC GROWTH BAR COLUMNS (Right Side)
              ═══════════════════════════════════════════════════════════════ */}
          {/* BAR 1: Cyan Low Pillar (Shopify Speed) */}
          <g
            onMouseEnter={() => setHoveredBar(1)}
            onMouseLeave={() => setHoveredBar(null)}
            className="cursor-pointer transition-transform duration-300"
            style={{ transform: hoveredBar === 1 ? 'translateY(-6px)' : 'none' }}
          >
            <polygon points="590,260 615,274 615,350 590,336" fill="#0284C7" />
            <polygon points="615,274 640,260 640,336 615,350" fill="#0369A1" />
            <polygon points="615,246 640,260 615,274 590,260" fill="#38BDF8" />
          </g>

          {/* BAR 2: Pink/Rose Medium Pillar (Lead Conversion) */}
          <g
            onMouseEnter={() => setHoveredBar(2)}
            onMouseLeave={() => setHoveredBar(null)}
            className="cursor-pointer transition-transform duration-300"
            style={{ transform: hoveredBar === 2 ? 'translateY(-6px)' : 'none' }}
          >
            <polygon points="620,290 645,304 645,390 620,376" fill="#E11D48" />
            <polygon points="645,304 670,290 670,376 645,390" fill="#BE123C" />
            <polygon points="645,276 670,290 645,304 620,290" fill="#FB7185" />
          </g>

          {/* BAR 3: Deep Royal Blue Tall Pillar (Redesign Revenue Uplift) */}
          <g
            onMouseEnter={() => setHoveredBar(3)}
            onMouseLeave={() => setHoveredBar(null)}
            className="cursor-pointer transition-transform duration-300"
            style={{ transform: hoveredBar === 3 ? 'translateY(-6px)' : 'none' }}
          >
            <polygon points="645,200 675,217 675,370 645,353" fill="#2563EB" />
            <polygon points="675,217 705,200 705,353 675,370" fill="#1D4ED8" />
            <polygon points="675,183 705,200 675,217 645,200" fill="#60A5FA" />
            {/* White Cap */}
            <polygon points="675,183 705,200 705,205 675,222" fill="#E2E8F0" />
            <polygon points="645,200 675,217 675,222 645,205" fill="#F8FAFC" />
          </g>

          {/* ═══════════════════════════════════════════════════════════════
              5. 3D ISOMETRIC DIRECTIONAL ARROWS (Shopify + E-Com Pipeline)
              ═══════════════════════════════════════════════════════════════ */}
          {/* Blue Arrow Block */}
          <g className="transition-transform duration-300 hover:translate-x-1 hover:-translate-y-1">
            <polygon points="520,360 550,342 580,360 580,380 550,398 520,380" fill="#2563EB" />
            <polygon points="550,324 580,342 550,360 520,342" fill="#38BDF8" />
            <polygon points="580,342 610,360 580,378 550,360" fill="#60A5FA" />
            <polygon points="580,378 610,360 610,380 580,398" fill="#1D4ED8" />
          </g>

          {/* Pink Arrow Block */}
          <g className="transition-transform duration-300 hover:translate-x-1 hover:-translate-y-1">
            <polygon points="550,390 580,372 610,390 610,410 580,428 550,410" fill="#E11D48" />
            <polygon points="580,354 610,372 580,390 550,372" fill="#FB7185" />
            <polygon points="610,372 640,390 610,408 580,390" fill="#FDA4AF" />
            <polygon points="610,408 640,390 640,410 610,428" fill="#BE123C" />
          </g>

          {/* Satellite Cube */}
          <polygon points="520,400 540,412 540,432 520,420" fill="#1E40AF" />
          <polygon points="540,412 560,400 560,420 540,432" fill="#1D4ED8" />
          <polygon points="540,390 560,400 540,412 520,400" fill="#3B82F6" />

          {/* ═══════════════════════════════════════════════════════════════
              6. 3D ISOMETRIC UNDULATING WAVE (Sales & Traffic Curve)
              ═══════════════════════════════════════════════════════════════ */}
          <path
            d="M 370,390 Q 420,340 450,410 T 530,440 L 530,455 Q 490,445 450,425 T 370,405 Z"
            fill="#F43F5E"
          />
          <path
            d="M 360,405 C 390,360 430,370 450,430 C 470,480 500,430 520,460 L 520,480 C 490,450 460,490 440,445 C 420,400 380,390 360,425 Z"
            fill="#2563EB"
          />
          <path
            d="M 360,405 C 390,360 430,370 450,430 C 470,480 500,430 520,460"
            stroke="#38BDF8"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* ═══════════════════════════════════════════════════════════════
              7. 3D ISOMETRIC GEAR ENGINE (24/7 Care & Maintenance)
              ═══════════════════════════════════════════════════════════════ */}
          <g className="cursor-pointer transition-transform duration-500 hover:rotate-12 origin-[570px_485px]">
            <ellipse cx="570" cy="495" rx="38" ry="20" fill="rgba(0,0,0,0.18)" />
            <path
              d="M 534,480 C 534,495 550,505 570,505 C 590,505 606,495 606,480 L 606,490 C 606,505 590,515 570,515 C 550,515 534,505 534,490 Z"
              fill="#1D4ED8"
            />
            <ellipse cx="570" cy="480" rx="36" ry="18" fill="#3B82F6" stroke="#60A5FA" strokeWidth="1" />
            <polygon points="565,460 575,460 575,466 565,466" fill="#93C5FD" />
            <polygon points="565,494 575,494 575,500 565,500" fill="#1D4ED8" />
            <polygon points="530,478 536,475 536,485 530,482" fill="#2563EB" />
            <polygon points="604,478 610,475 610,485 604,482" fill="#1E40AF" />
            <ellipse cx="570" cy="480" rx="14" ry="7" className="fill-theme-card" />
          </g>

          {/* ═══════════════════════════════════════════════════════════════
              8. VECTOR BADGE: 24/7 MAINTENANCE & CORE WEB VITALS PILL
              ═══════════════════════════════════════════════════════════════ */}
          <g>
            <rect
              x="110"
              y="330"
              width="190"
              height="46"
              rx="8"
              className="fill-theme-card stroke-theme-border/80"
              strokeWidth="1.5"
            />
            <circle cx="128" cy="353" r="4.5" fill="#10B981" />
            <circle cx="128" cy="353" r="8" fill="#10B981" opacity="0.25" />
            <text
              x="142"
              y="348"
              className="fill-theme-text font-mono text-[10px] font-bold"
              style={{ fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)" }}
            >
              24/7 CARE • 99 SPEED
            </text>
            <text
              x="142"
              y="363"
              className="fill-theme-muted font-mono text-[9px]"
              style={{ fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)" }}
            >
              Zero Downtime • Daily Backups
            </text>
          </g>

          {/* ═══════════════════════════════════════════════════════════════
              9. VECTOR BADGE: SHOPIFY E-COM + REDESIGN CONVERSION PILL
              ═══════════════════════════════════════════════════════════════ */}
          <g>
            <rect
              x="480"
              y="130"
              width="190"
              height="46"
              rx="8"
              className="fill-theme-card stroke-theme-border/80"
              strokeWidth="1.5"
            />
            <circle cx="500" cy="153" r="4.5" fill="#38BDF8" />
            <text
              x="514"
              y="148"
              className="fill-theme-text font-mono text-[10px] font-bold"
              style={{ fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)" }}
            >
              SHOPIFY &amp; E-COM: +42%
            </text>
            <text
              x="514"
              y="163"
              className="fill-theme-muted font-mono text-[9px]"
              style={{ fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)" }}
            >
              High-Converting Checkout
            </text>
          </g>
        </svg>
      </motion.div>
    </div>
  );
}
