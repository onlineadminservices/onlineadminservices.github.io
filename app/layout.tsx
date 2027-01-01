import './globals.css'
import type { Metadata } from 'next'
import Link from 'next/link'
import Footer from '@/components/Footer'
import CookieBanner from '@/components/CookieBanner'
import LaunchButton from '@/components/LaunchButton'
import GoogleAnalytics from '@/components/GoogleAnalytics'
import MicrosoftClarity from '@/components/MicrosoftClarity'


export const metadata: Metadata = {
  metadataBase: new URL('https://bazimart.com'),
  title: 'BAZIMART | Protezione Piano Induzione 9 Pezzi — Un sistema, non un accessorio',
  description:
    'Kit BAZIMART da 9 pezzi per piani a induzione: 5 tappetini in silicone rinforzato con fibra di vetro, 2 presine in silicone e 2 sottopentola a nido d’ape. Manuale in italiano incluso.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'it_IT',
    url: 'https://bazimart.com/',
    siteName: 'BAZIMART',
    title: 'BAZIMART — Un sistema, non un accessorio',
    description:
      'Protezione per piano a induzione in 9 pezzi: tappetini, presine e sottopentola pensati per lavorare insieme, dalla cottura alla tavola.',
    images: [{ url: '/images/listing-slot-01.jpg', width: 1600, height: 1600, alt: 'Kit BAZIMART da 9 pezzi per piano a induzione' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'BAZIMART — Un sistema, non un accessorio',
    description: 'Kit da 9 pezzi per la protezione del piano a induzione, con manuale in italiano incluso.',
    images: ['/images/listing-slot-01.jpg'],
  },
  robots: { index: true, follow: true },
}

const logoStyle: React.CSSProperties = {
  fontFamily: "'Montserrat', sans-serif",
  fontWeight: 600,
  letterSpacing: '0.15em',
  fontSize: '1.3rem',
  textTransform: 'uppercase',
  color: '#1A1A1A',
  textDecoration: 'none',
  lineHeight: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it">
      <body className="bg-[#F8F4EE] text-[#1A1A1A] antialiased" style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
        <header className="sticky top-0 z-50 bg-[#F8F4EE]/95 backdrop-blur-md border-b border-[#E8DDD0]">
          <div className="container mx-auto px-5 md:px-6">
            <div className="flex md:hidden items-center justify-between py-4">
              <Link href="/" style={{ ...logoStyle, fontSize: '1.1rem' }} className="hover:text-[#8B6E4F] transition-colors duration-300">
                BAZIMART
              </Link>
              <div className="flex items-center gap-4">
                <Link href="/manual" className="text-xs text-[#6B5B4A] hover:text-[#1A1A1A] transition-colors duration-300 tracking-wide">
                  Manuale
                </Link>
                <LaunchButton className="px-4 py-2 bg-[#1A1A1A] text-white text-xs tracking-wide rounded-full hover:bg-[#8B6E4F] transition-colors duration-300">
                  Compra su Amazon &rarr;
                </LaunchButton>
              </div>
            </div>
            <div className="hidden md:grid grid-cols-3 items-center py-5">
              <nav aria-label="Navigazione principale" className="flex items-center gap-8">
                <Link href="/#kit" className="text-sm text-[#6B5B4A] hover:text-[#1A1A1A] transition-colors duration-300 tracking-wide">Il Kit</Link>
                <Link href="/#caratteristiche" className="text-sm text-[#6B5B4A] hover:text-[#1A1A1A] transition-colors duration-300 tracking-wide">Caratteristiche</Link>
                <Link href="/manual" className="text-sm text-[#6B5B4A] hover:text-[#1A1A1A] transition-colors duration-300 tracking-wide">Manuale</Link>
              </nav>
              <div className="flex justify-center">
                <Link href="/" style={logoStyle} className="hover:text-[#8B6E4F] transition-colors duration-300">BAZIMART</Link>
              </div>
              <div className="flex justify-end">
                <LaunchButton className="px-5 py-2.5 bg-[#1A1A1A] text-white text-sm tracking-wide rounded-full hover:bg-[#8B6E4F] transition-all duration-300">
                  Compra su Amazon &rarr;
                </LaunchButton>
              </div>
            </div>
          </div>
        </header>
        <main>{children}</main>
        <Footer />
        <CookieBanner />
        <GoogleAnalytics />
        <MicrosoftClarity />
      </body>
    </html>
  )
}
