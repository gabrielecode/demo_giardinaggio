import React, { useEffect, useState } from 'react';
import { ArrowUpRight, MapPin, Sprout, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useLocale } from '../i18n/LocaleContext';
import { LocalizedProject, ProjectCategoryKey } from '../i18n/translations';
import {
  ActionPillButton,
  ENTRANCE_EASE,
  EXIT_EASE,
  RevealBlock,
} from './MotionPrimitives';

interface GallerySectionProps {
  onSelectProjectForQuote: (project: LocalizedProject) => void;
}

function ArchitecturalPlantingPlate({
  project,
  plateTitle,
}: {
  project: LocalizedProject;
  plateTitle: string;
}) {
  return (
    <div className="w-full h-full bg-[#edece4] p-6 flex flex-col justify-between border border-[#ab9a7f]/40 rounded-[20px]">
      <div className="flex items-center justify-between text-[11px] font-medium text-[#6a5f42]">
        <span>{plateTitle}</span>
        <span className="tabular-nums">{project.area}</span>
      </div>

      <svg viewBox="0 0 320 150" className="w-full h-32 my-2" fill="none" aria-hidden="true">
        <path
          d="M12 122 C85 118, 165 96, 308 88"
          stroke="#ab9a7f"
          strokeWidth="1.2"
          strokeDasharray="4 4"
        />
        <rect x="22" y="92" width="110" height="24" rx="4" stroke="#6a5f42" strokeWidth="1.4" />
        <line x1="48" y1="92" x2="48" y2="116" stroke="#ab9a7f" strokeWidth="1" />
        <line x1="78" y1="92" x2="78" y2="116" stroke="#ab9a7f" strokeWidth="1" />
        <line x1="106" y1="92" x2="106" y2="116" stroke="#ab9a7f" strokeWidth="1" />

        <circle
          cx="210"
          cy="64"
          r="28"
          stroke="#49be87"
          strokeWidth="1.5"
          fill="#49be87"
          fillOpacity="0.1"
        />
        <circle cx="246" cy="72" r="21" stroke="#302f24" strokeWidth="1.3" />
        <circle cx="176" cy="78" r="16" stroke="#6a5f42" strokeWidth="1.3" />
        <path d="M210 64 L210 116" stroke="#302f24" strokeWidth="1.4" />
        <path d="M246 72 L246 112" stroke="#302f24" strokeWidth="1.2" />
      </svg>

      <div className="text-[12px] text-[#302f24] font-medium truncate">
        {project.plantsUsed.slice(0, 2).join(' · ')}
      </div>
    </div>
  );
}

