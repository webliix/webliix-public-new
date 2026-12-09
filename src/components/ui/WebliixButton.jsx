// WebliixButton.jsx
import React, { forwardRef } from 'react';
import { useAudio } from '../../context/AudioContext';

/**
 * WebliixButton — Clean, Modern Theme-Matched Button System
 * ─────────────────────────────────────────────────────────
 * - Clean UI matching active theme colors (light & dark mode compatible)
 * - Solid theme slide-fill hover effect on ghost/secondary buttons
 * - Pure GPU-composited CSS transitions
 * - Responsive touch targets (minimum 44px on mobile)
 * - Safari-optimized tap feedback & crisp vector icons
 */

const VARIANTS = {
  primary: [
    'bg-theme-primary',
    'text-white',
    'border border-theme-primary/90',
    'hover:brightness-105',
    'active:scale-[0.985]',
    'shadow-xs hover:shadow-sm',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-theme-primary/40 focus-visible:ring-offset-2',
  ].join(' '),

  ghost: [
    'bg-transparent',
    'text-theme-text',
    'border border-theme-border/80',
    'hover:border-theme-primary',
    'active:scale-[0.985]',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-theme-primary/30 focus-visible:ring-offset-2',
  ].join(' '),

  utility: [
    'bg-theme-card/60',
    'text-theme-muted',
    'border border-theme-border/60',
    'hover:border-theme-border',
    'hover:text-theme-text',
    'hover:bg-theme-card',
    'active:scale-[0.985]',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-theme-primary/30 focus-visible:ring-offset-2',
  ].join(' '),
};

VARIANTS.secondary = VARIANTS.ghost;

const SIZES = {
  sm: 'min-h-[40px] sm:min-h-9 px-3.5 py-2 sm:py-1.5 text-xs',
  md: 'min-h-[44px] sm:min-h-11 px-4 sm:px-5 py-2.5 text-[13px] sm:text-sm',
  lg: 'min-h-[48px] sm:min-h-[52px] px-5 sm:px-7 py-3 text-sm sm:text-base',
};

const GAPS = {
  sm: 'gap-1.5',
  md: 'gap-2',
  lg: 'gap-2.5',
};

const ICON_SIZE = {
  sm: 'w-3.5 h-3.5',
  md: 'w-4 h-4',
  lg: 'w-4.5 h-4.5 sm:w-5 sm:h-5',
};

const WebliixButton = forwardRef(function WebliixButton(
  {
    children,
    variant = 'primary',
    size = 'md',

    icon: Icon,
    iconLeft: IconLeft,
    iconOnly = false,

    fullWidth = false,

    loading = false,
    disabled = false,
    active = false,

    magnetic = true, // Retained for API compatibility

    className = '',
    onClick,
    type = 'button',

    ...props
  },
  ref
) {
  const { playHoverSound, playClickSound } = useAudio();

  const isDisabled = disabled || loading;
  const isGhost = variant === 'ghost' || variant === 'secondary';

  const handleClick = (e) => {
    if (isDisabled) return;
    playClickSound();
    if (onClick) onClick(e);
  };

  const handleMouseEnter = () => {
    if (!isDisabled) playHoverSound();
  };

  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      aria-pressed={active ? true : undefined}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      className={[
        'theme-rounded-btn',
        'group',
        'relative',
        'overflow-hidden',
        'inline-flex',
        'items-center',
        'justify-center',
        'font-display',
        'font-semibold',
        'tracking-wide',
        'select-none',
        'whitespace-normal sm:whitespace-nowrap text-center',
        'max-w-full',
        'cursor-pointer',
        'touch-manipulation',
        '-webkit-tap-highlight-color-transparent',
        'will-change-transform',
        'transition-all duration-200 ease-out',

        VARIANTS[variant] || VARIANTS.primary,
        SIZES[size] || SIZES.md,

        active ? '!border-theme-primary !bg-theme-primary/15 !text-theme-primary font-bold shadow-xs' : '',

        'disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none disabled:active:scale-100',

        fullWidth ? 'w-full' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {/* GHOST / SECONDARY — SOLID THEME SLIDE-FILL HOVER EFFECT */}
      {isGhost && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 origin-left bg-theme-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] rounded-[inherit]"
          style={{ transformOrigin: 'left center' }}
        />
      )}

      <span
        className={[
          'relative',
          'z-10',
          'inline-flex',
          'items-center',
          'justify-center',
          GAPS[size] || GAPS.md,
          isGhost ? 'transition-colors duration-200 group-hover:text-white' : '',
        ].join(' ')}
      >
        {IconLeft && (
          <span className="inline-flex shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5">
            <IconLeft className={[ICON_SIZE[size] || ICON_SIZE.md, 'shrink-0'].join(' ')} />
          </span>
        )}

        {loading ? (
          <>
            <span
              aria-hidden="true"
              className="h-4 w-4 shrink-0 rounded-full border-2 border-current border-t-transparent animate-spin"
            />
            <span>{typeof children === 'string' ? 'Processing...' : children}</span>
          </>
        ) : (
          <>
            {children !== undefined && children !== null && children !== false && <span>{children}</span>}

            {Icon && (
              <span className="inline-flex shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
                <Icon className={[ICON_SIZE[size] || ICON_SIZE.md, 'shrink-0'].join(' ')} />
              </span>
            )}
          </>
        )}
      </span>
    </button>
  );
});

export default WebliixButton;
