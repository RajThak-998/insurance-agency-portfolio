export function CoverageLegend({ items, caption }) {
  return (
    <div className="border-t border-border dark:border-border-dark bg-surface-subtle/60 dark:bg-surface-subtle-dark/60 px-5 py-3.5">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5">
        {items.map((item) => (
          <div key={item.id} className="flex items-center gap-2.5">
            <span
              className={`h-3.5 w-3.5 shrink-0 border border-border-strong/50 dark:border-border-dark ${item.swatchClass}`}
              aria-hidden="true"
            />
            <span className="text-xs font-bold uppercase tracking-[0.06em] text-ink dark:text-ink-dark">
              {item.label}
            </span>
          </div>
        ))}
      </div>
      {caption && (
        <p className="mt-2 text-xs leading-relaxed text-ink-muted dark:text-ink-muted-dark">
          {caption}
        </p>
      )}
    </div>
  );
}
