import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useLocale } from '../i18n/LocaleContext';
import { LOCALES } from '../i18n/translations';
import { ENTRANCE_EASE, EXIT_EASE } from './MotionPrimitives';

export function Navbar() {
  const { locale, setLocale, t } = useLocale();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  const navLinks = [
    { label: t.nav.about, href: '#about' },
    { label: t.nav.services, href: '#services' },
    { label: t.nav.beforeAfter, href: '#before-after' },
    { label: t.nav.projects, href: '#projects' },
  ];

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#f0f1ea]/95 backdrop-blur-md border-b border-[#ab9a7f]/45 text-[#302f24]'
          : 'bg-gradient-to-b from-[#302f24]/55 to-transparent text-white'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 h-[60px] flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          className={`inline-flex items-center gap-2 font-serif text-[19px] font-medium tracking-[-0.01em] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#39d174] rounded-sm ${
            scrolled ? 'text-[#302f24]' : 'text-white'
          }`}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className={scrolled ? 'text-[#49be87]' : 'text-white'}
          >
            <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
            <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
          </svg>
          <span>Verde &amp; Pietra</span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Primary navigation">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`nav-link-underline text-[13px] font-medium whitespace-nowrap shrink-0 py-1 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#39d174] rounded-sm ${
                scrolled
                  ? 'text-[#302f24] hover:text-[#6a5f42]'
                  : 'text-white/95 hover:text-white'
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher + Primary Quote Action + Mobile Trigger */}
        <div className="flex items-center gap-4 shrink-0">
          {/* Desktop inline IT · DE · FR · EN selector */}
          <div
            className="hidden sm:flex items-center gap-1"
            role="group"
            aria-label={t.nav.languageLabel}
          >
            {LOCALES.map((loc, idx) => {
              const active = locale === loc.code;
              return (
                <React.Fragment key={loc.code}>
                  <button
                    type="button"
                    onClick={() => setLocale(loc.code)}
                    aria-pressed={active}
                    title={loc.name}
                    className={`px-1.5 py-1 text-[12px] whitespace-nowrap shrink-0 cursor-pointer transition-colors rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#39d174] ${
                      active
                        ? scrolled
                          ? 'font-bold text-[#302f24] underline underline-offset-4 decoration-[#49be87] decoration-2'
                          : 'font-bold text-white underline underline-offset-4 decoration-[#39d174] decoration-2'
                        : scrolled
                          ? 'font-medium text-[#6a5f42] hover:text-[#302f24]'
                          : 'font-medium text-white/70 hover:text-white'
                    }`}
                  >
                    {loc.label}
                  </button>
                  {idx < LOCALES.length - 1 && (
                    <span
                      aria-hidden="true"
                      className={`text-[11px] select-none ${
                        scrolled ? 'text-[#ab9a7f]' : 'text-white/35'
                      }`}
                    >
                      /
                    </span>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          <a
            href="#quote"
            className={`hidden sm:inline-flex items-center justify-center h-9 px-4 rounded-[50px] text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#39d174] ${
              scrolled
                ? 'bg-[#302f24] text-white hover:bg-[#464435]'
                : 'bg-[#302f24]/90 text-white hover:bg-[#302f24] border border-white/20'
            }`}
          >
            {t.nav.quoteCta}
          </a>

          {/* Compact mobile language selector */}
          <select
            aria-label={t.nav.languageLabel}
            value={locale}
            onChange={(e) => setLocale(e.target.value as typeof locale)}
            className={`sm:hidden h-9 px-2 rounded-lg text-[12px] font-semibold bg-transparent border focus:outline-none cursor-pointer ${
              scrolled
                ? 'border-[#ab9a7f]/60 text-[#302f24]'
                : 'border-white/35 text-white bg-[#302f24]/60'
            }`}
          >
            {LOCALES.map((loc) => (
              <option key={loc.code} value={loc.code} className="text-[#302f24] bg-[#f0f1ea]">
                {loc.label}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className={`lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full transition-colors cursor-pointer ${
              scrolled
                ? 'text-[#302f24] hover:bg-[#edece4]'
                : 'text-white hover:bg-white/15'
            }`}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" strokeWidth={1.5} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{
              duration: prefersReduced ? 0.12 : 0.24,
              ease: mobileOpen ? ENTRANCE_EASE : EXIT_EASE,
            }}
            className="lg:hidden bg-[#f0f1ea] border-b border-[#ab9a7f]/45 px-6 py-5 shadow-warm-soft"
          >
            <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={handleNavClick}
                  className="text-[15px] font-medium text-[#302f24] py-2 border-b border-[#ab9a7f]/25 last:border-b-0"
                >
                  {item.label}
                </a>
              ))}

              <div className="pt-2 flex items-center justify-between gap-4 border-t border-[#ab9a7f]/25">
                <span className="text-[13px] font-medium text-[#6a5f42]">
                  {t.nav.languageLabel}
                </span>
                <div className="flex items-center gap-2">
                  {LOCALES.map((loc) => {
                    const active = locale === loc.code;
                    return (
                      <button
                        key={loc.code}
                        type="button"
                        onClick={() => setLocale(loc.code)}
                        className={`px-2.5 py-1 rounded-[50px] text-[12px] font-semibold cursor-pointer ${
                          active
                            ? 'bg-[#302f24] text-white'
                            : 'text-[#302f24] bg-[#edece4]'
                        }`}
                      >
                        {loc.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <a
                href="#quote"
                onClick={handleNavClick}
                className="mt-2 inline-flex items-center justify-center h-11 px-5 rounded-[50px] bg-[#302f24] text-white text-[14px] font-medium"
              >
                {t.nav.quoteCta}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
