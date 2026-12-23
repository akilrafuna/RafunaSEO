// The home page as one day in the model city: morning, noon, dusk, night, morning again.
// Copy only; prices, plans, results and contact facts come from their own data files.
import type { Lang } from './site';

const sq = {
  hero: {
    a: 'Më lart në Google.', b: 'Më shumë klientë.',
    lede: 'E ngjitim biznesin tuaj në Google Maps, në kërkimin e Google dhe në përgjigjet e AI-së.',
    label: 'Emri i biznesit tuaj', go: 'Kontroll falas',
    hint: 'Hapet WhatsApp me emrin e biznesit. Ju tregojmë ku dilni sot.',
    you: 'Biznesi juaj', demo: ['Klinika juaj', 'Dyqani juaj', 'Restoranti juaj', 'Agjencia juaj', 'Biznesi juaj'],
    ask: 'Përshëndetje Rafuna SEO, dua kontrollin falas për biznesin tim: {n}.',
  },
  film: {
    one: ['Kur dikush kërkon', 'dentist në Prishtinë', 'Google i tregon vetëm disa emra.'],
    two: ['Ne e ngrejmë', 'tuajin.'],
    three: ['Dyqani mbyllet në 20:00.', 'Google jo.'],
  },
  places: {
    h2: 'Tri vende ku klientët ju kërkojnë.',
    maps: { t: 'Google Maps', p: 'Kur kërkojnë «afër meje», shohin vetëm disa emra. Ne punojmë që njëri të jetë i juaji.', jobs: ['Kategoria dhe shërbimet e sakta', 'Orari, fotot dhe lokacioni', 'Të njëjtat të dhëna kudo', 'Postime të reja çdo muaj'], more: 'SEO lokal dhe profili në Google' },
    search: { t: 'Kërkimi në Google', p: 'Kur duan një çmim ose një shërbim, hapin faqen që u përgjigjet. Ne punojmë që ajo të jetë e juaja.', jobs: ['Titull që i përgjigjet pyetjes', 'Faqe që hapet shpejt në telefon', 'Çmime dhe përgjigje në tekst', 'Lidhje nga faqe lokale'], more: 'SEO teknik, on-page dhe off-page' },
    ai: { t: 'Përgjigjet e AI-së', p: 'ChatGPT, Gemini dhe Google japin një përgjigje me pak emra. Ne punojmë që emri juaj të jetë mes tyre.', jobs: ['Të njëjtat fakte kudo ku lexon AI', 'Përgjigje të qarta në faqen tuaj', 'Tekste që AI mund t’i citojë', 'Test me AI çdo muaj'], more: 'Optimizim për ChatGPT dhe AI' },
  },
  floors: {
    h2: 'Si bëhen kërkimet klientë.', // while the tower goes up: what the work does for the visitor, one line per stretch of floors
    lines: [['Ju gjejnë.', 'Profili juaj në Google është i plotë dhe i gjallë.'], ['Ju besojnë.', 'Faqja hapet shpejt dhe vlerësimet flasin për ju.'], ['Ju zgjedhin.', 'Edhe ChatGPT dhe Gemini e dinë kush jeni.'], ['Ju telefonojnë.', 'Për këtë punojmë: më shumë klientë për ju.']],
    deal: 'Tri plane. Secili i plotë më vete.', term: 'Minimumi 3 muaj, pastaj muaj pas muaji.', month: 'në muaj', take: 'Merreni planin {p}', ask: 'Përshëndetje Rafuna SEO, më intereson plani {p}. Biznesi im: {n}.',
    more: 'Disa lokacione ose tri gjuhë? Plani Atelier, me ofertë.', all: 'Të gjitha detajet e çmimeve', where: ['Harta', 'Kërkimi', 'AI'],
    cards: { // win: what the plan brings, who: for whom it is enough, inc: the line over the list. One floor of the tower is one row
      baza: { win: 'Ju gjejnë në Google Maps.', who: 'Mjafton për një biznes me një lokacion: ordinancë, sallon, restorant, servis.', inc: 'Plan i plotë, çdo muaj:', list: [
        ['Profili në Google, i plotë', 'Kategoritë, shërbimet, orari, fotot'],
        ['Postime të reja në profil', 'Që profili të duket i gjallë'],
        ['Të dhënat njësoj kudo', 'Faqja, Instagrami, Facebooku'],
        ['Raport me pamje ekrani', 'Çka bëmë dhe çka ndryshoi'],
        ['WhatsApp i drejtpërdrejtë', 'Na shkruani neve, pa ndërmjetës'],
      ] },
      rritja: { win: 'Ju gjejnë edhe në kërkimin e Google.', who: 'Kur keni konkurrencë të fortë dhe doni që edhe faqja të sjellë klientë.', inc: 'Gjithçka nga Baza, plus:', list: [
        ['Tituj, tekste dhe schema', 'Për çdo shërbim që ofroni'],
        ['Faqe e shpejtë, pa gabime', 'Shpejtësia në telefon dhe indeksimi'],
        ['Lidhje nga faqe lokale', 'Lidhje dhe përmendje për biznesin'],
        ['Vlerësime me kartela QR', 'Kartela dhe mesazhe gati për klientët'],
        ['Bing, Apple Maps, drejtori', 'Listime të sakta kudo'],
      ] },
      kudo: { win: 'Ju gjejnë kudo, edhe në përgjigjet e AI-së.', who: 'Kur doni të dilni në çdo vend ku klientët kërkojnë sot.', inc: 'Gjithçka nga Rritja, plus:', list: [
        ['ChatGPT, Gemini, Perplexity', 'Dhe përgjigjet e AI-së në Google'],
        ['Fakte njësoj kudo ku lexon AI', 'Të qarta, pa kundërthënie'],
        ['Tekste që AI mund t’i citojë', 'Përgjigje të shkurtra në faqen tuaj'],
        ['Test me AI çdo muaj', 'Ju dërgojmë përgjigjet, me datë'],
      ] },
    },
  },
  calc: {
    h2: 'Kalkulatori: sa klientë ju duhen që t’ia vlejë?', lede: 'Shtypni sa fitoni nga një klient i ri. Përgjigjja del vetë.', label: 'Fitimi nga një klient', per: 'klientë në muaj', one: 'klient në muaj',
    sum: ['1 klient e paguan planin {p}.', '{k} klientë e paguajnë planin {p}.', 'Çdo klient më shumë është fitim për ju.'], none: 'Shtypni një shumë për të filluar.', keys: 'Tastet e kalkulatorit', clear: 'Fshi krejt', back: 'Fshi shifrën e fundit',
    go: 'Pyetni cili plan ju përshtatet', ask: 'Përshëndetje Rafuna SEO. Nga një klient fitoj rreth {v} €. Cili plan më përshtatet? Biznesi im: {n}.', note: 'Çmimi i planit ÷ fitimi nga një klient. Është llogari, jo premtim. 50\u00a0€ është vetëm shembull.',
  },
  calls: {
    h2: 'Rafuna Consulting kishte 3 thirrje në vit. Tani ka 2–3 në javë.', was: 'Para', now: 'Tani', wasT: '3 në vit', nowT: '2–3 në javë', unit: 'thirrje në vit', key: 'Një katror është një thirrje',
    months: ['Janar', 'Shkurt', 'Mars', 'Prill', 'Maj', 'Qershor', 'Korrik', 'Gusht', 'Shtator', 'Tetor', 'Nëntor', 'Dhjetor'], alt: 'Kalendari i një viti. Para: 3 thirrje në vit. Tani: 2 deri 3 thirrje në javë, rreth 130 në vit me këtë ritëm.',
    ai: 'Klientët e rinj i thonë zyrës se e gjetën në ChatGPT dhe Gemini.', didH: 'Çka bëmë', did: ['Faqe e re në tri gjuhë', 'Profil i plotë në Google, me foto', 'Kartelë QR për vlerësime', 'Udhëzues për afatet tatimore'],
    who: 'Zyrë kontabiliteti në Prishtinë, klienti ynë i parë. E themi hapur: është biznesi i babait të themeluesit tonë. Numrat i ka dhënë zyra, nëntor 2026. 130 në vit është ritmi i tanishëm; ditët në kalendar janë shembull.', more: 'Shihni krejt punën', shot: 'Faqja e Rafuna Consulting në telefon',
  },
  work: { alt: 'Pamje nga një faqe që kemi ndërtuar ({k})', kinds: { car: 'Rent a car', estate: 'Patundshmëri', build: 'Ndërtim', dental: 'Softuer dentar', shop: 'Dyqan pajisjesh', salon: 'Sallon flokësh', food: 'Ushqim i shpejtë' }, h2: 'Faqe që kemi ndërtuar.', p: 'Demo dhe projekte për biznese në Kosovë. Rrëshqitni anash dhe shikoni.', yours: 'Faqja juaj', from: 'nga {p} €, një herë', more: 'Faqe interneti për biznese', prev: 'Faqja e mëparshme', next: 'Faqja tjetër', region: 'Faqet që kemi ndërtuar' },
  start: {
    h2: 'Tre muajt e parë.',
    steps: [
      ['Para nisjes', 'Kontrolli falas', 'Ju dërgojmë një raport të shkurtër: profili juaj krahasuar me konkurrentin më të fortë afër jush.'],
      ['Java e parë', 'Themelet', 'Rregullojmë profilin në Google: kategoritë, shërbimet, orarin dhe fotot.'],
      ['Muajt 1 deri 3', 'Puna', 'Hap pas hapi: faqja, vlerësimet, lidhjet dhe të dhënat. Çdo muaj merrni raport me pamje ekrani.'],
      ['Pas muajit 3', 'Vendosni ju', 'Vazhdoni muaj pas muaji, sa të doni. Nëse nuk ka kuptim për ju, ndalemi.'],
    ],
  },
  close: { h2: 'Le të shohim ku jeni sot.', p: 'Shkruani emrin e biznesit. Kontrollin e bëjmë me dorë dhe është falas.', or: 'ose telefononi' },
};
type Day = typeof sq;

