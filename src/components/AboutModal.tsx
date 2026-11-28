import React, { useEffect } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface AboutModalProps {
  open: boolean;
  onClose: () => void;
  onContactClick: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({
  open,
  onClose,
  onContactClick,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#171313]/55 backdrop-blur-sm"
        aria-hidden="true"
      />

      <div className="relative z-10 max-h-[88dvh] w-full max-w-2xl overflow-y-auto rounded-[24px] border border-[#641B2B]/20 bg-[#FFF9E8] p-6 shadow-[0_24px_70px_rgba(23,19,19,0.28)] sm:p-8">
        <div className="flex items-start justify-between gap-4 border-b border-[#641B2B]/14 pb-5">
          <div className="flex items-center gap-3.5">
            <BrandMark className="h-11 w-11 shrink-0" />
            <div>
              <h2
                id="about-modal-title"
                className="text-[22px] font-bold tracking-tight text-[#171313]"
              >
                Benedict Uzor
              </h2>
              <p className="text-[13px] text-[#665C55]">
                AI Product Engineer · Full-Stack Developer
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close about panel"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[#641B2B]/20 bg-[#FFFDF5] text-[#171313] transition-colors hover:border-[#641B2B] hover:text-[#641B2B] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 space-y-6 text-[14px] leading-relaxed text-[#665C55]">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#641B2B]">
              About
            </p>
            <h3 className="mt-1.5 text-[20px] font-bold tracking-tight text-[#171313]">
              Engineering with a product mindset.
            </h3>
            <p className="mt-2">
              I design, build, and deploy AI-powered products, websites, and web
              applications from start to finish—covering interface design, frontend
              and backend engineering, API and AI integrations, testing, and
              production launch.
            </p>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#641B2B]/14 bg-[#FFFDF5] p-4">
              <h4 className="text-[14px] font-bold text-[#171313]">
                Frontend &amp; Design Systems
              </h4>
              <p className="mt-1.5 text-[13px]">
                Next.js · React · TypeScript · Tailwind CSS · Responsive UI/UX
              </p>
            </div>
            <div className="rounded-2xl border border-[#641B2B]/14 bg-[#FFFDF5] p-4">
              <h4 className="text-[14px] font-bold text-[#171313]">
                Backend &amp; APIs
              </h4>
              <p className="mt-1.5 text-[13px]">
                Node.js · Express · Python · FastAPI · Supabase · MongoDB
              </p>
            </div>
            <div className="rounded-2xl border border-[#641B2B]/14 bg-[#FFFDF5] p-4">
              <h4 className="text-[14px] font-bold text-[#171313]">
                AI &amp; Language Models
              </h4>
              <p className="mt-1.5 text-[13px]">
                Gemini API · OpenAI API · Prompt Engineering · RAG · AI Agents
              </p>
            </div>
            <div className="rounded-2xl border border-[#641B2B]/14 bg-[#FFFDF5] p-4">
              <h4 className="text-[14px] font-bold text-[#171313]">
                Cloud &amp; Product Delivery
              </h4>
              <p className="mt-1.5 text-[13px]">
                Vercel · Google Cloud Run · Docker · Paystack · Flutterwave
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#641B2B]/14 pt-5">
            <button
              type="button"
              onClick={() => {
                onClose();
                onContactClick();
              }}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#641B2B] px-5 py-2.5 text-[13px] font-bold text-[#FFFDF5] hover:bg-[#7A2637] cursor-pointer"
            >
              <span>Discuss a Project</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href="https://benedict.click"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#641B2B]/20 bg-[#FFFDF5] px-4 py-2 text-[13px] font-semibold text-[#171313] hover:border-[#641B2B] hover:text-[#641B2B]"
            >
              <span>benedict.click</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
