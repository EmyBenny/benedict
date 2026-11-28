import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Eye,
  LayoutGrid,
  List,
  MessageCircle,
  Search,
  X,
} from 'lucide-react';
import { AboutModal } from './components/AboutModal';
import { Navbar } from './components/Navbar';
import { ProjectCard } from './components/ProjectCard';
import { ProjectModal } from './components/ProjectModal';
import { ProjectVisual } from './components/ProjectVisual';
import { CATEGORY_ORDER, PROJECTS, ProjectCategory, ProjectItem } from './data/projects';

type SortOption = 'newest' | 'oldest' | 'az';
type ViewMode = 'grid' | 'list';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [modalTab, setModalTab] = useState<'gallery' | 'preview'>('gallery');
  const [aboutOpen, setAboutOpen] = useState(false);
  const [spotlightIndex, setSpotlightIndex] = useState(0);

  const showcaseRef = useRef<HTMLElement | null>(null);
  const contactRef = useRef<HTMLElement | null>(null);

  const featuredProjects = useMemo(
    () => PROJECTS.filter((p) => Boolean(p.featuredImage)),
    []
  );

  const currentSpotlight = featuredProjects[spotlightIndex] || PROJECTS[0];

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: PROJECTS.length };
    for (const p of PROJECTS) {
      counts[p.category] = (counts[p.category] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = PROJECTS.filter((project) => {
      const matchesCat =
        selectedCategory === 'All' || project.category === selectedCategory;
      if (!matchesCat) return false;
      if (!query) return true;
      return (
        project.title.toLowerCase().includes(query) ||
        project.subtitle.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.category.toLowerCase().includes(query) ||
        project.stack.some((s) => s.toLowerCase().includes(query))
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'newest') return b.sortDate.localeCompare(a.sortDate);
      if (sortBy === 'oldest') return a.sortDate.localeCompare(b.sortDate);
      return a.title.localeCompare(b.title);
    });
  }, [selectedCategory, searchQuery, sortBy]);

  const scrollToShowcase = () => {
    showcaseRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToContact = () => {
    contactRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleOpenProject = (
    project: ProjectItem,
    tab: 'gallery' | 'preview' = 'gallery'
  ) => {
    setModalTab(tab);
    setActiveProject(project);
  };

  const resetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setSortBy('newest');
  };

  const handleCycleSpotlight = (dir: -1 | 1) => {
    setSpotlightIndex((prev) => {
      const len = featuredProjects.length;
      return (prev + dir + len) % len;
    });
  };

  return (
    <div id="top" className="min-h-screen bg-[#FFF9E8] text-[#171313]">
      <Navbar
        onBrowseClick={scrollToShowcase}
        onAboutClick={() => setAboutOpen(true)}
        onContactClick={scrollToContact}
      />

      <main>
        {/* Hero Split */}
        <section className="relative overflow-hidden py-14 sm:py-20 lg:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 -top-64 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(242,222,145,0.58),transparent_68%)]"
          />

          <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8">
            <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Editorial Headline & Actions */}
              <div className="flex flex-col justify-center lg:col-span-7">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.17em] text-[#641B2B]">
                  Design &amp; Engineering Archive
                </p>

                <h1 className="mt-4 max-w-2xl text-[40px] font-bold leading-[1.05] tracking-[-0.045em] text-[#171313] [text-wrap:balance] sm:text-[56px] lg:text-[64px]">
                  Selected products &amp;{' '}
                  <span className="font-editorial font-medium italic text-[#641B2B]">
                    live deployments.
                  </span>
                </h1>

                <p className="mt-5 max-w-[60ch] text-[16px] leading-[1.75] text-[#665C55] sm:text-[17px]">
                  A curated showcase of web applications, digital storefronts, AI tools,
                  and product interfaces designed and shipped by{' '}
                  <a
                    href="https://benedict.click"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#171313] underline decoration-[#641B2B]/40 underline-offset-4 hover:text-[#641B2B]"
                  >
                    Benedict Uzor
                  </a>{' '}
                  — inspect homepage galleries and preview every project right here.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={scrollToShowcase}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#641B2B] px-6 py-3 text-[14px] font-bold text-[#FFFDF5] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#7A2637] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#641B2B]"
                  >
                    <span>Browse All Deployments</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setAboutOpen(true)}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#641B2B]/20 bg-[#FFFDF5] px-5 py-3 text-[14px] font-semibold text-[#171313] transition-colors hover:border-[#641B2B] hover:text-[#641B2B] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#641B2B]"
                  >
                    <span>About &amp; Expertise</span>
                  </button>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#665C55]">
                  <span>
                    <strong className="font-semibold text-[#171313]">Nigeria</strong> · Remote worldwide
                  </span>
                  <span aria-hidden="true">/</span>
                  <span>
                    <strong className="font-semibold text-[#171313]">AI</strong> · Full-stack · SaaS
                  </span>
                </div>
              </div>

              {/* Right Column: Interactive Featured Spotlight */}
              <div className="lg:col-span-5">
                <div className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-[#641B2B]/18 bg-gradient-to-br from-[#FFFDF5] to-[#FFF7DF] shadow-[0_14px_40px_rgba(100,27,43,0.06)]">
                  <div className="flex items-center justify-between border-b border-[#641B2B]/12 px-5 py-3.5">
                    <div className="flex items-center gap-2 text-[12px] text-[#665C55]">
                      <span className="font-semibold uppercase tracking-[0.12em] text-[#641B2B]">
                        Spotlight
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">
                        {String(spotlightIndex + 1).padStart(2, '0')} /{' '}
                        {String(featuredProjects.length).padStart(2, '0')}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleCycleSpotlight(-1)}
                        aria-label="Previous featured project"
                        className="grid h-8 w-8 place-items-center rounded-lg border border-[#641B2B]/18 bg-[#FFFDF5] text-[#171313] transition-colors hover:border-[#641B2B] hover:text-[#641B2B] cursor-pointer"
                      >
                        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCycleSpotlight(1)}
                        aria-label="Next featured project"
                        className="grid h-8 w-8 place-items-center rounded-lg border border-[#641B2B]/18 bg-[#FFFDF5] text-[#171313] transition-colors hover:border-[#641B2B] hover:text-[#641B2B] cursor-pointer"
                      >
                        <ChevronRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleOpenProject(currentSpotlight, 'gallery')}
                    className="w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#641B2B]"
                  >
                    <ProjectVisual project={currentSpotlight} aspectClass="aspect-[16/10]" />
                  </button>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="text-[12px] text-[#665C55]">
                        <span className="font-semibold text-[#171313]">
                          {currentSpotlight.category}
                        </span>{' '}
                        · {currentSpotlight.deployedDate}
                      </div>
                      <h2 className="mt-1 text-[20px] font-bold tracking-tight text-[#171313]">
                        {currentSpotlight.title}
                      </h2>
                      <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[#665C55]">
                        {currentSpotlight.description}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#641B2B]/12 pt-3.5">
                      <button
                        type="button"
                        onClick={() => handleOpenProject(currentSpotlight, 'gallery')}
                        className="text-[13px] font-semibold text-[#641B2B] underline underline-offset-4 hover:text-[#7A2637] cursor-pointer"
                      >
                        Case Details
                      </button>
                      <button
                        type="button"
                        onClick={() => handleOpenProject(currentSpotlight, 'preview')}
                        className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#171313] hover:text-[#641B2B] cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Preview App</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-width 4-column metric strip below hero split */}
            <div className="mt-12 grid grid-cols-2 gap-3.5 lg:grid-cols-4">
              <div className="rounded-2xl border border-[#641B2B]/14 bg-[#FFFDF5] p-5">
                <strong className="font-mono-tabular block text-[26px] font-bold tracking-tight text-[#641B2B]">
                  {PROJECTS.length}
                </strong>
                <span className="mt-1 block text-[13px] text-[#665C55]">
                  Live Deployed Projects
                </span>
              </div>
              <div className="rounded-2xl border border-[#641B2B]/14 bg-[#FFFDF5] p-5">
                <strong className="font-mono-tabular block text-[26px] font-bold tracking-tight text-[#641B2B]">
                  6
                </strong>
                <span className="mt-1 block text-[13px] text-[#665C55]">
                  Industry Verticals
                </span>
              </div>
              <div className="rounded-2xl border border-[#641B2B]/14 bg-[#FFFDF5] p-5">
                <strong className="font-mono-tabular block text-[26px] font-bold tracking-tight text-[#641B2B]">
                  End-to-End
                </strong>
                <span className="mt-1 block text-[13px] text-[#665C55]">
                  UI Design to Production
                </span>
              </div>
              <div className="rounded-2xl border border-[#641B2B]/14 bg-[#FFFDF5] p-5">
                <strong className="font-mono-tabular block text-[26px] font-bold tracking-tight text-[#641B2B]">
                  2026
                </strong>
                <span className="mt-1 block text-[13px] text-[#665C55]">
                  Active Release Cycle
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Subtle Editorial Marquee Divider */}
        <div
          aria-hidden="true"
          className="overflow-hidden border-y border-[#641B2B]/14 bg-[#F5E9C8]/45 py-3"
        >
          <div className="animate-marquee text-[12px] font-semibold tracking-[0.14em] uppercase text-[#641B2B]/85">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-8 pr-8 whitespace-nowrap">
                <span>Selected Works</span>
                <span>·</span>
                <span>Hospitality Systems</span>
                <span>·</span>
                <span>AI &amp; SaaS Platforms</span>
                <span>·</span>
                <span>Fintech &amp; Brokerage</span>
                <span>·</span>
                <span>GPS Logistics &amp; Tracking</span>
                <span>·</span>
                <span>Digital Storefronts</span>
                <span>·</span>
                <span>Social &amp; Matchmaking</span>
                <span>·</span>
              </div>
            ))}
          </div>
        </div>

        {/* Filterable Showcase Section */}
        <section
          id="showcase"
          ref={showcaseRef}
          className="scroll-mt-20 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.17em] text-[#641B2B]">
                  Project Directory
                </p>
                <h2 className="mt-2 text-[30px] font-bold tracking-[-0.04em] text-[#171313] sm:text-[40px]">
                  Browse work by category.
                </h2>
              </div>
              <p className="max-w-md text-[14px] text-[#665C55]">
                Every card displays a live homepage capture. Open Case Details on any
                project to browse multiple homepage pictures or preview the app directly
                in-page.
              </p>
            </div>

            {/* Sleek Filterable Menu & Controls Toolbar */}
            <div className="mt-8 space-y-4">
              <div
                role="tablist"
                aria-label="Filter projects by category"
                className="no-scrollbar flex items-center gap-1.5 overflow-x-auto rounded-2xl border border-[#641B2B]/16 bg-[#F5E9C8]/55 p-1.5"
              >
                {CATEGORY_ORDER.map((category) => {
                  const isActive = selectedCategory === category;
                  const count = categoryCounts[category] ?? 0;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(category)}
                      className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl px-3.5 py-2 text-[13px] font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#641B2B] ${
                        isActive
                          ? 'bg-[#641B2B] text-[#FFFDF5] shadow-sm'
                          : 'text-[#665C55] hover:bg-[#FFFDF5]/70 hover:text-[#171313]'
                      }`}
                    >
                      <span>{category}</span>
                      <span
                        className={`font-mono-tabular text-[11px] ${
                          isActive ? 'text-[#F2DE91]' : 'text-[#665C55]/80'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Search, Sort & Layout Toolbar */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#665C55]"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by project name, domain, or stack..."
                    aria-label="Search projects"
                    className="h-11 w-full rounded-xl border border-[#641B2B]/18 bg-[#FFFDF5] pl-10 pr-10 text-[14px] text-[#171313] placeholder:text-[#665C55]/75 focus:border-[#641B2B] focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search query"
                      className="absolute right-2.5 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-lg text-[#665C55] hover:bg-[#F5E9C8] hover:text-[#171313] cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <div className="flex items-center justify-between gap-3 sm:justify-end">
                  <div className="text-[13px] text-[#665C55]">
                    Showing{' '}
                    <span className="font-mono-tabular font-semibold text-[#171313]">
                      {filteredProjects.length}
                    </span>{' '}
                    of{' '}
                    <span className="font-mono-tabular">{PROJECTS.length}</span>
                  </div>

                  <label className="sr-only" htmlFor="sort-select">
                    Sort projects
                  </label>
                  <select
                    id="sort-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="h-11 rounded-xl border border-[#641B2B]/18 bg-[#FFFDF5] px-3.5 text-[13px] font-medium text-[#171313] focus:border-[#641B2B] focus:outline-none cursor-pointer"
                  >
                    <option value="newest">Newest First</option>
                    <option value="oldest">Oldest First</option>
                    <option value="az">Alphabetical (A–Z)</option>
                  </select>

                  <div
                    role="group"
                    aria-label="Switch layout view"
                    className="flex items-center rounded-xl border border-[#641B2B]/18 bg-[#FFFDF5] p-1"
                  >
                    <button
                      type="button"
                      onClick={() => setViewMode('grid')}
                      aria-label="Grid view"
                      aria-pressed={viewMode === 'grid'}
                      className={`grid h-9 w-9 place-items-center rounded-lg transition-colors cursor-pointer ${
                        viewMode === 'grid'
                          ? 'bg-[#641B2B] text-[#FFFDF5]'
                          : 'text-[#665C55] hover:text-[#171313]'
                      }`}
                    >
                      <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('list')}
                      aria-label="List view"
                      aria-pressed={viewMode === 'list'}
                      className={`grid h-9 w-9 place-items-center rounded-lg transition-colors cursor-pointer ${
                        viewMode === 'list'
                          ? 'bg-[#641B2B] text-[#FFFDF5]'
                          : 'text-[#665C55] hover:text-[#171313]'
                      }`}
                    >
                      <List className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Responsive Project Grid / List */}
            {filteredProjects.length > 0 ? (
              <div
                id="categories"
                className={
                  viewMode === 'grid'
                    ? 'mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3'
                    : 'mt-8 flex flex-col gap-4'
                }
              >
                {filteredProjects.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    viewMode={viewMode}
                    onSelect={handleOpenProject}
                  />
                ))}
              </div>
            ) : (
              <div className="mt-10 rounded-[22px] border border-[#641B2B]/16 bg-[#FFFDF5] px-6 py-14 text-center">
                <p className="text-[18px] font-bold text-[#171313]">
                  No deployments match your current filter.
                </p>
                <p className="mt-1.5 text-[14px] text-[#665C55]">
                  Try clearing your search term or switching back to all categories.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-5 inline-flex min-h-[42px] items-center justify-center rounded-xl bg-[#641B2B] px-5 py-2.5 text-[13px] font-bold text-[#FFFDF5] hover:bg-[#7A2637] cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Contact / Collaboration Box matching benedict.click */}
        <section id="contact" ref={contactRef} className="scroll-mt-20 pb-20 pt-6">
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <div className="rounded-[24px] border border-[#641B2B]/18 bg-[radial-gradient(circle_at_100%_0%,rgba(242,222,145,0.62),transparent_44%)] bg-[#FFFDF5] p-7 sm:p-11">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.17em] text-[#641B2B]">
                    Let&apos;s work together
                  </p>
                  <h2 className="mt-2 text-[28px] font-bold leading-tight tracking-[-0.04em] text-[#171313] sm:text-[38px]">
                    Have a product idea or design system in mind?
                  </h2>
                  <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#665C55]">
                    Open to remote full-time roles, freelance design &amp; engineering
                    engagements, and end-to-end web application delivery—from initial
                    concept to production launch.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href="mailto:uzorbenny51@gmail.com"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#641B2B] px-5 py-2.5 text-[13px] font-bold text-[#FFFDF5] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#7A2637] whitespace-nowrap shrink-0"
                    >
                      <span>Email Benedict</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setAboutOpen(true)}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#641B2B]/20 bg-[#FFF9E8] px-5 py-2.5 text-[13px] font-semibold text-[#171313] transition-colors hover:border-[#641B2B] hover:text-[#641B2B] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>About &amp; Capabilities</span>
                    </button>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
                  <a
                    href="mailto:uzorbenny51@gmail.com"
                    className="rounded-xl border border-[#641B2B]/15 bg-[#FFF9E8]/70 px-4 py-3.5 transition-colors hover:border-[#641B2B]/40"
                  >
                    <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#665C55]">
                      Email
                    </span>
                    <span className="mt-0.5 block text-[14px] font-semibold text-[#171313]">
                      uzorbenny51@gmail.com
                    </span>
                  </a>
                  <a
                    href="https://wa.me/2348066657244"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-[#641B2B]/15 bg-[#FFF9E8]/70 px-4 py-3.5 transition-colors hover:border-[#641B2B]/40"
                  >
                    <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#665C55]">
                      WhatsApp &amp; Phone
                    </span>
                    <span className="mt-0.5 flex items-center justify-between text-[14px] font-semibold text-[#171313]">
                      <span>+234 806 665 7244</span>
                      <ArrowUpRight className="h-4 w-4 text-[#641B2B]" aria-hidden="true" />
                    </span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/uzor-benny-80ba84413"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-[#641B2B]/15 bg-[#FFF9E8]/70 px-4 py-3.5 transition-colors hover:border-[#641B2B]/40 sm:col-span-2 lg:col-span-1"
                  >
                    <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-[#665C55]">
                      LinkedIn
                    </span>
                    <span className="mt-0.5 flex items-center justify-between text-[14px] font-semibold text-[#171313]">
                      <span>linkedin.com/in/uzor-benny-80ba84413</span>
                      <ArrowUpRight className="h-4 w-4 text-[#641B2B]" aria-hidden="true" />
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Footer matching benedict.click */}
      <footer className="border-t border-[#641B2B]/16 py-7 text-[12px] text-[#665C55]">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-3 px-5 sm:flex-row sm:items-center sm:px-8">
          <div>
            © {new Date().getFullYear()}{' '}
            <strong className="font-semibold text-[#171313]">Benedict Uzor</strong>.
            Built with care.
          </div>
          <div>
            <a
              href="https://benedict.click"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#641B2B] underline decoration-[#641B2B]/40 underline-offset-4 hover:text-[#7A2637]"
            >
              benedict.click
            </a>{' '}
            · AI Product Engineering · Full-Stack Development · SaaS
          </div>
        </div>
      </footer>

      {/* Subtle WhatsApp shortcut matching benedict.click */}
      <a
        href="https://wa.me/2348066657244"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Benedict on WhatsApp"
        className="fixed bottom-4 right-4 z-20 inline-flex h-12 w-12 items-center justify-center gap-2 rounded-full border border-white/20 bg-[#641B2B] text-[13px] font-bold text-[#FFFDF5] shadow-[0_10px_28px_rgba(0,0,0,0.24)] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#7A2637] sm:bottom-5 sm:right-5 sm:h-auto sm:w-auto sm:px-4 sm:py-3"
      >
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline whitespace-nowrap">WhatsApp</span>
      </a>

      <ProjectModal
        project={activeProject}
        initialTab={modalTab}
        onClose={() => setActiveProject(null)}
      />

      <AboutModal
        open={aboutOpen}
        onClose={() => setAboutOpen(false)}
        onContactClick={scrollToContact}
      />
    </div>
  );
}
