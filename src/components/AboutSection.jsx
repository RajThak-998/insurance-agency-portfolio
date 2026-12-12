import React from 'react';
import { ArrowRight, Mail, MapPin } from 'lucide-react';
import {
  ABOUT_GALLERY,
  COMPANY_INFO,
  INSTITUTIONAL_PILLARS,
} from '../data/companyData';
import { Container, SectionHeading } from './ui';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-16 md:py-24 xl:py-section bg-surface-canvas dark:bg-surface-canvas-dark border-b border-border-subtle dark:border-border-dark-subtle scroll-mt-36 transition-colors duration-200"
    >
      <Container>
        <SectionHeading
          watermark="Autocratic"
          eyebrow="Institutional Identity & Heritage"
          title="Evidentiary Precision Across India"
        />

        <div className="mt-12 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Corporate Facts, Pillars & Quick Desk Links */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <h3 className="text-2xl font-normal text-ink dark:text-ink-dark leading-snug">
              Voice of Institutional Trust:{' '}
              <strong className="font-bold">{COMPANY_INFO.shortName}</strong>
            </h3>

            <p className="text-base text-ink-muted dark:text-ink-muted-dark leading-[1.7]">
              Incorporated on <strong className="text-ink dark:text-ink-dark">{COMPANY_INFO.incorporationDate}</strong> and rooted in the operations of {COMPANY_INFO.sisterConcern}, we safeguard general, life, and health insurers against claim leakage across India.
            </p>

            {/* 4 Arrowed Pillars */}
            <ul className="space-y-3 pt-1">
              {INSTITUTIONAL_PILLARS.map((pillar) => (
                <li
                  key={pillar}
                  className="flex items-start gap-3 text-sm sm:text-[15px] font-bold text-ink dark:text-ink-dark"
                >
                  <ArrowRight
                    className="w-4 h-4 text-primary shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{pillar}</span>
                </li>
              ))}
            </ul>

            {/* Bottom Hairline & Quick-Action Icons */}
            <div className="pt-5 border-t border-border dark:border-border-dark flex flex-wrap items-center justify-between gap-4">
              <span className="text-sm font-bold text-ink dark:text-ink-dark max-w-[210px] leading-snug">
                For Mandates, Escalations or Desk Inquiries
              </span>

              <div className="flex items-center gap-3">
                <a
                  href={`mailto:${COMPANY_INFO.contact.officialEmail}`}
                  aria-label="Email official mandate desk"
                  title="Email official mandate desk"
                  className="w-12 h-12 rounded-full bg-surface-subtle dark:bg-surface-card-dark border border-border dark:border-border-dark text-ink dark:text-ink-dark hover:bg-primary hover:text-white hover:border-primary transition-colors inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-[0.97]"
                >
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </a>

                <a
                  href="#contact"
                  aria-label="View Lucknow offices"
                  title="View Lucknow offices"
                  className="w-12 h-12 rounded-full bg-surface-subtle dark:bg-surface-card-dark border border-border dark:border-border-dark text-ink dark:text-ink-dark hover:bg-primary hover:text-white hover:border-primary transition-colors inline-flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-[0.97]"
                >
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Governlia 3-Photo Asymmetric Collage with Hover Effects */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-4">
              {ABOUT_GALLERY.slice(0, 2).map((photo) => (
                <div
                  key={photo.src}
                  className="group relative overflow-hidden border border-border dark:border-border-dark hover:border-primary dark:hover:border-primary bg-surface-subtle dark:bg-surface-card-dark shadow-governlia-card dark:shadow-governlia-card-dark aspect-[29/25] transition-colors duration-300"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-700 ease-governlia group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-75 group-hover:opacity-95 transition-opacity duration-300"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 p-3.5"
                  >
                    <span className="block w-6 h-0.5 bg-primary mb-1.5 transition-all duration-300 group-hover:w-10" />
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-white">
                      {photo.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {ABOUT_GALLERY[2] && (
              <div className="group relative overflow-hidden border border-border dark:border-border-dark hover:border-primary dark:hover:border-primary bg-surface-subtle dark:bg-surface-card-dark shadow-governlia-card dark:shadow-governlia-card-dark aspect-[29/25] sm:aspect-auto sm:h-full transition-colors duration-300">
                <img
                  src={ABOUT_GALLERY[2].src}
                  alt={ABOUT_GALLERY[2].alt}
                  width={ABOUT_GALLERY[2].width}
                  height={ABOUT_GALLERY[2].height}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 ease-governlia group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-75 group-hover:opacity-95 transition-opacity duration-300"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 p-4"
                >
                  <span className="block w-6 h-0.5 bg-primary mb-1.5 transition-all duration-300 group-hover:w-10" />
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-white">
                    {ABOUT_GALLERY[2].label}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
