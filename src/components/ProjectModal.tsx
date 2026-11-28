import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Images,
  Monitor,
  X,
} from 'lucide-react';
import { ProjectItem } from '../data/projects';

interface ProjectModalProps {
  project: ProjectItem | null;
  initialTab?: 'gallery' | 'preview';
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  initialTab = 'gallery',
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'gallery' | 'preview'>(initialTab);
  const [activeShotIndex, setActiveShotIndex] = useState(0);

  useEffect(() => {
    setActiveTab(initialTab);
    setActiveShotIndex(0);
  }, [project, initialTab]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (activeTab === 'gallery' && project.homepageScreenshots.length > 1) {
        if (e.key === 'ArrowRight') {
          setActiveShotIndex(
            (prev) => (prev + 1) % project.homepageScreenshots.length
          );
        }
        if (e.key === 'ArrowLeft') {
          setActiveShotIndex(
            (prev) =>
              (prev - 1 + project.homepageScreenshots.length) %
              project.homepageScreenshots.length
          );
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [project, activeTab, onClose]);

  if (!project) return null;

  const screenshots = project.homepageScreenshots || [];
  const currentShot = screenshots[activeShotIndex] || screenshots[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#171313]/55 backdrop-blur-sm transition-opacity"
        aria-hidden="true"
      />

      <div className="relative z-10 max-h-[92dvh] w-full max-w-4xl overflow-y-auto rounded-[24px] border border-[#641B2B]/20 bg-[#FFF9E8] shadow-[0_24px_70px_rgba(23,19,19,0.28)]">
        {/* Top bar */}
        <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[#641B2B]/14 bg-[#FFF9E8]/95 px-5 py-3.5 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-2 text-[12px] text-[#665C55] min-w-0">
            <span className="font-mono-tabular font-semibold text-[#641B2B]">
              Project {project.index}
            </span>
            <span aria-hidden="true">/</span>
            <span className="truncate font-medium text-[#171313]">
              {project.category}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular whitespace-nowrap">
              {project.deployedDate}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Segmented switch: Homepage Pictures vs In-Page Live Preview */}
            <div
              role="tablist"
              aria-label="Project case view mode"
              className="flex items-center rounded-xl border border-[#641B2B]/16 bg-[#F5E9C8]/65 p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'gallery'}
                onClick={() => setActiveTab('gallery')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'gallery'
                    ? 'bg-[#641B2B] text-[#FFFDF5]'
                    : 'text-[#665C55] hover:text-[#171313]'
                }`}
              >
                <Images className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Homepage Pictures ({screenshots.length})</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === 'preview'}
                onClick={() => setActiveTab('preview')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === 'preview'
                    ? 'bg-[#641B2B] text-[#FFFDF5]'
                    : 'text-[#665C55] hover:text-[#171313]'
                }`}
              >
                <Monitor className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Interactive Preview</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#641B2B]/20 bg-[#FFFDF5] text-[#171313] transition-colors hover:border-[#641B2B] hover:text-[#641B2B] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#641B2B]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Visual Showcase: Multi-Picture Homepage Gallery OR Live In-Page Preview */}
        {activeTab === 'gallery' ? (
          <div className="border-b border-[#641B2B]/14 bg-[#F5E9C8]/40">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#171313]/5">
              {currentShot && (
                <img
                  src={currentShot.src}
                  alt={`${project.title} — ${currentShot.label}`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              )}

              {screenshots.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveShotIndex(
                        (prev) => (prev - 1 + screenshots.length) % screenshots.length
                      )
                    }
                    aria-label="Previous homepage picture"
                    className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-xl border border-[#641B2B]/20 bg-[#FFFDF5]/92 text-[#171313] shadow-md transition-colors hover:bg-[#641B2B] hover:text-[#FFFDF5] cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveShotIndex((prev) => (prev + 1) % screenshots.length)
                    }
                    aria-label="Next homepage picture"
                    className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-xl border border-[#641B2B]/20 bg-[#FFFDF5]/92 text-[#171313] shadow-md transition-colors hover:bg-[#641B2B] hover:text-[#FFFDF5] cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 sm:px-6">
              <div className="flex items-center gap-3">
                {screenshots.map((shot, idx) => {
                  const selected = idx === activeShotIndex;
                  return (
                    <button
                      key={shot.src}
                      type="button"
                      onClick={() => setActiveShotIndex(idx)}
                      className={`group flex items-center gap-2.5 rounded-xl border p-1.5 pr-3 text-left transition-all cursor-pointer ${
                        selected
                          ? 'border-[#641B2B] bg-[#FFFDF5] shadow-sm'
                          : 'border-[#641B2B]/15 bg-[#FFFDF5]/60 opacity-80 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={shot.src}
                        alt={shot.label}
                        referrerPolicy="no-referrer"
                        className="h-10 w-16 rounded-lg object-cover object-top"
                      />
                      <div>
                        <span className="font-mono-tabular block text-[10px] font-semibold text-[#641B2B]">
                          0{idx + 1}
                        </span>
                        <span className="block text-[12px] font-medium text-[#171313] whitespace-nowrap">
                          {shot.label}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <span className="font-mono-tabular text-[12px] text-[#665C55]">
                {currentShot?.label} · {activeShotIndex + 1} / {screenshots.length}
              </span>
            </div>
          </div>
        ) : (
          <div className="border-b border-[#641B2B]/14 bg-[#FFFDF5]">
            <div className="flex items-center justify-between border-b border-[#641B2B]/10 bg-[#F5E9C8]/45 px-5 py-2 text-[12px] text-[#665C55]">
              <span className="truncate font-mono-tabular">{project.liveUrl}</span>
              <span className="whitespace-nowrap">Embedded Live Preview</span>
            </div>
            <div className="relative h-[460px] w-full bg-[#FFFDF5]">
              <iframe
                src={project.liveUrl}
                title={`${project.title} live preview`}
                className="h-full w-full border-0"
                loading="lazy"
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              />
            </div>
          </div>
        )}

        {/* Case Details Copy */}
        <div className="p-6 sm:p-8">
          <h2
            id="modal-project-title"
            className="text-[26px] font-bold tracking-tight text-[#171313] sm:text-[32px]"
          >
            {project.title}
          </h2>
          <p className="mt-1 font-editorial italic text-[17px] text-[#641B2B]">
            {project.subtitle}
          </p>

          <p className="mt-4 text-[15px] leading-relaxed text-[#665C55]">
            {project.description}
          </p>

          <div className="mt-6 border-t border-[#641B2B]/14 pt-5">
            <h3 className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#641B2B]">
              Key Implemented Features
            </h3>
            <ul className="mt-3 space-y-2.5">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[14px] text-[#171313]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#641B2B]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 border-t border-[#641B2B]/14 pt-5">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-[13px] text-[#665C55]">
                <span className="font-semibold text-[#171313]">Architecture:</span>{' '}
                {project.stack.join(' · ')}
              </div>
              <div className="font-mono-tabular text-[12px] text-[#665C55]">
                Scope: {project.locationOrScope}
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {activeTab === 'gallery' ? (
              <button
                type="button"
                onClick={() => setActiveTab('preview')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#641B2B] px-5 py-2.5 text-[14px] font-bold text-[#FFFDF5] transition-all duration-150 hover:bg-[#7A2637] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#641B2B]"
              >
                <Monitor className="h-4 w-4" aria-hidden="true" />
                <span>Launch In-Page Live Preview</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setActiveTab('gallery')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#641B2B] px-5 py-2.5 text-[14px] font-bold text-[#FFFDF5] transition-all duration-150 hover:bg-[#7A2637] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#641B2B]"
              >
                <Images className="h-4 w-4" aria-hidden="true" />
                <span>Back to Homepage Pictures</span>
              </button>
            )}

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#641B2B]/22 bg-[#FFFDF5] px-5 py-2.5 text-[14px] font-semibold text-[#171313] transition-colors hover:border-[#641B2B] hover:text-[#641B2B] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#641B2B]"
            >
              <span>Open in New Tab</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
