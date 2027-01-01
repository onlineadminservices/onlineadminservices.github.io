'use client';
import { useEffect } from 'react';
// Microsoft Clarity: mapas de calor y grabaciones de sesión, gratis.
// Se activa SOLO con NEXT_PUBLIC_CLARITY_PROJECT_ID y consentimiento analítico.
const CLARITY_ID = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID || '';
export default function MicrosoftClarity() {
  useEffect(() => {
    if (!CLARITY_ID) return;
    const load = () => {
      if (localStorage.getItem('bazimart_cookie_consent') !== 'accepted') return;
      if (document.getElementById('clarity-script')) return;
      const w = window as unknown as { clarity?: (...a: unknown[]) => void };
      w.clarity = w.clarity || ((...a: unknown[]) => { (w.clarity as unknown as { q?: unknown[] }).q = [...(((w.clarity as unknown as { q?: unknown[] }).q) || []), a]; });
      const s = document.createElement('script');
      s.id = 'clarity-script'; s.async = true;
      s.src = `https://www.clarity.ms/tag/${CLARITY_ID}`;
      document.head.appendChild(s);
    };
    load();
    window.addEventListener('bazimart-consent', load);
    return () => window.removeEventListener('bazimart-consent', load);
  }, []);
  return null;
}
