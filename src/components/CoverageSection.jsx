import { useState } from 'react';
import { Container, SectionHeading } from './ui';
import { IndiaCoverageMap } from './coverage/IndiaCoverageMap';
import { StateInformationPanel } from './coverage/StateInformationPanel';
import { UttarPradeshDistrictMap } from './coverage/UttarPradeshDistrictMap';
import { DistrictInformationPanel } from './coverage/DistrictInformationPanel';
import { COMPANY_INFO, UP_REGIONS } from '../data/companyData';

export default function CoverageSection() {
  const [selectedState, setSelectedState] = useState({
    name: 'Uttar Pradesh',
    isHindiRegion: true,
  });
  const [selectedDistrict, setSelectedDistrict] = useState('Lucknow');

  const handleJumpToUP = () => {
    const el = document.getElementById('up-district-coverage');
    if (el) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="coverage"
      aria-labelledby="coverage-heading"
      className="relative overflow-x-clip border-t border-border dark:border-border-dark bg-surface-canvas dark:bg-surface-canvas-dark py-20 lg:py-28"
    >
      <Container>
        {/* A. Coverage Hero Introduction */}
        <div id="coverage-heading">
          <SectionHeading
            watermark="Presence"
            eyebrow="OUR GEOGRAPHICAL PRESENCE"
            title="Connecting Businesses Across India"
            lead="Interactive geographical visibility across Hindi-speaking Indian states and our confirmed operational regional hubs in Uttar Pradesh."
            align="center"
          />
        </div>

        {/* B. Main Section - Interactive India Map */}
        <div className="mt-14 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <IndiaCoverageMap
              selectedState={selectedState.name}
              onSelectState={(stateObj) =>
                setSelectedState({
                  name: stateObj.name,
                  isHindiRegion: stateObj.isHindiRegion,
                })
              }
            />
          </div>

          <div className="lg:col-span-5">
            <StateInformationPanel
              selectedStateName={selectedState.name}
              isHindiRegion={selectedState.isHindiRegion}
              onJumpToUP={handleJumpToUP}
            />
          </div>
        </div>

        {/* C. Separate Uttar Pradesh District-Wise Operational Coverage */}
        <div
          id="up-district-coverage"
          className="mt-20 scroll-mt-24 border-t border-border dark:border-border-dark pt-16 lg:mt-24 lg:pt-20"
        >
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.16em] text-primary dark:text-primary-on-dark">
              State Operational Footprint
            </span>
            <h3 className="mt-2.5 font-heading text-3xl font-normal tracking-tight text-ink dark:text-ink-dark sm:text-4xl lg:text-[42px] lg:leading-[1.16]">
              Uttar Pradesh &ndash; District-Wise Operational Coverage
            </h3>
            <p className="mt-3 text-base leading-relaxed text-ink-secondary dark:text-ink-secondary-dark sm:text-lg">
              Explore our geographical presence across Uttar Pradesh.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <UttarPradeshDistrictMap
                selectedDistrict={selectedDistrict}
                onSelectDistrict={setSelectedDistrict}
              />
            </div>

            <div className="lg:col-span-4">
              <DistrictInformationPanel selectedDistrictName={selectedDistrict} />
            </div>
          </div>
        </div>

        {/* D. Minimal Footer Operational Statement */}
        <div className="mt-14 border-t border-border-subtle dark:border-border-dark-subtle pt-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <p className="max-w-3xl text-sm leading-relaxed text-ink-secondary dark:text-ink-secondary-dark">
              Operations are directed from our command center in {COMPANY_INFO.contact.operationalOffice.addressLine2}, coordinating {UP_REGIONS.length} regional verification hubs and enterprise-wide partner deployments across India.
            </p>
            <div className="shrink-0 text-xs font-bold uppercase tracking-[0.12em] text-ink-muted dark:text-ink-muted-dark">
              {COMPANY_INFO.shortName}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