export function GallerySection({ onSelectProjectForQuote }: GallerySectionProps) {
  const { t } = useLocale();
  const [activeCategory, setActiveCategory] = useState<ProjectCategoryKey>('all');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const prefersReduced = useReducedMotion();

  const filteredProjects =
    activeCategory === 'all'
      ? t.gallery.items
      : t.gallery.items.filter((p) => p.categoryKey === activeCategory);

  const selectedProject =
    selectedProjectId ? t.gallery.items.find((p) => p.id === selectedProjectId) ?? null : null;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProjectId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="projects" className="bg-[#f0f1ea] py-20 lg:py-28 border-t border-[#ab9a7f]/35">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <RevealBlock className="max-w-[600px]">
            <span className="inline-block bg-[#49be87] text-white text-[11px] font-medium px-[10px] py-[4px] rounded-[12px] mb-4">
              {t.gallery.eyebrow}
            </span>
            <h2 className="font-serif font-medium text-[#302f24] text-[34px] sm:text-[42px] lg:text-[52px] leading-[1.13] tracking-[-0.01em]">
              {t.gallery.headline.before}
              <em className="italic font-medium">{t.gallery.headline.italic}</em>
              {t.gallery.headline.after}
            </h2>
          </RevealBlock>

          {/* Interactive Filter Bar */}
          <div
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 bg-[#edece4] rounded-[50px] self-start lg:self-auto"
            role="tablist"
            aria-label={t.gallery.eyebrow}
          >
            {t.gallery.categories.map((category) => {
              const active = activeCategory === category.key;
              return (
                <button
                  key={category.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category.key)}
                  className={`px-4 py-2 rounded-[50px] text-[13px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#39d174] ${
                    active
                      ? 'bg-[#302f24] text-white'
                      : 'text-[#302f24] hover:bg-[#f0f1ea]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Gallery Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-x-6 gap-y-10">
          {filteredProjects.map((project, index) => {
            const hasPhoto = Boolean(project.image) && !imgErrors[project.id];
            const colSpan =
              index % 4 === 0 || index % 4 === 3 ? 'lg:col-span-7' : 'lg:col-span-5';

            return (
              <motion.article
                key={project.id}
                layout={!prefersReduced}
                initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
                animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
                transition={{
                  duration: prefersReduced ? 0.16 : 0.38,
                  delay: prefersReduced ? 0 : Math.min(index * 0.05, 0.25),
                  ease: ENTRANCE_EASE,
                }}
                className={`${colSpan} group`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedProjectId(project.id)}
                  className="w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#39d174] rounded-[22px]"
                >
                  <div className="aspect-[16/10] sm:aspect-[4/3] lg:h-[340px] lg:aspect-auto w-full rounded-[22px] overflow-hidden bg-[#edece4]">
                    {hasPhoto && project.image ? (
                      <img
                        src={project.image}
                        alt={project.imageAlt || project.title}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setImgErrors((prev) => ({ ...prev, [project.id]: true }))
                        }
                        className="w-full h-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-[1.03]"
                      />
                    ) : (
                      <ArchitecturalPlantingPlate
                        project={project}
                        plateTitle={t.gallery.plateTitle}
                      />
                    )}
                  </div>

                  {/* Unboxed Metadata + Serif Title */}
                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div>
                      <div className="text-[12px] font-normal text-[#6a5f42] flex flex-wrap items-center gap-2">
                        <span>{project.municipality}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{project.area}</span>
                      </div>

                      <h3 className="mt-1.5 font-serif font-medium text-[#302f24] text-[23px] leading-[1.25] group-hover:underline underline-offset-4 decoration-[#ab9a7f]">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-[14px] leading-[1.55] text-[#6a5f42] max-w-[54ch]">
                        {project.summary}
                      </p>
                    </div>

                    <span
                      className="w-9 h-9 rounded-full border border-[#ab9a7f]/55 flex items-center justify-center shrink-0 mt-1 text-[#302f24] group-hover:bg-[#edece4] transition-colors"
                      aria-hidden="true"
                    >
                      <ArrowUpRight className="w-4 h-4" strokeWidth={1.5} />
                    </span>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Project Case-Study Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSelectedProjectId(null)}
            className="fixed inset-0 z-50 bg-[#302f24]/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.98 }}
              animate={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.98 }}
              transition={{
                duration: prefersReduced ? 0.15 : 0.34,
                ease: selectedProject ? ENTRANCE_EASE : EXIT_EASE,
              }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[760px] bg-[#f0f1ea] rounded-[24px] p-6 sm:p-8 shadow-warm-frame max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-[12px] font-medium text-[#6a5f42] flex items-center gap-2 flex-wrap">
                    <MapPin className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                    <span>{selectedProject.municipality}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedProject.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{selectedProject.area}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{selectedProject.year}</span>
                  </div>
                  <h3
                    id="project-modal-title"
                    className="mt-2 font-serif font-medium text-[#302f24] text-[28px] sm:text-[34px] leading-[1.18]"
                  >
                    {selectedProject.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProjectId(null)}
                  aria-label={t.gallery.closeLabel}
                  className="w-10 h-10 rounded-full bg-[#edece4] hover:bg-[#ab9a7f]/30 text-[#302f24] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                >
                  <X className="w-5 h-5" strokeWidth={1.5} />
                </button>
              </div>

              <div className="mt-5 rounded-[18px] overflow-hidden aspect-[16/9] bg-[#edece4]">
                {selectedProject.image && !imgErrors[selectedProject.id] ? (
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.imageAlt || selectedProject.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <ArchitecturalPlantingPlate
                    project={selectedProject}
                    plateTitle={t.gallery.plateTitle}
                  />
                )}
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <div className="text-[12px] font-semibold text-[#302f24]">
                    {t.gallery.siteConditionLabel}
                  </div>
                  <p className="mt-1.5 text-[14px] leading-[1.6] text-[#6a5f42]">
                    {selectedProject.challenge}
                  </p>
                </div>
                <div>
                  <div className="text-[12px] font-semibold text-[#302f24]">
                    {t.gallery.workCompletedLabel}
                  </div>
                  <p className="mt-1.5 text-[14px] leading-[1.6] text-[#6a5f42]">
                    {selectedProject.workDone}
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-5 border-t border-[#ab9a7f]/45 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-[12px] font-semibold text-[#302f24] flex items-center gap-1.5">
                    <Sprout
                      className="w-3.5 h-3.5 text-[#49be87]"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <span>{t.gallery.botanicalPaletteLabel}</span>
                  </div>
                  <p className="mt-1 text-[13px] text-[#6a5f42]">
                    {selectedProject.plantsUsed.join(' · ')}
                  </p>
                </div>
                <div className="text-[13px] font-medium text-[#302f24] bg-[#edece4] px-4 py-2.5 rounded-[14px]">
                  {selectedProject.outcome}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-4">
                <button
                  type="button"
                  onClick={() => setSelectedProjectId(null)}
                  className="text-[14px] font-medium text-[#6a5f42] hover:text-[#302f24] px-4 py-2 cursor-pointer"
                >
                  {t.gallery.closeLabel}
                </button>
                <ActionPillButton
                  label={t.gallery.requestSimilarLabel}
                  onClick={() => {
                    const proj = selectedProject;
                    setSelectedProjectId(null);
                    onSelectProjectForQuote(proj);
                  }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
