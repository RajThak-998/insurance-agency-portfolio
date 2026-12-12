import { useState } from 'react';
import { INDIA_MAP_VIEWBOX, INDIA_STATES_GEO } from '../../data/indiaMapData';
import { CoverageLegend } from './CoverageLegend';
import { MapTooltip } from './MapTooltip';

const [, , VB_W, VB_H] = INDIA_MAP_VIEWBOX.split(' ').map(Number);

const INDIA_LEGEND_ITEMS = [
  {
    id: 'up-operational',
    label: 'Confirmed Operational HQ & Hubs (UP)',
    swatchClass: 'bg-logo-teal',
  },
  {
    id: 'hindi-belt',
    label: 'Hindi-Speaking States & UTs',
    swatchClass: 'bg-primary',
  },
  {
    id: 'other-states',
    label: 'Other Indian States & UTs',
    swatchClass: 'bg-slate-200 dark:bg-surface-elevated-dark',
  },
];

export function IndiaCoverageMap({ selectedState, onSelectState }) {
  const [hoveredState, setHoveredState] = useState(null);

  const tooltipData = hoveredState
    ? {
        name: hoveredState.name,
        labelX: hoveredState.labelX,
        labelY: hoveredState.labelY,
        badge:
          hoveredState.name === 'Uttar Pradesh'
            ? 'HQ & Regional Hubs'
            : hoveredState.isHindiRegion
              ? 'Hindi-Speaking Region'
              : 'Indian State / UT',
        subtext:
          hoveredState.name === 'Uttar Pradesh'
            ? 'Confirmed operations • Click for summary'
            : hoveredState.isHindiRegion
              ? 'Hindi language alignment • Click for details'
              : 'Click to view inquiry options',
      }
    : null;

  const getPathFill = (state, isHovered, isSelected) => {
    if (state.name === 'Uttar Pradesh') {
      return isHovered || isSelected ? 'url(#indiaUpHoverGradient)' : 'url(#indiaUpGradient)';
    }
    if (state.isHindiRegion) {
      return isHovered || isSelected ? 'url(#indiaHindiHoverGradient)' : 'url(#indiaHindiGradient)';
    }
    if (isSelected) {
      return 'fill-slate-300 dark:fill-slate-700';
    }
    return 'fill-slate-200 hover:fill-slate-300 dark:fill-surface-elevated-dark dark:hover:fill-slate-700';
  };

  return (
    <div className="border border-border dark:border-border-dark bg-surface-card dark:bg-surface-card-dark shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle dark:border-border-dark-subtle px-5 py-3.5">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-primary dark:text-primary-on-dark">
            Interactive National Map
          </span>
          <h3 className="font-heading text-base sm:text-lg font-bold text-ink dark:text-ink-dark">
            India — Linguistic &amp; Operational Alignment
          </h3>
        </div>
        <span className="text-xs font-medium text-ink-muted dark:text-ink-muted-dark">
          36 States &amp; UTs Mapped
        </span>
      </div>

      <div className="relative bg-architectural-grid px-3 py-5 sm:px-6 sm:py-6">
        <MapTooltip item={tooltipData} viewBoxWidth={VB_W} viewBoxHeight={VB_H} />

        <svg
          viewBox={INDIA_MAP_VIEWBOX}
          role="img"
          aria-label="Interactive geographical map of India highlighting major Hindi-speaking states and union territories alongside confirmed headquarters in Uttar Pradesh"
          className="mx-auto h-auto w-full max-w-[660px] select-none overflow-visible"
          onMouseLeave={() => setHoveredState(null)}
        >
          <defs>
            <linearGradient id="indiaHindiGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: 'var(--map-hindi-start)' }} />
              <stop offset="100%" style={{ stopColor: 'var(--map-hindi-end)' }} />
            </linearGradient>
            <linearGradient id="indiaHindiHoverGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: 'var(--map-hindi-hover-start)' }} />
              <stop offset="100%" style={{ stopColor: 'var(--map-hindi-hover-end)' }} />
            </linearGradient>
            <linearGradient id="indiaUpGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: 'var(--map-up-start)' }} />
              <stop offset="100%" style={{ stopColor: 'var(--map-up-end)' }} />
            </linearGradient>
            <linearGradient id="indiaUpHoverGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: 'var(--map-up-start)' }} />
              <stop offset="100%" style={{ stopColor: 'var(--map-hindi-end)' }} />
            </linearGradient>
          </defs>

          <g>
            {INDIA_STATES_GEO.map((state) => {
              const isSelected = selectedState === state.name;
              const isHovered = hoveredState?.name === state.name;
              const fillValue = getPathFill(state, isHovered, isSelected);
              const usesUrlFill = fillValue.startsWith('url(');

              return (
                <path
                  key={state.id}
                  d={state.path}
                  role="button"
                  tabIndex={0}
                  aria-label={`${state.name}${
                    state.name === 'Uttar Pradesh'
                      ? ' - Confirmed HQ & Regional Hubs'
                      : state.isHindiRegion
                        ? ' - Hindi-Speaking Region'
                        : ''
                  }`}
                  aria-pressed={isSelected}
                  style={usesUrlFill ? { fill: fillValue } : undefined}
                  strokeWidth={isSelected ? 2.2 : isHovered ? 1.8 : 1.1}
                  className={`map-region-path ${!usesUrlFill ? fillValue : ''} ${
                    isSelected
                      ? 'stroke-secondary dark:stroke-white'
                      : isHovered
                        ? 'stroke-secondary/80 dark:stroke-white/90'
                        : 'stroke-white dark:stroke-surface-canvas-dark'
                  }`}
                  onMouseEnter={() => setHoveredState(state)}
                  onFocus={() => setHoveredState(state)}
                  onBlur={() => setHoveredState(null)}
                  onClick={() => onSelectState(state)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectState(state);
                    }
                  }}
                />
              );
            })}
          </g>

          <g aria-hidden="true" className="pointer-events-none">
            {INDIA_STATES_GEO.filter((s) => s.showInlineLabel).map((state) => (
              <text
                key={`label-${state.id}`}
                x={state.labelX}
                y={state.labelY}
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="10.5"
                fontWeight="700"
                letterSpacing="0.06em"
                className={
                  state.isHindiRegion
                    ? 'fill-ink-inverse opacity-95'
                    : 'fill-ink/75 dark:fill-ink-dark/75'
                }
              >
                {state.abbr}
              </text>
            ))}
          </g>
        </svg>
      </div>

      <CoverageLegend
        items={INDIA_LEGEND_ITEMS}
        caption="Highlighted states denote primary Hindi-speaking regions across India; operational offices and active regional hubs are distinguished separately from linguistic coverage."
      />
    </div>
  );
}
