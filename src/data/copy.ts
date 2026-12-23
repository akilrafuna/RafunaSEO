import type { Lang } from './site';
import type { QA } from './services';

type L<T = string> = Record<Lang, T>;
export type Meta = { title: string; description: string; h1: string; h1Sub?: string; answer: string };

// Meta and direct answers for every non-service page. Titles stay within ~60 characters before the brand suffix rule
// in the layout (the suffix is only added when it fits).
export const meta: Record<string, L<Meta>> = {
  home: {
    sq: {
      title: 'Rafuna SEO: agjenci SEO lokale në Prishtinë dhe Kosovë',
      description: 'Agjenci SEO lokale në Kosovë. Ju ngjitim më lart në Google Maps, në Google dhe në përgjigjet e AI-së, që t’ju gjejnë më shumë klientë. Nga 300\u00a0€ në muaj.',
      h1: 'Më lart në Google. Më shumë klientë.',
      h1Sub: 'Agjenci SEO lokale në Kosovë',
      answer: 'Rafuna SEO është agjenci SEO lokale në Kosovë. Bëjmë që bizneset lokale t’i gjejnë klientët në Google Maps, në kërkimin e Google-it dhe në përgjigjet e ChatGPT, Gemini dhe Perplexity. Punojmë në shqip, anglisht dhe gjermanisht, me plane mujore nga 300\u00a0€.',
    },
    en: {
      title: 'Rafuna SEO: local SEO company in Prishtina, Kosovo',
      description: 'Local SEO agency in Kosovo. We move you up on Google Maps, Google Search and AI answers so more customers find you. Plans from €300 a month.',
      h1: 'Higher on Google. More customers.',
      h1Sub: 'Local SEO agency in Kosovo',
      answer: 'Rafuna SEO is a local SEO agency in Kosovo. We help local businesses get found on Google Maps, in Google Search and in answers from ChatGPT, Gemini and Perplexity. We work in Albanian, English and German, with monthly plans from €300.',
    },
    de: {
      title: 'Rafuna SEO: Agentur für lokales SEO im Kosovo, Maps und KI',
      description: 'Agentur für lokales SEO im Kosovo. Wir bringen Sie bei Google Maps, in der Google-Suche und in KI-Antworten nach oben, damit mehr Kunden Sie finden. Ab 300\u00a0€.',
      h1: 'Höher bei Google. Mehr Kunden.',
      h1Sub: 'Agentur für lokales SEO im Kosovo',
      answer: 'Rafuna SEO ist eine Agentur für lokales SEO im Kosovo. Wir sorgen dafür, dass lokale Unternehmen auf Google Maps, in der Google-Suche und in Antworten von ChatGPT, Gemini und Perplexity gefunden werden. Wir arbeiten auf Albanisch, Englisch und Deutsch, mit Monatsplänen ab 300\u00a0€.',
    },
  },
  services: {
    sq: {
      title: 'Shërbimet e SEO lokal në Kosovë',
      description: 'SEO lokal dhe Google Business Profile, SEO teknik, optimizim për ChatGPT, vlerësime në Google dhe faqe interneti. Çka përfshin secili dhe çka kushton.',
      h1: 'Shërbimet e SEO lokal në Kosovë',
      answer: 'Ofrojmë pesë shërbime: SEO lokal dhe Google Business Profile, SEO teknik me on-page dhe off-page, optimizim për ChatGPT dhe kërkimin me AI, vlerësime në Google me citime lokale, dhe faqe interneti. Të parat katër janë pjesë e planeve mujore nga 300\u00a0€; faqja paguhet një herë.',
    },
    en: {
      title: 'Local SEO services in Kosovo',
      description: 'Local SEO and Google Business Profile, technical SEO, AI search optimisation, Google reviews and websites. What each one includes and what it costs.',
      h1: 'Local SEO services in Kosovo',
      answer: 'We offer five services: local SEO and Google Business Profile, technical SEO with on-page and off-page work, AI search optimisation for ChatGPT and others, Google reviews with local citations, and websites. The first four are part of monthly plans from €300; a website is a one-time fee.',
    },
    de: {
      title: 'Leistungen für lokales SEO im Kosovo',
      description: 'Lokales SEO und Google-Unternehmensprofil, technisches SEO, Optimierung für die KI-Suche, Google-Bewertungen und Websites. Was jede Leistung umfasst und kostet.',
      h1: 'Leistungen für lokales SEO im Kosovo',
      answer: 'Wir bieten fünf Leistungen: lokales SEO und Google-Unternehmensprofil, technisches SEO mit On-Page und Off-Page, Optimierung für ChatGPT und die KI-Suche, Google-Bewertungen mit lokalen Einträgen sowie Websites. Die ersten vier gehören zu Monatsplänen ab 300\u00a0€, eine Website wird einmalig bezahlt.',
    },
  },
  pricing: {
    sq: {
      title: 'Çmimet e SEO lokal në Kosovë, nga 300\u00a0€ në muaj',
      description: 'Katër plane të qarta: Baza 300\u00a0€, Rritja 600\u00a0€, Kudo 1.000\u00a0€ në muaj dhe Atelier me ofertë. Çka përfshin secili, minimumi dhe pagesat e vetme.',
      h1: 'Çmimet e SEO lokal në Kosovë',
      answer: 'SEO lokal me Rafuna SEO kushton nga 300\u00a0€ deri në 1.000\u00a0€ në muaj, sipas planit: Baza (profili në Google), Rritja (plus faqja, vlerësimet dhe citimet) dhe Kudo (plus optimizimi për AI). Për projekte më të mëdha ka plan Atelier me ofertë. Minimumi është 3 muaj.',
    },
    en: {
      title: 'Local SEO pricing in Kosovo, from €300 a month',
      description: 'Four clear plans: Base €300, Growth €600, Everywhere €1,000 a month and Atelier on quote. What each includes, the minimum term and one-time fees.',
      h1: 'Local SEO pricing in Kosovo',
      answer: 'Local SEO with Rafuna SEO costs from €300 to €1,000 a month, depending on the plan: Base (your Google profile), Growth (plus website, reviews and citations) and Everywhere (plus AI search optimisation). Larger projects get an Atelier plan on quote. The minimum term is 3 months.',
    },
    de: {
      title: 'Preise für lokales SEO im Kosovo, ab 300\u00a0€ im Monat',
      description: 'Vier klare Pläne: Basis 300\u00a0€, Wachstum 600\u00a0€, Überall 1.000\u00a0€ im Monat und Atelier auf Anfrage. Was jeder Plan umfasst, Mindestlaufzeit und Einmalkosten.',
      h1: 'Preise für lokales SEO im Kosovo',
      answer: 'Lokales SEO mit Rafuna SEO kostet je nach Plan 300\u00a0€ bis 1.000\u00a0€ im Monat: Basis (Ihr Google-Profil), Wachstum (dazu Website, Bewertungen und Einträge) und Überall (dazu Optimierung für die KI-Suche). Größere Projekte bekommen einen Atelier-Plan auf Anfrage. Die Mindestlaufzeit beträgt 3 Monate.',
    },
  },
  'case:rafuna-consulting': {
    sq: {
      title: 'Rafuna Consulting: nga 3 thirrje në vit në 2–3 në javë',
      description: 'Zyrë kontabiliteti në Prishtinë: faqe në tri gjuhë, profil i plotë në Google dhe kartelë vlerësimesh. Nga rreth 3 thirrje në vit në 2–3 në javë, sipas zyrës.',
      h1: 'Rafuna Consulting: faqe dhe SEO lokal për një zyrë kontabiliteti në Prishtinë',
      answer: 'Për Rafuna Consulting, zyrë kontabiliteti në Prishtinë që nga viti 2009, ndërtuam faqen në tri gjuhë me schema dhe llms.txt, shkruam udhëzues për afatet tatimore, plotësuam profilin në Google me foto dhe bëmë kartelën për vlerësime në Google Maps. Me planin Kudo (1.000\u00a0€ në muaj), sipas zyrës, thirrjet u rritën nga rreth 3 në vit në 2–3 në javë. E themi hapur: është biznesi i babait të themeluesit tonë dhe klienti ynë i parë.',
    },
    en: {
      title: 'Rafuna Consulting: from 3 calls a year to 2–3 a week',
      description: 'An accounting firm in Prishtina: website in three languages, complete Google profile, review card. From about 3 calls a year to 2–3 a week, as the firm reports.',
      h1: 'Rafuna Consulting: website and local SEO for an accounting firm in Prishtina',
      answer: 'For Rafuna Consulting, an accounting firm in Prishtina since 2009, we built the website in three languages with schema and llms.txt, wrote tax-deadline guides, completed its Google profile with photos and made the Google Maps review card. On the Everywhere plan (€1,000 a month), the firm reports calls went from about 3 a year to 2–3 a week. We say it openly: it is the business of our founder’s father, and our first client.',
    },
    de: {
      title: 'Rafuna Consulting: von 3 Anrufen im Jahr auf 2–3 pro Woche',
      description: 'Steuerbüro in Prishtina: dreisprachige Website, vollständiges Google-Profil und Bewertungskarte. Laut Büro von etwa 3 Anrufen im Jahr auf 2–3 pro Woche.',
      h1: 'Rafuna Consulting: Website und lokales SEO für ein Steuerbüro in Prishtina',
      answer: 'Für Rafuna Consulting, ein Buchhaltungs- und Steuerbüro in Prishtina seit 2009, haben wir die Website in drei Sprachen mit Schema und llms.txt gebaut, Ratgeber zu Steuerfristen geschrieben, das Google-Profil mit Fotos vervollständigt und die Bewertungskarte für Google Maps gestaltet. Mit dem Plan Überall (1.000\u00a0€ im Monat) stiegen die Anrufe laut Büro von etwa 3 im Jahr auf 2–3 pro Woche. Wir sagen es offen: Es ist das Unternehmen des Vaters unseres Gründers und unser erster Kunde.',
    },
  },
  guide: {
    sq: {
      title: 'Si të dalë biznesi juaj në Google Maps dhe ChatGPT (2026)',
      description: 'Udhëzues hap pas hapi për bizneset në Kosovë: profili në Google, kategoritë, vlerësimet, faqja dhe faktet që lexon AI. Me listë kontrolli dhe tabelë.',
      h1: 'Si të dalë biznesi juaj në Google Maps dhe ChatGPT: udhëzues 2026',
      answer: 'Që biznesi juaj të dalë në Google Maps, krijoni dhe verifikoni profilin në Google Business Profile, zgjidhni kategorinë e saktë, plotësoni çdo fushë dhe mblidhni vlerësime të vërteta. Që të dalë në ChatGPT dhe në mjete të tjera të AI-së, mbani të njëjtat fakte kudo: në faqen tuaj, në Bing Places, në Apple Maps dhe në drejtori.',
    },
    en: {
      title: 'How to get your business on Google Maps and ChatGPT (2026)',
      description: 'A step-by-step guide for businesses in Kosovo: Google profile, categories, reviews, website and the facts AI reads. With a checklist and a table.',
      h1: 'How to get your business on Google Maps and ChatGPT: a 2026 guide',
      answer: 'To appear on Google Maps, create and verify your Google Business Profile, choose the right category, complete every field and collect genuine reviews. To appear in ChatGPT and other AI tools, keep the same facts everywhere: on your website, on Bing Places, on Apple Maps and in directories.',
    },
    de: {
      title: 'So erscheint Ihr Unternehmen auf Google Maps und in ChatGPT',
      description: 'Schritt-für-Schritt-Ratgeber für Unternehmen im Kosovo und in der Diaspora: Google-Profil, Kategorien, Bewertungen, Website und die Fakten, die KI liest.',
      h1: 'So erscheint Ihr Unternehmen auf Google Maps und in ChatGPT: Ratgeber 2026',
      answer: 'Damit Sie auf Google Maps erscheinen, erstellen und verifizieren Sie Ihr Google-Unternehmensprofil, wählen die richtige Kategorie, füllen jedes Feld aus und sammeln echte Bewertungen. Damit Sie in ChatGPT und anderen KI-Tools erscheinen, halten Sie überall dieselben Fakten: auf Ihrer Website, bei Bing Places, bei Apple Maps und in Verzeichnissen.',
    },
  },
  about: {
    sq: {
      title: 'Rreth Rafuna SEO: agjenci për SEO lokal në Kosovë',
      description: 'Kush jemi, si punojmë dhe çka nuk bëjmë. Rafuna SEO është agjenci për SEO lokal në Kosovë, e themeluar nga Akil Rafuna.',
      h1: 'Rafuna SEO: agjenci për SEO lokal në Kosovë',
      answer: 'Rafuna SEO është agjenci për SEO lokal në Kosovë, e themeluar nga Akil Rafuna. Ndihmojmë bizneset lokale të dalin në Google Maps, në Google dhe në përgjigjet e AI-së, në shqip, anglisht dhe gjermanisht. Flisni drejtpërdrejt me personin që e bën punën.',
    },
    en: {
      title: 'About Rafuna SEO: a local SEO agency in Kosovo',
      description: 'Who we are, how we work and what we refuse to do. Rafuna SEO is a local SEO agency in Kosovo, founded by Akil Rafuna.',
      h1: 'Rafuna SEO: a local SEO agency in Kosovo',
      answer: 'Rafuna SEO is a local SEO agency in Kosovo, founded by Akil Rafuna. We help local businesses show up on Google Maps, in Google Search and in AI answers, in Albanian, English and German. You talk directly to the person doing the work.',
    },
    de: {
      title: 'Über Rafuna SEO: eine Agentur für lokales SEO im Kosovo',
      description: 'Wer wir sind, wie wir arbeiten und was wir nicht tun. Rafuna SEO ist eine Agentur für lokales SEO im Kosovo, gegründet von Akil Rafuna.',
      h1: 'Rafuna SEO: eine Agentur für lokales SEO im Kosovo',
      answer: 'Rafuna SEO ist eine Agentur für lokales SEO im Kosovo, gegründet von Akil Rafuna. Wir helfen lokalen Unternehmen, auf Google Maps, in der Google-Suche und in KI-Antworten gefunden zu werden, auf Albanisch, Englisch und Deutsch. Sie sprechen direkt mit der Person, die die Arbeit macht.',
    },
  },
  contact: {
    sq: {
      title: 'Kontakt: Rafuna SEO, WhatsApp +383 44 114 055',
      description: 'Na shkruani në WhatsApp ose na telefononi në +383 44 114 055, ose me email në rafunaseo@gmail.com. Punojmë në gjithë Kosovën dhe me diasporën.',
      h1: 'Kontakt me Rafuna SEO',
      answer: 'Mënyra më e shpejtë për të na kontaktuar është WhatsApp në +383 44 114 055. Mund të na telefononi në të njëjtin numër ose të na shkruani në rafunaseo@gmail.com. Punojmë në gjithë Kosovën dhe me biznese të diasporës në Gjermani, Zvicër dhe Austri.',
    },
    en: {
      title: 'Contact Rafuna SEO: WhatsApp +383 44 114 055',
      description: 'Message us on WhatsApp or call +383 44 114 055, or email rafunaseo@gmail.com. We work across Kosovo and with the diaspora.',
      h1: 'Contact Rafuna SEO',
      answer: 'The fastest way to reach us is WhatsApp on +383 44 114 055. You can call the same number or email rafunaseo@gmail.com. We work across Kosovo and with diaspora businesses in Germany, Switzerland and Austria.',
    },
    de: {
      title: 'Kontakt zu Rafuna SEO: WhatsApp +383 44 114 055',
      description: 'Schreiben Sie uns per WhatsApp oder rufen Sie +383 44 114 055 an, oder per E-Mail an rafunaseo@gmail.com. Wir arbeiten im ganzen Kosovo und mit der Diaspora.',
      h1: 'Kontakt zu Rafuna SEO',
      answer: 'Am schnellsten erreichen Sie uns per WhatsApp unter +383 44 114 055. Sie können dieselbe Nummer anrufen oder an rafunaseo@gmail.com schreiben. Wir arbeiten im ganzen Kosovo und mit Unternehmen der Diaspora in Deutschland, der Schweiz und Österreich.',
    },
  },
  check: {
    sq: {
      title: 'Kontroll falas i SEO lokal për biznesin tuaj',
      description: 'Një raport i shkurtër, i përgatitur me dorë: profili juaj në Google Maps krahasuar me konkurrentin më të fortë afër jush dhe një plan në tre hapa.',
      h1: 'Kontroll falas i SEO lokal',
      answer: 'Kontrolli falas është një raport i shkurtër që e përgatisim me dorë: si duket profili juaj në Google Maps krahasuar me konkurrentin më të fortë afër jush, cilat janë mungesat më të rëndësishme dhe një plan në tre hapa. Nuk është rezultat automatik dhe nuk ju detyron për asgjë.',
    },
    en: {
      title: 'Free local SEO check for your business',
      description: 'A short report we prepare by hand: your Google Maps profile next to your strongest competitor nearby, the most important gaps and a three-step plan.',
      h1: 'Free local SEO check',
      answer: 'The free check is a short report we prepare by hand: how your Google Maps profile compares with the strongest competitor near you, the most important gaps, and a three-step plan. It is not an automated score and it commits you to nothing.',
    },
    de: {
      title: 'Kostenloser Local-SEO-Check für Ihr Unternehmen',
      description: 'Ein kurzer, von Hand erstellter Bericht: Ihr Profil auf Google Maps im Vergleich zum stärksten Wettbewerber in Ihrer Nähe und ein Plan in drei Schritten.',
      h1: 'Kostenloser Local-SEO-Check',
      answer: 'Der kostenlose Check ist ein kurzer Bericht, den wir von Hand erstellen: wie Ihr Profil auf Google Maps im Vergleich zum stärksten Wettbewerber in Ihrer Nähe abschneidet, die wichtigsten Lücken und ein Plan in drei Schritten. Kein automatischer Score, keine Verpflichtung.',
    },
  },
  privacy: {
    sq: {
      title: 'Privatësia',
      description: 'Si i trajtojmë të dhënat që na dërgoni: faqja nuk ruan asgjë, nuk përdor cookies dhe nuk ka analitikë. Mesazhet vijnë te ne në WhatsApp ose email.',
      h1: 'Privatësia',
      answer: 'Kjo faqe nuk përdor cookies, nuk ka analitikë dhe nuk ruan të dhënat që shkruani. Kur dërgoni formularin, ai hap WhatsApp ose email-in tuaj me mesazhin gati; të dhënat na vijnë vetëm kur ju e dërgoni mesazhin.',
    },
    en: {
      title: 'Privacy',
      description: 'How we handle what you send us: this site stores nothing, uses no cookies and has no analytics. Messages reach us on WhatsApp or by email.',
      h1: 'Privacy',
      answer: 'This site uses no cookies, has no analytics and does not store what you type. When you submit the form, it opens WhatsApp or your email app with the message ready; your details reach us only when you send that message.',
    },
    de: {
      title: 'Datenschutz',
      description: 'Wie wir mit Ihren Angaben umgehen: Diese Website speichert nichts, nutzt keine Cookies und keine Analyse. Nachrichten erreichen uns per WhatsApp oder E-Mail.',
      h1: 'Datenschutz',
      answer: 'Diese Website verwendet keine Cookies, keine Analyse-Tools und speichert nicht, was Sie eingeben. Wenn Sie das Formular absenden, öffnet sich WhatsApp oder Ihr E-Mail-Programm mit der fertigen Nachricht; Ihre Angaben erreichen uns erst, wenn Sie diese Nachricht senden.',
    },
  },
};

