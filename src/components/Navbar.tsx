import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  onBrowseClick: () => void;
  onAboutClick: () => void;
  onContactClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onBrowseClick,
  onAboutClick,
  onContactClick,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawerOpen]);

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-[#641B2B]/15 bg-[#FFF9E8]/94 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-8 px-5 sm:px-8 md:h-[80px]">
          {/* Zone 1: Brand wordmark — stays on the site (scrolls to top) */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 text-[17px] font-bold tracking-tight text-[#171313] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#641B2B] rounded-lg"
          >
            <BrandMark className="w-10 h-10 shrink-0 drop-shadow-[0_2px_10px_rgba(100,27,43,0.16)]" />
            <span>Benedict Uzor</span>
          </a>

          {/* Zone 2: 4–5 single-line text nav links — all keep visitors on benedict.click */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-[14px] font-medium text-[#665C55]"
          >
            <a
              href="https://benedict.click"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#641B2B] hover:underline underline-offset-4 decoration-[#641B2B]/40 transition-colors whitespace-nowrap shrink-0"
            >
              benedict.click
            </a>
            <a
              href="#showcase"
              onClick={(e) => {
                e.preventDefault();
                onBrowseClick();
              }}
              className="text-[#641B2B] font-semibold underline underline-offset-4 decoration-[#641B2B]/50 whitespace-nowrap shrink-0"
            >
              Showcase
            </a>
            <button
              type="button"
              onClick={onAboutClick}
              className="hover:text-[#641B2B] hover:underline underline-offset-4 decoration-[#641B2B]/40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              About
            </button>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onContactClick();
              }}
              className="hover:text-[#641B2B] hover:underline underline-offset-4 decoration-[#641B2B]/40 transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          {/* Zone 3: 1 primary CTA on desktop + menu trigger on mobile */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onContactClick}
              className="hidden md:inline-flex items-center gap-2 rounded-xl bg-[#641B2B] px-4 py-2.5 text-[13px] font-bold text-[#FFFDF5] transition-all duration-150 hover:bg-[#7A2637] hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#641B2B]"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="md:hidden grid h-11 w-11 place-items-center rounded-xl border border-[#641B2B]/20 bg-[#FFFDF5] text-[#641B2B] transition-colors hover:border-[#641B2B] focus-visible:outline-2 focus-visible:outline-[#641B2B]"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-over drawer */}
      <div
        onClick={() => setDrawerOpen(false)}
        className={`fixed inset-0 z-40 bg-[#220C10]/35 backdrop-blur-[2px] transition-opacity duration-200 md:hidden ${
          drawerOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
        aria-hidden="true"
      />
      <aside
        aria-label="Mobile site navigation"
        className={`fixed right-0 top-0 z-50 flex h-dvh w-full max-w-[380px] flex-col overflow-y-auto border-l border-[#641B2B]/15 bg-[#FFF9E8] p-6 transition-transform duration-250 ease-out md:hidden ${
          drawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#641B2B]/15 pb-5">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setDrawerOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 text-[16px] font-bold text-[#171313]"
          >
            <BrandMark className="w-10 h-10" />
            <span>Benedict Uzor</span>
          </a>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close navigation menu"
            className="grid h-11 w-11 place-items-center rounded-xl border border-[#641B2B]/20 bg-[#FFFDF5] text-[#171313] hover:border-[#641B2B]"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <nav className="mt-5 flex flex-col" aria-label="Mobile links">
          <a
            href="#showcase"
            onClick={(e) => {
              e.preventDefault();
              setDrawerOpen(false);
              onBrowseClick();
            }}
            className="flex items-center justify-between border-b border-[#641B2B]/15 py-4 text-[18px] font-semibold text-[#641B2B]"
          >
            <span>Project Showcase</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => {
              setDrawerOpen(false);
              onAboutClick();
            }}
            className="flex items-center justify-between border-b border-[#641B2B]/15 py-4 text-left text-[18px] font-semibold text-[#4A3E3A] hover:text-[#641B2B] cursor-pointer"
          >
            <span>About &amp; Expertise</span>
            <ArrowUpRight className="w-4 h-4 opacity-60" aria-hidden="true" />
          </button>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              setDrawerOpen(false);
              onContactClick();
            }}
            className="flex items-center justify-between border-b border-[#641B2B]/15 py-4 text-[18px] font-semibold text-[#4A3E3A] hover:text-[#641B2B]"
          >
            <span>Contact</span>
            <ArrowUpRight className="w-4 h-4 opacity-60" aria-hidden="true" />
          </a>
          <a
            href="https://benedict.click"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between border-b border-[#641B2B]/15 py-4 text-[18px] font-semibold text-[#4A3E3A] hover:text-[#641B2B]"
          >
            <span>benedict.click</span>
            <ArrowUpRight className="w-4 h-4 opacity-60" aria-hidden="true" />
          </a>
        </nav>

        <div className="mt-auto pt-8 text-[13px] text-[#665C55]">
          <p className="font-semibold text-[#171313]">Benedict Uzor</p>
          <p className="mt-0.5">AI Product Engineer · Full-Stack Developer</p>
          <a
            href="mailto:uzorbenny51@gmail.com"
            className="mt-3 inline-block font-medium text-[#641B2B] underline underline-offset-4"
          >
            uzorbenny51@gmail.com
          </a>
        </div>
      </aside>
    </>
  );
};
