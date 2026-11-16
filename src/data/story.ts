import type { Lang } from './site';

// The home page story: hero, the climb, the statement, the three places customers search, the close.
// The climb is an ILLUSTRATION (generic names, made-up counts) and is labelled as one on the page.

export type Seg = string | { chip: 'search' | 'phone' | 'pin'; text?: string } | { mark: string };

export const climbRanks = [7, 5, 3, 2, 1];
export const climbCounts = [4, 9, 15, 22, 31];

export const story = {
  sq: {
    hero: {
      a: 'Më lart në Google.',
      b: 'Më shumë klientë.',
      sub: 'Agjenci SEO lokale në Kosovë',
      lede: 'E ngjitim biznesin tuaj në Google Maps, në kërkimin e Google dhe në përgjigjet e AI-së: aty ku klientët zgjedhin kë të thërrasin.',
      check: 'Kontroll falas',
      or: 'ose telefononi',
    },
    climb: {
      h2: 'Si ngjitet një biznes në Google',
      query: 'dentist në Prishtinë',
      you: 'Biznesi juaj',
      others: ['Klinika A', 'Klinika B', 'Klinika C', 'Klinika D', 'Klinika E', 'Klinika F'],
      meta: 'Stomatologji · Prishtinë',
      open: 'Hapur',
      counter: 'Klientë nga kërkimi këtë muaj',
      illus: 'Ilustrim',
      step: 'Hapi',
      of: 'nga',
      start: { title: 'Sot: i shtati', text: 'Klientët thërrasin ata që i shohin të parët. Në vendin e shtatë, pak njerëz arrijnë deri te ju.' },
      steps: [
        { title: 'Profili në Google Maps', text: 'Kategoritë, shërbimet, orari dhe fotot, të plota dhe të sakta. Google e kupton çka bëni dhe ku.' },
        { title: 'Një faqe që përgjigjet', text: 'Një faqe e shpejtë për çdo shërbim, që i përgjigjet saktë pyetjes që shkruan klienti.' },
        { title: 'Vlerësime të vërteta', text: 'Një mënyrë e thjeshtë që klientët e kënaqur t’ju lënë vlerësim në Google, çdo javë.' },
        { title: 'I njëjti emër kudo', text: 'Emri, adresa dhe telefoni njësoj në Google, Bing, Apple Maps dhe drejtori. Kështu ju gjen edhe AI-ja.' },
      ],
      queries: [
        { q: 'dentist në Prishtinë', meta: 'Stomatologji · Prishtinë', name: 'Klinika' },
        { q: 'patundshmëri Prishtinë', meta: 'Patundshmëri · Prishtinë', name: 'Agjencia' },
        { q: 'kontabilist në Prizren', meta: 'Kontabilitet · Prizren', name: 'Zyra' },
        { q: 'rent a car Prishtinë', meta: 'Makina me qira · Prishtinë', name: 'Rent a Car' },
        { q: 'restorant në Pejë', meta: 'Restorant · Pejë', name: 'Restoranti' },
        { q: 'berber në Ferizaj', meta: 'Berber · Ferizaj', name: 'Berberi' },
      ],
      vis: {
        fold: 'Ekrani i telefonit', below: 'Poshtë ekranit',
        checks: ['Kategoria e saktë', 'Shërbimet', 'Orari dhe festat', 'Fotot e vërteta', 'Përshkrimi'],
        page: { url: 'biznesijuaj.com/sherbimi', h: 'Shërbimi në qytetin tuaj', rows: ['Çmimi', 'Sa zgjat', 'Pyetje të shpeshta'], cta: 'Shkruani në WhatsApp' },
        qr: 'Na vlerësoni në Google Maps', qrNote: 'Kartela në tavolinë, linku në WhatsApp',
        places: ['Google', 'Bing', 'Apple Maps', 'Facebook'], same: 'Biznesi juaj · +383 44 …',
      },
      serp: { tab: 'Kërkim me Google', tabs: ['Të gjitha', 'Harta', 'Imazhe', 'Lajme'], none: 'Pa vlerësime', incomplete: 'Profil i paplotë', rating: '4,9', reviews: '37', site: 'Faqja', route: 'Drejtimet' },
      note: 'Ilustrim me emra dhe numra shembull. Renditja varet nga konkurrenca dhe nga koha, dhe askush nuk mund ta garantojë vendin e parë. Ne punojmë për t’ju afruar sa më shumë.',
    },
    statement: [
      'Kur dikush shkruan', { chip: 'search', text: 'dentist në Prishtinë' }, ', Google i tregon disa emra. Klienti',
      { chip: 'phone' }, 'thërret njërin prej tyre. Puna jonë është që ai emër të jetë', { mark: 'i juaji.' },
    ] as Seg[],
    channels: {
      h2: 'Tri vende ku klientët ju kërkojnë.',
      intro: 'Njerëzit kërkojnë në hartë, në Google dhe tani edhe duke pyetur AI-në. Ne punojmë në të trija, njëkohësisht.',
      items: [
        { id: 'maps', service: 'local', title: 'Google Maps', text: 'Kur kërkojnë «afër meje». Profili, vlerësimet dhe fotot vendosin nëse ju thërrasin juve apo tjetrin.' },
        { id: 'search', service: 'technical', title: 'Kërkimi në Google', text: 'Kur kërkojnë shërbimin me emrin e qytetit. Faqja juaj duhet të hapet shpejt në telefon dhe të përgjigjet saktë.' },
        { id: 'ai', service: 'ai', title: 'Përgjigjet e AI-së', text: 'ChatGPT, Gemini dhe Google AI Overviews japin një përgjigje me pak emra. Ne kujdesemi që emri juaj të jetë mes tyre, me fakte të sakta.' },
      ],
      ui: {
        name: 'Biznesi juaj', status: 'Hapur · mbyllet në 18:00', call: 'Thirr', route: 'Drejtimi', web: 'Faqja',
        url: 'biznesijuaj.com › sherbimet', title: 'Dentist në Prishtinë: termine sot', desc: 'Çmimet e publikuara, adresa, orari dhe termine online. Hapur nga e hëna në të shtunë.',
        q: 'Ku ka dentist në Prishtinë me termine sot?', a1: 'Një opsion i qartë është ', a2: ': hapur sot deri në 18:00, me çmime të publikuara në faqen e vet.', src: 'biznesijuaj.com', url2: 'klinikaa.com › kontakt', title2: 'Klinika A, Prishtinë: kontakti', desc2: 'Adresa dhe telefoni. Na vizitoni nga e hëna në të premte.',
      },
      more: 'Më shumë',
    },
    services: { h2: 'Shërbimet tona', intro: 'Pesë shërbime me çmim të qartë: katër janë pjesë e planeve mujore, një është faqja e internetit, që paguhet një herë.', from: 'nga', month: 'në muaj', once: 'një herë', more: 'Më shumë', all: 'Të gjitha shërbimet' },
    pricing: { h2: 'Çmimet e planeve mujore', intro: 'Çka paguani çdo muaj dhe çka bëjmë ne për ju në Google Maps, Google dhe AI. Minimumi 3 muaj, pastaj muaj pas muaji.', choose: 'Pyetni për këtë plan', rec: 'Rekomandimi ynë', month: 'në muaj', quote: 'Me ofertë', all: 'Të gjitha detajet e çmimeve' },
    calc: { h2: 'Sa klientë shkojnë sot te konkurrentët?', intro: 'Çdo ditë dikush afër jush kërkon atë që ofroni. Vendosni numrat tuaj dhe shihni sa vlen ajo që po shkon te tjetri.' },
    blog: { h2: 'Nga blogu', intro: 'Udhëzime praktike për Google Maps, kërkimin dhe AI-në, të shkruara për biznese në Kosovë.', all: 'Të gjithë artikujt', min: 'min lexim' },
    close: {
      h2: 'Le të shohim ku jeni sot.',
      text: 'Na shkruani emrin e biznesit dhe qytetin. Ju tregojmë ku dilni në Google dhe çka ju mungon. Falas.',
      also: 'Ose kërkoni kontrollin me formular',
    },
  },
  en: {
    hero: {
      a: 'Higher on Google.',
      b: 'More customers.',
      sub: 'Local SEO agency in Kosovo',
      lede: 'We move your business up on Google Maps, in Google Search and in AI answers: where customers decide who to call.',
      check: 'Free check',
      or: 'or call',
    },
    climb: {
      h2: 'How a business climbs on Google',
      query: 'dentist in Prishtina',
      you: 'Your business',
      others: ['Clinic A', 'Clinic B', 'Clinic C', 'Clinic D', 'Clinic E', 'Clinic F'],
      meta: 'Dentist · Prishtina',
      open: 'Open',
      counter: 'Customers from search this month',
      illus: 'Illustration',
      step: 'Step',
      of: 'of',
      start: { title: 'Today: seventh', text: 'Customers call the names they see first. In seventh place, few people ever reach you.' },
      steps: [
        { title: 'Your Google Maps profile', text: 'Categories, services, hours and photos, complete and accurate. Google understands what you do and where.' },
        { title: 'A page that answers', text: 'A fast page for every service, answering exactly the question the customer types.' },
        { title: 'Real reviews', text: 'A simple way for happy customers to leave you a Google review, every week.' },
        { title: 'The same name everywhere', text: 'Name, address and phone identical on Google, Bing, Apple Maps and directories. That is how AI finds you too.' },
      ],
      queries: [
        { q: 'dentist in Prishtina', meta: 'Dentist · Prishtina', name: 'Clinic' },
        { q: 'real estate Prishtina', meta: 'Real estate · Prishtina', name: 'Agency' },
        { q: 'accountant in Prizren', meta: 'Accountant · Prizren', name: 'Office' },
        { q: 'car rental Prishtina', meta: 'Car rental · Prishtina', name: 'Rent a Car' },
        { q: 'restaurant in Peja', meta: 'Restaurant · Peja', name: 'Restaurant' },
        { q: 'barber in Ferizaj', meta: 'Barber · Ferizaj', name: 'Barber' },
      ],
      vis: {
        fold: 'One phone screen', below: 'Below the screen',
        checks: ['The right category', 'Services', 'Hours and holidays', 'Real photos', 'Description'],
        page: { url: 'yourbusiness.com/service', h: 'Your service in your city', rows: ['Price', 'How long it takes', 'Common questions'], cta: 'Message on WhatsApp' },
        qr: 'Review us on Google Maps', qrNote: 'A card on the table, the link on WhatsApp',
        places: ['Google', 'Bing', 'Apple Maps', 'Facebook'], same: 'Your business · +383 44 …',
      },
      serp: { tab: 'Google Search', tabs: ['All', 'Maps', 'Images', 'News'], none: 'No reviews', incomplete: 'Incomplete profile', rating: '4.9', reviews: '37', site: 'Website', route: 'Directions' },
      note: 'Illustration with example names and numbers. Rankings depend on competition and time, and nobody can guarantee first place. We work to bring you as close as possible.',
    },
    statement: [
      'When someone types', { chip: 'search', text: 'dentist in Prishtina' }, ', Google shows a few names. The customer',
      { chip: 'phone' }, 'calls one of them. Our job is to make that name', { mark: 'yours.' },
    ] as Seg[],
    channels: {
      h2: 'Three places customers look for you.',
      intro: 'People search on the map, on Google and now by asking AI. We work on all three at once.',
      items: [
        { id: 'maps', service: 'local', title: 'Google Maps', text: 'When they search “near me”. Your profile, reviews and photos decide whether they call you or someone else.' },
        { id: 'search', service: 'technical', title: 'Google Search', text: 'When they search the service plus the city. Your site has to open fast on a phone and answer precisely.' },
        { id: 'ai', service: 'ai', title: 'AI answers', text: 'ChatGPT, Gemini and Google AI Overviews give one answer with a few names. We make sure yours is among them, with accurate facts.' },
      ],
      ui: {
        name: 'Your business', status: 'Open · closes 18:00', call: 'Call', route: 'Directions', web: 'Website',
        url: 'yourbusiness.com › services', title: 'Dentist in Prishtina: appointments today', desc: 'Published prices, address, opening hours and online booking. Open Monday to Saturday.',
        q: 'Which dentist in Prishtina has appointments today?', a1: 'A clear option is ', a2: ': open today until 18:00, with prices published on its website.', src: 'yourbusiness.com', url2: 'clinica.com › contact', title2: 'Clinic A, Prishtina: contact', desc2: 'Address and phone. Visit us Monday to Friday.',
      },
      more: 'More',
    },
    services: { h2: 'Our services', intro: 'Five services with clear prices: four are part of the monthly plans, one is a website, paid once.', from: 'from', month: 'per month', once: 'one-time', more: 'More', all: 'All services' },
    pricing: { h2: 'Monthly plan prices', intro: 'What you pay each month and what we do for you on Google Maps, Google and AI. Minimum 3 months, then month to month.', choose: 'Ask about this plan', rec: 'Our recommendation', month: 'per month', quote: 'On quote', all: 'All pricing details' },
    calc: { h2: 'How many customers go to competitors today?', intro: 'Every day someone near you searches for what you offer. Enter your own numbers and see what the business going elsewhere is worth.' },
    blog: { h2: 'From the blog', intro: 'Practical guides to Google Maps, search and AI, written for businesses in Kosovo.', all: 'All articles', min: 'min read' },
    close: {
      h2: 'Let’s see where you stand today.',
      text: 'Send us your business name and city. We show you where you appear on Google and what is missing. Free.',
      also: 'Or request the check with a form',
    },
  },
  de: {
    hero: {
      a: 'Höher bei Google.',
      b: 'Mehr Kunden.',
      sub: 'Agentur für lokales SEO im Kosovo',
      lede: 'Wir bringen Ihr Unternehmen bei Google Maps, in der Google-Suche und in KI-Antworten nach oben: dorthin, wo Kunden entscheiden, wen sie anrufen.',
      check: 'Kostenloser Check',
      or: 'oder anrufen',
    },
    climb: {
      h2: 'Wie ein Unternehmen bei Google aufsteigt',
      query: 'Zahnarzt Prishtina',
      you: 'Ihr Unternehmen',
      others: ['Praxis A', 'Praxis B', 'Praxis C', 'Praxis D', 'Praxis E', 'Praxis F'],
      meta: 'Zahnarzt · Prishtina',
      open: 'Geöffnet',
      counter: 'Kunden aus der Suche diesen Monat',
      illus: 'Illustration',
      step: 'Schritt',
      of: 'von',
      start: { title: 'Heute: Platz sieben', text: 'Kunden rufen die Namen an, die sie zuerst sehen. Auf Platz sieben kommen nur wenige bis zu Ihnen.' },
      steps: [
        { title: 'Ihr Google-Maps-Profil', text: 'Kategorien, Leistungen, Öffnungszeiten und Fotos, vollständig und korrekt. Google versteht, was Sie tun und wo.' },
        { title: 'Eine Seite, die antwortet', text: 'Eine schnelle Seite pro Leistung, die genau die Frage beantwortet, die der Kunde eintippt.' },
        { title: 'Echte Bewertungen', text: 'Ein einfacher Weg, damit zufriedene Kunden Ihnen jede Woche eine Google-Bewertung hinterlassen.' },
        { title: 'Überall derselbe Name', text: 'Name, Adresse und Telefon identisch bei Google, Bing, Apple Maps und in Verzeichnissen. So findet Sie auch die KI.' },
      ],
      queries: [
        { q: 'Zahnarzt Prishtina', meta: 'Zahnarzt · Prishtina', name: 'Praxis' },
        { q: 'Makler Prishtina', meta: 'Immobilien · Prishtina', name: 'Makler' },
        { q: 'Steuerberater Prizren', meta: 'Steuerberatung · Prizren', name: 'Kanzlei' },
        { q: 'Autovermietung Prishtina', meta: 'Autovermietung · Prishtina', name: 'Vermietung' },
        { q: 'Restaurant Peja', meta: 'Restaurant · Peja', name: 'Restaurant' },
        { q: 'Friseur Ferizaj', meta: 'Friseur · Ferizaj', name: 'Salon' },
      ],
      vis: {
        fold: 'Ein Handybildschirm', below: 'Unter dem Bildschirm',
        checks: ['Die richtige Kategorie', 'Leistungen', 'Öffnungszeiten und Feiertage', 'Echte Fotos', 'Beschreibung'],
        page: { url: 'ihrunternehmen.com/leistung', h: 'Ihre Leistung in Ihrem Ort', rows: ['Preis', 'Wie lange es dauert', 'Häufige Fragen'], cta: 'Per WhatsApp schreiben' },
        qr: 'Bewerten Sie uns auf Google Maps', qrNote: 'Karte auf dem Tisch, Link per WhatsApp',
        places: ['Google', 'Bing', 'Apple Maps', 'Facebook'], same: 'Ihr Unternehmen · +383 44 …',
      },
      serp: { tab: 'Google Suche', tabs: ['Alle', 'Maps', 'Bilder', 'News'], none: 'Keine Rezensionen', incomplete: 'Profil unvollständig', rating: '4,9', reviews: '37', site: 'Website', route: 'Route' },
      note: 'Illustration mit Beispielnamen und -zahlen. Rankings hängen von Wettbewerb und Zeit ab, und niemand kann Platz eins garantieren. Wir arbeiten daran, Sie so nah wie möglich heranzubringen.',
    },
    statement: [
      'Wenn jemand', { chip: 'search', text: 'Zahnarzt Prishtina' }, 'eintippt, zeigt Google ein paar Namen. Der Kunde',
      { chip: 'phone' }, 'ruft einen davon an. Unsere Arbeit ist, dass es', { mark: 'Ihrer ist.' },
    ] as Seg[],
    channels: {
      h2: 'Drei Orte, an denen Kunden Sie suchen.',
      intro: 'Menschen suchen auf der Karte, bei Google und inzwischen auch, indem sie eine KI fragen. Wir arbeiten an allen dreien zugleich.',
      items: [
        { id: 'maps', service: 'local', title: 'Google Maps', text: 'Wenn sie „in der Nähe“ suchen. Profil, Bewertungen und Fotos entscheiden, ob sie Sie anrufen oder jemand anderen.' },
        { id: 'search', service: 'technical', title: 'Google-Suche', text: 'Wenn sie die Leistung mit dem Ortsnamen suchen. Ihre Website muss auf dem Handy schnell laden und genau antworten.' },
        { id: 'ai', service: 'ai', title: 'KI-Antworten', text: 'ChatGPT, Gemini und Google AI Overviews geben eine Antwort mit wenigen Namen. Wir sorgen dafür, dass Ihrer dabei ist, mit korrekten Fakten.' },
      ],
      ui: {
        name: 'Ihr Unternehmen', status: 'Geöffnet · schließt 18:00', call: 'Anrufen', route: 'Route', web: 'Website',
        url: 'ihrunternehmen.com › leistungen', title: 'Zahnarzt in Prishtina: Termine heute', desc: 'Veröffentlichte Preise, Adresse, Öffnungszeiten und Online-Termine. Montag bis Samstag geöffnet.',
        q: 'Welcher Zahnarzt in Prishtina hat heute Termine?', a1: 'Eine klare Option ist ', a2: ': heute bis 18:00 geöffnet, mit Preisen auf der eigenen Website.', src: 'ihrunternehmen.com', url2: 'praxisa.com › kontakt', title2: 'Praxis A, Prishtina: Kontakt', desc2: 'Adresse und Telefon. Montag bis Freitag geöffnet.',
      },
      more: 'Mehr',
    },
    services: { h2: 'Unsere Leistungen', intro: 'Fünf Leistungen mit klaren Preisen: vier gehören zu den Monatsplänen, eine ist die Website, einmalig bezahlt.', from: 'ab', month: 'pro Monat', once: 'einmalig', more: 'Mehr', all: 'Alle Leistungen' },
    pricing: { h2: 'Preise der Monatspläne', intro: 'Was Sie monatlich zahlen und was wir für Sie bei Google Maps, Google und KI tun. Mindestens 3 Monate, danach monatlich.', choose: 'Zu diesem Plan anfragen', rec: 'Unsere Empfehlung', month: 'pro Monat', quote: 'Auf Anfrage', all: 'Alle Preisdetails' },
    calc: { h2: 'Wie viele Kunden gehen heute zur Konkurrenz?', intro: 'Jeden Tag sucht jemand in Ihrer Nähe nach dem, was Sie anbieten. Geben Sie Ihre eigenen Zahlen ein und sehen Sie, was das wert ist.' },
    blog: { h2: 'Aus dem Blog', intro: 'Praktische Anleitungen zu Google Maps, Suche und KI, geschrieben für Unternehmen im Kosovo.', all: 'Alle Artikel', min: 'Min. Lesezeit' },
    close: {
      h2: 'Schauen wir, wo Sie heute stehen.',
      text: 'Schicken Sie uns den Namen Ihres Unternehmens und den Ort. Wir zeigen Ihnen, wo Sie bei Google erscheinen und was fehlt. Kostenlos.',
      also: 'Oder den Check per Formular anfragen',
    },
  },
} satisfies Record<Lang, unknown>;

export type Story = (typeof story)['sq'];
