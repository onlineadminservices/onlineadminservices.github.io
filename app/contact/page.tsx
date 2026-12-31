import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'BAZIMART | Contatto e supporto',
  description: 'Contatta BAZIMART per supporto sul kit di protezione per piano a induzione e sul manuale d’uso.',
  alternates: { canonical: '/contact' },
  openGraph: { url: 'https://bazimart.com/contact/' },
};

export default function ContactPage() {
  return (
    <div className="container mx-auto px-6 py-16 max-w-2xl">
      <h1 className="text-3xl font-light tracking-wide text-[#1A1A1A] mb-2">Contatto</h1>
      <p className="text-sm text-[#6B5B4A] mb-10">Siamo qui per aiutarti.</p>
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-base font-semibold text-[#1A1A1A] mb-4">Informazioni di contatto</h2>
          <div className="space-y-4 text-sm text-[#5A4A3A]">
            <div>
              <p className="font-medium text-[#1A1A1A]">Email</p>
              <a href="mailto:info@bazimart.com" className="hover:text-[#1A1A1A] underline-offset-2 hover:underline">info@bazimart.com</a>
            </div>
            <div>
              <p className="font-medium text-[#1A1A1A]">Telefono</p>
              <a href="tel:+393200403597" className="hover:text-[#1A1A1A] underline-offset-2 hover:underline">+39 320 040 3597</a>
            </div>
            <div>
              <p className="font-medium text-[#1A1A1A]">Indirizzo fiscale</p>
              <p>Via dell&apos;Indipendenza 20 Int. 5</p>
              <p>40121 Bologna (BO), Italia</p>
            </div>
            <div>
              <p className="font-medium text-[#1A1A1A]">Marca</p>
              <p>BAZIMART</p>
              <p className="text-xs text-[#6B5B4A] mt-1">Partita IVA: IT 04234991208</p>
            </div>
          </div>
        </div>
        <div>
          <h2 className="text-base font-semibold text-[#1A1A1A] mb-4">Scrivici</h2>
          <p className="text-sm text-[#5A4A3A] mb-4">
            Per domande sul prodotto, sul manuale o su altre questioni, scrivici direttamente via email.
            Ti risponderemo il prima possibile.
          </p>
          <a href="mailto:info@bazimart.com?subject=Domanda%20BAZIMART" className="inline-block bg-[#1A1A1A] text-white text-sm px-6 py-3 rounded-full hover:bg-[#8B6E4F] transition focus:outline-none focus:ring-2 focus:ring-[#8B6E4F]">
            Invia email
          </a>
          <div className="mt-8 pt-6 border-t border-[#E8DDD0]">
            <p className="text-xs text-[#6B5B4A] leading-relaxed">
              Per questioni relative a ordini e spedizioni su Amazon.it, contatta il servizio clienti Amazon,
              che gestisce direttamente quelle operazioni.
            </p>
            <p className="text-xs text-[#6B5B4A] leading-relaxed mt-3">
              Manuale d’uso: <a href="/manual" className="underline underline-offset-2 hover:text-[#1A1A1A]">bazimart.com/manual</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
