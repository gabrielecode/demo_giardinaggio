import React, { useState } from 'react';
import { Phone, Star } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { HERO_IMAGE } from '../data/gardenData';
import { useLocale } from '../i18n/LocaleContext';
import { ActionPillButton, ENTRANCE_EASE } from './MotionPrimitives';

export function Hero() {
  const { t } = useLocale();
  const [imageError, setImageError] = useState(false);
  const prefersReduced = useReducedMotion();

  const scrollToQuote = () => {
    const el = document.getElementById('quote');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="top"
      className="relative w-full min-h-[540px] h-[78vh] max-h-[860px] overflow-hidden bg-[#302f24]"
    >
      {/* Full-bleed photograph with gentle ambient motion layer */}
      {!imageError ? (
        <img
          src={HERO_IMAGE}
          alt={t.hero.imageAlt}
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="absolute inset-0 w-full h-full object-cover object-center animate-hero-ambient"
        />
      ) : (
        <div
          className="absolute inset-0 bg-gradient-to-br from-[#3d4430] via-[#4a5438] to-[#302f24]"
          aria-hidden="true"
        />
      )}

      {/* Soft left-to-right warm olive-charcoal gradient scrim for 4.5:1+ white text contrast */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(95deg, rgba(48, 47, 36, 0.72) 0%, rgba(48, 47, 36, 0.44) 48%, rgba(48, 47, 36, 0.14) 100%)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-32 pointer-events-none"
        style={{
          background: 'linear-gradient(to top, rgba(48, 47, 36, 0.48) 0%, transparent 100%)',
        }}
        aria-hidden="true"
      />

      {/* Left-aligned Editorial Content Container */}
      <div className="relative z-10 max-w-[1200px] mx-auto h-full px-6 sm:px-12 lg:px-16 flex flex-col justify-center pt-12 pb-16">
        <div className="max-w-[680px] lg:w-[58%]">
          <motion.h1
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            transition={{ duration: prefersReduced ? 0.2 : 0.62, ease: ENTRANCE_EASE }}
            className="font-serif font-medium text-white tracking-[-0.01em] leading-[1.06] text-[40px] sm:text-[54px] lg:text-[68px] xl:text-[82px]"
          >
            {t.hero.headline.before}
            <em className="italic font-medium">{t.hero.headline.italic}</em>
            {t.hero.headline.after}
          </motion.h1>

          <motion.p
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            transition={{
              duration: prefersReduced ? 0.2 : 0.52,
              delay: prefersReduced ? 0 : 0.14,
              ease: ENTRANCE_EASE,
            }}
            className="mt-5 max-w-[340px] text-[16px] leading-[1.6] text-white/90 font-normal"
          >
            {t.hero.subtext}
          </motion.p>

          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14 }}
            animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
            transition={{
              duration: prefersReduced ? 0.2 : 0.48,
              delay: prefersReduced ? 0 : 0.26,
              ease: ENTRANCE_EASE,
            }}
            className="mt-8 flex flex-wrap items-center gap-6"
          >
            <ActionPillButton label={t.hero.cta} onClick={scrollToQuote} />

            <a
              href="tel:+41916462814"
              className="inline-flex items-center gap-2.5 text-[14px] font-medium text-white hover:underline underline-offset-4 whitespace-nowrap shrink-0 py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#39d174] rounded-sm"
            >
              <Phone className="w-4 h-4 text-white/90" strokeWidth={1.5} aria-hidden="true" />
              <span>+41 91 646 28 14</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom-Right Trust Cluster */}
      <motion.div
        initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10 }}
        animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
        transition={{
          duration: prefersReduced ? 0.2 : 0.45,
          delay: prefersReduced ? 0 : 0.34,
          ease: ENTRANCE_EASE,
        }}
        className="absolute bottom-6 right-6 sm:right-12 lg:right-16 z-10 flex items-center gap-2.5"
      >
        <div className="flex items-center gap-1" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((idx) => (
            <Star key={idx} className="w-3 h-3 text-white fill-white" strokeWidth={1.5} />
          ))}
        </div>
        <span className="text-[12px] font-medium text-white/95 whitespace-nowrap">
          {t.hero.trustText}
        </span>
      </motion.div>
    </section>
  );
}
