import React from 'react';
import {
  ArrowRight,
  Building2,
  Car,
  CheckCircle2,
  Clock,
  FileCheck2,
  HeartHandshake,
  Network,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { INVESTIGATION_PROCESS, SERVICES } from '../data/companyData';
import { Container, SectionHeading } from './ui';

const VERTICAL_ICONS = {
  Car,
  ShieldAlert,
  Building2,
  HeartHandshake,
  Network,
};

const PROCESS_ICON_MAP = {
  Clock,
  ShieldAlert,
  FileCheck2,
  ShieldCheck,
};

export default function Services() {
  const primaryStages = INVESTIGATION_PROCESS.slice(0, 3);
  const finalStages = INVESTIGATION_PROCESS.slice(3);

  return (
    <section
      id="services"
      className="scroll-mt-36 transition-colors duration-200"
    >
      {/* 1. Governlia city-program-section: 3 Staggered Lifecycle SOP Cards + Continuation */}
      <div className="py-16 md:py-24 xl:py-section bg-surface-subtle dark:bg-surface-subtle-dark border-b border-border-subtle dark:border-border-dark-subtle">
        <Container>
          <SectionHeading
            watermark="Protocol"
            eyebrow="Claims Investigation Lifecycle"
            title="Five-Stage Field Verification Methodology"
            lead="Structured chain-of-custody workflow from initial mandate triage to court-defensible evidentiary dossier delivery."
          />

          {/* 3 Staggered Notched White Cards (Governlia program-block style) */}
          <div className="mt-14 lg:mt-20 grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
            {primaryStages.map((stage, idx) => {
              const IconComp = PROCESS_ICON_MAP[stage.iconName] || ShieldCheck;
              const isCenter = idx === 1;
              return (
                <div
                  key={stage.step}
                  className={`group relative bg-surface-card dark:bg-surface-card-dark border border-border dark:border-border-dark shadow-governlia-card dark:shadow-governlia-card-dark p-8 sm:p-10 pb-16 flex flex-col justify-between transition-transform duration-200 ease-governlia hover:-translate-y-1 ${
                    isCenter ? 'lg:-translate-y-5' : ''
                  }`}
                >
                  <div>
                    {/* Icon Well */}
                    <div className="w-14 h-14 bg-surface-subtle dark:bg-surface-subtle-dark border border-border-subtle dark:border-border-dark-subtle flex items-center justify-center mb-6 group-hover:bg-primary group-hover:border-primary transition-colors">
                      <IconComp
                        className="w-7 h-7 text-primary group-hover:text-white transition-colors"
                        aria-hidden="true"
                      />
                    </div>

                    {/* Underlined Stage Time + Primary Dot */}
                    <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark border-b border-border dark:border-border-dark pb-1 mb-3">
                      <span>STAGE {stage.step} • {stage.time}</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-ink-dark leading-snug">
                      {stage.title}
                    </h3>

                    <p className="mt-3 text-sm text-ink-muted dark:text-ink-muted-dark leading-relaxed">
                      {stage.desc}
                    </p>
                  </div>

                  {/* Governlia Bottom-Right Square Action Link */}
                  <a
                    href="#contact"
                    aria-label={`Contact operations desk about ${stage.title}`}
                    title={`Contact operations desk about ${stage.title}`}
                    className="absolute right-0 bottom-0 w-14 h-14 bg-secondary dark:bg-surface-elevated-dark group-hover:bg-primary text-white inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <ArrowRight className="w-5 h-5" aria-hidden="true" />
                  </a>
                </div>
              );
            })}
          </div>

          {/* Stages 04 & 05 Continuation Bar */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {finalStages.map((stage) => (
              <div
                key={stage.step}
                className="bg-surface-card dark:bg-surface-card-dark border border-border dark:border-border-dark p-6 sm:p-8 shadow-governlia-card dark:shadow-governlia-card-dark"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-primary dark:text-primary-on-dark">
                    <span>STAGE {stage.step}</span>
                    <span aria-hidden="true">•</span>
                    <span>{stage.time}</span>
                  </div>
                  <h3 className="text-lg font-bold text-ink dark:text-ink-dark">
                    {stage.title}
                  </h3>
                  <p className="text-sm text-ink-muted dark:text-ink-muted-dark leading-relaxed">
                    {stage.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </div>

      {/* 2. Governlia services-section: 3-Column Icon-Well Practice Verticals Grid */}
      <div className="py-16 md:py-24 xl:py-section bg-surface-canvas dark:bg-surface-canvas-dark border-b border-border-subtle dark:border-border-dark-subtle">
        <Container>
          <SectionHeading
            watermark="Verticals"
            eyebrow="Specialized Practice Verticals"
            title="Claims Verification & Anti-Fraud Services"
            lead="Domain-specific field scrutiny across motor, theft, commercial property, health, and statewide vendor coordination."
          />

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {SERVICES.map((service) => {
              const IconComp = VERTICAL_ICONS[service.iconName] || ShieldCheck;
              return (
                <div
                  key={service.id}
                  className="group relative bg-surface-card dark:bg-surface-card-dark border border-border dark:border-border-dark shadow-governlia-card dark:shadow-governlia-card-dark p-7 flex flex-col justify-between transition-all duration-200 ease-governlia hover:-translate-y-0.5 border-b-2 hover:border-b-primary"
                >
                  <div>
                    <div className="flex items-start gap-5">
                      {/* Left Icon Box (Governlia service-block icon) */}
                      <div className="w-16 h-16 bg-surface-subtle dark:bg-surface-subtle-dark border border-border-subtle dark:border-border-dark-subtle flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:border-primary transition-colors">
                        <IconComp
                          className="w-7 h-7 text-primary group-hover:text-white transition-colors"
                          aria-hidden="true"
                        />
                      </div>

                      <div className="min-w-0">
                        <span className="block text-[11px] font-mono font-bold uppercase tracking-wider text-primary dark:text-primary-on-dark mb-1">
                          {service.highlight}
                        </span>
                        <h3 className="text-xl font-bold text-ink dark:text-ink-dark leading-snug">
                          {service.title}
                        </h3>
                      </div>
                    </div>

                    <p className="mt-4 text-sm text-ink-muted dark:text-ink-muted-dark leading-relaxed">
                      {service.description}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-border-subtle dark:border-border-dark-subtle pt-4">
                      {service.deliverables.slice(0, 3).map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs text-ink-secondary dark:text-ink-secondary-dark"
                        >
                          <CheckCircle2
                            className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-border-subtle dark:border-border-dark-subtle flex items-center justify-between gap-3">
                    <a
                      href={`#/vertical/${service.id}`}
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-ink dark:text-ink-dark hover:text-primary dark:hover:text-primary-on-dark transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <span>Protocol Details</span>
                      <ArrowRight className="w-3.5 h-3.5 text-primary dark:text-primary-on-dark" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </div>
    </section>
  );
}
