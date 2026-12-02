import React from 'react';
import { useLocale } from '../i18n/LocaleContext';
import { ActionPillButton, RevealBlock } from './MotionPrimitives';

export function ClosingCta() {
  const { t } = useLocale();

  return (
    <section className="relative overflow-hidden bg-[#302f24] py-20 lg:py-28">
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[680px] h-[360px] rounded-full animate-cta-ambient"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(73, 190, 135, 0.16) 0%, rgba(171, 154, 127, 0.08) 48%, transparent 74%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-[1200px] mx-auto px-6 text-center flex flex-col items-center">
        <RevealBlock className="max-w-[780px]">
          <h2 className="font-serif font-medium text-white text-[34px] sm:text-[44px] lg:text-[54px] leading-[1.15] tracking-[-0.01em]">
            {t.closing.headline.before}
            <em className="italic font-medium">{t.closing.headline.italic}</em>
            {t.closing.headline.after}
          </h2>
        </RevealBlock>

        <RevealBlock delay={0.1} className="mt-8">
          <ActionPillButton label={t.closing.cta} href="#quote" />
        </RevealBlock>
      </div>
    </section>
  );
}