const en: Day = {
  hero: {
    a: 'Higher on Google.', b: 'More customers.',
    lede: 'We move your business up on Google Maps, in Google Search and in AI answers.',
    label: 'Your business name', go: 'Free check',
    hint: 'Opens WhatsApp with your business name. We show you where you appear today.',
    you: 'Your business', demo: ['Your clinic', 'Your shop', 'Your restaurant', 'Your agency', 'Your business'],
    ask: 'Hello Rafuna SEO, I would like the free check for my business: {n}.',
  },
  film: {
    one: ['When someone searches', 'dentist in Prishtina', 'Google shows them only a few names.'],
    two: ['We raise', 'yours.'],
    three: ['The shop closes at 8 pm.', 'Google doesn’t.'],
  },
  places: {
    h2: 'Three places customers look for you.',
    maps: { t: 'Google Maps', p: 'When they search “near me”, they see only a few names. We work to make one of them yours.', jobs: ['The right category and services', 'Hours, photos and location', 'The same details everywhere', 'New posts every month'], more: 'Local SEO and your Google profile' },
    search: { t: 'Google Search', p: 'When they want a price or a service, they open the site that answers. We work to make that site yours.', jobs: ['A title that answers the question', 'A site that opens fast on a phone', 'Prices and answers in the text', 'Links from local websites'], more: 'Technical, on-page and off-page SEO' },
    ai: { t: 'AI answers', p: 'ChatGPT, Gemini and Google give one answer with only a few names. We work to make yours one of them.', jobs: ['The same facts wherever AI reads', 'Clear answers on your website', 'Copy that AI can quote', 'An AI test every month'], more: 'AI search optimisation' },
  },
  floors: {
    h2: 'How searches become customers.', // while the tower goes up: what the work does for the visitor, one line per stretch of floors
    lines: [['They find you.', 'Your Google profile is complete and alive.'], ['They trust you.', 'Your site opens fast and your reviews speak for you.'], ['They choose you.', 'ChatGPT and Gemini know who you are, too.'], ['They call you.', 'That is what we work for: more customers for you.']],
    deal: 'Three plans. Each one complete.', term: 'Minimum 3 months, then month to month.', month: 'per month', take: 'Get the {p} plan', ask: 'Hello Rafuna SEO, I am interested in the {p} plan. My business: {n}.',
    more: 'Several locations or three languages? The Atelier plan, on quote.', all: 'All pricing details', where: ['Maps', 'Search', 'AI'],
    cards: { // win: what the plan brings, who: for whom it is enough, inc: the line over the list. One floor of the tower is one row
      baza: { win: 'They find you on Google Maps.', who: 'Enough for a business with one location: a clinic, a salon, a restaurant, a garage.', inc: 'A complete plan, every month:', list: [
        ['Your Google profile, complete', 'Categories, services, hours, photos'],
        ['New posts on your profile', 'So the profile looks alive'],
        ['The same details everywhere', 'Website, Instagram, Facebook'],
        ['A report with screenshots', 'What we did and what changed'],
        ['Direct contact on WhatsApp', 'You write to us, nobody in between'],
      ] },
      rritja: { win: 'They find you in Google Search, too.', who: 'When competition is strong and you want your website to bring customers as well.', inc: 'Everything in Base, plus:', list: [
        ['Titles, copy and schema', 'For every service you offer'],
        ['A fast site without errors', 'Mobile speed and indexing'],
        ['Links from local websites', 'Links and mentions of your business'],
        ['Reviews with QR cards', 'Cards and ready messages for customers'],
        ['Bing, Apple Maps, directories', 'Accurate listings everywhere'],
      ] },
      kudo: { win: 'They find you everywhere, even in AI answers.', who: 'When you want to appear in every place customers search today.', inc: 'Everything in Growth, plus:', list: [
        ['ChatGPT, Gemini, Perplexity', 'And the AI answers in Google'],
        ['Same facts wherever AI reads', 'Clear, without contradictions'],
        ['Copy that AI can quote', 'Short answers on your website'],
        ['An AI test every month', 'We send you the answers, dated'],
      ] },
    },
  },
  calc: {
    h2: 'Calculator: how many customers until it pays off?', lede: 'Press what one new customer earns you. The answer appears by itself.', label: 'Profit from one customer', per: 'customers a month', one: 'customer a month',
    sum: ['1 customer pays for the {p} plan.', '{k} customers pay for the {p} plan.', 'Every customer after that is profit for you.'], none: 'Press an amount to start.', keys: 'Calculator keys', clear: 'Clear all', back: 'Delete the last digit',
    go: 'Ask which plan fits you', ask: 'Hello Rafuna SEO. One customer earns me about €{v}. Which plan fits me? My business: {n}.', note: 'Plan price ÷ profit per customer. It is arithmetic, not a promise. €50 is only an example.',
  },
  calls: {
    h2: 'Rafuna Consulting had 3 calls a year. Now it has 2–3 a week.', was: 'Before', now: 'Now', wasT: '3 a year', nowT: '2–3 a week', unit: 'calls a year', key: 'One square is one call',
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'], alt: 'The calendar of one year. Before: 3 calls a year. Now: 2 to 3 calls a week, about 130 a year at this pace.',
    ai: 'New clients tell the firm they found it in ChatGPT and Gemini.', didH: 'What we did', did: ['A new website in three languages', 'A complete Google profile, with photos', 'QR cards for reviews', 'Guides to tax deadlines'],
    who: 'An accounting firm in Prishtina, our first client. We say it openly: it is the business of our founder’s father. The firm gave us the numbers, November 2026. 130 a year is today’s pace; the days in the calendar are an example.', more: 'See the whole project', shot: 'The Rafuna Consulting website on a phone',
  },
  work: { alt: 'Screenshot of a site we built ({k})', kinds: { car: 'Car rental', estate: 'Real estate', build: 'Construction', dental: 'Dental software', shop: 'Hardware shop', salon: 'Hair salon', food: 'Fast food' }, h2: 'Sites we have built.', p: 'Demos and projects for businesses in Kosovo. Swipe sideways and look around.', yours: 'Your website', from: 'from €{p}, one-time', more: 'Websites for local businesses', prev: 'Previous site', next: 'Next site', region: 'Sites we have built' },
  start: {
    h2: 'The first three months.',
    steps: [
      ['Before we start', 'The free check', 'We send you a short report: your profile next to the strongest competitor near you.'],
      ['Week one', 'The foundations', 'We put your Google profile in order: categories, services, hours and photos.'],
      ['Months 1 to 3', 'The work', 'Step by step: website, reviews, links and business details. Every month you get a report with screenshots.'],
      ['After month 3', 'You decide', 'Carry on month to month for as long as you like. If it does not make sense for you, we stop.'],
    ],
  },
  close: { h2: 'Let’s see where you stand today.', p: 'Type your business name. We do the check by hand and it is free.', or: 'or call' },
};

