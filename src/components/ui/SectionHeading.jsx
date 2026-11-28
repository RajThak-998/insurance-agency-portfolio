import React from 'react';

export default function SectionHeading({
  eyebrow,
  title,
  lead,
  watermark,
  align = 'center',
  showDivider = true,
  inverted = false,
  className = '',
}) {
  const isCenter = align === 'center';

  return (
    <div
      className={`relative ${isCenter ? 'text-center mx-auto max-w-3xl' : 'text-left max-w-2xl'} ${className}`}
    >
      {watermark && (
        <span
          aria-hidden="true"
          className={`pointer-events-none select-none hidden md:block font-bold leading-none tracking-tight ${
            isCenter ? 'left-1/2 -translate-x-1/2' : 'left-0'
          } -top-10 absolute text-[120px] lg:text-[160px] xl:text-[180px] ${
            inverted
              ? 'text-white/[0.04]'
              : 'text-muted-watermark dark:text-muted-watermark-dark'
          }`}
        >
          {watermark}
        </span>
      )}

      <div className="relative z-10">
        {eyebrow && (
          <div className={`text-sm font-bold uppercase tracking-[1px] mb-2.5 ${inverted ? 'text-primary-on-dark' : 'text-primary dark:text-primary-on-dark'}`}>
            {eyebrow}
          </div>
        )}

        {title && (
          <h2
            className={`text-3xl sm:text-4xl lg:text-[50px] lg:leading-[56px] font-normal tracking-tight ${
              inverted ? 'text-ink-inverse' : 'text-ink dark:text-ink-dark'
            }`}
          >
            {title}
          </h2>
        )}

        {showDivider && (
          <div
            aria-hidden="true"
            className={`flex items-center gap-2 mt-5 ${isCenter ? 'justify-center' : 'justify-start'}`}
          >
            <span className={`w-4 h-px ${inverted ? 'bg-white/40' : 'bg-border-strong dark:bg-border-dark'}`} />
            <span className={`w-1.5 h-1.5 rounded-full ${inverted ? 'bg-white/40' : 'bg-border-strong dark:bg-border-dark'}`} />
            <span className="w-2 h-2 rounded-full bg-primary" />
            <span className={`w-1.5 h-1.5 rounded-full ${inverted ? 'bg-white/40' : 'bg-border-strong dark:bg-border-dark'}`} />
            <span className={`w-4 h-px ${inverted ? 'bg-white/40' : 'bg-border-strong dark:bg-border-dark'}`} />
          </div>
        )}

        {lead && (
          <p
            className={`mt-5 text-base leading-[1.7] ${
              inverted ? 'text-white/80' : 'text-ink-muted dark:text-ink-muted-dark'
            }`}
          >
            {lead}
          </p>
        )}
      </div>
    </div>
  );
}
