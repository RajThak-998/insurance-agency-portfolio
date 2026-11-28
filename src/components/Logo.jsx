import React from 'react';

const VARIANT_HEIGHTS = {
  header: 'h-9 sm:h-10 md:h-12',
  footer: 'h-10',
  modal: 'h-8',
  hero: 'h-10 md:h-14',
};

const VARIANT_SIZES = {
  header: '(min-width: 768px) 308px, (min-width: 640px) 256px, 230px',
  footer: '256px',
  modal: '205px',
  hero: '(min-width: 768px) 358px, 256px',
};

export default function Logo({ variant = 'header', className = '', onDark = false, loading }) {
  const heightClass = VARIANT_HEIGHTS[variant] || VARIANT_HEIGHTS.header;
  const sizes = VARIANT_SIZES[variant] || VARIANT_SIZES.header;

  // Never invert, recolour, filter, or crop the logo; place on a white plate on dark surfaces.
  const plateClass = onDark
    ? 'bg-white px-2.5 py-1.5 rounded-xs border border-border/50'
    : 'px-2.5 py-1.5 rounded-xs bg-transparent dark:bg-white';

  return (
    <span className={`inline-flex items-center shrink-0 ${plateClass} ${className}`}>
      <picture className="inline-flex items-center">
        <source
          type="image/webp"
          srcSet="/images/brand/autocratic-logo-640.webp 640w, /images/brand/autocratic-logo-1280.webp 1280w"
          sizes={sizes}
        />
        <img
          src="/images/brand/autocratic-logo-640.png"
          srcSet="/images/brand/autocratic-logo-640.png 640w, /images/brand/autocratic-logo-1280.png 1280w"
          sizes={sizes}
          width={640}
          height={100}
          alt="Autocratic Management Services Pvt. Ltd."
          className={`${heightClass} w-auto max-w-full object-contain block`}
          loading={loading}
          decoding="async"
        />
      </picture>
    </span>
  );
}
