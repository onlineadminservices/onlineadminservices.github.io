'use client';

import { useEffect } from 'react';

// Google Analytics 4: si attiva SOLO se NEXT_PUBLIC_GA_MEASUREMENT_ID e'
// configurato in build E l'utente ha accettato i cookie analitici nel banner.
// Senza ID reale non viene caricato nessuno script.
const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-6907X7QBBX';

export default function GoogleAnalytics() {
  useEffect(() => {
    if (!GA_ID) return;
    const load = () => {
      if (localStorage.getItem('bazimart_cookie_consent') !== 'accepted') return;
      if (document.getElementById('ga-script')) return;
      const s = document.createElement('script');
      s.id = 'ga-script';
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
      document.head.appendChild(s);
      const w = window as unknown as { dataLayer: unknown[]; gtag: (...args: unknown[]) => void };
      w.dataLayer = w.dataLayer || [];
      w.gtag = (...args: unknown[]) => { w.dataLayer.push(args); };
      w.gtag('js', new Date());
      w.gtag('config', GA_ID, { anonymize_ip: true });
    };
    load();
    window.addEventListener('bazimart-consent', load);
    return () => window.removeEventListener('bazimart-consent', load);
  }, []);
  return null;
}
