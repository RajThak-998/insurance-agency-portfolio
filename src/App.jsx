import React from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { useHashRoute } from './hooks/useHashRoute';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import Services from './components/Services';
import LeadershipSection from './components/LeadershipSection';
import CoverageSection from './components/CoverageSection';
import TrackRecord from './components/TrackRecord';
import Contact from './components/Contact';
import VerticalDetailView from './components/VerticalDetailView';
import PartnersMarquee from './components/PartnersMarquee';
import Footer from './components/Footer';

export default function App() {
  const { route, slug } = useHashRoute();

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-surface-canvas dark:bg-surface-canvas-dark text-ink dark:text-ink-dark flex flex-col font-sans transition-colors duration-200 selection:bg-primary selection:text-ink-inverse">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-primary focus:text-white focus:px-4 focus:py-2.5 focus:text-xs focus:font-bold focus:uppercase focus:tracking-wider focus:shadow-lg focus:outline-none focus:ring-2 focus:ring-white"
        >
          Skip to main content
        </a>

        <Header />

        <main id="main-content" tabIndex={-1} className="flex-1 overflow-x-clip focus:outline-none">
          {route === 'vertical' ? (
            <VerticalDetailView slug={slug} />
          ) : (
            <>
              <Hero />
              <AboutSection />
              <Services />
              <LeadershipSection />
              <CoverageSection />
              <TrackRecord />
              <Contact />
            </>
          )}
          <PartnersMarquee />
        </main>

        <Footer />
      </div>
    </ThemeProvider>
  );
}
