import type { Lang } from './site';

type L<T = string> = Record<Lang, T>;
export type QA = { q: string; a: string; source?: string };

export type Service = {
  id: 'local' | 'technical' | 'ai' | 'reviews' | 'websites';
  slug: L;
  name: L;
  short: L; // one line for lists
  title: L; // <title>, max ~60 chars
  description: L; // meta description, max ~155 chars
  h1: L;
  answer: L; // 40–60 word direct answer at the top of the page
  answerSource?: string; // source id backing the answer
  includes: L<string[]>;
  forWhom: L;
  timeline: L;
  price: { from: number; plan: 'baza' | 'rritja' | 'kudo' | null; oneTime?: boolean };
  faq: L<QA[]>;
  updated: string;
};

export const services: Service[] = [
  {
    id: 'local',
    slug: { sq: 'seo-lokal', en: 'local-seo', de: 'lokales-seo' },
    name: { sq: 'SEO lokal dhe Google Business Profile', en: 'Local SEO and Google Business Profile', de: 'Lokales SEO und Google-Unternehmensprofil' },
    short: {
      sq: 'Profili juaj në Google Maps, i plotë, i saktë dhe aktiv çdo muaj.',
      en: 'Your Google Maps profile: complete, accurate and active every month.',
      de: 'Ihr Profil auf Google Maps: vollständig, korrekt und jeden Monat aktiv.',
    },
    title: {
      sq: 'SEO lokal dhe Google Business Profile në Kosovë',
      en: 'Local SEO and Google Business Profile in Kosovo',
      de: 'Lokales SEO und Google-Unternehmensprofil im Kosovo',
    },
    description: {
      sq: 'Bëjmë që biznesi juaj të dalë në Google Maps kur dikush afër jush kërkon atë që ofroni. Optimizim i Google Business Profile, nga 300 € në muaj.',
      en: 'We get your business onto Google Maps when people nearby search for what you offer. Google Business Profile optimisation in Kosovo, from €300 a month.',
      de: 'Damit Kunden in der Nähe Ihr Unternehmen auf Google Maps finden. Optimierung des Google-Unternehmensprofils im Kosovo, ab 300 € im Monat.',
    },
    h1: {
      sq: 'SEO lokal dhe Google Business Profile në Kosovë',
      en: 'Local SEO and Google Business Profile in Kosovo',
      de: 'Lokales SEO und Google-Unternehmensprofil im Kosovo',
    },
    answer: {
      sq: 'SEO lokal është puna që e nxjerr biznesin tuaj në Google Maps dhe në kërkimet «afër meje», kur dikush në zonën tuaj kërkon atë që ofroni. Ne rregullojmë profilin tuaj në Google Business Profile, e lidhim me faqen tuaj, e mbajmë aktiv çdo muaj dhe ju tregojmë me pamje ekrani çka ndryshoi.',
      en: 'Local SEO is the work that puts your business on Google Maps and in “near me” searches when someone in your area looks for what you offer. We fix your Google Business Profile, connect it to your website, keep it active every month and show you with screenshots what changed.',
      de: 'Lokales SEO sorgt dafür, dass Ihr Unternehmen auf Google Maps und bei Suchen wie „in meiner Nähe“ erscheint, wenn jemand in Ihrer Gegend nach Ihrem Angebot sucht. Wir optimieren Ihr Google-Unternehmensprofil, verbinden es mit Ihrer Website, halten es jeden Monat aktiv und zeigen Ihnen mit Screenshots, was sich verändert hat.',
    },
    includes: {
      sq: [
        'Kontroll i profilit: kategoria kryesore dhe ato dytësore, shërbimet, përshkrimi, orari, fotot',
        'Emri, adresa ose zona e shërbimit dhe telefoni, njësoj kudo',
        'Postime mujore dhe foto të reja në profil',
        'Faqja juaj: titull dhe tekst me shërbimin dhe qytetin, schema LocalBusiness',
        'Raport mujor me pamje ekrani nga kërkimet në telefon',
      ],
      en: [
        'Profile review: primary and secondary categories, services, description, hours, photos',
        'Name, address or service area and phone made identical everywhere',
        'Monthly posts and new photos on your profile',
        'Your website: title and copy naming the service and city, LocalBusiness schema',
        'Monthly report with screenshots from searches on a phone',
      ],
      de: [
        'Profilprüfung: Haupt- und Zusatzkategorien, Leistungen, Beschreibung, Öffnungszeiten, Fotos',
        'Name, Adresse oder Einzugsgebiet und Telefonnummer überall gleich',
        'Monatliche Beiträge und neue Fotos im Profil',
        'Ihre Website: Titel und Text mit Leistung und Stadt, LocalBusiness-Schema',
        'Monatlicher Bericht mit Screenshots von Suchen auf dem Handy',
      ],
    },
    forWhom: {
      sq: 'Për çdo biznes që klientët e kërkojnë në hartë: klinika dentare, mjekë, avokatë, noterë, restorante, dyqane, auto-shkolla, servise. Me lokal ose që shkon te klientët.',
      en: 'For any business customers look for on a map: dental clinics, doctors, lawyers, notaries, restaurants, shops, driving schools, repair services. With a storefront or visiting customers.',
      de: 'Für jedes Unternehmen, das Kunden auf der Karte suchen: Zahnarztpraxen, Ärzte, Anwälte, Notare, Restaurants, Geschäfte, Fahrschulen, Werkstätten. Mit Ladenlokal oder beim Kunden vor Ort.',
    },
    timeline: {
      sq: 'Java e parë: kontrolli dhe rregullimet bazë. Muaji i parë: profili i plotë dhe raporti i parë. Pastaj, punë çdo muaj. Sa shpejt lëviz renditja varet nga konkurrenca afër jush, prandaj minimumi është 3 muaj.',
      en: 'Week one: the review and the basic fixes. Month one: a complete profile and the first report. Then, work every month. How fast rankings move depends on the competition near you, which is why the minimum is 3 months.',
      de: 'Erste Woche: Prüfung und grundlegende Korrekturen. Erster Monat: vollständiges Profil und erster Bericht. Danach Arbeit jeden Monat. Wie schnell sich das Ranking bewegt, hängt vom Wettbewerb in Ihrer Nähe ab, deshalb beträgt die Mindestlaufzeit 3 Monate.',
    },
    price: { from: 300, plan: 'baza' },
    faq: {
      sq: [
        { q: 'A garantoni vendin e parë në Google Maps?', a: 'Jo. Askush nuk mund ta garantojë me ndershmëri: sipas Google-it, rezultatet lokale varen kryesisht nga përputhja me kërkimin, largësia dhe popullariteti, e largësinë e klientit nga ju s’e kontrollon askush. Ne garantojmë punën: çka bëjmë, kur e bëjmë dhe raportin me pamje ekrani çdo muaj.', source: 'googleLocalRanking' },
        { q: 'A më duhet faqe interneti për të dalë në Google Maps?', a: 'Jo domosdoshmërisht, por ndihmon, sepse Google merr informacion për biznesin tuaj edhe nga faqja juaj dhe nga faqet që lidhen me ju. Nëse nuk keni faqe, mund ta ndërtojmë.' },
        { q: 'Çka nëse nuk kam profil fare në Google?', a: 'E krijojmë dhe ju ndihmojmë me verifikimin nga Google. Kjo ka një pagesë të vetme prej 150 €.' },
        { q: 'Punoni edhe me biznese jashtë Prishtinës?', a: 'Po, në gjithë Kosovën dhe me biznese të diasporës në Gjermani, Zvicër dhe Austri. Punojmë në shqip, anglisht dhe gjermanisht.' },
      ],
      en: [
        { q: 'Do you guarantee first place on Google Maps?', a: 'No. Nobody can honestly guarantee it: according to Google, local results depend mainly on relevance, distance and popularity, and nobody controls how far a customer is from you. We guarantee the work: what we do, when we do it, and a report with screenshots every month.', source: 'googleLocalRanking' },
        { q: 'Do I need a website to appear on Google Maps?', a: 'Not necessarily, but it helps, because Google also learns about your business from your website and from the sites that link to you. If you do not have one, we can build it.' },
        { q: 'What if I have no Google profile at all?', a: 'We create it and help you through Google’s verification. That is a one-time fee of €150.' },
        { q: 'Do you work with businesses outside Prishtina?', a: 'Yes, across Kosovo and with diaspora businesses in Germany, Switzerland and Austria. We work in Albanian, English and German.' },
      ],
      de: [
        { q: 'Garantieren Sie Platz eins auf Google Maps?', a: 'Nein. Das kann niemand ehrlich garantieren: Laut Google hängen lokale Ergebnisse vor allem von Relevanz, Entfernung und Beliebtheit ab, und niemand kontrolliert, wie weit ein Kunde von Ihnen entfernt ist. Wir garantieren die Arbeit: was wir tun, wann wir es tun und jeden Monat einen Bericht mit Screenshots.', source: 'googleLocalRanking' },
        { q: 'Brauche ich eine Website, um auf Google Maps zu erscheinen?', a: 'Nicht unbedingt, aber sie hilft, weil Google auch über Ihre Website und über Seiten, die auf Sie verlinken, etwas über Ihr Unternehmen erfährt. Wenn Sie keine haben, können wir sie bauen.' },
        { q: 'Was, wenn ich noch gar kein Google-Profil habe?', a: 'Wir legen es an und begleiten Sie bei der Verifizierung durch Google. Dafür fällt einmalig eine Gebühr von 150 € an.' },
        { q: 'Arbeiten Sie auch mit Unternehmen außerhalb von Prishtina?', a: 'Ja, im ganzen Kosovo und mit Unternehmen der Diaspora in Deutschland, der Schweiz und Österreich. Wir arbeiten auf Albanisch, Englisch und Deutsch.' },
      ],
    },
    updated: '2026-11-02',
  },
  {
    id: 'technical',
    slug: { sq: 'seo-teknik', en: 'technical-seo', de: 'technisches-seo' },
    name: { sq: 'SEO teknik, on-page dhe off-page', en: 'Technical, on-page and off-page SEO', de: 'Technisches SEO, On-Page und Off-Page' },
    short: {
      sq: 'Faqja juaj e shpejtë në telefon dhe e qartë për Google, plus lidhje lokale.',
      en: 'Your site fast on a phone and clear to Google, plus local links.',
      de: 'Ihre Website schnell auf dem Handy und klar für Google, dazu lokale Links.',
    },
    title: {
      sq: 'SEO teknik, on-page dhe off-page në Kosovë',
      en: 'Technical, on-page and off-page SEO in Kosovo',
      de: 'Technisches SEO, On-Page und Off-Page im Kosovo',
    },
    description: {
      sq: 'Rregullojmë faqen tuaj që Google ta lexojë dhe ta besojë: shpejtësia në telefon, titujt, schema dhe lidhjet lokale. Pjesë e planit Rritja, 600 € në muaj.',
      en: 'We fix your website so Google can read it and trust it: mobile speed, titles, schema and local links. Part of the Growth plan, €600 a month.',
      de: 'Wir machen Ihre Website für Google lesbar und vertrauenswürdig: Ladezeit, Titel, Schema und lokale Links. Teil des Plans Wachstum, 600 € im Monat.',
    },
    h1: {
      sq: 'SEO teknik, on-page dhe off-page për biznese në Kosovë',
      en: 'Technical, on-page and off-page SEO for businesses in Kosovo',
      de: 'Technisches SEO, On-Page und Off-Page für Unternehmen im Kosovo',
    },
    answer: {
      sq: 'SEO teknik dhe on-page do të thotë që faqja juaj hapet shpejt në telefon, Google e kupton çdo faqe dhe çdo shërbim ka faqen e vet me titull të qartë. Off-page do të thotë që faqe të tjera lokale ju përmendin dhe lidhen me ju. Të gjitha përfshihen në planin Rritja.',
      en: 'Technical and on-page SEO means your site opens fast on a phone, Google understands every page, and every service has its own page with a clear title. Off-page means other local websites mention you and link to you. All of it is part of the Growth plan.',
      de: 'Technisches und On-Page-SEO heißt: Ihre Website lädt schnell auf dem Handy, Google versteht jede Seite, und jede Leistung hat eine eigene Seite mit klarem Titel. Off-Page heißt: Andere lokale Websites erwähnen und verlinken Sie. Das alles ist Teil des Plans Wachstum.',
    },
    includes: {
      sq: [
        'Kontroll teknik: shpejtësia në telefon (Core Web Vitals), indeksimi, faqet që mungojnë',
        'Tituj, përshkrime dhe tituj H1 me shërbimin dhe qytetin',
        'Një faqe për çdo shërbim, me përgjigje të shkurtra dhe pyetje të shpeshta',
        'Schema: LocalBusiness, Service, FAQ',
        'Lidhje të brendshme që e çojnë vizitorin te kontakti',
        'Off-page: lidhje dhe përmendje nga partnerë, shoqata dhe media lokale',
      ],
      en: [
        'Technical review: mobile speed (Core Web Vitals), indexing, missing pages',
        'Titles, descriptions and H1 headings that name the service and city',
        'A page for every service, with short answers and frequently asked questions',
        'Schema: LocalBusiness, Service, FAQ',
        'Internal links that lead visitors to your contact',
        'Off-page: links and mentions from partners, associations and local media',
      ],
      de: [
        'Technische Prüfung: Ladezeit auf dem Handy (Core Web Vitals), Indexierung, fehlende Seiten',
        'Titel, Beschreibungen und H1-Überschriften mit Leistung und Stadt',
        'Eine Seite pro Leistung, mit kurzen Antworten und häufigen Fragen',
        'Schema: LocalBusiness, Service, FAQ',
        'Interne Links, die Besucher zu Ihrem Kontakt führen',
        'Off-Page: Links und Erwähnungen von Partnern, Verbänden und lokalen Medien',
      ],
    },
    forWhom: {
      sq: 'Për biznese që kanë faqe interneti dhe duan të dalin në Google për shërbimet e tyre, jo vetëm për emrin. Nëse faqja juaj është e ngadaltë ose e vjetër, fillojmë me kontrollin teknik.',
      en: 'For businesses that have a website and want to show up on Google for their services, not only for their name. If your site is slow or old, we start with the technical review.',
      de: 'Für Unternehmen mit Website, die bei Google für ihre Leistungen gefunden werden wollen, nicht nur für ihren Namen. Ist Ihre Website langsam oder veraltet, beginnen wir mit der technischen Prüfung.',
    },
    timeline: {
      sq: 'Kontrolli teknik në dy javët e para, rregullimet sipas rëndësisë, pastaj përmbajtje dhe lidhje çdo muaj.',
      en: 'The technical review in the first two weeks, fixes in order of importance, then content and links every month.',
      de: 'Technische Prüfung in den ersten zwei Wochen, Korrekturen nach Wichtigkeit, danach jeden Monat Inhalte und Links.',
    },
    price: { from: 600, plan: 'rritja' },
    faq: {
      sq: [
        { q: 'Cili është ndryshimi mes on-page dhe off-page?', a: 'On-page është çdo gjë në faqen tuaj: tekstet, titujt, struktura, shpejtësia. Off-page është çka thonë të tjerët për ju: lidhje dhe përmendje në faqe të tjera.' },
        { q: 'A blini lidhje (backlinks)?', a: 'Jo. Blerja e lidhjeve për renditje është kundër rregullave të Google-it dhe e rrezikon faqen tuaj. Lidhjet i fitojmë nga marrëdhënie të vërteta lokale.', source: 'googleSpamPolicies' },
        { q: 'A duhet ta ndërroj faqen time?', a: 'Jo gjithmonë. Shpesh mjafton ta rregullojmë. Nëse faqja është shumë e ngadaltë ose s’mund të ndryshohet, ju japim ofertë për një të re.' },
      ],
      en: [
        { q: 'What is the difference between on-page and off-page?', a: 'On-page is everything on your own site: copy, titles, structure, speed. Off-page is what others say about you: links and mentions on other websites.' },
        { q: 'Do you buy backlinks?', a: 'No. Buying links for rankings is against Google’s rules and puts your site at risk. We earn links through real local relationships.', source: 'googleSpamPolicies' },
        { q: 'Do I need a new website?', a: 'Not always. Often fixing the current one is enough. If it is very slow or cannot be changed, we will quote you for a new one.' },
      ],
      de: [
        { q: 'Was ist der Unterschied zwischen On-Page und Off-Page?', a: 'On-Page ist alles auf Ihrer eigenen Website: Texte, Titel, Struktur, Ladezeit. Off-Page ist, was andere über Sie sagen: Links und Erwähnungen auf anderen Websites.' },
        { q: 'Kaufen Sie Backlinks?', a: 'Nein. Links für bessere Rankings zu kaufen, verstößt gegen die Regeln von Google und gefährdet Ihre Website. Wir gewinnen Links über echte lokale Beziehungen.', source: 'googleSpamPolicies' },
        { q: 'Brauche ich eine neue Website?', a: 'Nicht immer. Oft reicht es, die bestehende zu verbessern. Ist sie sehr langsam oder nicht anpassbar, machen wir Ihnen ein Angebot für eine neue.' },
      ],
    },
    updated: '2026-11-02',
  },
  {
    id: 'ai',
    slug: { sq: 'seo-per-ai', en: 'ai-search-optimisation', de: 'ki-suche' },
    name: { sq: 'Optimizim për ChatGPT dhe kërkimin me AI', en: 'AI search optimisation', de: 'Optimierung für die KI-Suche' },
    short: {
      sq: 'Që ChatGPT, Gemini dhe Perplexity ta kuptojnë biznesin tuaj dhe ta përmendin.',
      en: 'So ChatGPT, Gemini and Perplexity understand your business and mention it.',
      de: 'Damit ChatGPT, Gemini und Perplexity Ihr Unternehmen verstehen und nennen.',
    },
    title: {
      sq: 'SEO për ChatGPT dhe kërkimin me AI në Kosovë',
      en: 'AI search optimisation for businesses in Kosovo',
      de: 'Optimierung für die KI-Suche im Kosovo',
    },
    description: {
      sq: 'Ndihmojmë ChatGPT, Gemini, Perplexity dhe AI Overviews ta kuptojnë biznesin tuaj dhe ta përmendin. Pjesë e planit Kudo, 1.000 € në muaj.',
      en: 'We help ChatGPT, Gemini, Perplexity and Google AI Overviews understand your business and mention it. Part of the Everywhere plan, €1,000 a month.',
      de: 'Damit ChatGPT, Gemini, Perplexity und Google AI Overviews Ihr Unternehmen verstehen und nennen. Teil des Plans Überall, 1.000 € im Monat.',
    },
    h1: {
      sq: 'Optimizim për ChatGPT dhe kërkimin me AI, për biznese në Kosovë',
      en: 'AI search optimisation for businesses in Kosovo',
      de: 'Optimierung für die KI-Suche, für Unternehmen im Kosovo',
    },
    answer: {
      sq: 'Optimizimi për AI është puna që i ndihmon ChatGPT, Gemini, Perplexity dhe AI Overviews të Google-it ta kuptojnë biznesin tuaj dhe ta përmendin kur dikush pyet. I bëjmë faktet tuaja të qarta dhe të njëjta kudo, shtojmë llms.txt dhe schema dhe shkruajmë përgjigje të shkurtra që AI mund t’i citojë.',
      en: 'AI search optimisation is the work that helps ChatGPT, Gemini, Perplexity and Google’s AI Overviews understand your business and mention it when someone asks. We make your facts clear and identical everywhere, add llms.txt and schema, and write short answers that AI can quote.',
      de: 'Die Optimierung für die KI-Suche hilft ChatGPT, Gemini, Perplexity und Googles AI Overviews, Ihr Unternehmen zu verstehen und zu nennen, wenn jemand fragt. Wir machen Ihre Fakten klar und überall gleich, ergänzen llms.txt und Schema und schreiben kurze Antworten, die KI zitieren kann.',
    },
    includes: {
      sq: [
        'Fakte të njëjta kudo: emri, shërbimet, qyteti, kontakti, çmimet',
        'Faqe me përgjigje të shkurtra, tabela dhe hapa të numëruar, që lexohen lehtë',
        'llms.txt dhe schema e lidhur për gjithë faqen',
        'Lejim i qartë i robotëve të AI-së në robots.txt',
        'Prani aty ku AI lexon: Bing Places, Apple Maps, drejtori dhe media lokale',
        'Test mujor me datë: çka përgjigjen ChatGPT, Gemini dhe Perplexity për shërbimin tuaj',
      ],
      en: [
        'Identical facts everywhere: name, services, city, contact, prices',
        'Pages with short answers, tables and numbered steps that are easy to read',
        'llms.txt and connected schema across the whole site',
        'AI crawlers explicitly allowed in robots.txt',
        'Presence where AI reads: Bing Places, Apple Maps, directories and local media',
        'A dated monthly test: what ChatGPT, Gemini and Perplexity answer about your service',
      ],
      de: [
        'Überall gleiche Fakten: Name, Leistungen, Stadt, Kontakt, Preise',
        'Seiten mit kurzen Antworten, Tabellen und nummerierten Schritten, die sich leicht lesen lassen',
        'llms.txt und verknüpftes Schema auf der ganzen Website',
        'KI-Crawler ausdrücklich in der robots.txt erlaubt',
        'Präsenz dort, wo KI liest: Bing Places, Apple Maps, Verzeichnisse und lokale Medien',
        'Monatlicher Test mit Datum: was ChatGPT, Gemini und Perplexity zu Ihrer Leistung antworten',
      ],
    },
    forWhom: {
      sq: 'Për biznese që i kanë bazat në rregull, profilin dhe faqen, dhe duan të jenë edhe aty ku klientët tani pyesin AI-në.',
      en: 'For businesses whose basics are in place, profile and website, and who want to be where customers now ask AI.',
      de: 'Für Unternehmen, deren Grundlagen stimmen, Profil und Website, und die auch dort sein wollen, wo Kunden heute die KI fragen.',
    },
    timeline: {
      sq: 'Faktet dhe faqja rregullohen në muajin e parë, pastaj përmbajtje dhe test çdo muaj.',
      en: 'Facts and site are fixed in month one, then content and a test every month.',
      de: 'Fakten und Website werden im ersten Monat bereinigt, danach jeden Monat Inhalte und ein Test.',
    },
    price: { from: 1000, plan: 'kudo' },
    faq: {
      sq: [
        { q: 'A mund të garantoni që ChatGPT do të më përmendë?', a: 'Jo. Përgjigjet e AI-së ndryshojnë nga pyetja te pyetja dhe nga personi te personi. Ne i rrisim gjasat duke i bërë faktet tuaja të qarta, të verifikueshme dhe të njëjta kudo, dhe ju tregojmë çdo muaj çka përgjigjet AI-ja.' },
        { q: 'A ka truk të veçantë për AI Overviews të Google-it?', a: 'Jo. Google shkruan se për AI Overviews nuk ka nevojë për optimizim të veçantë: vlejnë bazat e mira të SEO-s. Prandaj ky plan ndërtohet mbi profilin dhe faqen e rregullt.', source: 'googleAiFeatures' },
        { q: 'Çka është llms.txt?', a: 'Një skedar i thjeshtë teksti në faqen tuaj që u përmbledh mjeteve të AI-së kush jeni dhe çka ofroni. Është propozim i hapur, jo standard zyrtar, dhe jo çdo mjet e lexon. E shtojmë sepse kushton pak.', source: 'llmstxt' },
        { q: 'A e keni bërë këtë për veten?', a: 'Po. Kjo faqe ka llms.txt, schema të lidhur dhe një përgjigje të shkurtër në krye të çdo faqeje. Mund t’i shihni vetë te rafunaseo.com/llms.txt.' },
      ],
      en: [
        { q: 'Can you guarantee ChatGPT will mention me?', a: 'No. AI answers change from question to question and from person to person. We raise the odds by making your facts clear, verifiable and identical everywhere, and every month we show you what the AI answers.' },
        { q: 'Is there a special trick for Google’s AI Overviews?', a: 'No. Google writes that AI Overviews need no special optimisation: good SEO basics apply. That is why this plan builds on a solid profile and website.', source: 'googleAiFeatures' },
        { q: 'What is llms.txt?', a: 'A plain text file on your site that summarises for AI tools who you are and what you offer. It is an open proposal, not an official standard, and not every tool reads it. We add it because it costs little.', source: 'llmstxt' },
        { q: 'Have you done this for yourselves?', a: 'Yes. This site has llms.txt, connected schema and a short answer at the top of every page. You can check it at rafunaseo.com/llms.txt.' },
      ],
      de: [
        { q: 'Können Sie garantieren, dass ChatGPT mich nennt?', a: 'Nein. KI-Antworten ändern sich von Frage zu Frage und von Person zu Person. Wir erhöhen die Chancen, indem wir Ihre Fakten klar, überprüfbar und überall gleich machen, und zeigen Ihnen jeden Monat, was die KI antwortet.' },
        { q: 'Gibt es einen speziellen Trick für Googles AI Overviews?', a: 'Nein. Google schreibt, dass AI Overviews keine besondere Optimierung brauchen: Es gelten gute SEO-Grundlagen. Deshalb baut dieser Plan auf einem soliden Profil und einer soliden Website auf.', source: 'googleAiFeatures' },
        { q: 'Was ist llms.txt?', a: 'Eine einfache Textdatei auf Ihrer Website, die KI-Tools zusammenfasst, wer Sie sind und was Sie anbieten. Sie ist ein offener Vorschlag, kein offizieller Standard, und nicht jedes Tool liest sie. Wir ergänzen sie, weil sie wenig kostet.', source: 'llmstxt' },
        { q: 'Haben Sie das für sich selbst gemacht?', a: 'Ja. Diese Website hat eine llms.txt, verknüpftes Schema und oben auf jeder Seite eine kurze Antwort. Sie können es unter rafunaseo.com/llms.txt prüfen.' },
      ],
    },
    updated: '2026-11-02',
  },
  {
    id: 'reviews',
    slug: { sq: 'vleresime-dhe-citime', en: 'reviews-and-citations', de: 'bewertungen-und-eintraege' },
    name: { sq: 'Vlerësime në Google dhe citime lokale', en: 'Google reviews and local citations', de: 'Google-Bewertungen und lokale Einträge' },
    short: {
      sq: 'Më shumë vlerësime të vërteta dhe të njëjtat të dhëna kudo.',
      en: 'More genuine reviews and the same details everywhere.',
      de: 'Mehr echte Bewertungen und überall die gleichen Angaben.',
    },
    title: {
      sq: 'Vlerësime në Google dhe citime lokale në Kosovë',
      en: 'Google reviews and local citations in Kosovo',
      de: 'Google-Bewertungen und lokale Einträge im Kosovo',
    },
    description: {
      sq: 'Një sistem i ndershëm për më shumë vlerësime në Google: kartela QR, mesazhe dhe përgjigje, plus listime të sakta në drejtori. Nga plani Rritja, 600 €.',
      en: 'An honest system for more Google reviews: QR cards, messages and replies, plus accurate listings in directories. From the Growth plan, €600 a month.',
      de: 'Ein ehrliches System für mehr Google-Bewertungen: QR-Karten, Nachrichten und Antworten, dazu korrekte Einträge. Ab Plan Wachstum, 600 € im Monat.',
    },
    h1: {
      sq: 'Vlerësime në Google dhe citime lokale për biznese në Kosovë',
      en: 'Google reviews and local citations for businesses in Kosovo',
      de: 'Google-Bewertungen und lokale Einträge für Unternehmen im Kosovo',
    },
    answer: {
      sq: 'Sipas Google-it, më shumë vlerësime dhe nota pozitive mund ta ndihmojnë renditjen lokale të biznesit. Ne ju japim një mënyrë të thjeshtë për t’u kërkuar vlerësim klientëve tuaj: kartela me kod QR, mesazhe gati për WhatsApp dhe shabllone përgjigjesh në tri gjuhë. Dhe i rregullojmë të dhënat tuaja në drejtori.',
      en: 'According to Google, more reviews and positive ratings can help a business’s local ranking. We give you a simple way to ask your customers for a review: QR cards, ready-made WhatsApp messages and reply templates in three languages. And we correct your details across directories.',
      de: 'Laut Google können mehr Bewertungen und positive Sternebewertungen das lokale Ranking eines Unternehmens verbessern. Wir geben Ihnen einen einfachen Weg, Ihre Kunden um eine Bewertung zu bitten: QR-Karten, fertige WhatsApp-Nachrichten und Antwortvorlagen in drei Sprachen. Und wir korrigieren Ihre Angaben in Verzeichnissen.',
    },
    answerSource: 'googleLocalRanking',
    includes: {
      sq: [
        'Kartela me kod QR që hap direkt formularin e vlerësimit në Google',
        'Mesazhe të shkurtra për WhatsApp dhe SMS, gati për t’ua dërguar klientëve',
        'Shabllone përgjigjesh për vlerësime të mira dhe të këqija, në shqip, anglisht dhe gjermanisht',
        'Listime të sakta në drejtori lokale, Bing Places dhe Apple Maps',
        'Pastrim i të dhënave të vjetra ose të gabuara për biznesin tuaj',
      ],
      en: [
        'QR cards that open the Google review form directly',
        'Short WhatsApp and SMS messages, ready to send to customers',
        'Reply templates for good and bad reviews, in Albanian, English and German',
        'Accurate listings in local directories, Bing Places and Apple Maps',
        'Clean-up of old or wrong details about your business',
      ],
      de: [
        'QR-Karten, die direkt das Bewertungsformular von Google öffnen',
        'Kurze Nachrichten für WhatsApp und SMS, bereit zum Versand an Kunden',
        'Antwortvorlagen für gute und schlechte Bewertungen, auf Albanisch, Englisch und Deutsch',
        'Korrekte Einträge in lokalen Verzeichnissen, bei Bing Places und Apple Maps',
        'Bereinigung alter oder falscher Angaben zu Ihrem Unternehmen',
      ],
    },
    forWhom: {
      sq: 'Për biznese me klientë të kënaqur që rrallë lënë vlerësim, dhe për ata që kanë emër, adresë ose telefon të ndryshëm në vende të ndryshme.',
      en: 'For businesses with happy customers who rarely leave a review, and for those whose name, address or phone differ from place to place.',
      de: 'Für Unternehmen mit zufriedenen Kunden, die selten bewerten, und für alle, deren Name, Adresse oder Telefonnummer je nach Plattform abweichen.',
    },
    timeline: {
      sq: 'Kartelat dhe mesazhet gati në javën e parë. Citimet plotësohen gradualisht gjatë muajit të parë dhe të dytë.',
      en: 'Cards and messages ready in week one. Citations are completed gradually over the first and second month.',
      de: 'Karten und Nachrichten in der ersten Woche fertig. Die Einträge werden im ersten und zweiten Monat nach und nach vervollständigt.',
    },
    price: { from: 600, plan: 'rritja' },
    faq: {
      sq: [
        { q: 'A blini apo shkruani vlerësime?', a: 'Kurrë. Vlerësimet e paguara ose të shpërblyera nuk lejohen nga Google dhe hiqen nga Maps. Ne vetëm e bëjmë më të lehtë që klientët e vërtetë t’ju vlerësojnë.', source: 'googleFakeEngagement' },
        { q: 'A u kërkoni vlerësim vetëm klientëve të kënaqur?', a: 'Jo. Ua kërkojmë të gjithë klientëve njësoj, pa i filtruar më parë dhe pa ofruar zbritje apo dhurata në këmbim.', source: 'googleFakeEngagement' },
        { q: 'Çka janë citimet lokale?', a: 'Përmendje të biznesit tuaj me emër, adresë ose zonë shërbimi dhe telefon në faqe të tjera: drejtori, harta, rrjete. Kur këto janë të njëjta kudo, Google dhe AI e kuptojnë më lehtë që bëhet fjalë për të njëjtin biznes.' },
      ],
      en: [
        { q: 'Do you buy or write reviews?', a: 'Never. Paid or incentivised reviews are not allowed by Google and are removed from Maps. We only make it easier for real customers to review you.', source: 'googleFakeEngagement' },
        { q: 'Do you only ask happy customers for reviews?', a: 'No. We ask all customers the same way, without screening them first and without offering discounts or gifts in return.', source: 'googleFakeEngagement' },
        { q: 'What are local citations?', a: 'Mentions of your business with its name, address or service area and phone on other sites: directories, maps, social networks. When they match everywhere, Google and AI find it easier to tell that it is the same business.' },
      ],
      de: [
        { q: 'Kaufen oder schreiben Sie Bewertungen?', a: 'Nie. Bezahlte oder mit Anreizen erkaufte Bewertungen erlaubt Google nicht, sie werden von Maps entfernt. Wir machen es echten Kunden nur leichter, Sie zu bewerten.', source: 'googleFakeEngagement' },
        { q: 'Bitten Sie nur zufriedene Kunden um Bewertungen?', a: 'Nein. Wir bitten alle Kunden auf die gleiche Weise, ohne vorherige Auswahl und ohne Rabatte oder Geschenke als Gegenleistung.', source: 'googleFakeEngagement' },
        { q: 'Was sind lokale Einträge?', a: 'Erwähnungen Ihres Unternehmens mit Name, Adresse oder Einzugsgebiet und Telefonnummer auf anderen Websites: Verzeichnisse, Karten, soziale Netzwerke. Stimmen sie überall überein, erkennen Google und KI leichter, dass es dasselbe Unternehmen ist.' },
      ],
    },
    updated: '2026-11-02',
  },
  {
    id: 'websites',
    slug: { sq: 'faqe-interneti', en: 'websites', de: 'websites' },
    name: { sq: 'Faqe interneti për biznese lokale', en: 'Websites for local businesses', de: 'Websites für lokale Unternehmen' },
    short: {
      sq: 'Faqe e shpejtë, në deri tri gjuhë, e ndërtuar për Google qysh në ditën e parë.',
      en: 'A fast site in up to three languages, built for Google from day one.',
      de: 'Eine schnelle Website in bis zu drei Sprachen, von Anfang an für Google gebaut.',
    },
    title: {
      sq: 'Web faqe për biznese në Prishtinë dhe Kosovë',
      en: 'Web design and website development in Kosovo',
      de: 'Webdesign im Kosovo: Websites für lokale Unternehmen',
    },
    description: {
      sq: 'Ndërtim web faqesh për biznese në Prishtinë dhe në gjithë Kosovën: të shpejta në telefon, në shqip, anglisht e gjermanisht, gati për Google dhe AI. Nga 500 €, një herë.',
      en: 'Web design and website development for local businesses in Prishtina and across Kosovo: fast on phones, in Albanian, English and German, built for Google and AI. From €500, one-time.',
      de: 'Webdesign für lokale Unternehmen in Prishtina und im ganzen Kosovo: schnell auf dem Handy, auf Albanisch, Englisch und Deutsch, für Google und KI gebaut. Ab 500 €, einmalig.',
    },
    h1: {
      sq: 'Web faqe për biznese lokale në Kosovë',
      en: 'Web design for local businesses in Kosovo',
      de: 'Webdesign für lokale Unternehmen im Kosovo',
    },
    answer: {
      sq: 'Ndërtojmë web faqe (faqe interneti) të shpejta dhe të thjeshta për biznese lokale, të menduara për telefon dhe për Google qysh në ditën e parë: një faqe për çdo shërbim, schema, llms.txt dhe deri në tri gjuhë. Kjo faqe dhe rafunaconsulting.com janë punë jona. Çmimi nga 500 €, një herë.',
      en: 'We build fast, simple websites for local businesses, designed for phones and for Google from day one: a page for every service, schema, llms.txt and up to three languages. This site and rafunaconsulting.com are our work. From €500, one-time.',
      de: 'Wir bauen schnelle, schlichte Websites für lokale Unternehmen, von Anfang an für das Handy und für Google gedacht: eine Seite pro Leistung, Schema, llms.txt und bis zu drei Sprachen. Diese Website und rafunaconsulting.com stammen von uns. Ab 500 €, einmalig.',
    },
    includes: {
      sq: [
        'Dizajn i ndërtuar për telefon, pa shabllone të gatshme',
        'Një faqe për çdo shërbim, me titull dhe tekst për qytetin tuaj',
        'Deri në tri gjuhë, secila me adresën e vet',
        'Schema, sitemap, robots.txt dhe llms.txt',
        'Publikim në domenin tuaj',
      ],
      en: [
        'Design built for phones, no ready-made templates',
        'A page for every service, with a title and copy for your city',
        'Up to three languages, each at its own address',
        'Schema, sitemap, robots.txt and llms.txt',
        'Published on your own domain',
      ],
      de: [
        'Design für das Handy, ohne fertige Vorlagen',
        'Eine Seite pro Leistung, mit Titel und Text für Ihre Stadt',
        'Bis zu drei Sprachen, jede unter eigener Adresse',
        'Schema, Sitemap, robots.txt und llms.txt',
        'Veröffentlichung unter Ihrer eigenen Domain',
      ],
    },
    forWhom: {
      sq: 'Për biznese pa faqe, ose me faqe të vjetër, të ngadaltë ose vetëm në një gjuhë. Nuk është shërbimi ynë kryesor: e bëjmë kur faqja është ajo që ju ndal.',
      en: 'For businesses without a website, or with one that is old, slow or in only one language. It is not our main service: we do it when the website is what holds you back.',
      de: 'Für Unternehmen ohne Website oder mit einer veralteten, langsamen oder nur einsprachigen. Das ist nicht unsere Hauptleistung: Wir bauen sie, wenn die Website es ist, die Sie bremst.',
    },
    timeline: {
      sq: 'Zakonisht 2 deri 4 javë, varësisht nga numri i faqeve dhe i gjuhëve.',
      en: 'Usually 2 to 4 weeks, depending on the number of pages and languages.',
      de: 'In der Regel 2 bis 4 Wochen, je nach Anzahl der Seiten und Sprachen.',
    },
    price: { from: 500, plan: null, oneTime: true },
    faq: {
      sq: [
        { q: 'A më duhet faqe e re për të dalë në Google Maps?', a: 'Jo. Për Maps, profili në Google ka më shumë peshë. Faqja ndihmon kur doni të dilni edhe në kërkimet e zakonshme dhe në përgjigjet e AI-së.' },
        { q: 'Sa gjuhë mund të ketë faqja?', a: 'Deri në tri: shqip, anglisht dhe gjermanisht. Çdo gjuhë ka adresën e vet, që Google t’i tregojë secilit vizitor versionin e duhur.' },
        { q: 'Çka përcakton çmimin?', a: 'Numri i faqeve, i gjuhëve dhe sa tekst duhet të shkruajmë. Ju japim ofertë të saktë pasi të shohim çka ju duhet.' },
      ],
      en: [
        { q: 'Do I need a new website to appear on Google Maps?', a: 'No. For Maps, your Google profile carries more weight. A website helps when you also want to show up in regular search and in AI answers.' },
        { q: 'How many languages can the site have?', a: 'Up to three: Albanian, English and German. Each language has its own address, so Google can show every visitor the right version.' },
        { q: 'What determines the price?', a: 'The number of pages and languages, and how much copy we need to write. We give you an exact quote once we see what you need.' },
      ],
      de: [
        { q: 'Brauche ich eine neue Website, um auf Google Maps zu erscheinen?', a: 'Nein. Für Maps zählt Ihr Google-Profil mehr. Eine Website hilft, wenn Sie auch in der normalen Suche und in KI-Antworten erscheinen wollen.' },
        { q: 'Wie viele Sprachen kann die Website haben?', a: 'Bis zu drei: Albanisch, Englisch und Deutsch. Jede Sprache hat ihre eigene Adresse, damit Google jedem Besucher die richtige Version zeigt.' },
        { q: 'Wovon hängt der Preis ab?', a: 'Von der Anzahl der Seiten und Sprachen und davon, wie viel Text wir schreiben müssen. Sie bekommen ein genaues Angebot, sobald wir wissen, was Sie brauchen.' },
      ],
    },
    updated: '2026-11-29',
  },
];

export const serviceById = (id: Service['id']) => services.find((s) => s.id === id)!;
