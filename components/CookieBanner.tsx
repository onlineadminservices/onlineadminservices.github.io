'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!localStorage.getItem('bazimart_cookie_consent')) setVisible(true);
  }, []);
  const choose = (value: string) => {
    localStorage.setItem('bazimart_cookie_consent', value);
    window.dispatchEvent(new Event('bazimart-consent'));
    setVisible(false);
  };
  if (!visible) return null;
  return (
    <div role="region" aria-label="Informativa sui cookie" className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-[#E8DDD0] shadow-lg">
      <div className="container mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-[#5A4A3A] max-w-2xl">
          Utilizziamo cookie tecniche e, previo consenso, cookie di analisi delle visite. Puoi accettare,
          rifiutare quelle non essenziali o consultare la nostra{' '}
          <Link href="/privacy" className="underline hover:text-[#1A1A1A]">Informativa sulla privacy</Link>.
        </p>
        <div className="flex gap-3 shrink-0">
          <button onClick={() => choose('rejected')} className="text-sm px-4 py-2 border border-[#C8B8A0] text-[#5A4A3A] hover:border-[#8B6E4F] hover:text-[#1A1A1A] transition focus:outline-none focus:ring-2 focus:ring-[#8B6E4F]">Solo essenziali</button>
          <button onClick={() => choose('accepted')} className="text-sm px-4 py-2 bg-[#1A1A1A] text-white hover:bg-[#8B6E4F] transition focus:outline-none focus:ring-2 focus:ring-[#8B6E4F]">Accetta tutti</button>
        </div>
      </div>
    </div>
  );
}
