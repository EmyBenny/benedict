import React, { useState } from 'react';
import { ProjectItem } from '../data/projects';

interface ProjectVisualProps {
  project: ProjectItem;
  aspectClass?: string;
  imageIndex?: number;
}

export const ProjectVisual: React.FC<ProjectVisualProps> = ({
  project,
  aspectClass = 'aspect-[16/10]',
  imageIndex = 0,
}) => {
  const [imageError, setImageError] = useState(false);

  const primaryScreenshot =
    project.homepageScreenshots?.[imageIndex]?.src ||
    project.homepageScreenshots?.[0]?.src ||
    project.featuredImage;

  if (primaryScreenshot && !imageError) {
    return (
      <div className={`relative overflow-hidden bg-[#F5E9C8] ${aspectClass}`}>
        <img
          src={primaryScreenshot}
          alt={`${project.title} — ${
            project.homepageScreenshots?.[imageIndex]?.label || 'Homepage Preview'
          }`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImageError(true)}
          className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171313]/55 via-[#171313]/5 to-transparent"
        />
        <div className="pointer-events-none absolute inset-x-4 bottom-3 flex items-end justify-between gap-3">
          <span className="font-mono-tabular text-[11px] font-medium tracking-wide text-[#FFFDF5]/95">
            {project.locationOrScope}
          </span>
          <span className="font-mono-tabular text-[11px] text-[#F2DE91]">
            {project.homepageScreenshots.length} Homepage Views
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden border-b border-[#641B2B]/12 bg-gradient-to-br from-[#FFFDF5] via-[#FFF9E8] to-[#F2DE91]/55 p-6 ${aspectClass}`}
    >
      <div className="text-center">
        <p className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[#641B2B]">
          {project.category}
        </p>
        <p className="mt-1 text-[16px] font-bold text-[#171313]">{project.title}</p>
        <p className="mt-1 text-[12px] text-[#665C55]">{project.locationOrScope}</p>
      </div>
    </div>
  );
};
