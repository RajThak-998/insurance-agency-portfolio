import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Pause,
  Play,
  ShieldCheck,
} from 'lucide-react';
import { SAMPLE_CASE_STUDIES } from '../data/companyData';
import { Button, Container, SectionHeading } from './ui';

export default function TrackRecord() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const nextCase = () => {
    setActiveIdx((prev) => (prev + 1) % SAMPLE_CASE_STUDIES.length);
  };

  const prevCase = () => {
    setActiveIdx(
      (prev) => (prev - 1 + SAMPLE_CASE_STUDIES.length) % SAMPLE_CASE_STUDIES.length
    );
  };

  useEffect(() => {
    if (prefersReducedMotion || isHoverPaused || isUserPaused) return undefined;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % SAMPLE_CASE_STUDIES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [prefersReducedMotion, isHoverPaused, isUserPaused]);

  const activeCase = SAMPLE_CASE_STUDIES[activeIdx] || SAMPLE_CASE_STUDIES[0];

  return (
    <section
      id="track-record"
      aria-roledescription="carousel"
      aria-label="Fact Finding Case Highlights"
      onMouseEnter={() => setIsHoverPaused(true)}
      onMouseLeave={() => setIsHoverPaused(false)}
      className="py-16 md:py-24 xl:py-section bg-surface-subtle dark:bg-surface-subtle-dark border-b border-border-subtle dark:border-border-dark-subtle scroll-mt-36 transition-colors duration-200"
    >
      <Container>
        {/* Governlia highlights-section 7/5 Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left 7 Cols: SectionHeading + Active Case Breakdown + Thumbnails + Controls */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <SectionHeading
              align="left"
              watermark="Evidence"
              eyebrow="Proven Track Record"
              title="Fact Finding Milestones & Case Highlights"
            />

            {/* Active Case Metadata & Narrative */}
            <div className="space-y-4 pt-2">
              <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
                <span className="px-2.5 py-1 bg-primary text-white font-bold uppercase tracking-wider">
                  {activeCase.category}
                </span>
                <span className="inline-flex items-center gap-1.5 text-ink-muted dark:text-ink-muted-dark font-semibold">
                  <MapPin className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                  <span>{activeCase.district}</span>
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-ink dark:text-ink-dark leading-snug">
                {activeCase.title}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                <div className="p-4 bg-surface-card dark:bg-surface-card-dark border border-border dark:border-border-dark">
                  <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-primary dark:text-primary-on-dark mb-1">
                    Situation
                  </div>
                  <p className="text-xs text-ink-muted dark:text-ink-muted-dark leading-relaxed">
                    {activeCase.situation}
                  </p>
                </div>

                <div className="p-4 bg-surface-card dark:bg-surface-card-dark border border-border dark:border-border-dark">
                  <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-primary dark:text-primary-on-dark mb-1">
                    Forensic Findings
                  </div>
                  <p className="text-xs text-ink-muted dark:text-ink-muted-dark leading-relaxed">
                    {activeCase.findings}
                  </p>
                </div>

                <div className="p-4 bg-surface-card dark:bg-surface-card-dark border border-border dark:border-border-dark border-l-2 border-l-primary">
                  <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-primary dark:text-primary-on-dark mb-1 inline-flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Outcome</span>
                  </div>
                  <p className="text-xs font-semibold text-ink dark:text-ink-dark leading-relaxed">
                    {activeCase.result}
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Button
                  variant="primary"
                  size="md"
                  icon={ArrowRight}
                  showDivider
                  href="#contact"
                >
                  Contact Operations Desk
                </Button>
              </div>
            </div>

            {/* Thumbnail Switcher Tiles (Governlia highlights-section thumbs) */}
            <div className="pt-4 space-y-4">
              <div
                className="grid grid-cols-2 gap-3 sm:gap-4 max-w-md"
                role="tablist"
                aria-label="Select case highlight"
              >
                {SAMPLE_CASE_STUDIES.map((item, idx) => {
                  const isSelected = idx === activeIdx;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-label={`View case ${idx + 1}: ${item.title}`}
                      onClick={() => setActiveIdx(idx)}
                      className={`group relative overflow-hidden aspect-[4/3] border-2 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-[0.99] ${
                        isSelected
                          ? 'border-primary shadow-governlia-card'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={item.thumbImage}
                        alt={item.title}
                        width={item.thumbWidth}
                        height={item.thumbHeight}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 px-2 py-1 bg-black/75 text-[10px] font-mono font-bold text-white truncate"
                      >
                        0{idx + 1}. {item.category}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Prev / Pause / Next Square Controls */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevCase}
                  aria-label="Previous case study"
                  className="w-11 h-11 inline-flex items-center justify-center rounded-none bg-surface-card dark:bg-surface-card-dark border border-border dark:border-border-dark text-ink dark:text-ink-dark hover:bg-primary hover:text-white hover:border-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-[0.98]"
                >
                  <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={nextCase}
                  aria-label="Next case study"
                  className="w-11 h-11 inline-flex items-center justify-center rounded-none bg-surface-card dark:bg-surface-card-dark border border-border dark:border-border-dark text-ink dark:text-ink-dark hover:bg-primary hover:text-white hover:border-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-[0.98]"
                >
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => setIsUserPaused((prev) => !prev)}
                  aria-pressed={isUserPaused}
                  aria-label={
                    isUserPaused
                      ? 'Resume case highlights auto-advance'
                      : 'Pause case highlights auto-advance'
                  }
                  className="w-11 h-11 inline-flex items-center justify-center rounded-none bg-surface-card dark:bg-surface-card-dark border border-border dark:border-border-dark text-ink dark:text-ink-dark hover:bg-primary hover:text-white hover:border-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-[0.98]"
                >
                  {isUserPaused || prefersReducedMotion ? (
                    <Play className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Pause className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>

                <span className="ml-2 font-mono text-xs font-bold text-ink-muted dark:text-ink-muted-dark tabular-nums">
                  0{activeIdx + 1} / 0{SAMPLE_CASE_STUDIES.length}
                </span>
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Clean Full-Frame Feature Image */}
          <div className="lg:col-span-5">
            <div className="overflow-hidden border border-border dark:border-border-dark bg-surface-card dark:bg-surface-card-dark shadow-governlia-card dark:shadow-governlia-card-dark aspect-[4/3] lg:aspect-[5/6]">
              <img
                src={activeCase.featureImage}
                alt={activeCase.title}
                width={activeCase.featureWidth}
                height={activeCase.featureHeight}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
