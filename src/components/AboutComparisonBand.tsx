import React, { useCallback, useRef, useState } from 'react';
import { ArrowLeftRight } from 'lucide-react';
import { useLocale } from '../i18n/LocaleContext';
import { RevealBlock } from './MotionPrimitives';

export function AboutComparisonBand() {
  const { t } = useLocale();
  const [activePairIdx, setActivePairIdx] = useState(0);
  const [splitPercent, setSplitPercent] = useState(52);
  const [dragging, setDragging] = useState(false);
  const [beforeErr, setBeforeErr] = useState(false);
  const [afterErr, setAfterErr] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);

  const comparisons = t.about.comparisons;
  const pair = comparisons[activePairIdx] || comparisons[0];

  const updateFromClientX = useCallback((clientX: number) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(94, Math.max(6, raw));
    setSplitPercent(clamped);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragging) {
      e.currentTarget.releasePointerCapture(e.pointerId);
      setDragging(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSplitPercent((p) => Math.max(6, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSplitPercent((p) => Math.min(94, p + 4));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setSplitPercent(6);
    } else if (e.key === 'End') {
      e.preventDefault();
      setSplitPercent(94);
    }
  };

  return (
    <section id="about" className="relative bg-[#f0f1ea] pt-14 pb-20 lg:pt-20 lg:pb-28">
      <div id="before-after" className="sr-only" aria-hidden="true" />
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column */}
          <RevealBlock className="lg:col-span-6 lg:pr-4">
            <span className="inline-block bg-[#49be87] text-white text-[11px] font-medium px-[10px] py-[4px] rounded-[12px] mb-4">
              {t.about.eyebrow}
            </span>

            <h2 className="font-serif font-medium text-[#302f24] text-[34px] sm:text-[42px] lg:text-[52px] leading-[1.13] tracking-[-0.01em]">
              {t.about.headline.before}
              <em className="italic font-medium">{t.about.headline.italic}</em>
              {t.about.headline.after}
            </h2>

            <p className="mt-6 text-[16px] leading-[1.65] text-[#6a5f42] max-w-[58ch]">
              {t.about.body}
            </p>

            {/* Three-Column Unboxed Stat Row */}
            <div className="mt-10 pt-8 border-t border-[#ab9a7f]/45 grid grid-cols-3 gap-6 sm:gap-10">
              {t.about.stats.map((stat) => (
                <div key={stat.label}>
                  <div className="font-sans font-bold text-[30px] sm:text-[40px] leading-none text-[#302f24] tabular-nums">
                    {stat.value}
                  </div>
                  <div className="mt-2 text-[12px] font-normal leading-[1.4] text-[#6a5f42]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </RevealBlock>

          {/* Right Column (Media Frame overlapping Hero upward on desktop) */}
          <RevealBlock delay={0.12} className="lg:col-span-6 lg:-mt-28 relative z-20">
            <div className="rounded-[24px] bg-[#302f24] p-[9px] shadow-warm-frame">
              {/* Interactive Before / After Comparison Slider */}
              <div
                ref={frameRef}
                role="slider"
                tabIndex={0}
                aria-label={`${pair.title} — ${t.about.beforeLabel} / ${t.about.afterLabel}`}
                aria-valuemin={6}
                aria-valuemax={94}
                aria-valuenow={Math.round(splitPercent)}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onKeyDown={handleKeyDown}
                className="relative aspect-[4/3] w-full rounded-[16px] overflow-hidden select-none touch-none cursor-ew-resize bg-[#302f24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#39d174]"
              >
                {/* AFTER Layer */}
                {!afterErr ? (
                  <img
                    src={pair.afterImage}
                    alt={pair.afterAlt}
                    referrerPolicy="no-referrer"
                    draggable={false}
                    onError={() => setAfterErr(true)}
                    className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
                  />
                ) : (
                  <div className="absolute inset-0 bg-[#49be87]/25 flex items-center justify-center text-white text-sm">
                    {pair.title} — {t.about.afterLabel}
                  </div>
                )}

                {/* BEFORE Layer */}
                <div
                  className="absolute inset-0 overflow-hidden pointer-events-none"
                  style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
                >
                  {!beforeErr ? (
                    <img
                      src={pair.beforeImage}
                      alt={pair.beforeAlt}
                      referrerPolicy="no-referrer"
                      draggable={false}
                      onError={() => setBeforeErr(true)}
                      className="absolute inset-0 w-full h-full object-cover object-center"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-[#6a5f42]/40 flex items-center justify-center text-white text-sm">
                      {pair.title} — {t.about.beforeLabel}
                    </div>
                  )}
                </div>

                {/* Top Corner Pills */}
                <span className="absolute top-3.5 left-3.5 z-10 px-3 py-1 rounded-full bg-white text-[#302f24] text-[11px] font-medium shadow-sm pointer-events-none">
                  {t.about.beforeLabel}
                </span>
                <span className="absolute top-3.5 right-3.5 z-10 px-3 py-1 rounded-full bg-white text-[#302f24] text-[11px] font-medium shadow-sm pointer-events-none">
                  {t.about.afterLabel}
                </span>

                {/* Vertical Split Line & 48px Circular Handle */}
                <div
                  className="absolute top-0 bottom-0 z-20 pointer-events-none"
                  style={{ left: `${splitPercent}%` }}
                >
                  <div className="w-[2px] h-full -translate-x-1/2 bg-white/90" />
                  <div
                    className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white text-[#302f24] flex items-center justify-center shadow-warm-frame"
                    aria-hidden="true"
                  >
                    <ArrowLeftRight className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                </div>
              </div>

              {/* Frame Caption & Transformation Switcher */}
              <div className="px-4 pt-4 pb-3 text-white">
                <div className="font-serif text-[20px] font-medium text-white leading-snug">
                  {pair.title}
                </div>
                <div className="mt-1 text-[12px] text-white/75 flex flex-wrap items-center gap-2">
                  <span>{pair.location}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{pair.area}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{pair.duration}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#49be87] font-medium">{pair.waterSaved}</span>
                </div>

                <p className="mt-2.5 text-[13px] leading-[1.55] text-white/80">
                  {pair.summary}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {comparisons.map((item, index) => {
                    const active = index === activePairIdx;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setActivePairIdx(index);
                          setBeforeErr(false);
                          setAfterErr(false);
                        }}
                        className={`px-3.5 py-1.5 rounded-[50px] text-[12px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#39d174] ${
                          active
                            ? 'bg-white text-[#302f24]'
                            : 'bg-white/10 text-white/85 hover:bg-white/20'
                        }`}
                      >
                        {item.location}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
