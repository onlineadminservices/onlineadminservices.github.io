import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'BAZIMART | Informativa sulla privacy',
  description: 'Informativa sulla privacy e sui cookie del sito BAZIMART.',
  alternates: { canonical: '/privacy' },
  openGraph: { url: 'https://bazimart.com/privacy/' },
};

export default function PrivacyPage() {
  return (
    <div className="container mx-auto px-6 py-16 max-w-3xl">
      <h1 className="text-3xl font-light tracking-wide text-gray-900 mb-2">Informativa sulla privacy</h1>
      <p className="text-sm text-gray-400 mb-10">Ultimo aggiornamento: dicembre 2026</p>

      <p className="text-gray-600 text-sm leading-relaxed mb-10">
        Ai sensi del Regolamento (UE) 2016/679 del Parlamento europeo e del Consiglio (GDPR), Fernando
        Martin Apicella, titolare del marchio BAZIMART, ti informa sul trattamento dei tuoi dati personali
        tramite il sito web bazimart.com.
      </p>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-gray-800 mb-3">1. Titolare del trattamento</h2>
        <p className="text-gray-600 text-sm leading-relaxed">
          <strong>Fernando Martin Apicella</strong> — BAZIMART<br />
          Via dell&apos;Indipendenza 20 Int. 5, 40121 Bologna (BO), Italia<br />
          Partita IVA: IT 04234991208<br />
          Email di contatto: <a href="mailto:info@bazimart.com" className="text-gray-800 hover:underline">info@bazimart.com</a>
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-gray-800 mb-3">2. Dati che raccogliamo</h2>
        <p className="text-gray-600 text-sm leading-relaxed mb-3">
          Questo sito web è principalmente informativo. Possiamo raccogliere i seguenti dati:
        </p>
        <ul className="list-disc list-inside text-gray-600 text-sm leading-relaxed space-y-1">
          <li><strong>Dati di navigazione:</strong> indirizzo IP, tipo di browser, pagine visitate, durata della visita. Sono raccolti in forma anonimizzata tramite cookie di analisi.</li>
          <li><strong>Dati di contatto:</strong> nome ed email, se ci scrivi volontariamente.</li>
          <li><strong>Cookie tecniche:</strong> necessarie per il funzionamento di base del sito (ad es. la preferenza sui cookie).</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-gray-800 mb-3">3. Finalità e base giuridica del trattamento</h2>
        <table className="w-full text-sm text-gray-600 border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="py-2 text-left font-semibold text-gray-700 pr-4">Finalità</th>
              <th className="py-2 text-left font-semibold text-gray-700">Base giuridica (GDPR)</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-100">
              <td className="py-2 pr-4">Funzionamento tecnico del sito</td>
              <td className="py-2">Interesse legittimo (art. 6.1.f)</td>
            </tr>
            <tr className="border-b border-gray-100">
              <td className="py-2 pr-4">Analisi statistica delle visite</td>
              <td className="py-2">Consenso (art. 6.1.a)</td>
            </tr>
            <tr>
              <td className="py-2 pr-4">Rispondere alle richieste di contatto</td>
              <td className="py-2">Consenso / interesse legittimo (art. 6.1.a / 6.1.f)</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-gray-800 mb-3">4. Cookies</h2>
        <p className="text-gray-600 text-sm leading-relaxed mb-3">
          Questo sito utilizza cookie. Puoi accettarli o rifiutarli tramite il banner che compare alla prima
          visita. I cookie si classificano in:
        </p>
        <ul className="list-disc list-inside text-gray-600 text-sm leading-relaxed space-y-1">
          <li><strong>Tecnici / necessari:</strong> indispensabili per il funzionamento del sito. Non richiedono consenso.</li>
          <li><strong>Analitici:</strong> ci aiutano a capire come viene usato il sito (ad es. Google Analytics). Si attivano solo con il tuo consenso.</li>
        </ul>
        <p className="text-gray-600 text-sm leading-relaxed mt-3">
          Puoi gestire o eliminare i cookie in qualsiasi momento dalle impostazioni del tuo browser.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-gray-800 mb-3">5. Tempi di conservazione</h2>
        <p className="text-gray-600 text-sm leading-relaxed">
          I dati di contatto sono conservati per il tempo necessario a gestire la richiesta e, se opportuno,
          fino a 2 anni dopo. I dati di analisi anonimizzati sono conservati secondo le impostazioni dello
          strumento di analisi utilizzato (max 26 mesi).
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-gray-800 mb-3">6. I tuoi diritti</h2>
        <p className="text-gray-600 text-sm leading-relaxed mb-3">
          Ai sensi del GDPR hai diritto a:
        </p>
        <ul className="list-disc list-inside text-gray-600 text-sm leading-relaxed space-y-1">
          <li><strong>Accesso</strong> ai tuoi dati personali.</li>
          <li><strong>Rettifica</strong> dei dati inesatti o incompleti.</li>
          <li><strong>Cancellazione</strong> (&quot;diritto all’oblio&quot;).</li>
          <li><strong>Limitazione</strong> del trattamento.</li>
          <li><strong>Portabilità</strong> dei tuoi dati.</li>
          <li><strong>Opposizione</strong> al trattamento basato sull’interesse legittimo.</li>
          <li><strong>Revoca del consenso</strong> in qualsiasi momento, senza effetto retroattivo.</li>
        </ul>
        <p className="text-gray-600 text-sm leading-relaxed mt-3">
          Per esercitare questi diritti, contatta{' '}
          <a href="mailto:info@bazimart.com" className="text-gray-800 hover:underline">info@bazimart.com</a>.
          Hai inoltre diritto a presentare un reclamo al{' '}
          <a href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer" className="text-gray-800 hover:underline">
            Garante per la protezione dei dati personali
          </a>{' '}
          (autorità di controllo italiana).
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-gray-800 mb-3">7. Trasferimenti internazionali</h2>
        <p className="text-gray-600 text-sm leading-relaxed">
          I dati possono essere trattati da fornitori di servizi situati fuori dallo Spazio Economico Europeo
          (ad es. servizi di hosting o di analisi con server negli Stati Uniti). In tali casi ci assicuriamo che
          esistano garanzie adeguate ai sensi del GDPR (clausole contrattuali tipo o altri meccanismi equivalenti).
        </p>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-gray-800 mb-3">8. Aggiornamenti di questa informativa</h2>
        <p className="text-gray-600 text-sm leading-relaxed">
          Questa informativa può essere aggiornata per riflettere modifiche normative o dei nostri servizi. La data
          dell’ultimo aggiornamento è indicata all’inizio di questa pagina.
        </p>
      </section>
    </div>
  );
}
