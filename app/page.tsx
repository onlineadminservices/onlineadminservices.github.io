import HeroSection from '@/components/HeroSection';
import LaunchButton from '@/components/LaunchButton';

const AMAZON_URL = 'https://www.amazon.it/dp/B0H9HVDK5V';

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://bazimart.com/#organization',
      name: 'BAZIMART',
      url: 'https://bazimart.com/',
      email: 'info@bazimart.com',
      sameAs: ['https://www.instagram.com/bazimart.shop/', 'https://www.facebook.com/profile.php?id=61587153493951'],
    },
    {
      '@type': 'Product',
      '@id': 'https://bazimart.com/#product',
      name: 'Bazimart Protezione Piano Induzione 9 Pezzi | Tappetini Antiscivolo e Sottopentola Silicone | Presine Silicone da Cucina',
      description:
        'Sistema da 9 pezzi per piani a induzione: 5 tappetini in silicone rinforzato con fibra di vetro, 2 presine in silicone, 2 sottopentola a nido d’ape e manuale pratico in italiano incluso.',
      brand: { '@type': 'Brand', name: 'BAZIMART' },
      sku: 'BZM-IND9-V1',
      mpn: 'BZM-IND-9P-01',
      material: 'Silicone rinforzato con fibra di vetro',
      color: 'Nero',
      image: [
        'https://bazimart.com/images/listing-slot-01.jpg',
        'https://bazimart.com/images/listing-slot-02.jpg',
        'https://bazimart.com/images/listing-slot-03.jpg',
        'https://bazimart.com/images/listing-slot-04.jpg',
        'https://bazimart.com/images/listing-slot-05.jpg',
        'https://bazimart.com/images/listing-slot-06.jpg',
        'https://bazimart.com/images/listing-slot-07.jpg',
        'https://bazimart.com/images/listing-slot-08.jpg',
      ],
      url: AMAZON_URL,
      offers: {
        '@type': 'Offer',
        url: AMAZON_URL,
        priceCurrency: 'EUR',
        price: '21.90',
        availability: 'https://schema.org/PreOrder',
        availabilityStarts: '2027-01-15',
        seller: { '@type': 'Organization', name: 'BAZIMART' },
      },
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://bazimart.com/#faq',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Che cosa contiene il kit BAZIMART da 9 pezzi?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Il kit contiene 2 tappetini rotondi Ø22 cm, 1 tappetino rotondo Ø24 cm, 1 tappetino rotondo Ø26 cm, 1 tappetino rettangolare 25 × 35 cm, 1 sottopentola rotondo Ø18 cm, 1 sottopentola quadrato 18,5 × 18,5 cm, 2 presine in silicone e il manuale pratico in italiano.',
          },
        },
        {
          '@type': 'Question',
          name: 'Su quali piani cottura si usa il kit?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Il kit è pensato esclusivamente per piani a induzione. Per le avvertenze complete consulta il manuale d’uso BAZIMART.',
          },
        },
        {
          '@type': 'Question',
          name: 'Qual è la resistenza termica dichiarata?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Resistenza dichiarata fino a 260°C, secondo le specifiche del materiale.',
          },
        },
        {
          '@type': 'Question',
          name: 'Come si puliscono i pezzi del kit?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Lavabile in lavastoviglie. Lasciare raffreddare prima della pulizia ed evitare prodotti abrasivi.',
          },
        },
      ],
    },
  ],
};

const kitPieces = [
  { label: '5 tappetini in silicone rinforzato con fibra di vetro', detail: '2 rotondi Ø22 cm · 1 rotondo Ø24 cm · 1 rotondo Ø26 cm · 1 rettangolare 25 × 35 cm · spessore nominale 0,7 mm' },
  { label: '2 sottopentola a nido d’ape', detail: '1 rotondo Ø18 cm · 1 quadrato 18,5 × 18,5 cm' },
  { label: '2 presine in silicone', detail: 'Per spostare pentole e pirofile calde, dalla cucina alla tavola' },
  { label: 'Manuale pratico in italiano', detail: 'Istruzioni d’uso e manutenzione incluse nella confezione e disponibili online' },
];

