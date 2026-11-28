import React from 'react';
import {
  Building2,
  Clock,
  Mail,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { Button, Container } from './ui';

export default function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-36 bg-surface-canvas dark:bg-surface-canvas-dark transition-colors duration-200"
    >
      {/* 1. Governlia video-section Adapted as Dark Mandate Deployment Banner */}
      <div className="relative overflow-hidden bg-surface-topbar text-white py-20 sm:py-28">
        <img
          src="/images/ams-stage-forensic.webp"
          alt=""
          aria-hidden="true"
          width={1200}
          height={800}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-30 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/70 to-black/90 pointer-events-none"
        />

        <Container className="relative z-10 text-center max-w-3xl space-y-5">
          <div className="text-xs font-bold uppercase tracking-[1.2px] text-primary-on-dark">
            Central Operations Command • Aliganj, Lucknow
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[50px] lg:leading-[56px] font-normal tracking-tight text-white">
            <strong className="font-bold block sm:inline">
              Deploy a Field Investigation{' '}
            </strong>
            <span>Mandate Across Uttar Pradesh</span>
          </h2>

          <p className="text-base text-white/80 leading-relaxed max-w-2xl mx-auto">
            Our Lucknow command center dispatches vetted district field investigators within 2–4 hours under strict Indian Evidence Act chain-of-custody protocols.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Button
              variant="primary"
              size="lg"
              icon={Mail}
              showDivider
              href={`mailto:${COMPANY_INFO.contact.officialEmail}`}
            >
              Email Operations Desk
            </Button>
          </div>
        </Container>
      </div>

      {/* 2. Governlia contact-info-section: Overlapping Dark 4-Col Desk Bar */}
      <Container className="relative z-10 -mt-12 sm:-mt-14">
        <div className="relative overflow-hidden bg-surface-footer dark:bg-surface-card-dark text-white border border-white/10 p-8 sm:p-12 shadow-governlia-card dark:shadow-governlia-card-dark">
          <img
            src="/images/ams-corporate-trust.webp"
            alt=""
            aria-hidden="true"
            width={1376}
            height={768}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover opacity-10 pointer-events-none"
          />

          <div className="relative z-10 space-y-10">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <h3 className="text-2xl sm:text-3xl font-normal text-white">
                Central Claims &amp; Risk Intelligence Desk
              </h3>
              <p className="text-sm text-white/70">
                Direct institutional coordination for insurers, TPAs, and corporate underwriters.
              </p>
              <div className="flex items-center justify-center gap-2 pt-1" aria-hidden="true">
                <span className="w-4 h-px bg-white/30" />
                <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                <span className="w-2 h-2 rounded-full bg-primary" />
                <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
                <span className="w-4 h-px bg-white/30" />
              </div>
            </div>

            {/* 3 Desk Info Columns (TODO(client): add Helpline Phone column once real number is supplied) */}
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10 text-center">
              <div className="py-5 md:py-2 md:px-6 space-y-2">
                <Mail className="w-7 h-7 text-primary mx-auto" aria-hidden="true" />
                <div className="text-[11px] font-bold uppercase tracking-wider text-white/60">
                  Official Mandate Email
                </div>
                <a
                  href={`mailto:${COMPANY_INFO.contact.officialEmail}`}
                  className="block text-sm sm:text-base font-mono font-bold text-white hover:text-primary-on-dark transition-colors break-words focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {COMPANY_INFO.contact.officialEmail}
                </a>
              </div>

              <div className="py-5 md:py-2 md:px-6 space-y-2">
                <Clock className="w-7 h-7 text-primary mx-auto" aria-hidden="true" />
                <div className="text-[11px] font-bold uppercase tracking-wider text-white/60">
                  Corporate Hours
                </div>
                <div className="text-base sm:text-lg font-bold text-white">
                  {COMPANY_INFO.contact.workingHours}
                </div>
              </div>

              <div className="py-5 md:py-2 md:px-6 space-y-2">
                <ShieldCheck className="w-7 h-7 text-primary mx-auto" aria-hidden="true" />
                <div className="text-[11px] font-bold uppercase tracking-wider text-white/60">
                  Emergency Response
                </div>
                <div className="text-base sm:text-lg font-bold text-white">
                  {COMPANY_INFO.contact.sundayStatus}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* 3. Governlia contact.html 2-Column Lucknow Offices Grid */}
      <Container className="py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <div className="bg-surface-card dark:bg-surface-card-dark border border-border dark:border-border-dark p-7 sm:p-8 shadow-governlia-card dark:shadow-governlia-card-dark space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-surface-subtle dark:bg-surface-subtle-dark border border-border-subtle dark:border-border-dark-subtle flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-primary" aria-hidden="true" />
              </div>
              <div>
                <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-primary dark:text-primary-on-dark">
                  Lucknow Command Hub
                </div>
                <h3 className="text-xl font-bold text-ink dark:text-ink-dark">
                  {COMPANY_INFO.contact.operationalOffice.title}
                </h3>
              </div>
            </div>

            <p className="text-sm text-ink-muted dark:text-ink-muted-dark leading-relaxed">
              {COMPANY_INFO.contact.operationalOffice.addressLine1}
              <br />
              {COMPANY_INFO.contact.operationalOffice.addressLine2} –{' '}
              {COMPANY_INFO.contact.operationalOffice.pincode}
            </p>
            <div className="text-xs font-mono text-ink-subtle dark:text-ink-subtle-dark">
              Landmark: {COMPANY_INFO.contact.operationalOffice.landmark}
            </div>
          </div>

          <div className="bg-surface-card dark:bg-surface-card-dark border border-border dark:border-border-dark p-7 sm:p-8 shadow-governlia-card dark:shadow-governlia-card-dark space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 bg-surface-subtle dark:bg-surface-subtle-dark border border-border-subtle dark:border-border-dark-subtle flex items-center justify-center shrink-0">
                <Building2 className="w-5 h-5 text-primary" aria-hidden="true" />
              </div>
              <div>
                <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-primary dark:text-primary-on-dark">
                  Statutory ROC Address
                </div>
                <h3 className="text-xl font-bold text-ink dark:text-ink-dark">
                  {COMPANY_INFO.contact.registeredOffice.title}
                </h3>
              </div>
            </div>

            <p className="text-sm text-ink-muted dark:text-ink-muted-dark leading-relaxed">
              {COMPANY_INFO.contact.registeredOffice.addressLine1}
              <br />
              {COMPANY_INFO.contact.registeredOffice.addressLine2} –{' '}
              {COMPANY_INFO.contact.registeredOffice.pincode}
            </p>
            <div className="text-xs font-mono text-ink-subtle dark:text-ink-subtle-dark">
              CIN: {COMPANY_INFO.cin} • {COMPANY_INFO.roc}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
