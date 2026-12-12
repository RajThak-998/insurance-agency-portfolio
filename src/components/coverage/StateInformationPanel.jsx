import { Building2, CheckCircle2, Globe2, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO, getStateCoverageDetails } from '../../data/companyData';

export function StateInformationPanel({ selectedStateName, isHindiRegion, onJumpToUP }) {
  const details = getStateCoverageDetails(selectedStateName, isHindiRegion);
  const mailHref = `mailto:${COMPANY_INFO.contact.officialEmail}?subject=${encodeURIComponent(
    `Regional Coverage Inquiry - ${details.state}`
  )}`;

  return (
    <aside
      key={details.state}
      aria-label="Selected state coverage details"
      className="flex h-full flex-col justify-between border border-border dark:border-border-dark bg-surface-card dark:bg-surface-card-dark p-6 sm:p-7 shadow-sm transition-all duration-200"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle dark:border-border-dark-subtle pb-4">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-primary dark:text-primary-on-dark">
            <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
            {details.classification}
          </span>
          <span
            className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] ${
              details.isOperationalConfirmed
                ? 'bg-logo-teal text-ink-inverse'
                : details.isHindiRegion
                  ? 'bg-primary-soft text-primary dark:bg-primary-dark-soft dark:text-primary-on-dark'
                  : 'bg-surface-subtle text-ink-secondary dark:bg-surface-subtle-dark dark:text-ink-secondary-dark'
            }`}
          >
            {details.isOperationalConfirmed
              ? 'Operational Base'
              : details.isHindiRegion
                ? 'Hindi Belt'
                : 'Other Region'}
          </span>
        </div>

        <h3 className="mt-5 font-heading text-2xl sm:text-[26px] font-bold leading-tight text-ink dark:text-ink-dark">
          {details.state}
        </h3>

        <div className="mt-3 flex items-start gap-2.5 text-sm font-semibold text-ink dark:text-ink-dark">
          {details.isOperationalConfirmed ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-logo-teal dark:text-primary-on-dark" aria-hidden="true" />
          ) : (
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary dark:text-primary-on-dark" aria-hidden="true" />
          )}
          <span>{details.statusLabel}</span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-ink-secondary dark:text-ink-secondary-dark">
          {details.summary}
        </p>

        {details.isOperationalConfirmed && (
          <div className="mt-5 space-y-3 border border-border-subtle dark:border-border-dark-subtle bg-surface-subtle/70 dark:bg-surface-subtle-dark p-4">
            <div className="flex items-start gap-3">
              <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-logo-teal dark:text-primary-on-dark" aria-hidden="true" />
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-ink-muted dark:text-ink-muted-dark">
                  Corporate Operations Command
                </div>
                <div className="mt-0.5 text-sm font-semibold text-ink dark:text-ink-dark">
                  {details.headquarters}
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-logo-teal dark:text-primary-on-dark" aria-hidden="true" />
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.1em] text-ink-muted dark:text-ink-muted-dark">
                  Verified Regional Network
                </div>
                <div className="mt-0.5 text-sm font-semibold text-ink dark:text-ink-dark">
                  {details.hubsCount} Operational Regional Hubs
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="mt-5 border-l-2 border-primary/50 dark:border-primary-on-dark/50 pl-3.5 text-xs leading-relaxed text-ink-muted dark:text-ink-muted-dark">
          {details.note}
        </div>
      </div>

      <div className="mt-7 space-y-3 border-t border-border-subtle dark:border-border-dark-subtle pt-5">
        {details.isOperationalConfirmed && onJumpToUP && (
          <button
            type="button"
            onClick={onJumpToUP}
            className="flex w-full items-center justify-center gap-2 bg-logo-teal px-4 py-3 text-xs font-bold uppercase tracking-[0.12em] text-ink-inverse hover:bg-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Inspect Uttar Pradesh District Map
          </button>
        )}

        <a
          href={mailHref}
          className="flex w-full items-center justify-center gap-2 border border-border-strong dark:border-border-dark bg-transparent px-4 py-3 text-xs font-bold uppercase tracking-[0.12em] text-ink dark:text-ink-dark hover:border-primary hover:text-primary dark:hover:border-primary-on-dark dark:hover:text-primary-on-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
          Confirm Coverage With Desk
        </a>

        <p className="text-[11px] leading-snug text-ink-muted dark:text-ink-muted-dark">
          Click any state or union territory on the map to compare Hindi linguistic alignment against confirmed operational availability.
        </p>
      </div>
    </aside>
  );
}
