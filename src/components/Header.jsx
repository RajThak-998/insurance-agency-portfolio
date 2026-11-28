import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Menu,
  X,
  ArrowRight,
  Sun,
  Moon,
  ChevronDown,
  ShieldCheck,
  Mail,
  Clock,
} from 'lucide-react';
import { COMPANY_INFO, NAV_LINKS } from '../data/companyData';
import { useTheme } from '../context/ThemeContext';
import Logo from './Logo';
import { Container } from './ui';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const dropdownRef = useRef(null);
  const dropdownItemsRef = useRef([]);
  const menuToggleRef = useRef(null);
  const drawerRef = useRef(null);
  const closeDrawerBtnRef = useRef(null);
  const wasDrawerOpenRef = useRef(false);

  // Sticky elevation & top-of-page active fallback
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 40);
      if (y < 220) {
        setActiveSection('home');
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Active-section highlighting via IntersectionObserver
  useEffect(() => {
    const sectionIds = ['about', 'services', 'leadership', 'coverage', 'track-record', 'contact'];
    const targets = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (targets.length === 0 || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (window.scrollY < 220) {
          setActiveSection('home');
          return;
        }
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Close desktop dropdown on outside click or Escape
  useEffect(() => {
    if (!openDropdown) return undefined;

    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openDropdown]);

  // Mobile drawer: lock body scroll, trap focus, close on Escape, restore focus
  useEffect(() => {
    if (!mobileMenuOpen) {
      document.body.style.overflow = '';
      if (wasDrawerOpenRef.current) {
        wasDrawerOpenRef.current = false;
        menuToggleRef.current?.focus();
      }
      return undefined;
    }

    wasDrawerOpenRef.current = true;
    document.body.style.overflow = 'hidden';

    const focusTimer = setTimeout(() => {
      closeDrawerBtnRef.current?.focus();
    }, 20);

    const handleDrawerKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        return;
      }
      if (e.key !== 'Tab' || !drawerRef.current) return;

      const focusables = drawerRef.current.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleDrawerKeyDown);
    return () => {
      clearTimeout(focusTimer);
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleDrawerKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleDropdownTriggerKeyDown = useCallback(
    (e, item) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const willOpen = openDropdown !== item.id;
        setOpenDropdown(willOpen ? item.id : null);
        if (willOpen) {
          setTimeout(() => dropdownItemsRef.current[0]?.focus(), 10);
        }
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setOpenDropdown(item.id);
        setTimeout(() => dropdownItemsRef.current[0]?.focus(), 10);
      } else if (e.key === 'Escape') {
        setOpenDropdown(null);
      }
    },
    [openDropdown]
  );

  const handleMenuItemKeyDown = (e, idx, total) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      dropdownItemsRef.current[(idx + 1) % total]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      dropdownItemsRef.current[(idx - 1 + total) % total]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      dropdownItemsRef.current[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      dropdownItemsRef.current[total - 1]?.focus();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setOpenDropdown(null);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Top Institutional Utility Bar (Governlia .header-top) */}
      <div className="bg-surface-topbar text-ink-inverse border-b border-white/10 text-xs">
        <Container className="py-2.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
              <span className="font-bold uppercase tracking-wider text-primary-on-dark">CIN</span>
              <span className="font-mono text-white/90">{COMPANY_INFO.cin}</span>
            </span>
            <span className="hidden sm:inline text-white/25" aria-hidden="true">|</span>
            <span className="hidden sm:inline text-white/75">{COMPANY_INFO.roc}</span>
            <span className="hidden lg:inline text-white/25" aria-hidden="true">|</span>
            <span className="hidden lg:inline text-white/75">
              75 Districts • Uttar Pradesh
            </span>
          </div>

          <div className="flex items-center gap-x-5">
            {/* TODO(client): render helplinePhone link here once real phone number is supplied in companyData.js */}
            <a
              href={`mailto:${COMPANY_INFO.contact.officialEmail}`}
              className="inline-flex items-center gap-1.5 text-white/85 hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-none"
            >
              <Mail className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
              <span className="font-mono">{COMPANY_INFO.contact.officialEmail}</span>
            </a>

            <span className="hidden md:inline-flex items-center gap-1.5 text-white/75">
              <Clock className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
              <span>{COMPANY_INFO.contact.workingHours}</span>
            </span>
          </div>
        </Container>
      </div>

      {/* Main Sticky Navigation Bar */}
      <nav
        aria-label="Primary navigation"
        className={`w-full transition-all duration-200 border-b ${
          isScrolled
            ? 'bg-surface-canvas/95 dark:bg-surface-topbar/95 backdrop-blur-md border-border dark:border-border-dark shadow-sticky-header'
            : 'bg-surface-canvas dark:bg-surface-topbar border-border dark:border-border-dark'
        }`}
      >
        <Container className="flex items-center justify-between gap-4 h-[72px] xl:h-[80px]">
          {/* Company Logo */}
          <a
            href="#"
            onClick={() => setActiveSection('home')}
            className="inline-flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 dark:focus-visible:ring-offset-surface-topbar"
            aria-label="Autocratic Management Services Pvt. Ltd. — Home"
          >
            <Logo variant="header" />
          </a>

          {/* Desktop Navigation (collapses at xl / 1280px matching reference 1199px collapse) */}
          <ul className="hidden xl:flex items-center gap-6">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              const hasChildren = Array.isArray(item.children) && item.children.length > 0;

              if (hasChildren) {
                const isOpen = openDropdown === item.id;
                return (
                  <li
                    key={item.id}
                    ref={dropdownRef}
                    className="relative whitespace-nowrap"
                    onMouseEnter={() => setOpenDropdown(item.id)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <div className="inline-flex items-center gap-1">
                      <a
                        href={item.href}
                        onClick={() => {
                          setActiveSection(item.id);
                          setOpenDropdown(null);
                        }}
                        className={`relative py-2 text-[15px] font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                          isActive
                            ? 'text-primary dark:text-primary-on-dark font-bold'
                            : 'text-ink dark:text-ink-dark hover:text-primary dark:hover:text-primary-on-dark'
                        }`}
                      >
                        {item.label}
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-x-0 bottom-0 h-0.5 bg-primary"
                          />
                        )}
                      </a>
                      <button
                        type="button"
                        aria-label={`Toggle ${item.label} submenu`}
                        aria-haspopup="menu"
                        aria-expanded={isOpen}
                        aria-controls={`dropdown-${item.id}`}
                        onClick={() => setOpenDropdown(isOpen ? null : item.id)}
                        onKeyDown={(e) => handleDropdownTriggerKeyDown(e, item)}
                        className="p-1 text-ink-muted dark:text-ink-muted-dark hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-primary' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {isOpen && (
                      <div
                        id={`dropdown-${item.id}`}
                        role="menu"
                        aria-label={`${item.label} verticals`}
                        className="absolute left-0 top-full pt-2 w-72 z-50"
                      >
                        <div className="bg-surface-card dark:bg-surface-elevated-dark border border-border dark:border-border-dark border-t-2 border-t-primary shadow-governlia-card dark:shadow-governlia-card-dark py-2 rounded-none">
                          {item.children.map((child, idx) => (
                            <a
                              key={child.id}
                              ref={(el) => {
                                dropdownItemsRef.current[idx] = el;
                              }}
                              role="menuitem"
                              href={child.href}
                              onClick={() => {
                                setActiveSection(item.id);
                                setOpenDropdown(null);
                              }}
                              onKeyDown={(e) =>
                                handleMenuItemKeyDown(e, idx, item.children.length)
                              }
                              className="flex items-center justify-between px-4 py-2.5 text-sm font-medium text-ink dark:text-ink-dark hover:bg-surface-subtle dark:hover:bg-white/5 hover:text-primary dark:hover:text-primary transition-colors focus-visible:outline-none focus-visible:bg-surface-subtle dark:focus-visible:bg-white/5 focus-visible:text-primary"
                            >
                              <span>{child.label}</span>
                              <ArrowRight className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                      </div>
                    )}
                  </li>
                );
              }

              return (
                <li key={item.id} className="whitespace-nowrap">
                  <a
                    href={item.href}
                    onClick={() => setActiveSection(item.id)}
                    className={`relative py-2 text-[15px] font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      isActive
                        ? 'text-primary dark:text-primary-on-dark font-bold'
                        : 'text-ink dark:text-ink-dark hover:text-primary dark:hover:text-primary-on-dark'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-0.5 bg-primary"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Utility Controls */}
          <div className="flex items-center gap-3 shrink-0">
            <span
              aria-hidden="true"
              className="hidden xl:block h-6 w-px bg-border dark:bg-border-dark mr-1"
            />

            {/* Theme Toggle (Light / Dark) */}
            <button
              type="button"
              onClick={toggleTheme}
              className="w-10 h-10 inline-flex items-center justify-center rounded-none border border-border dark:border-border-dark bg-surface-canvas dark:bg-surface-card-dark text-ink dark:text-ink-dark hover:border-primary hover:text-primary dark:hover:border-primary dark:hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 dark:focus-visible:ring-offset-surface-topbar active:scale-[0.98]"
              aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            >
              {theme === 'light' ? (
                <Moon className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Sun className="w-4 h-4 text-primary" aria-hidden="true" />
              )}
            </button>

            {/* Mobile / Tablet Drawer Toggle */}
            <button
              ref={menuToggleRef}
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="xl:hidden w-10 h-10 inline-flex items-center justify-center rounded-none border border-border dark:border-border-dark bg-surface-canvas dark:bg-surface-card-dark text-ink dark:text-ink-dark hover:border-primary hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary active:scale-[0.98]"
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </nav>

      {/* Mobile / Tablet Slide-Over Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 xl:hidden flex justify-end">
          {/* Backdrop */}
          <div
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
          />

          {/* Drawer Panel */}
          <div
            ref={drawerRef}
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="relative z-10 w-full max-w-xs h-full bg-surface-topbar text-ink-inverse border-l border-white/10 shadow-2xl flex flex-col overflow-y-auto"
          >
            <div className="p-5 border-b border-white/10 flex items-center justify-between gap-3">
              <Logo variant="modal" onDark />
              <button
                ref={closeDrawerBtnRef}
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="w-9 h-9 inline-flex items-center justify-center rounded-none border border-white/15 text-white/80 hover:text-white hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                aria-label="Close navigation menu"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation links" className="flex-1 px-5 py-6 space-y-1">
              {NAV_LINKS.map((item) => {
                const isActive = activeSection === item.id;
                const hasChildren = Array.isArray(item.children) && item.children.length > 0;

                if (hasChildren) {
                  return (
                    <div key={item.id} className="border-b border-white/10 pb-2">
                      <div className="flex items-center justify-between">
                        <a
                          href={item.href}
                          onClick={() => {
                            setActiveSection(item.id);
                            setMobileMenuOpen(false);
                          }}
                          className={`py-3 text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                            isActive ? 'text-primary-on-dark font-bold' : 'text-white hover:text-primary-on-dark'
                          }`}
                        >
                          {item.label}
                        </a>
                        <button
                          type="button"
                          onClick={() => setMobileServicesOpen((prev) => !prev)}
                          aria-expanded={mobileServicesOpen}
                          aria-label="Toggle Services sub-links"
                          className="p-2 text-white/70 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${
                              mobileServicesOpen ? 'rotate-180 text-primary' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </div>

                      {mobileServicesOpen && (
                        <div className="pl-3 pb-2 space-y-1 border-l border-primary/40 ml-1">
                          {item.children.map((child) => (
                            <a
                              key={child.id}
                              href={child.href}
                              onClick={() => {
                                setActiveSection(item.id);
                                setMobileMenuOpen(false);
                              }}
                              className="block py-1.5 text-sm text-white/75 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                            >
                              {child.label}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={() => {
                      setActiveSection(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`block py-3 border-b border-white/10 text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      isActive ? 'text-primary-on-dark font-bold' : 'text-white hover:text-primary-on-dark'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            <div className="p-5 border-t border-white/10 space-y-4 bg-black/25">
              <div className="space-y-2 text-xs text-white/75">
                <a
                  href={`mailto:${COMPANY_INFO.contact.officialEmail}`}
                  className="flex items-center gap-2 hover:text-primary font-mono focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <Mail className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                  <span className="truncate">{COMPANY_INFO.contact.officialEmail}</span>
                </a>
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-primary shrink-0" aria-hidden="true" />
                  <span>{COMPANY_INFO.contact.workingHours}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
