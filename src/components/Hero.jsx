import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Pause,
  Play,
  ShieldCheck,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  COMPANY_INFO,
  HERO_METRICS,
  HERO_SLIDES,
  KEY_METRICS,
} from '../data/companyData';
import { Button, Container } from './ui';

const METRIC_ICONS = {
  Users,
  Clock,
  TrendingUp,
  ShieldCheck,
};

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [isFocusPaused, setIsFocusPaused] = useState(false);
  const [isUserPaused, setIsUserPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setPrefersReducedMotion(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const isAutoPaused =
    prefersReducedMotion || isUserPaused || isHoverPaused || isFocusPaused;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  useEffect(() => {
    if (isAutoPaused) return undefined;
    timerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isAutoPaused]);

  const handleBlurCapture = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsFocusPaused(false);
    }
  };

  const active = HERO_SLIDES[currentSlide];

  // Complementary statutory metrics from KEY_METRICS (excluding duplicates of HERO_METRICS)
  const trustHighlights = KEY_METRICS.filter((m) =>
    ['7+', '75', '100%'].includes(m.value)
  );

  return (
    <section
      id="home"
      className="w-full bg-surface-canvas dark:bg-surface-canvas-dark scroll-mt-36"
    >
      {/* 1. Governlia-Style Full-Bleed Architectural Hero Slider */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Claims Investigation Highlights"
        className="relative w-full min-h-[540px] sm:min-h-[600px] lg:min-h-[660px] flex flex-col justify-between overflow-hidden bg-surface-topbar select-none"
        onMouseEnter={() => setIsHoverPaused(true)}
        onMouseLeave={() => setIsHoverPaused(false)}
        onFocusCapture={() => setIsFocusPaused(true)}
        onBlurCapture={handleBlurCapture}
      >
        {/* Background Slides Layer */}
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === currentSlide;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 pointer-events-none ${
                prefersReducedMotion ? '' : 'transition-opacity duration-700 ease-governlia'
              } ${isActive ? 'opacity-100 z-0' : 'opacity-0 -z-10'}`}
            >
              <img
                src={slide.image}
                alt={slide.title}
                width={slide.width}
                height={slide.height}
                fetchpriority={idx === 0 ? 'high' : undefined}
                loading={idx === 0 ? 'eager' : 'lazy'}
                decoding="async"
                className="w-full h-full object-cover object-center"
              />
            </div>
          );
        })}

        {/* Directional Institutional Scrim for WCAG AA+ Text Contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[1] pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, rgba(17, 17, 17, 0.90) 0%, rgba(17, 17, 17, 0.72) 52%, rgba(17, 17, 17, 0.42) 100%), linear-gradient(180deg, rgba(17, 17, 17, 0.35) 0%, rgba(17, 17, 17, 0.78) 100%)',
          }}
        />

        {/* Hero Main Content */}
        <Container className="relative z-10 flex-1 flex items-center py-14 sm:py-20 lg:py-24">
          <div className="max-w-3xl text-left text-ink-inverse space-y-5 sm:space-y-6">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2.5">
              <span className="w-6 h-0.5 bg-primary-on-dark shrink-0" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-bold uppercase tracking-[1.2px] text-primary-on-dark">
                {active.kicker}
              </span>
            </div>

            {/* Display H1 (Governlia 70px desktop / clean responsive scale) */}
            <h1 className="text-[36px] leading-[1.12] sm:text-5xl lg:text-[62px] xl:text-[70px] xl:leading-[74px] font-normal tracking-tight text-white">
              {active.title}
            </h1>

            {/* Concise Supporting Subtitle */}
            <p className="text-base sm:text-xl lg:text-[22px] lg:leading-[34px] font-normal text-white/85 max-w-2xl">
              {active.subtitle}
            </p>

            {/* Governlia Dual Sharp CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
              <Button
                variant="primary"
                size="lg"
                icon={ArrowRight}
                showDivider
                href="#services"
              >
                Explore Services
              </Button>

              <Button
                variant="secondary"
                size="lg"
                icon={ArrowRight}
                showDivider
                href="#contact"
                className="!bg-white !text-ink !border-white hover:!bg-primary hover:!text-white hover:!border-primary"
              >
                Operations Desk
              </Button>
            </div>
          </div>
        </Container>

        {/* Bottom Accessible Slider Controls & Progress Bars (Zero Text Overlap at All Widths) */}
        <div className="relative z-10 border-t border-white/10 bg-black/35 backdrop-blur-xs">
          <Container className="py-3.5 flex flex-wrap items-center justify-between gap-4">
            {/* Slide Progress Indicators */}
            <div className="flex items-center gap-2" role="tablist" aria-label="Choose a highlight slide">
              {HERO_SLIDES.map((slide, idx) => {
                const isSelected = idx === currentSlide;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Slide ${idx + 1}: ${slide.title}`}
                    onClick={() => setCurrentSlide(idx)}
                    className={`h-1.5 rounded-none transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-topbar ${
                      isSelected
                        ? 'w-10 bg-primary'
                        : 'w-5 bg-white/35 hover:bg-white/65'
                    }`}
                  />
                );
              })}
              <span className="ml-2 font-mono text-xs text-white/75 tabular-nums">
                0{currentSlide + 1} / 0{HERO_SLIDES.length}
              </span>
            </div>

            {/* Prev / Pause / Next Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous highlight slide"
                className="w-9 h-9 inline-flex items-center justify-center rounded-none bg-white/10 hover:bg-primary border border-white/15 text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-[0.98]"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setIsUserPaused((prev) => !prev)}
                aria-pressed={isUserPaused}
                aria-label={isUserPaused ? 'Resume slide auto-advance' : 'Pause slide auto-advance'}
                title={isUserPaused ? 'Resume slider' : 'Pause slider'}
                className="w-9 h-9 inline-flex items-center justify-center rounded-none bg-white/10 hover:bg-primary border border-white/15 text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-[0.98]"
              >
                {isUserPaused || prefersReducedMotion ? (
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next highlight slide"
                className="w-9 h-9 inline-flex items-center justify-center rounded-none bg-white/10 hover:bg-primary border border-white/15 text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-[0.98]"
              >
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </Container>
        </div>
      </div>

      {/* 2. Governlia Funfacts-Style Dark Architectural Metrics & Trust Strip */}
      <div className="relative overflow-hidden bg-surface-topbar text-ink-inverse border-t border-white/10">
        {/* Background Texture Photo + Dark Scrim */}
        <img
          src="/images/ams-hero-bg.webp"
          alt=""
          aria-hidden="true"
          width={1376}
          height={768}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-20 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-surface-topbar/95 via-surface-topbar/90 to-surface-topbar/95 pointer-events-none"
        />

        <Container className="relative z-10 py-12 sm:py-16">
          {/* Primary 4 Hero Metrics (circular icon ring + dash + label + bold tabular stat) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {HERO_METRICS.map((metric) => {
              const IconComp = METRIC_ICONS[metric.iconName] || ShieldCheck;
              return (
                <div
                  key={metric.id}
                  className="group flex items-start gap-4 sm:gap-5"
                >
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border border-white/30 group-hover:border-primary group-hover:bg-primary/15 flex items-center justify-center shrink-0 transition-colors">
                    <IconComp className="w-6 h-6 text-white group-hover:text-primary-on-dark transition-colors" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs sm:text-sm text-white/75 font-medium">
                      <span className="w-3 h-px bg-white/40 shrink-0" aria-hidden="true" />
                      <span>{metric.label}</span>
                    </div>
                    <div className="mt-1 text-3xl sm:text-[36px] sm:leading-[40px] font-bold font-mono tracking-tight tabular-nums text-white">
                      {metric.number}
                    </div>
                    <div className="mt-1 text-xs text-white/60 leading-snug">
                      {metric.sub}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Complementary Statutory & Trust Bar (fed by KEY_METRICS & COMPANY_INFO) */}
          <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-xs text-white/75">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {trustHighlights.map((item) => (
                <div key={item.label} className="inline-flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                  <span className="font-mono font-bold text-white tabular-nums">{item.value}</span>
                  <span className="text-white/75">{item.label}</span>
                </div>
              ))}
            </div>

            <div className="font-mono text-[11px] text-white/65">
              {COMPANY_INFO.name} • {COMPANY_INFO.roc}
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
