import React from 'react';
import { useLocale } from '../i18n/LocaleContext';
import { RevealBlock } from './MotionPrimitives';

export function ProofRow() {
  const { t } = useLocale();

  return (
    <section className="bg-[#edece4] py-20 lg:py-24 border-y border-[#ab9a7f]/45">
      <div className="max-w-[1200px] mx-auto px-6">
        <RevealBlock className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="inline-block bg-[#49be87] text-white text-[11px] font-medium px-[10px] py-[4px] rounded-[12px] mb-4">
              {t.proof.eyebrow}
            </span>
            <h2 className="font-serif font-medium text-[#302f24] text-[32px] sm:text-[40px] leading-[1.15] tracking-[-0.01em]">
              {t.proof.headline.before}
              <em className="italic font-medium">{t.proof.headline.italic}</em>
              {t.proof.headline.after}
            </h2>
          </div>
          <p className="text-[13px] text-[#6a5f42] max-w-[300px]">{t.proof.subtitle}</p>
        </RevealBlock>

        {/* Proof Row separated by 1px #ab9a7f hairlines rather than cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 divide-y lg:divide-y-0 lg:divide-x divide-[#ab9a7f]/55">
          {t.proof.items.map((item, index) => (
            <RevealBlock
              key={item.id}
              delay={index * 0.08}
              className="py-8 lg:py-0 lg:px-8 first:pt-0 lg:first:pl-0 last:pb-0 lg:last:pr-0 flex flex-col justify-between"
            >
              <div>
                <div className="text-[12px] font-medium text-[#49be87] mb-3">{item.result}</div>
                <blockquote className="text-[15px] leading-[1.65] text-[#302f24]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-6 pt-4 border-t border-[#ab9a7f]/35">
                <div className="text-[14px] font-semibold text-[#302f24]">{item.author}</div>
                <div className="mt-0.5 text-[12px] text-[#6a5f42]">
                  {item.role} · {item.municipality}
                </div>
              </div>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
