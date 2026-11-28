import React from 'react';
import { PARTNER_INSURERS } from '../data/companyData';
import { Container } from './ui';

function PartnerGroup({ isReducedMotionPrimary = false }) {
  return (
    <div
      className={
        isReducedMotionPrimary
          ? 'flex items-center shrink-0 motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-x-6 motion-reduce:gap-y-3'
          : 'flex items-center shrink-0'
      }
    >
      {PARTNER_INSURERS.map((partner, index) => {
        const isLastInPrimary =
          isReducedMotionPrimary && index === PARTNER_INSURERS.length - 1;
        return (
          <div key={partner.id} className="flex items-center shrink-0">
            <span className="whitespace-nowrap text-[17px] md:text-[19px] font-semibold tracking-tight text-ink-muted dark:text-ink-muted-dark transition-colors duration-200 hover:text-ink dark:hover:text-ink-dark">
              {partner.name}
            </span>
            <span
              aria-hidden="true"
              className={`mx-6 md:mx-9 text-[9px] text-primary/70 dark:text-primary/80 select-none ${
                isLastInPrimary ? 'motion-reduce:hidden' : ''
              }`}
            >
              ◆
            </span>
          </div>
        );
      })}
    </div>
  );
}

export default function PartnersMarquee() {
  return (
    <section
      aria-label="Our insurance partners"
      className="bg-surface-canvas dark:bg-surface-canvas-dark border-t border-border-subtle dark:border-border-dark-subtle py-12 md:py-16 transition-colors duration-200"
    >
      <Container>
        <div className="mb-8 text-center">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.2em] text-ink-muted dark:text-ink-muted-dark">
            Our Insurance Partners
          </h2>
        </div>
      </Container>

      <div
        tabIndex={0}
        aria-label="Insurance partner list — hover or focus to pause scrolling"
        className="marquee-viewport group relative w-full overflow-hidden py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 dark:focus-visible:ring-offset-surface-canvas-dark"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-20 md:w-28 bg-gradient-to-r from-surface-canvas dark:from-surface-canvas-dark to-transparent motion-reduce:hidden"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-20 md:w-28 bg-gradient-to-l from-surface-canvas dark:from-surface-canvas-dark to-transparent motion-reduce:hidden"
        />

        <div className="flex w-max items-center animate-marquee group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:w-full motion-reduce:justify-center">
          {/* Primary half repeated twice to exceed 2560px ultra-wide viewports cleanly */}
          <div className="flex items-center shrink-0 motion-reduce:w-full motion-reduce:justify-center">
            <PartnerGroup isReducedMotionPrimary />
            <div className="flex items-center shrink-0 motion-reduce:hidden" aria-hidden="true">
              <PartnerGroup />
            </div>
          </div>

          {/* Duplicate half for seamless -50% CSS marquee loop */}
          <div className="flex items-center shrink-0 motion-reduce:hidden" aria-hidden="true">
            <PartnerGroup />
            <PartnerGroup />
          </div>
        </div>
      </div>
    </section>
  );
}