const features = [
  {
    img: '/images/listing-slot-04.jpg',
    alt: 'Padella su tappetino BAZIMART durante la cottura a induzione — calore sotto controllo, fino a 260°C secondo le specifiche del materiale',
    tag: '01 — Il calore',
    title: 'Calore sotto controllo',
    desc: 'Resistenza dichiarata fino a 260°C, secondo le specifiche del materiale. Un set pensato per l’uso quotidiano, con dettagli scelti con cura.',
  },
  {
    img: '/images/listing-slot-05.jpg',
    alt: 'Mano che mescola in padella su tappetino antiscivolo BAZIMART — controllo in ogni gesto',
    tag: '02 — Il controllo',
    title: 'Controllo in ogni gesto',
    desc: 'La superficie antiscivolo favorisce stabilità mentre mescoli, giri o cucini con una mano.',
  },
  {
    img: '/images/listing-slot-07.jpg',
    alt: 'Presine BAZIMART che portano una pirofila calda dal piano cottura alla tavola apparecchiata',
    tag: '03 — La tavola',
    title: 'Dalla cucina alla tavola',
    desc: 'Presine e sottopentola ti accompagnano oltre la cottura, fino all’impiattamento e al servizio.',
  },
];

const gallery = [
  { img: '/images/listing-slot-01.jpg', alt: 'Kit BAZIMART completo: 5 tappetini, 2 presine e 2 sottopentola neri su fondo bianco', label: 'Il sistema completo' },
  { img: '/images/listing-slot-02.jpg', alt: 'Contenuto della confezione BAZIMART con tappetini, sottopentola, presine, scatola e manuale in italiano', label: 'Nella confezione' },
  { img: '/images/listing-slot-03.jpg', alt: 'Confronto: piano a induzione senza protezione e con tappetini BAZIMART', label: 'Senza — Con BAZIMART' },
  { img: '/images/listing-slot-06.jpg', alt: 'Pentola su tappetino BAZIMART in una cucina quotidiana — ogni giorno, in cucina', label: 'Ogni giorno, in cucina' },
  { img: '/images/listing-slot-08.jpg', alt: 'Dettaglio della presina in silicone e della texture a nido d’ape del sottopentola BAZIMART', label: 'Dettagli che si sentono' },
];

