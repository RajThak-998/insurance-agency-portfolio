import React from 'react';
import {
  ArrowRight,
  ArrowUp,
  Building2,
  Clock,
  Mail,
  MapPin,
} from 'lucide-react';
import {
  COMPANY_INFO,
  FOOTER_LINKS,
  FOOTER_SERVICES,
} from '../data/companyData';
import Logo from './Logo';
import { Button, Container } from './ui';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className="bg-surface-footer dark:bg-surface-footer-dark text-white/75 text-sm border-t border-white/10 transition-colors duration-200">
      {/* Tier 1: Top Brand & Mandate Allocation Strip (Governlia .footer-top) */}
      <div className="border-b border-white/10">
        <Container className="py-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            <a
              href="#"
              className="inline-flex items-center self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-footer"
              aria-label={`${COMPANY_INFO.name} — Back to top`}
            >
              <Logo variant="footer" onDark loading="lazy" />
            </a>
            <span
              aria-hidden="true"
              className="hidden sm:block h-10 w-px bg-white/15 shrink-0"
            />
            <div>
              <div className="text-white font-bold text-sm">
                Central Claims &amp; Risk Intelligence Desk
              </div>
              <div className="text-xs text-white/60">
                Incorporated {COMPANY_INFO.incorporationDate} • 75 Districts of Uttar Pradesh
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <Button
              variant="primary"
              size="md"
              icon={Mail}
              showDivider
              href={`mailto:${COMPANY_INFO.contact.officialEmail}`}
            >
              Email Desk
            </Button>
          </div>
        </Container>
      </div>

      {/* Tier 2: 4-Column Corporate Footer Body */}
      <Container className="py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 text-left">
          {/* Column 1: About Us & Corporate Heritage */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <h3 className="text-xl font-semibold text-white">About Us</h3>
              <div className="flex items-center gap-2 mt-2.5" aria-hidden="true">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                <span className="w-8 h-px bg-white/25" />
              </div>
            </div>

            <p className="text-sm text-white/65 leading-relaxed max-w-sm">
              {COMPANY_INFO.name} ({COMPANY_INFO.brandAcronym}) delivers court-defensible claims investigation, verification, and anti-fraud intelligence across Uttar Pradesh.
            </p>

            <div className="flex flex-wrap gap-2 pt-1 text-[11px] font-mono text-white/80">
              <span className="px-2.5 py-1 bg-white/[0.06] border border-white/10 rounded-none">
                Est. {COMPANY_INFO.incorporationDate}
              </span>
              <span className="px-2.5 py-1 bg-white/[0.06] border border-white/10 rounded-none">
                {COMPANY_INFO.yearsInOperation} Yrs Operations
              </span>
              <span className="px-2.5 py-1 bg-white/[0.06] border border-white/10 rounded-none">
                {COMPANY_INFO.sisterConcern}
              </span>
            </div>
          </div>

          {/* Column 2: Practice Verticals */}
          <div className="lg:col-span-3 space-y-4">
            <div>
              <h3 className="text-xl font-semibold text-white">Practice Verticals</h3>
              <div className="flex items-center gap-2 mt-2.5" aria-hidden="true">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                <span className="w-8 h-px bg-white/25" />
              </div>
            </div>

            <ul className="space-y-2.5">
              {FOOTER_SERVICES.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm text-white/65 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <ArrowRight
                      className="w-3.5 h-3.5 text-primary/80 group-hover:translate-x-0.5 transition-transform shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <div>
              <h3 className="text-xl font-semibold text-white">Quick Links</h3>
              <div className="flex items-center gap-2 mt-2.5" aria-hidden="true">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                <span className="w-8 h-px bg-white/25" />
              </div>
            </div>

            <ul className="space-y-2.5">
              {FOOTER_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="group inline-flex items-center gap-2 text-sm text-white/65 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    <ArrowRight
                      className="w-3.5 h-3.5 text-primary/80 group-hover:translate-x-0.5 transition-transform shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Us & Offices */}
          <div className="lg:col-span-3 space-y-4">
            <div>
              <h3 className="text-xl font-semibold text-white">Contact Us</h3>
              <div className="flex items-center gap-2 mt-2.5" aria-hidden="true">
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                <span className="w-8 h-px bg-white/25" />
              </div>
            </div>

            <ul className="space-y-4 text-xs text-white/65">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <strong className="block text-white font-semibold mb-0.5">
                    {COMPANY_INFO.contact.operationalOffice.title}
                  </strong>
                  <span>
                    {COMPANY_INFO.contact.operationalOffice.addressLine1},{' '}
                    {COMPANY_INFO.contact.operationalOffice.addressLine2} –{' '}
                    {COMPANY_INFO.contact.operationalOffice.pincode}
                  </span>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Building2 className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <strong className="block text-white font-semibold mb-0.5">
                    {COMPANY_INFO.contact.registeredOffice.title}
                  </strong>
                  <span>
                    {COMPANY_INFO.contact.registeredOffice.addressLine1},{' '}
                    {COMPANY_INFO.contact.registeredOffice.addressLine2} –{' '}
                    {COMPANY_INFO.contact.registeredOffice.pincode}
                  </span>
                </div>
              </li>

              {/* TODO(client): render helplinePhone and deskPhone once real numbers replace placeholders in companyData.js */}
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <strong className="block text-white font-semibold mb-0.5">
                    Official Mandate Email
                  </strong>
                  <a
                    href={`mailto:${COMPANY_INFO.contact.officialEmail}`}
                    className="font-mono text-white/80 hover:text-primary transition-colors break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    {COMPANY_INFO.contact.officialEmail}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <strong className="block text-white font-semibold mb-0.5">
                    Working Hours
                  </strong>
                  <span>{COMPANY_INFO.contact.workingHours}</span>
                  <span className="block text-white/70 mt-0.5">
                    {COMPANY_INFO.contact.sundayStatus}
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      {/* Tier 3: Bottom Statutory & Copyright Bar */}
      <div className="border-t border-white/10">
        <Container className="py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <div className="text-center md:text-left">
            &copy; {currentYear} <strong className="text-white">{COMPANY_INFO.name}</strong>. All rights reserved.
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
            <span className="font-mono text-[11px] text-white/75">
              CIN: {COMPANY_INFO.cin}
            </span>
            <span className="text-white/25" aria-hidden="true">•</span>
            <span className="font-mono text-[11px] text-white/75">{COMPANY_INFO.roc}</span>
            <span className="text-white/25" aria-hidden="true">•</span>
            <span className="font-mono text-[11px] text-white/75">
              Indian Evidence Act Adherence
            </span>

            <button
              type="button"
              onClick={scrollToTop}
              className="w-10 h-10 rounded-full border-2 border-dashed border-primary text-primary hover:bg-primary hover:text-ink-inverse transition-colors inline-flex items-center justify-center ml-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface-footer active:scale-[0.96]"
              aria-label="Back to top"
              title="Back to top"
            >
              <ArrowUp className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </div>
    </footer>
  );
}
