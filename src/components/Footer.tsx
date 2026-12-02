import React from 'react';
import { MENDRISIOTTO_MUNICIPALITIES } from '../data/gardenData';
import { useLocale } from '../i18n/LocaleContext';
import { LOCALES } from '../i18n/translations';

export function Footer() {
  const { locale, setLocale, t } = useLocale();

  return (
    <footer className="bg-[#f0f1ea] pt-20 pb-10 border-t border-[#ab9a7f]/45">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Wordmark & Mendrisio Yard */}
          <div className="lg:col-span-4">
            <a
              href="#top"
              className="inline-flex items-center gap-2 font-serif text-[20px] font-medium text-[#302f24]"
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
                className="text-[#49be87]"
              >
                <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
              </svg>
              <span>Verde &amp; Pietra</span>
            </a>
            <p className="mt-4 text-[14px] leading-[1.6] text-[#6a5f42] max-w-[30ch]">
              {t.footer.tagline}
            </p>
            <p className="mt-4 text-[13px] text-[#302f24]">{t.footer.address}</p>

            {/* Footer Language Switcher */}
            <div className="mt-5 flex items-center gap-2" role="group" aria-label={t.nav.languageLabel}>
              {LOCALES.map((loc) => {
                const active = locale === loc.code;
                return (
                  <button
                    key={loc.code}
                    type="button"
                    onClick={() => setLocale(loc.code)}
                    aria-pressed={active}
                    className={`px-2.5 py-1 rounded-[50px] text-[12px] font-medium cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#302f24] text-white'
                        : 'text-[#6a5f42] hover:text-[#302f24] bg-[#edece4]'
                    }`}
                  >
                    {loc.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="lg:col-span-2">
            <div className="text-[13px] font-semibold text-[#302f24] mb-3.5">
              {t.footer.navHeading}
            </div>
            <ul className="space-y-2.5 text-[14px] text-[#6a5f42]">
              <li>
                <a href="#about" className="hover:text-[#302f24] transition-colors">
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#302f24] transition-colors">
                  {t.nav.services}
                </a>
              </li>
              <li>
                <a href="#before-after" className="hover:text-[#302f24] transition-colors">
                  {t.nav.beforeAfter}
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-[#302f24] transition-colors">
                  {t.nav.projects}
                </a>
              </li>
              <li>
                <a href="#quote" className="hover:text-[#302f24] transition-colors">
                  {t.nav.quoteCta}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Service Areas */}
          <div className="lg:col-span-3">
            <div className="text-[13px] font-semibold text-[#302f24] mb-3.5">
              {t.footer.areasHeading}
            </div>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-[13px] text-[#6a5f42]">
              {MENDRISIOTTO_MUNICIPALITIES.slice(0, 10).map((town) => (
                <li key={town}>{town}</li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Contact */}
          <div className="lg:col-span-3">
            <div className="text-[13px] font-semibold text-[#302f24] mb-3.5">
              {t.footer.contactHeading}
            </div>
            <ul className="space-y-2.5 text-[14px] text-[#6a5f42]">
              <li>
                <a href="tel:+41916462814" className="text-[#302f24] font-medium hover:underline">
                  +41 91 646 28 14
                </a>
              </li>
              <li>
                <a href="mailto:preventivi@verdeepietra.ch" className="hover:text-[#302f24]">
                  preventivi@verdeepietra.ch
                </a>
              </li>
              <li>{t.footer.hours}</li>
              <li>{t.footer.emergency}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[#ab9a7f]/45 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12px] text-[#6a5f42]">
          <span>
            &copy; {new Date().getFullYear()} {t.footer.copyright}
          </span>
          <span>{t.footer.registration}</span>
        </div>
      </div>
    </footer>
  );
}
