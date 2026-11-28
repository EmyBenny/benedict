import React from 'react';
import { Eye, Maximize2 } from 'lucide-react';
import { ProjectItem } from '../data/projects';
import { ProjectVisual } from './ProjectVisual';

interface ProjectCardProps {
  project: ProjectItem;
  viewMode: 'grid' | 'list';
  onSelect: (project: ProjectItem, initialTab?: 'gallery' | 'preview') => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  viewMode,
  onSelect,
}) => {
  if (viewMode === 'list') {
    return (
      <article className="group flex flex-col justify-between gap-5 rounded-[20px] border border-[#641B2B]/16 bg-gradient-to-br from-[#FFFDF5] to-[#FFF7DF] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#641B2B]/35 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={() => onSelect(project, 'gallery')}
          aria-label={`Inspect ${project.title} case details`}
          className="w-full shrink-0 overflow-hidden rounded-xl border border-[#641B2B]/14 sm:w-48 cursor-pointer"
        >
          <ProjectVisual project={project} aspectClass="aspect-[16/10]" />
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#665C55]">
            <span className="font-mono-tabular font-semibold text-[#641B2B]">
              {project.index}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-[#171313]">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">{project.deployedDate}</span>
          </div>

          <h3 className="mt-1.5 text-[19px] font-bold tracking-tight text-[#171313]">
            <button
              type="button"
              onClick={() => onSelect(project, 'gallery')}
              className="text-left transition-colors hover:text-[#641B2B] cursor-pointer"
            >
              {project.title}
            </button>
          </h3>
          <p className="mt-1 line-clamp-2 max-w-2xl text-[14px] text-[#665C55]">
            {project.description}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] text-[#665C55]">
            {project.stack.map((tech, idx) => (
              <React.Fragment key={tech}>
                {idx > 0 && <span aria-hidden="true">/</span>}
                <span>{tech}</span>
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => onSelect(project, 'gallery')}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#641B2B]/20 bg-[#FFFDF5] px-4 py-2 text-[13px] font-semibold text-[#171313] transition-colors hover:border-[#641B2B] hover:text-[#641B2B] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#641B2B]"
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Case Details</span>
          </button>
          <button
            type="button"
            onClick={() => onSelect(project, 'preview')}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#641B2B] px-4 py-2 text-[13px] font-bold text-[#FFFDF5] transition-colors hover:bg-[#7A2637] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#641B2B]"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Preview App</span>
          </button>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-[20px] border border-[#641B2B]/16 bg-gradient-to-br from-[#FFFDF5] to-[#FFF7DF] transition-all duration-200 hover:-translate-y-1 hover:border-[#641B2B]/35 hover:shadow-[0_14px_34px_rgba(100,27,43,0.08)]">
      <button
        type="button"
        onClick={() => onSelect(project, 'gallery')}
        aria-label={`Inspect ${project.title} homepage pictures and case details`}
        className="w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#641B2B]"
      >
        <ProjectVisual project={project} aspectClass="aspect-[16/10]" />
      </button>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        {/* Zero-pill unboxed metadata kicker */}
        <div className="flex items-center gap-2 text-[12px] text-[#665C55]">
          <span className="font-mono-tabular font-semibold text-[#641B2B]">
            {project.index}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-medium text-[#171313]">{project.category}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono-tabular">{project.deployedDate}</span>
        </div>

        <h3 className="mt-2 text-[19px] font-bold tracking-tight text-[#171313]">
          <button
            type="button"
            onClick={() => onSelect(project, 'gallery')}
            className="text-left transition-colors hover:text-[#641B2B] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#641B2B]"
          >
            {project.title}
          </button>
        </h3>

        <p className="mt-1 text-[13px] font-medium text-[#641B2B]">
          {project.subtitle}
        </p>

        <p className="mt-2.5 line-clamp-3 flex-1 text-[14px] leading-relaxed text-[#665C55]">
          {project.description}
        </p>

        {/* Unboxed stack line */}
        <div className="mt-4 border-t border-[#641B2B]/12 pt-3.5 text-[12px] text-[#665C55]">
          {project.stack.join(' · ')}
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelect(project, 'gallery')}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#641B2B]/18 bg-[#FFFDF5] px-3.5 py-2 text-[13px] font-semibold text-[#171313] transition-colors hover:border-[#641B2B] hover:text-[#641B2B] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#641B2B]"
          >
            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Case Details</span>
          </button>

          <button
            type="button"
            onClick={() => onSelect(project, 'preview')}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#641B2B] px-4 py-2 text-[13px] font-bold text-[#FFFDF5] transition-colors hover:bg-[#7A2637] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#641B2B]"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Preview App</span>
          </button>
        </div>
      </div>
    </article>
  );
};
