export function MapTooltip({ item, viewBoxWidth, viewBoxHeight }) {
  if (!item) return null;

  const xPct = Math.min(86, Math.max(14, (item.labelX / viewBoxWidth) * 100));
  const yPct = (item.labelY / viewBoxHeight) * 100;
  const placeBelow = yPct < 18;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none absolute z-30 min-w-[160px] max-w-[240px] border border-border-strong/30 dark:border-border-dark bg-secondary dark:bg-surface-elevated-dark px-3.5 py-2 text-ink-inverse shadow-xl transition-all duration-150 ${
        placeBelow ? '-translate-x-1/2 translate-y-3' : '-translate-x-1/2 -translate-y-full -mt-2'
      }`}
      style={{
        left: `${xPct}%`,
        top: `${yPct}%`,
      }}
    >
      <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-primary-on-dark">
        {item.badge}
      </div>
      <div className="mt-0.5 text-[13px] font-bold leading-snug text-ink-inverse">
        {item.name}
      </div>
      {item.subtext && (
        <div className="mt-0.5 text-[11px] leading-tight text-ink-secondary-dark">
          {item.subtext}
        </div>
      )}
    </div>
  );
}
