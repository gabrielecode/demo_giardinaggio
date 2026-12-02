import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import { ServiceId } from '../i18n/translations';
import { RevealBlock } from './MotionPrimitives';

interface ServicesSectionProps {
  selectedServices: ServiceId[];
  onToggleAndQuote: (serviceId: ServiceId) => void;
}

export function ServicesSection({
  selectedServices,
  onToggleAndQuote,
}: ServicesSectionProps) {
  const { t } = useLocale();
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  return (
    <section id="services" className="bg-[#f0f1ea] py-20 lg:py-28 border-t border-[#ab9a7f]/35">
      <div className="max-w-[1200px] mx-auto px-6">
        <RevealBlock className="max-w-[680px]">
          <span className="inline-block bg-[#49be87] text-white text-[11px] font-medium px-[10px] py-[4px] rounded-[12px] mb-4">
            {t.services.eyebrow}
          </span>
          <h2 className="font-serif font-medium text-[#302f24] text-[34px] sm:text-[42px] lg:text-[52px] leading-[1.13] tracking-[-0.01em]">
            {t.services.headline.before}
            <em className="italic font-medium">{t.services.headline.italic}</em>
            {t.services.headline.after}
          </h2>
          <p className="mt-4 text-[16px] leading-[1.6] text-[#6a5f42] max-w-[58ch]">
            {t.services.intro}
          </p>
        </RevealBlock>

        {/* Asymmetric 12-Column Bento Layout (7/5 + 5/7) */}
        <div className="mt-12 lg:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {t.services.items.map((service, index) => {
            const hasImage = Boolean(service.image) && !imgErrors[service.id];
            const isSelected = selectedServices.includes(service.id);

            return (
              <RevealBlock
                key={service.id}
                delay={index * 0.06}
                className={`${service.spanClass} bg-[#edece4] rounded-[24px] p-7 sm:p-8 flex flex-col justify-between`}
              >
                <div
                  className={
                    hasImage
                      ? 'grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start'
                      : 'flex flex-col'
                  }
                >
                  <div className={hasImage ? 'md:col-span-7' : ''}>
                    <div className="text-[12px] font-medium text-[#6a5f42] flex flex-wrap items-center gap-2">
                      <span className="text-[#302f24] font-semibold tabular-nums">
                        {service.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{service.audience}</span>
                    </div>

                    <h3 className="mt-3 font-serif font-medium text-[#302f24] text-[24px] sm:text-[26px] leading-[1.22]">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-[15px] leading-[1.6] text-[#6a5f42]">
                      {service.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {service.deliverables.map((line) => (
                        <li
                          key={line}
                          className="flex items-start gap-2.5 text-[14px] leading-[1.5] text-[#302f24]"
                        >
                          <Check
                            className="w-4 h-4 text-[#49be87] shrink-0 mt-0.5"
                            strokeWidth={1.6}
                            aria-hidden="true"
                          />
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {hasImage && service.image && (
                    <div className="md:col-span-5">
                      <div className="rounded-[20px] overflow-hidden aspect-[4/3] md:aspect-[4/4.3] bg-[#302f24]/10">
                        <img
                          src={service.image}
                          alt={service.imageAlt || service.title}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setImgErrors((prev) => ({ ...prev, [service.id]: true }))
                          }
                          className="w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] hover:scale-[1.03]"
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-7 pt-5 border-t border-[#ab9a7f]/45 flex items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => onToggleAndQuote(service.id)}
                    className="group inline-flex items-center gap-2 text-[14px] font-medium text-[#302f24] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0 py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#39d174] rounded-sm"
                  >
                    <span>
                      {isSelected ? t.services.selectedInQuote : t.services.includeInQuote}
                    </span>
                    <ArrowRight
                      className="w-4 h-4 text-[#6a5f42] transition-transform duration-200 group-hover:translate-x-1"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}