const de: Day = {
  hero: {
    a: 'Höher bei Google.', b: 'Mehr Kunden.',
    lede: 'Wir bringen Ihr Unternehmen bei Google Maps, in der Google-Suche und in KI-Antworten nach oben.',
    label: 'Name Ihres Unternehmens', go: 'Kostenloser Check',
    hint: 'Öffnet WhatsApp mit Ihrem Namen. Wir zeigen Ihnen, wo Sie heute stehen.',
    you: 'Ihr Unternehmen', demo: ['Ihre Praxis', 'Ihr Laden', 'Ihr Restaurant', 'Ihr Büro', 'Ihr Unternehmen'],
    ask: 'Hallo Rafuna SEO, ich möchte den kostenlosen Check für mein Unternehmen: {n}.',
  },
  film: {
    one: ['Wer nach', 'Zahnarzt Prishtina', 'sucht, sieht bei Google nur ein paar Namen.'],
    two: ['Wir bringen', 'Ihren|nach oben.'],
    three: ['Der Laden schließt um 20 Uhr.', 'Google nicht.'],
  },
  places: {
    h2: 'Drei Orte, an denen Kunden Sie suchen.',
    maps: { t: 'Google Maps', p: 'Wer „in der Nähe“ sucht, sieht nur ein paar Namen. Wir arbeiten daran, dass einer davon Ihrer ist.', jobs: ['Die richtige Kategorie und Leistungen', 'Öffnungszeiten, Fotos und Standort', 'Überall dieselben Angaben', 'Jeden Monat neue Beiträge'], more: 'Lokales SEO und Ihr Google-Profil' },
    search: { t: 'Google-Suche', p: 'Wer einen Preis oder eine Leistung sucht, öffnet die Website, die antwortet. Wir arbeiten daran, dass es Ihre ist.', jobs: ['Ein Titel, der die Frage beantwortet', 'Eine Website, die am Handy schnell öffnet', 'Preise und Antworten im Text', 'Links von lokalen Websites'], more: 'Technisches SEO, On-Page und Off-Page' },
    ai: { t: 'KI-Antworten', p: 'ChatGPT, Gemini und Google geben eine Antwort mit wenigen Namen. Wir arbeiten daran, dass Ihrer dabei ist.', jobs: ['Dieselben Fakten, wo immer KI liest', 'Klare Antworten auf Ihrer Website', 'Texte, die KI zitieren kann', 'Jeden Monat ein KI-Test'], more: 'Optimierung für die KI-Suche' },
  },
  floors: {
    h2: 'So werden aus Suchen Kunden.', // while the tower goes up: what the work does for the visitor, one line per stretch of floors
    lines: [['Man findet Sie.', 'Ihr Google-Profil ist vollständig und lebendig.'], ['Man vertraut Ihnen.', 'Ihre Website öffnet schnell, Bewertungen sprechen für Sie.'], ['Man wählt Sie.', 'Auch ChatGPT und Gemini wissen, wer Sie sind.'], ['Man ruft Sie an.', 'Dafür arbeiten wir: mehr Kunden für Sie.']],
    deal: 'Drei Pläne. Jeder für sich komplett.', term: 'Mindestens 3 Monate, danach monatlich kündbar.', month: 'pro Monat', take: 'Plan {p} anfragen', ask: 'Hallo Rafuna SEO, ich interessiere mich für den Plan {p}. Mein Unternehmen: {n}.',
    more: 'Mehrere Standorte oder drei Sprachen? Der Plan Atelier, auf Anfrage.', all: 'Alle Preisdetails', where: ['Maps', 'Suche', 'KI'],
    cards: { // win: what the plan brings, who: for whom it is enough, inc: the line over the list. One floor of the tower is one row
      baza: { win: 'Man findet Sie auf Google Maps.', who: 'Genug für ein Unternehmen mit einem Standort: Praxis, Salon, Restaurant, Werkstatt.', inc: 'Ein kompletter Plan, jeden Monat:', list: [
        ['Google-Profil, vollständig', 'Kategorien, Leistungen, Zeiten, Fotos'],
        ['Neue Beiträge im Profil', 'Damit das Profil lebendig wirkt'],
        ['Überall dieselben Angaben', 'Website, Instagram, Facebook'],
        ['Bericht mit Screenshots', 'Was wir getan haben, was sich ändert'],
        ['Direkter Kontakt per WhatsApp', 'Sie schreiben uns, niemand dazwischen'],
      ] },
      rritja: { win: 'Man findet Sie auch in der Google-Suche.', who: 'Wenn die Konkurrenz stark ist und auch die Website Kunden bringen soll.', inc: 'Alles aus Basis, plus:', list: [
        ['Titel, Texte und Schema', 'Für jede Ihrer Leistungen'],
        ['Schnelle Website ohne Fehler', 'Ladezeit am Handy und Indexierung'],
        ['Links von lokalen Websites', 'Links und Erwähnungen'],
        ['Bewertungen mit QR-Karten', 'Karten und fertige Nachrichten'],
        ['Bing, Apple Maps, Verzeichnisse', 'Überall korrekte Einträge'],
      ] },
      kudo: { win: 'Man findet Sie überall, auch in KI-Antworten.', who: 'Wenn Sie überall erscheinen wollen, wo Kunden heute suchen.', inc: 'Alles aus Wachstum, plus:', list: [
        ['ChatGPT, Gemini, Perplexity', 'Und die KI-Antworten bei Google'],
        ['Gleiche Fakten für jede KI', 'Klar und ohne Widersprüche'],
        ['Texte, die KI zitieren kann', 'Kurze Antworten auf Ihrer Website'],
        ['Jeden Monat ein KI-Test', 'Sie bekommen die Antworten, mit Datum'],
      ] },
    },
  },
  calc: {
    h2: 'Rechner: Ab wie vielen Kunden lohnt es sich?', lede: 'Tippen Sie ein, was Ihnen ein neuer Kunde bringt. Das Ergebnis erscheint von selbst.', label: 'Gewinn pro Kunde', per: 'Kunden im Monat', one: 'Kunde im Monat',
    sum: ['1 Kunde bezahlt den Plan {p}.', '{k} Kunden bezahlen den Plan {p}.', 'Jeder weitere Kunde ist Gewinn für Sie.'], none: 'Tippen Sie einen Betrag ein.', keys: 'Tasten des Rechners', clear: 'Alles löschen', back: 'Letzte Ziffer löschen',
    go: 'Fragen, welcher Plan passt', ask: 'Hallo Rafuna SEO. Ein Kunde bringt mir etwa {v} €. Welcher Plan passt zu mir? Mein Unternehmen: {n}.', note: 'Planpreis ÷ Gewinn pro Kunde. Eine Rechnung, kein Versprechen. 50\u00a0€ sind nur ein Beispiel.',
  },
  calls: {
    h2: 'Rafuna Consulting hatte 3 Anrufe im Jahr. Jetzt sind es 2–3 pro Woche.', was: 'Vorher', now: 'Jetzt', wasT: '3 im Jahr', nowT: '2–3 pro Woche', unit: 'Anrufe im Jahr', key: 'Ein Feld ist ein Anruf',
    months: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'], alt: 'Der Kalender eines Jahres. Vorher: 3 Anrufe im Jahr. Jetzt: 2 bis 3 Anrufe pro Woche, etwa 130 im Jahr in diesem Tempo.',
    ai: 'Neue Kunden erzählen dem Büro, dass sie es in ChatGPT und Gemini gefunden haben.', didH: 'Was wir gemacht haben', did: ['Neue Website in drei Sprachen', 'Vollständiges Google-Profil mit Fotos', 'QR-Karten für Bewertungen', 'Ratgeber zu Steuerfristen'],
    who: 'Ein Buchhaltungs- und Steuerbüro in Prishtina, unser erster Kunde. Wir sagen es offen: Es ist das Unternehmen des Vaters unseres Gründers. Die Zahlen stammen vom Büro, November 2026. 130 im Jahr ist das heutige Tempo; die Tage im Kalender sind ein Beispiel.', more: 'Das ganze Projekt ansehen', shot: 'Die Website von Rafuna Consulting auf dem Handy',
  },
  work: { alt: 'Ansicht einer Website, die wir gebaut haben ({k})', kinds: { car: 'Autovermietung', estate: 'Immobilien', build: 'Bau', dental: 'Zahnarzt-Software', shop: 'Baumarkt', salon: 'Friseursalon', food: 'Imbiss' }, h2: 'Websites, die wir gebaut haben.', p: 'Demos und Projekte für Unternehmen im Kosovo. Wischen Sie zur Seite und sehen Sie sich um.', yours: 'Ihre Website', from: 'ab {p} €, einmalig', more: 'Websites für lokale Unternehmen', prev: 'Vorherige Website', next: 'Nächste Website', region: 'Websites, die wir gebaut haben' },
  start: {
    h2: 'Die ersten drei Monate.',
    steps: [
      ['Vor dem Start', 'Der kostenlose Check', 'Sie bekommen einen kurzen Bericht: Ihr Profil neben dem stärksten Wettbewerber in Ihrer Nähe.'],
      ['Woche eins', 'Das Fundament', 'Wir bringen Ihr Google-Profil in Ordnung: Kategorien, Leistungen, Öffnungszeiten und Fotos.'],
      ['Monat 1 bis 3', 'Die Arbeit', 'Schritt für Schritt: Website, Bewertungen, Links und Firmendaten. Jeden Monat mit Bericht und Screenshots.'],
      ['Nach Monat 3', 'Sie entscheiden', 'Es geht monatlich weiter, solange Sie möchten. Wenn es für Sie keinen Sinn ergibt, hören wir auf.'],
    ],
  },
  close: { h2: 'Schauen wir, wo Sie heute stehen.', p: 'Geben Sie den Namen Ihres Unternehmens ein. Den Check machen wir von Hand, kostenlos.', or: 'oder anrufen' },
};

export const day: Record<Lang, Day> = { sq, en, de };
