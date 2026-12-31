import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'BAZIMART | Note legali',
  description: 'Note legali del sito informativo BAZIMART.',
  alternates: { canonical: '/legal' },
  openGraph: { url: 'https://bazimart.com/legal/' },
};

export default function LegalPage() {
  return (
    <div className="container mx-auto px-6 py-16 max-w-3xl">
      <h1 className="text-3xl font-light tracking-wide text-gray-900 mb-2">Note legali</h1>
      <p className="text-sm text-gray-400 mb-10">Ultimo aggiornamento: dicembre 2026</p>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-gray-800 mb-3">1. Identificazione del titolare</h2>
        <p className="text-gray-600 text-sm leading-relaxed mb-4">
          Ai sensi della normativa italiana sui servizi della società dell’informazione e del Regolamento generale
          sulla protezione dei dati (UE) 2016/679, si riportano i dati del titolare di questo sito web:
        </p>
        <table className="w-full text-sm text-gray-600 border-collapse">
          <tbody>
            <tr className="border-b border-gray-100">
              <td className="py-2 pr-6 font-medium text-gray-700 w-48">Titular</td>
              <td className="py-2">Fernando Martin Apicella</td>
            </tr>
            <tr className="border-b border-gray-100">
              <td className="py-2 pr-6 font-medium text-gray-700">Forma giuridica</td>
              <td className="py-2">Impresa individuale</td>
            </tr>
            <tr className="border-b border-gray-100">
              <td className="py-2 pr-6 font-medium text-gray-700">Marchio commerciale</td>
              <td className="py-2">BAZIMART</td>
            </tr>
            <tr className="border-b border-gray-100">
              <td className="py-2 pr-6 font-medium text-gray-700">Partita IVA (VAT UE)</td>
              <td className="py-2">IT 04234991208</td>
            </tr>
            <tr className="border-b border-gray-100">
              <td className="py-2 pr-6 font-medium text-gray-700">Numero EORI</td>
              <td className="py-2">IT04234991208</td>
            </tr>
            <tr className="border-b border-gray-100">
              <td className="py-2 pr-6 font-medium text-gray-700">Domicilio fiscale</td>
              <td className="py-2">Via dell&apos;Indipendenza 20 Int. 5, 40121 Bologna (BO), Italia</td>
            </tr>
            <tr className="border-b border-gray-100">
              <td className="py-2 pr-6 font-medium text-gray-700">Email</td>
              <td className="py-2">
                <a href="mailto:info@bazimart.com" className="text-gray-800 hover:underline">
                  info@bazimart.com
                </a>
              </td>
            </tr>
            <tr>
              <td className="py-2 pr-6 font-medium text-gray-700">Telefono</td>
              <td className="py-2">+39 320 040 3597</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-gray-800 mb-3">2. Oggetto del sito web</h2>
        <p className="text-gray-600 text-sm leading-relaxed">
          bazimart.com è un sito web informativo e di presentazione dei prodotti del marchio BAZIMART. I prodotti
          presentati sono venduti tramite Amazon.it. Le transazioni di acquisto si svolgono esclusivamente su
          Amazon.it, che applica i propri termini e condizioni. BAZIMART non vende direttamente tramite questo sito web.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-gray-800 mb-3">3. Proprietà intellettuale</h2>
        <p className="text-gray-600 text-sm leading-relaxed">
          Tutti i contenuti di questo sito web (testi, immagini, loghi, design e codice sorgente) sono di proprietà
          di Fernando Martin Apicella o dei rispettivi titolari e sono protetti dalla normativa europea e
          internazionale in materia di proprietà intellettuale e industriale. È vietata la riproduzione totale o
          parziale senza autorizzazione espressa e scritta.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-gray-800 mb-3">4. Esclusione di responsabilità</h2>
        <p className="text-gray-600 text-sm leading-relaxed">
          BAZIMART non è responsabile dei danni derivanti dall’utilizzo dei collegamenti esterni presenti sul sito,
          né della disponibilità o dei contenuti dei siti di terzi. Le informazioni pubblicate hanno carattere
          generale e possono essere soggette a modifiche senza preavviso.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-gray-800 mb-3">5. Legge applicabile</h2>
        <p className="text-gray-600 text-sm leading-relaxed">
          Le presenti note legali sono disciplinate dalla legge italiana e dell’Unione Europea. Per qualsiasi
          controversia derivante dall’utilizzo di questo sito web sono competenti i tribunali di Bologna (Italia),
          salvo che la normativa a tutela dei consumatori applicabile preveda un foro diverso.
        </p>
      </section>
    </div>
  );
}
