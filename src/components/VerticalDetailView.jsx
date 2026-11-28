import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { COMPANY_INFO, SERVICES } from '../data/companyData';
import { Button, Container } from './ui';

export default function VerticalDetailView({ slug }) {
  const currentIdx = Math.max(
    0,
    SERVICES.findIndex((s) => s.id === slug)
  );
  const service = SERVICES[currentIdx] || SERVICES[0];
  const prevService = SERVICES[(currentIdx - 1 + SERVICES.length) % SERVICES.length];
  const nextService = SERVICES[(currentIdx + 1) % SERVICES.length];

  return (
    <article className="bg-surface-canvas dark:bg-surface-canvas-dark transition-colors duration-200">
      {/* Governlia Page-Title Banner */}
      <div className="relative py-16 sm:py-20 bg-surface-topbar text-white overflow-hidden">
        <img
          src={service.image}
          alt=""
          aria-hidden="true"
          width={service.width}
          height={service.height}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover opacity-25 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/70 to-black/85 pointer-events-none"
        />
        <Container className="relative z-10 text-center space-y-3">
          <div className="text-xs font-bold uppercase tracking-[1.2px] text-primary-on-dark">
            Practice Vertical Protocol
          </div>
          <h1 className="text-3xl sm:text-5xl font-normal tracking-tight text-white">
            {service.title}
          </h1>
          <nav aria-label="Breadcrumb" className="text-xs font-bold uppercase tracking-wider text-white/75 flex items-center justify-center gap-2 pt-2">
            <a href="#" className="hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
              Home
            </a>
            <ArrowRight className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
            <a href="#services" className="hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
              Services
            </a>
            <ArrowRight className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
            <span className="text-white">{service.title}</span>
          </nav>
        </Container>
      </div>

      {/* Governlia Two-Column Detail Body (sidebar-page-container) */}
      <Container className="py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-surface-card dark:bg-surface-card-dark border border-border dark:border-border-dark p-6">
              <h2 className="text-lg font-bold text-ink dark:text-ink-dark pb-4 border-b border-border dark:border-border-dark">
                All Investigation Verticals
              </h2>
              <ul className="divide-y divide-border-subtle dark:divide-border-dark-subtle mt-2">
                {SERVICES.map((item) => {
                  const isActive = item.id === service.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#/vertical/${item.id}`}
                        className={`flex items-center justify-between px-3 py-3.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                          isActive
                            ? 'bg-primary text-white font-bold'
                            : 'text-ink dark:text-ink-dark hover:bg-surface-subtle dark:hover:bg-white/5 hover:text-primary'
                        }`}
                      >
                        <span>{item.title}</span>
                        <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Dark Operations Desk Card */}
            <div className="bg-surface-topbar text-white p-7 space-y-4 border border-white/10">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-primary-on-dark">
                <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                <span>Mandate Desk</span>
              </div>
              <h3 className="text-xl font-bold text-white">
                Need Urgent Field Triage?
              </h3>
              <p className="text-xs text-white/75 leading-relaxed">
                {COMPANY_INFO.contact.workingHours}. {COMPANY_INFO.contact.sundayStatus}.
              </p>
              <a
                href={`mailto:${COMPANY_INFO.contact.officialEmail}`}
                className="flex items-center gap-2 text-xs font-mono text-white hover:text-primary break-all"
              >
                <Mail className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span>{COMPANY_INFO.contact.officialEmail}</span>
              </a>
              <Button
                variant="primary"
                size="sm"
                icon={Mail}
                showDivider
                href={`mailto:${COMPANY_INFO.contact.officialEmail}`}
                className="w-full mt-2"
              >
                Email Operations Desk
              </Button>
            </div>
          </aside>

          {/* Main Content Area */}
          <div className="lg:col-span-8 space-y-8">
            <div className="overflow-hidden border border-border dark:border-border-dark aspect-[16/9] bg-surface-subtle dark:bg-surface-card-dark">
              <img
                src={service.image}
                alt={service.title}
                width={service.width}
                height={service.height}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary-soft dark:bg-primary-dark-soft text-primary dark:text-primary-on-dark text-xs font-mono font-bold uppercase tracking-wider">
                <span>{service.highlight}</span>
              </div>
              <h2 className="text-3xl font-bold text-ink dark:text-ink-dark">
                {service.tagline}
              </h2>
              <p className="text-base text-ink-muted dark:text-ink-muted-dark leading-[1.75]">
                {service.description}
              </p>
            </div>

            <div className="bg-surface-subtle dark:bg-surface-card-dark border border-border dark:border-border-dark p-6 sm:p-8 space-y-4">
              <h3 className="text-xl font-bold text-ink dark:text-ink-dark">
                Verified Field Deliverables &amp; SOPs
              </h3>
              <ul className="space-y-3">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm sm:text-base text-ink dark:text-ink-dark"
                  >
                    <CheckCircle2
                      className="w-5 h-5 text-primary shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Prev / Next Practice Vertical Navigation + Return to Overview */}
            <div className="pt-6 border-t border-border dark:border-border-dark flex flex-wrap items-center justify-between gap-4">
              <a
                href={`#/vertical/${prevService.id}`}
                className="inline-flex items-center gap-2 px-4 py-3 border border-border dark:border-border-dark text-xs font-bold uppercase tracking-wider text-ink dark:text-ink-dark hover:border-primary hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Prev: {prevService.title}</span>
              </a>

              <a
                href="#services"
                className="text-xs font-bold uppercase tracking-wider text-primary dark:text-primary-on-dark hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                Back to All Verticals
              </a>

              <a
                href={`#/vertical/${nextService.id}`}
                className="inline-flex items-center gap-2 px-4 py-3 border border-border dark:border-border-dark text-xs font-bold uppercase tracking-wider text-ink dark:text-ink-dark hover:border-primary hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span>Next: {nextService.title}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </Container>
    </article>
  );
}
