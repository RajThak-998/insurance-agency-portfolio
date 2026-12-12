import { useState } from 'react';
import { UP_DISTRICTS_GEO, UP_MAP_VIEWBOX } from '../../data/upDistrictMapData';
import { getDistrictCoverageDetails } from '../../data/companyData';
import { CoverageLegend } from './CoverageLegend';
import { MapTooltip } from './MapTooltip';

const [, , VB_W, VB_H] = UP_MAP_VIEWBOX.split(' ').map(Number);

const UP_LEGEND_ITEMS = [
  {
    id: 'lucknow-hq',
    label: 'Lucknow Operational HQ',
    swatchClass: 'bg-logo-teal',
  },
  {
    id: 'regional-hub-districts',
    label: 'Confirmed Regional Hub Districts',
    swatchClass: 'bg-primary',
  },
  {
    id: 'other-up-districts',
    label: 'Other UP Districts (Confirmation on Request)',
    swatchClass: 'bg-slate-200 dark:bg-surface-elevated-dark',
  },
];

export function UttarPradeshDistrictMap({ selectedDistrict, onSelectDistrict }) {
  const [hoveredDistrict, setHoveredDistrict] = useState(null);

  const getDistrictMeta = (district) => getDistrictCoverageDetails(district.name);

  const hoveredMeta = hoveredDistrict ? getDistrictMeta(hoveredDistrict) : null;
  const tooltipData = hoveredDistrict
    ? {
        name: hoveredDistrict.name,
        labelX: hoveredDistrict.labelX,
        labelY: hoveredDistrict.labelY,
        badge: hoveredMeta.isHeadquarters
          ? 'Operational HQ'
          : hoveredMeta.isConfirmedOperational
            ? hoveredMeta.regionName
            : 'Uttar Pradesh District',
        subtext: hoveredMeta.isConfirmedOperational
          ? `Hub: ${hoveredMeta.hub}`
          : 'Click for mandate inquiry details',
      }
    : null;

  return (
    <div className="border border-border dark:border-border-dark bg-surface-card dark:bg-surface-card-dark shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle dark:border-border-dark-subtle px-5 py-3.5">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary dark:text-primary-on-dark">
            State Operational Visualization
          </span>
          <h4 className="font-heading text-base sm:text-lg font-bold text-ink dark:text-ink-dark">
            Uttar Pradesh — All {UP_DISTRICTS_GEO.length} Official District Boundaries
          </h4>
        </div>
        <span className="text-xs font-medium text-ink-muted dark:text-ink-muted-dark">
          Hover or Click Any District
        </span>
      </div>

      <div className="relative bg-architectural-grid px-2 py-4 sm:px-5 sm:py-6">
        <MapTooltip item={tooltipData} viewBoxWidth={VB_W} viewBoxHeight={VB_H} />

        <svg
          viewBox={UP_MAP_VIEWBOX}
          role="img"
          aria-label="Interactive district map of Uttar Pradesh displaying all 75 districts with operational regional hubs highlighted"
          className="mx-auto h-auto w-full max-w-[780px] select-none overflow-visible"
          onMouseLeave={() => setHoveredDistrict(null)}
        >
          <defs>
            <linearGradient id="upHqGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: 'var(--map-up-start)' }} />
              <stop offset="100%" style={{ stopColor: 'var(--map-up-end)' }} />
            </linearGradient>
            <linearGradient id="upOperationalGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: 'var(--map-hindi-start)' }} />
              <stop offset="100%" style={{ stopColor: 'var(--map-hindi-end)' }} />
            </linearGradient>
            <linearGradient id="upOperationalHoverGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: 'var(--map-hindi-hover-start)' }} />
              <stop offset="100%" style={{ stopColor: 'var(--map-hindi-hover-end)' }} />
            </linearGradient>
          </defs>

          <g>
            {UP_DISTRICTS_GEO.map((district) => {
              const meta = getDistrictMeta(district);
              const isSelected = selectedDistrict === district.name;
              const isHovered = hoveredDistrict?.name === district.name;

              let fillUrl = null;
              if (meta.isHeadquarters) {
                fillUrl = 'url(#upHqGradient)';
              } else if (meta.isConfirmedOperational) {
                fillUrl =
                  isHovered || isSelected
                    ? 'url(#upOperationalHoverGradient)'
                    : 'url(#upOperationalGradient)';
              }

              const neutralFillClass =
                isSelected
                  ? 'fill-slate-300 dark:fill-slate-700'
                  : 'fill-slate-200 hover:fill-slate-300 dark:fill-surface-elevated-dark dark:hover:fill-slate-700';

              return (
                <path
                  key={district.id}
                  d={district.path}
                  role="button"
                  tabIndex={0}
                  aria-label={`${district.name} district - ${meta.statusLabel}`}
                  aria-pressed={isSelected}
                  style={fillUrl ? { fill: fillUrl } : undefined}
                  strokeWidth={isSelected ? 2.4 : isHovered ? 1.8 : 0.95}
                  className={`map-region-path ${!fillUrl ? neutralFillClass : ''} ${
                    isSelected
                      ? 'stroke-secondary dark:stroke-white'
                      : isHovered
                        ? 'stroke-secondary/90 dark:stroke-white/90'
                        : 'stroke-white dark:stroke-surface-canvas-dark'
                  }`}
                  onMouseEnter={() => setHoveredDistrict(district)}
                  onFocus={() => setHoveredDistrict(district)}
                  onBlur={() => setHoveredDistrict(null)}
                  onClick={() => onSelectDistrict(district.name)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectDistrict(district.name);
                    }
                  }}
                />
              );
            })}
          </g>

          <g aria-hidden="true" className="pointer-events-none">
            {UP_DISTRICTS_GEO.filter((d) => d.showInlineLabel).map((district) => {
              const meta = getDistrictMeta(district);
              return (
                <text
                  key={`up-lbl-${district.id}`}
                  x={district.labelX}
                  y={district.labelY}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize={meta.isHeadquarters ? '9.5' : '8.2'}
                  fontWeight={meta.isHeadquarters ? '700' : '600'}
                  className={`map-district-label ${
                    meta.isConfirmedOperational
                      ? 'fill-ink dark:fill-ink-dark'
                      : 'fill-ink-secondary dark:fill-ink-secondary-dark'
                  }`}
                >
                  {district.name}
                </text>
              );
            })}
          </g>
        </svg>
      </div>

      <CoverageLegend
        items={UP_LEGEND_ITEMS}
        caption="Highlighted districts correspond directly to verified regional hubs listed in company operational data. Neutral districts indicate availability verified upon mandate inquiry."
      />
    </div>
  );
}