export const homeFaq: L<QA[]> = {
  sq: [
    { q: 'Sa kushton SEO lokal?', a: 'Nga 300\u00a0€ në muaj (Baza) deri në 1.000\u00a0€ (Kudo). Plani që rekomandojmë më shpesh është Rritja, 600\u00a0€ në muaj. Minimumi është 3 muaj.' },
    { q: 'Sa kohë duhet që të shihen rezultate?', a: 'Ndryshimet në profil i bëjmë në javën e parë. Sa shpejt lëviz renditja varet nga konkurrenca afër jush dhe nga gjendja e profilit. Prandaj punojmë me minimum 3 muaj dhe ju dërgojmë raport çdo muaj.' },
    { q: 'A garantoni vendin e parë?', a: 'Jo. Sipas Google-it, rezultatet lokale varen kryesisht nga përputhja me kërkimin, largësia dhe popullariteti, e largësinë s’e kontrollon askush. Ne garantojmë punën dhe raportin, jo vendin.', source: 'googleLocalRanking' },
    { q: 'Çka është kontrolli falas?', a: 'Një raport i shkurtër që e përgatisim me dorë: profili juaj krahasuar me konkurrentin më të fortë afër jush, mungesat më të rëndësishme dhe një plan në tre hapa. Pa detyrim.' },
    { q: 'A punoni me biznese jashtë Prishtinës dhe në diasporë?', a: 'Po. Punojmë në gjithë Kosovën dhe me biznese të diasporës në Gjermani, Zvicër dhe Austri, në shqip, anglisht dhe gjermanisht.' },
    { q: 'Si ta di që kjo funksionon?', a: 'Na gjykoni nga puna që mund ta kontrolloni: kjo faqe, llms.txt dhe schema e saj, dhe faqja e Rafuna Consulting. Rezultate klientësh publikojmë vetëm kur kemi prova me datë.' },
  ],
  en: [
    { q: 'How much does local SEO cost?', a: 'From €300 a month (Base) to €1,000 (Everywhere). The plan we recommend most often is Growth, €600 a month. The minimum term is 3 months.' },
    { q: 'How long until I see results?', a: 'We make the profile changes in week one. How fast rankings move depends on the competition near you and on the state of your profile. That is why we work with a 3-month minimum and send you a report every month.' },
    { q: 'Do you guarantee first place?', a: 'No. According to Google, local results depend mainly on relevance, distance and popularity, and nobody controls distance. We guarantee the work and the report, not the position.', source: 'googleLocalRanking' },
    { q: 'What is the free check?', a: 'A short report we prepare by hand: your profile next to the strongest competitor near you, the most important gaps and a three-step plan. No obligation.' },
    { q: 'Do you work outside Prishtina and with the diaspora?', a: 'Yes. We work across Kosovo and with diaspora businesses in Germany, Switzerland and Austria, in Albanian, English and German.' },
    { q: 'How do I know this works?', a: 'Judge us by work you can check: this site, its llms.txt and schema, and the Rafuna Consulting website. We publish client results only when we have dated proof.' },
  ],
  de: [
    { q: 'Was kostet lokales SEO?', a: 'Von 300\u00a0€ im Monat (Basis) bis 1.000\u00a0€ (Überall). Am häufigsten empfehlen wir Wachstum für 600\u00a0€ im Monat. Die Mindestlaufzeit beträgt 3 Monate.' },
    { q: 'Wann sehe ich Ergebnisse?', a: 'Die Änderungen am Profil machen wir in der ersten Woche. Wie schnell sich das Ranking bewegt, hängt vom Wettbewerb in Ihrer Nähe und vom Zustand Ihres Profils ab. Deshalb arbeiten wir mit 3 Monaten Mindestlaufzeit und schicken Ihnen jeden Monat einen Bericht.' },
    { q: 'Garantieren Sie Platz eins?', a: 'Nein. Laut Google hängen lokale Ergebnisse vor allem von Relevanz, Entfernung und Beliebtheit ab, und die Entfernung kontrolliert niemand. Wir garantieren die Arbeit und den Bericht, nicht die Position.', source: 'googleLocalRanking' },
    { q: 'Was ist der kostenlose Check?', a: 'Ein kurzer, von Hand erstellter Bericht: Ihr Profil im Vergleich zum stärksten Wettbewerber in Ihrer Nähe, die wichtigsten Lücken und ein Plan in drei Schritten. Unverbindlich.' },
    { q: 'Arbeiten Sie außerhalb von Prishtina und mit der Diaspora?', a: 'Ja. Wir arbeiten im ganzen Kosovo und mit Unternehmen der Diaspora in Deutschland, der Schweiz und Österreich, auf Albanisch, Englisch und Deutsch.' },
    { q: 'Woher weiß ich, dass das funktioniert?', a: 'Beurteilen Sie uns nach Arbeit, die Sie prüfen können: diese Website, ihre llms.txt und ihr Schema, und die Website von Rafuna Consulting. Kundenergebnisse veröffentlichen wir nur mit datierten Belegen.' },
  ],
};