const faqs = [
  {
    q: 'Che cosa contiene il kit da 9 pezzi?',
    a: '2 tappetini rotondi Ø22 cm, 1 tappetino rotondo Ø24 cm, 1 tappetino rotondo Ø26 cm, 1 tappetino rettangolare 25 × 35 cm, 1 sottopentola rotondo Ø18 cm, 1 sottopentola quadrato 18,5 × 18,5 cm, 2 presine in silicone e il manuale pratico in italiano.',
  },
  {
    q: 'Su quali piani cottura si usa?',
    a: 'Esclusivamente su piani a induzione. I tappetini aiutano a ridurre il contatto diretto tra pentole e piano cottura, contribuendo a limitare i segni dell’uso quotidiano. Per le avvertenze complete consulta il manuale.',
  },
  {
    q: 'Qual è la resistenza termica dichiarata?',
    a: 'Resistenza dichiarata fino a 260°C, secondo le specifiche del materiale.',
  },
  {
    q: 'Come si pulisce?',
    a: 'Lavabile in lavastoviglie. Lasciare raffreddare prima della pulizia ed evitare prodotti abrasivi.',
  },
  {
    q: 'Dove trovo il manuale?',
    a: 'Il manuale pratico in italiano è incluso nella confezione ed è consultabile online in più lingue dalla pagina Manuale di questo sito.',
  },
];

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HeroSection />

      <section id="kit" className="py-16 md:py-24 lg:py-28 bg-[#F8F4EE]">
        <div className="container mx-auto px-5 md:px-6">
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 lg:gap-20 items-center">
            <div className="order-2 md:order-1 relative">
              <img
                src="/images/listing-slot-02.jpg"
                alt="Contenuto della confezione BAZIMART: 5 tappetini per piano a induzione, sottopentola rotondo e quadrato, 2 presine, scatola e manuale in italiano"
                width={1600}
                height={1600}
                loading="lazy"
                className="w-full rounded-xl"
                style={{ border: '1px solid #E8DDD0', background: '#F0E8DE' }}
              />
            </div>
            <div className="order-1 md:order-2">
              <div className="flex items-center gap-3 mb-6 md:mb-8">
                <span className="block w-6 md:w-8 h-px bg-[#8B6E4F]"></span>
                <span className="text-[#8B6E4F] text-xs tracking-[0.38em] uppercase font-medium">Il sistema · 9 pezzi</span>
              </div>
              <h2 className="font-light text-[#1A1A1A] mb-5 md:mb-6 leading-tight" style={{ fontSize: 'clamp(1.8rem, 5vw, 2.6rem)', letterSpacing: '-0.01em' }}>
                Il piano resta protagonista.
              </h2>
              <p className="text-[#6B5B4A] text-base md:text-lg mb-8 md:mb-10 leading-relaxed font-light">
                I tappetini aiutano a ridurre il contatto diretto tra pentole e piano cottura,
                contribuendo a limitare i segni dell’uso quotidiano. Nove pezzi progettati per
                lavorare insieme, dalla protezione del piano all’impiattamento.
              </p>
              <ul className="space-y-0 mb-10 md:mb-12">
                {kitPieces.map((item, i) => (
                  <li key={item.label} className="flex items-start gap-4 md:gap-5 py-4 md:py-5 border-b border-[#EAE0D4] first:border-t">
                    <span className="flex-shrink-0 text-xs font-medium tracking-widest mt-0.5" style={{ color: '#8B6E4F', minWidth: '1.5rem' }}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div>
                      <p className="text-[#1A1A1A] font-medium text-sm tracking-wide">{item.label}</p>
                      <p className="text-[#6B5B4A] text-sm font-light mt-0.5">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <LaunchButton className="inline-flex items-center gap-3 px-7 py-4 bg-[#1A1A1A] text-white font-medium tracking-wide rounded-full hover:bg-[#8B6E4F] transition-all duration-300 text-sm hover:-translate-y-0.5 w-full sm:w-auto justify-center sm:justify-start focus:outline-none focus:ring-2 focus:ring-[#8B6E4F]">
                Compra su Amazon &rarr;
              </LaunchButton>
              <p className="text-[#6B5B4A] text-xs mt-3">Il lancio su Amazon.it è previsto dal 15 gennaio 2027.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="caratteristiche" className="py-16 md:py-24 lg:py-28 bg-[#1A1A1A]">
        <div className="container mx-auto px-5 md:px-6">
          <div className="text-center mb-12 md:mb-20">
            <div className="flex items-center justify-center gap-4 mb-5">
              <span className="block w-8 md:w-10 h-px bg-[#C8A878]"></span>
              <span className="text-[#C8A878] text-xs tracking-[0.38em] uppercase font-medium">Ogni momento</span>
              <span className="block w-8 md:w-10 h-px bg-[#C8A878]"></span>
            </div>
            <h2 className="font-light text-white" style={{ fontSize: 'clamp(1.6rem, 4vw, 2.6rem)', letterSpacing: '-0.01em', lineHeight: 1.25 }}>
              Ogni momento della cucina<br />ha la sua risposta.
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-10">
            {features.map((feat) => (
              <article key={feat.tag} className="group">
                <div className="rounded-2xl overflow-hidden mb-5 md:mb-6 bg-[#252525]" style={{ aspectRatio: '1/1' }}>
                  <img src={feat.img} alt={feat.alt} width={1254} height={1254} loading="lazy" className="w-full h-full object-cover object-center opacity-90 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-700" />
                </div>
                <p className="text-[#C8A878] text-xs tracking-[0.3em] uppercase mb-2">{feat.tag}</p>
                <h3 className="text-white font-light text-xl mb-2">{feat.title}</h3>
                <p className="text-[#C9BBA6] text-sm leading-relaxed font-light">{feat.desc}</p>
              </article>
            ))}
          </div>
          <p className="text-[#A8937C] text-xs text-center mt-10">* Resistenza dichiarata fino a 260°C, secondo le specifiche del materiale. Utilizzare esclusivamente su piani a induzione.</p>
        </div>
      </section>

      <section aria-label="Galleria del kit BAZIMART" className="py-16 md:py-24 lg:py-28 bg-[#F8F4EE]">
        <div className="container mx-auto px-5 md:px-6">
          <div className="text-center mb-10 md:mb-14">
            <div className="flex items-center justify-center gap-4 mb-4">
              <span className="block w-8 md:w-10 h-px bg-[#C8B8A0]"></span>
              <span className="text-[#6B5B4A] text-xs tracking-[0.38em] uppercase font-medium">In uso</span>
              <span className="block w-8 md:w-10 h-px bg-[#C8B8A0]"></span>
            </div>
            <h2 className="font-light text-[#1A1A1A]" style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', letterSpacing: '0.02em' }}>
              Il sistema in cucina, ogni giorno.
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2 md:gap-3">
            {gallery.map((item) => (
              <figure key={item.img} className="relative rounded-lg md:rounded-xl overflow-hidden bg-[#E8DDD0] group" style={{ aspectRatio: '4/3' }}>
                <img src={item.img} alt={item.alt} width={1254} height={1254} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <figcaption className="absolute bottom-0 inset-x-0 bg-[#1A1A1A]/75 text-white text-[11px] tracking-wide px-3 py-2">{item.label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="uso-e-cura" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-5 md:px-6 max-w-4xl">
          <h2 className="font-light text-[#1A1A1A] text-3xl mb-6">Uso e cura</h2>
          <div className="grid md:grid-cols-2 gap-8 text-[#5A4A3A] leading-relaxed font-light">
            <div>
              <h3 className="text-[#1A1A1A] font-medium mb-2">In cottura</h3>
              <p>Posiziona il tappetino della misura adatta sulla zona a induzione e appoggia la pentola sopra il tappetino. Utilizzare esclusivamente su piani a induzione e seguire le avvertenze del manuale.</p>
            </div>
            <div>
              <h3 className="text-[#1A1A1A] font-medium mb-2">Pulizia</h3>
              <p>Lavabile in lavastoviglie. Lasciare raffreddare prima della pulizia ed evitare prodotti abrasivi.</p>
            </div>
          </div>
          <p className="mt-8">
            <a href="/manual" className="inline-flex items-center gap-2 px-6 py-3 border border-[#1A1A1A] text-[#1A1A1A] text-sm tracking-wide rounded-full hover:bg-[#1A1A1A] hover:text-white transition focus:outline-none focus:ring-2 focus:ring-[#8B6E4F]">
              Consulta il manuale d’uso &rarr;
            </a>
          </p>
        </div>
      </section>

      <section id="faq" className="py-16 md:py-24 bg-[#F8F4EE]">
        <div className="container mx-auto px-5 md:px-6 max-w-4xl">
          <h2 className="font-light text-[#1A1A1A] text-3xl mb-8">Domande frequenti</h2>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details key={faq.q} className="bg-white border border-[#E8DDD0] rounded-2xl px-6 py-5">
                <summary className="cursor-pointer text-[#1A1A1A] font-medium focus:outline-none focus:ring-2 focus:ring-[#8B6E4F] rounded">{faq.q}</summary>
                <p className="text-[#5A4A3A] font-light leading-relaxed mt-3">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 lg:py-28 bg-[#1E1208]">
        <div className="container mx-auto px-5 md:px-6 text-center">
          <div className="flex items-center justify-center gap-4 mb-5 md:mb-6">
            <span className="block w-8 md:w-10 h-px bg-[#C8A878]"></span>
            <span className="text-[#C8A878] text-xs tracking-[0.38em] uppercase font-medium">La scelta</span>
            <span className="block w-8 md:w-10 h-px bg-[#C8A878]"></span>
          </div>
          <p className="text-[#C8A878] text-sm tracking-[0.15em] uppercase font-light mb-4 md:mb-5">Un sistema, non un accessorio.</p>
          <h2 className="font-light text-white mb-4 md:mb-5" style={{ fontSize: 'clamp(1.9rem, 7vw, 3.5rem)', letterSpacing: '-0.01em' }}>
            Kit BAZIMART — 9 pezzi
          </h2>
          <p className="text-[#C9BBA6] text-sm mb-10 md:mb-12 font-light tracking-wide">
            Manuale pratico in italiano incluso · Lavabile in lavastoviglie · Lancio previsto dal 15 gennaio 2027
          </p>
          <LaunchButton className="inline-flex items-center justify-center gap-3 px-8 md:px-10 py-4 md:py-5 bg-white text-[#1A1A1A] font-medium tracking-wide rounded-full hover:bg-[#F8F4EE] transition-all duration-300 text-sm md:text-base shadow-2xl hover:-translate-y-1 w-full sm:w-auto focus:outline-none focus:ring-2 focus:ring-[#C8A878]">
            Compra su Amazon &rarr;
          </LaunchButton>
        </div>
      </section>
    </>
  );
}
