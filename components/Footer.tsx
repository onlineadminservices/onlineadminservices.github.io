import Link from 'next/link';
import LaunchButton from '@/components/LaunchButton';

export default function Footer() {
  return (
    <footer className="border-t border-[#E8DDD0] py-12 bg-[#F8F4EE]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <p className="text-xs tracking-[0.25em] text-[#1A1A1A] uppercase font-light mb-1">BAZIMART</p>
            <p className="text-[#6B5B4A] text-xs font-light">© {new Date().getFullYear()} BAZIMART. Tutti i diritti riservati.</p>
            <p className="text-[#6B5B4A] text-xs font-light mt-2">
              <a href="mailto:info@bazimart.com" className="hover:text-[#1A1A1A] underline-offset-2 hover:underline">info@bazimart.com</a>
            </p>
          </div>
          <nav aria-label="Collegamenti a piè di pagina" className="flex flex-wrap justify-center gap-x-6 gap-y-3 text-xs text-[#6B5B4A]">
            <Link href="/manual" className="hover:text-[#1A1A1A] transition-colors tracking-wide">Manuale</Link>
            <Link href="/legal" className="hover:text-[#1A1A1A] transition-colors tracking-wide">Note legali</Link>
            <Link href="/privacy" className="hover:text-[#1A1A1A] transition-colors tracking-wide">Privacy</Link>
            <Link href="/contact" className="hover:text-[#1A1A1A] transition-colors tracking-wide">Contatto</Link>
            <a href="https://www.instagram.com/bazimart.shop/" target="_blank" rel="noopener noreferrer" className="hover:text-[#1A1A1A] transition-colors tracking-wide">Instagram</a>
            <a href="https://www.facebook.com/profile.php?id=61587153493951" target="_blank" rel="noopener noreferrer" className="hover:text-[#1A1A1A] transition-colors tracking-wide">Facebook</a>
            <LaunchButton className="hover:text-[#1A1A1A] transition-colors tracking-wide">Amazon.it</LaunchButton>
          </nav>
        </div>
      </div>
    </footer>
  );
}
