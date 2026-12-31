'use client';

import { useEffect, useState, type ReactNode } from 'react';

export default function LaunchButton({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <button type="button" onClick={() => { const w = window as unknown as { gtag?: (...a: unknown[]) => void }; w.gtag?.('event', 'click_amazon', { event_category: 'cta', event_label: 'launch_notice', destination: 'amazon.it/dp/B0H9HVDK5V' }); setOpen(true); }} className={className} aria-haspopup="dialog">
        {children}
      </button>
      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center px-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="launch-title"
          onClick={() => setOpen(false)}
        >
          <div className="absolute inset-0 bg-[#14100C]/70 backdrop-blur-sm" />
          <div
            className="relative w-full max-w-md rounded-[1.75rem] bg-[#F8F4EE] px-8 py-10 text-center shadow-2xl sm:px-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Chiudi"
              className="absolute right-5 top-4 text-2xl leading-none text-[#8B6E4F] transition-colors hover:text-[#1A1A1A] focus:outline-none focus:ring-2 focus:ring-[#C8A878] rounded-full px-2"
            >
              ×
            </button>
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.35em] text-[#8B6E4F]">BAZIMART</p>
            <h2 id="launch-title" className="mb-4 text-3xl font-light leading-tight text-[#1A1A1A]">
              Ci siamo quasi.
            </h2>
            <p className="mb-2 leading-relaxed text-[#5C4A38]">
              Il kit BAZIMART sarà disponibile su Amazon.it a partire dal
            </p>
            <p className="mb-6 text-2xl font-medium tracking-wide text-[#1A1A1A]">15 gennaio 2027</p>
            <p className="mb-8 text-sm leading-relaxed text-[#8B6E4F]">
              Un sistema, non un accessorio. Grazie per l’attesa.
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center rounded-full bg-[#1A1A1A] px-8 py-3.5 text-sm font-medium tracking-wide text-white transition-all duration-300 hover:bg-[#8B6E4F] focus:outline-none focus:ring-2 focus:ring-[#C8A878]"
            >
              Ho capito
            </button>
          </div>
        </div>
      )}
    </>
  );
}
