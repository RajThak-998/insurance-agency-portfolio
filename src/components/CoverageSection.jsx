import React, { useState } from 'react';
import { ArrowRight, ChevronDown, MapPin, Search, X } from 'lucide-react';
import { ALL_75_DISTRICTS, UP_REGIONS } from '../data/companyData';
import { Container } from './ui';

export default function CoverageSection() {
  const [showDistricts, setShowDistricts] = useState(false);
  const [query, setQuery] = useState('');

  const filteredDistricts = ALL_75_DISTRICTS.filter((d) =>
    d.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <section
      id="coverage"
      className="w-full bg-surface-canvas dark:bg-surface-canvas-dark border-b border-border-subtle dark:border-border-dark-subtle scroll-mt-36 transition-colors duration-200"
    >
      <h2 className="sr-only">Pan-Uttar Pradesh Regional Coverage</h2>
      {/* 1. Governlia Projects-Style Edge-to-Edge 4-Column Regional Hub Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4">
        {UP_REGIONS.map((region) => (
          <div
            key={region.name}
            className="group relative min-h-[340px] sm:min-h-[370px] overflow-hidden bg-surface-topbar flex flex-col justify-end p-7 sm:p-8 border-b sm:border-r border-white/10 last:border-r-0"
          >
            <img
              src={region.image}
              alt={`${region.name} — ${region.hub}`}
              width={region.width}
              height={region.height}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 ease-governlia group-hover:scale-105"
            />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/65 to-black/35 group-hover:from-black/95 group-hover:via-black/75 transition-colors"
              />

              <div className="relative z-10 text-left text-white space-y-3">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[1.2px] text-white/80">
                  <span className="w-4 h-px bg-white/70 shrink-0" aria-hidden="true" />
                  <span>{region.hub}</span>
                </div>

                <h3 className="text-2xl font-bold text-white leading-snug">
                  {region.name}
                </h3>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-white/80">
                  <span>TAT: {region.tat}</span>
                  <span aria-hidden="true">•</span>
                  <span>{region.officers}</span>
                </div>

                <p className="text-xs text-white/75 line-clamp-2">
                  Key districts: {region.districts.slice(0, 4).join(', ')}
                </p>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setShowDistricts(true)}
                    aria-label={`Inspect districts covered by ${region.name}`}
                    className="w-11 h-11 inline-flex items-center justify-center rounded-none bg-white text-ink hover:bg-primary hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-[0.97]"
                  >
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
        ))}
      </div>

      {/* 2. Expandable All-75 UP Districts Matrix Bar */}
      <div className="bg-surface-subtle dark:bg-surface-subtle-dark border-t border-border dark:border-border-dark">
        <Container className="py-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary text-white inline-flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-bold text-ink dark:text-ink-dark">
                  100% Statewide Coverage — All {ALL_75_DISTRICTS.length} Districts of Uttar Pradesh
                </h3>
                <p className="text-xs text-ink-muted dark:text-ink-muted-dark">
                  Verify district triage availability across Central, Western, Eastern, and Bundelkhand hubs.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowDistricts((prev) => !prev)}
              aria-expanded={showDistricts}
              aria-controls="up-districts-directory"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-none bg-surface-card dark:bg-surface-card-dark border border-border dark:border-border-dark text-xs font-bold uppercase tracking-wider text-ink dark:text-ink-dark hover:border-primary hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-[0.99] shrink-0"
            >
              <span>{showDistricts ? 'Hide 75-District Index' : 'Browse All 75 Districts'}</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${showDistricts ? 'rotate-180 text-primary' : ''}`}
                aria-hidden="true"
              />
            </button>
          </div>

          {showDistricts && (
            <div
              id="up-districts-directory"
              className="mt-6 pt-6 border-t border-border dark:border-border-dark space-y-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="relative max-w-sm w-full">
                  <Search
                    className="w-4 h-4 text-ink-muted dark:text-ink-muted-dark absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Filter UP districts (e.g. Lucknow, Varanasi)..."
                    aria-label="Filter Uttar Pradesh districts"
                    className="w-full pl-10 pr-9 py-2.5 text-sm rounded-none bg-surface-canvas dark:bg-surface-card-dark border border-border dark:border-border-dark text-ink dark:text-ink-dark placeholder:text-ink-subtle focus:outline-none focus:border-primary"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label="Clear district filter"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-ink-muted hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                    >
                      <X className="w-4 h-4" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <span className="text-xs font-mono text-ink-muted dark:text-ink-muted-dark">
                  Showing {filteredDistricts.length} of {ALL_75_DISTRICTS.length} districts
                </span>
              </div>

              {filteredDistricts.length === 0 ? (
                <div className="p-6 bg-surface-canvas dark:bg-surface-card-dark border border-border dark:border-border-dark flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
                  <span className="text-ink-muted dark:text-ink-muted-dark">
                    No Uttar Pradesh district matched &ldquo;{query}&rdquo;.
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="px-4 py-2 bg-primary text-white text-xs font-bold uppercase tracking-wider hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    Reset Filter
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-2">
                  {filteredDistricts.map((district) => (
                    <div
                      key={district}
                      className="px-3 py-2 text-left text-xs font-medium bg-surface-canvas dark:bg-surface-card-dark border border-border dark:border-border-dark text-ink dark:text-ink-dark truncate"
                      title={district}
                    >
                      {district}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </Container>
      </div>
    </section>
  );
}
