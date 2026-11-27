import React from 'react';

interface BrandLogoProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md';
}

/**
 * Geometric stacked-span mark directly inspired by GrowthBook's ascending chevron icon,
 * reimagined as three precision viaduct deck/pier cantilevers + clean Inter wordmark.
 */
export function BrandLogo({ variant = 'dark', size = 'md' }: BrandLogoProps) {
  const isLight = variant === 'light';
  const iconSize = size === 'sm' ? 24 : 28;

  return (
    <span className="inline-flex items-center gap-2.5 select-none group">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-300 ease-out group-hover:-translate-y-0.5"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="pqTopSpan" x1="4" y1="6" x2="28" y2="14" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6e56cf" />
            <stop offset="55%" stopColor="#4f6ef7" />
            <stop offset="100%" stopColor="#5ec6b5" />
          </linearGradient>
          <linearGradient id="pqMidSpan" x1="4" y1="14" x2="26" y2="22" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#5643b8" />
            <stop offset="100%" stopColor="#2877f9" />
          </linearGradient>
        </defs>
        {/* Top cantilevered deck */}
        <path
          d="M5 11.5L13.5 6.5H28L19.5 11.5H5Z"
          fill="url(#pqTopSpan)"
        />
        {/* Middle structural beam */}
        <path
          d="M4 18.5L11.5 14H24.5L17 18.5H4Z"
          fill="url(#pqMidSpan)"
        />
        {/* Base pier foundation */}
        <path
          d="M3 25.5L9.5 21.5H20.5L14 25.5H3Z"
          fill={isLight ? '#ffffff' : '#151e3d'}
        />
      </svg>
      <span
        className={`font-sans tracking-[-0.025em] font-semibold whitespace-nowrap ${
          size === 'sm' ? 'text-[16px]' : 'text-[18px]'
        } ${isLight ? 'text-white' : 'text-gb-navy'}`}
      >
        Pronto Quando
        <span className={isLight ? 'text-gb-tealSoft' : 'text-gb-purple'}>?</span>
      </span>
    </span>
  );
}
