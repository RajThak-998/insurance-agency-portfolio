import React, { useState } from 'react';
import { Award, ShieldCheck, UserCheck } from 'lucide-react';
import { COMPANY_INFO, KEY_METRICS } from '../data/companyData';
import { Container, SectionHeading } from './ui';

export default function LeadershipSection() {
  const directors = COMPANY_INFO.directors || [];
  const [activeIndex, setActiveIndex] = useState(0);
  const activeDirector = directors[activeIndex] || directors[0];

  const statsColumn = [
    { label: 'Years Group Heritage', value: COMPANY_INFO.groupExperienceYears },
    { label: 'Years Incorporated', value: COMPANY_INFO.yearsInOperation },
    {
      label: 'UP Districts Covered',
      value: KEY_METRICS.find((m) => m.value === '75')?.value || '75',
    },
  ];

  if (!activeDirector) return null;

  return (
    <section
      id="leadership"
      className="py-16 md:py-24 xl:py-section bg-surface-canvas dark:bg-surface-canvas-dark border-b border-border-subtle dark:border-border-dark-subtle scroll-mt-36 overflow-x-clip transition-colors duration-200"
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Portrait Placeholder Frame (pending client portrait photo) */}
          <div className="lg:col-span-5">
            <div className="relative bg-surface-subtle dark:bg-surface-card-dark border border-border dark:border-border-dark p-8 sm:p-10 aspect-[4/5] flex flex-col items-center justify-center text-center">
              <div className="w-24 h-24 rounded-full bg-surface-canvas dark:bg-surface-subtle-dark border border-border dark:border-border-dark flex items-center justify-center mb-6">
                <UserCheck className="w-10 h-10 text-primary" aria-hidden="true" />
              </div>

              <span className="text-xs font-mono font-bold uppercase tracking-wider text-primary dark:text-primary-on-dark mb-2">
                {activeDirector.din}
              </span>
              <p className="text-xl font-bold text-ink dark:text-ink-dark">
                {activeDirector.name}
              </p>
              <p className="text-sm text-ink-muted dark:text-ink-muted-dark mt-1">
                {activeDirector.role}
              </p>

              {/* Honest placeholder notice per project rules (never invent portraits) */}
              <div className="mt-8 px-4 py-2.5 bg-surface-canvas dark:bg-surface-topbar border border-dashed border-border-strong dark:border-border-dark text-[11px] font-mono text-ink-muted dark:text-ink-muted-dark">
                Executive Portrait &amp; Signature Pending Client Asset
              </div>
            </div>
          </div>

          {/* Right: Leadership Message + Governlia Vertical Stats Column */}
          <div className="lg:col-span-7 space-y-8">
            <SectionHeading
              align="left"
              watermark="Leadership"
              eyebrow="Corporate Governance"
              title="Message From Executive Leadership"
            />

            {/* Director Selector Tabs */}
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Company directors"
            >
              {directors.map((dir, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={dir.name}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveIndex(idx)}
                    className={`px-4 py-2.5 text-xs font-bold uppercase tracking-wider rounded-none border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-[0.99] ${
                      isSelected
                        ? 'bg-primary text-white border-primary'
                        : 'bg-surface-subtle dark:bg-surface-card-dark text-ink dark:text-ink-dark border-border dark:border-border-dark hover:border-primary'
                    }`}
                  >
                    {dir.name}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              {/* Director Bio & Credentials */}
              <div className="md:col-span-8 space-y-4">
                <div>
                  <div className="text-sm text-ink-muted dark:text-ink-muted-dark">
                    Leadership Profile
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-ink dark:text-ink-dark mt-0.5">
                    {activeDirector.name}
                  </h3>
                  <div className="text-lg font-medium text-ink-subtle dark:text-ink-subtle-dark mt-1">
                    {activeDirector.role}
                  </div>
                </div>

                <p className="text-base text-ink-muted dark:text-ink-muted-dark leading-[1.75]">
                  {activeDirector.bio}
                </p>

                <div className="pt-3 flex flex-wrap items-center gap-3 text-xs font-mono text-ink-secondary dark:text-ink-secondary-dark">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-surface-subtle dark:bg-surface-card-dark border border-border dark:border-border-dark">
                    <Award className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                    <span>{activeDirector.experience}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-surface-subtle dark:bg-surface-card-dark border border-border dark:border-border-dark">
                    <ShieldCheck className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                    <span>{COMPANY_INFO.sisterConcern}</span>
                  </span>
                </div>
              </div>

              {/* Right Vertical Stats Column (Governlia mayor-message-section right rail) */}
              <div className="md:col-span-4 border-t md:border-t-0 md:border-l border-border dark:border-border-dark pt-6 md:pt-0 md:pl-6 space-y-6">
                {statsColumn.map((stat) => (
                  <div
                    key={stat.label}
                    className="pb-4 border-b border-border-subtle dark:border-border-dark-subtle last:border-b-0 last:pb-0 text-left md:text-center"
                  >
                    <div className="text-[11px] font-bold uppercase tracking-wider text-ink-muted dark:text-ink-muted-dark">
                      {stat.label}
                    </div>
                    <div className="mt-1 text-4xl font-bold font-mono tabular-nums text-primary dark:text-primary-on-dark">
                      {stat.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
