import { Building2, Clock, Mail, MapPin, ShieldCheck, Users } from 'lucide-react';
import { COMPANY_INFO, getDistrictCoverageDetails } from '../../data/companyData';

export function DistrictInformationPanel({ selectedDistrictName }) {
  const details = getDistrictCoverageDetails(selectedDistrictName);
  const mailHref = `mailto:${COMPANY_INFO.contact.officialEmail}?subject=${encodeURIComponent(
    `District Operational Inquiry - ${details.district}, Uttar Pradesh`
  )}`;

  return (
    <aside
      key={details.district}
      aria-label="Selected Uttar Pradesh district operational details"
      className="flex h-full flex-col justify-between border border-border dark:border-border-dark bg-surface-card dark:bg-surface-card-dark p-6 sm:p-7 shadow-sm transition-all duration-200"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle dark:border-border-dark-subtle pb-4">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-primary dark:text-primary-on-dark">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            District Coverage Profile
          </span>
          <span
            className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] ${
              details.isHeadquarters
                ? 'bg-logo-teal text-ink-inverse'
                : details.isConfirmedOperational
                  ? 'bg-primary-soft text-primary dark:bg-primary-dark-soft dark:text-primary-on-dark'
                  : 'bg-surface-subtle text-ink-secondary dark:bg-surface-subtle-dark dark:text-ink-secondary-dark'
            }`}
          >
            {details.isHeadquarters
              ? 'Headquarters'
              : details.isConfirmedOperational
                ? 'Active Hub'
                : 'Inquiry Basis'}
          </span>
        </div>

        <h4 className="mt-5 font-heading text-2xl sm:text-[26px] font-bold leading-tight text-ink dark:text-ink-dark">
          {details.district}
        </h4>

        <div className="mt-2.5 flex items-start gap-2 text-sm font-semibold text-ink dark:text-ink-dark">
          <ShieldCheck
            className={`mt-0.5 h-4 w-4 shrink-0 ${
              details.isHeadquarters
                ? 'text-logo-teal dark:text-primary-on-dark'
                : details.isConfirmedOperational
                  ? 'text-primary dark:text-primary-on-dark'
                  : 'text-ink-muted dark:text-ink-muted-dark'
            }`}
            aria-hidden="true"
          />
          <span>{details.statusLabel}</span>
        </div>

        {details.isConfirmedOperational ? (
          <div className="mt-5 space-y-3 border border-border-subtle dark:border-border-dark-subtle bg-surface-subtle/70 dark:bg-surface-subtle-dark p-4">
            <div className="flex items-start gap-3">
              <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-primary dark:text-primary-on-dark" aria-hidden="true" />
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-ink-muted dark:text-ink-muted-dark">
                  Associated Regional Hub
                </div>
                <div className="mt-0.5 text-sm font-semibold text-ink dark:text-ink-dark">
                  {details.regionName} &mdash; {details.hub}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-primary dark:text-primary-on-dark" aria-hidden="true" />
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-ink-muted dark:text-ink-muted-dark">
                  Target Turnaround Window
                </div>
                <div className="mt-0.5 text-sm font-semibold text-ink dark:text-ink-dark">
                  {details.tat}
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Users className="mt-0.5 h-4 w-4 shrink-0 text-primary dark:text-primary-on-dark" aria-hidden="true" />
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-ink-muted dark:text-ink-muted-dark">
                  Hub Field Strength
                </div>
                <div className="mt-0.5 text-sm font-semibold text-ink dark:text-ink-dark">
                  {details.officers}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-5 border border-border-subtle dark:border-border-dark-subtle bg-surface-subtle/70 dark:bg-surface-subtle-dark p-4 text-sm leading-relaxed text-ink-secondary dark:text-ink-secondary-dark">
            Operational hub assignment for <strong>{details.district}</strong> is confirmed on an individual mandate basis through our Aliganj, Lucknow desk.
          </div>
        )}

        <p className="mt-4 border-l-2 border-primary/50 dark:border-primary-on-dark/50 pl-3.5 text-xs leading-relaxed text-ink-muted dark:text-ink-muted-dark">
          {details.note}
        </p>
      </div>

      <div className="mt-7 space-y-3 border-t border-border-subtle dark:border-border-dark-subtle pt-5">
        <a
          href={mailHref}
          className="flex w-full items-center justify-center gap-2 bg-primary px-4 py-3 text-xs font-bold uppercase tracking-[0.12em] text-ink-inverse hover:bg-primary-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
          Request District Coverage
        </a>

        <p className="text-[11px] leading-snug text-ink-muted dark:text-ink-muted-dark">
          Hover over smaller district boundaries to preview names, or click any district for its hub status.
        </p>
      </div>
    </aside>
  );
}
