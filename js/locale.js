(() => {
    const STORAGE_KEY = 'leafLang';

    const STRINGS = {
			pl: {
				'meta.title': 'Leaf Webs · strony dla lokalnych firm',
				'nav.home': 'Start',
				'nav.about': 'O nas',
				'nav.stack': 'Stack',
				'nav.offer': 'Oferta',
				'nav.projects': 'Projekty',
				'nav.contact': 'Zamów stronę',
				'nav.langGroup': 'Język strony',
				'nav.menuAria': 'Menu nawigacji',
				'hero.badge': 'Pierwsza rozmowa jest bezpłatna',
				'hero.h1': 'Twoja strona gotowa w 2 tygodnie',
				'hero.p': 'Dla warsztatu, gabinetu, fryzjera i knajpy.',
				'hero.cta': 'Umów bezpłatną rozmowę',
				'hero.secondary': 'Zobacz ofertę',
				'hero.card1.title': 'Rozmowa',
				'hero.card1.text': 'Ustalamy, czym zajmuje się lokal i co ma być na stronie.',
				'hero.card2.title': 'Strona',
				'hero.card2.text': 'Numer, godziny, mapa i tekst z tej rozmowy.',
				'hero.card3.title': 'Po odbiorze',
				'hero.card3.text': 'Dwie rundy poprawek są w cenie. Opieka, gdy zmieni się godzina albo cennik.',
				'about.h2': 'Poznaj nas',
				'about.p1':
					'Od pierwszego telefonu rozmawiacie z ludźmi, którzy naprawdę robią tę pracę.',
				'about.mateusz.role': 'Projekt i budowa',
				'about.szymon.role': 'Kontakt i treść',
				'stack.show': 'Pokaż stack',
				'stack.hide': 'Zwiń stack',
				'stack.h2': 'Stack technologiczny',
				'stack.p':
					'To, na czym budujemy strony i aplikacje – od interfejsu po bazę i codzienną współpracę.',
				'stack.tabsAria': 'Kategorie technologii',
				'stack.tab.frontend': 'Frontend',
				'stack.tab.backend': 'Backend',
				'stack.tab.tools': 'Narzędzia',
				'stack.tab.collab': 'Współpraca',
				'stack.col.tech': 'Technologia',
				'stack.col.desc': 'Opis',
				'stack.note.html': 'Living Standard – semantyczny markup',
				'stack.note.css': 'style, layout, responsywność',
				'stack.note.ts': 'typowanie w web i React Native',
				'stack.note.react': 'komponentowe UI w przeglądarce',
				'stack.note.rn': 'iOS, Android i web – jedna baza (Expo SDK 54)',
				'stack.note.tailwind': 'szybkie, spójne utility classes',
				'stack.note.navigation': 'nawigacja ekranów w ŁawAppce',
				'stack.note.maps': 'mapa i markery ławek',
				'stack.note.location': 'uprawnienia i GPS / proximity',
				'stack.note.three': 'render 3D postaci na wybranych ekranach',
				'stack.note.i18n': 'tłumaczenia PL / EN',
				'stack.note.supabase': 'Auth, PostgreSQL i API w ŁawAppce',
				'stack.note.sql': 'migracje i zapytania (PostgreSQL)',
				'stack.note.rest': 'integracje REST API',
				'stack.note.rls': 'polityki, triggery i logika po stronie bazy',
				'stack.note.python': 'skrypty i backend',
				'stack.note.fastapi': 'lekkie API w Pythonie',
				'stack.note.docker': 'lokalne środowiska i usługi',
				'stack.note.async': 'lokalne preferencje (np. motyw)',
				'stack.note.node': 'instalacje i skrypty developerskie',
				'stack.note.vite': 'nowoczesny bundler webowy',
				'stack.note.webpack': 'bundling w projektach web',
				'stack.note.metro': 'bundler Expo / React Native',
				'stack.note.devtools': 'debugowanie i performance',
				'stack.note.eas': 'buildy sklepowe (opcjonalnie)',
				'stack.note.tsc': 'statyczna kontrola typów w CI',
				'stack.note.jira': 'zadania i sprinty',
				'stack.note.confluence': 'dokumentacja zespołowa',
				'stack.note.figma': 'design i handoff UI',
				'stack.note.office': 'dokumenty i organizacja pracy',
				'stack.note.gdocs': 'współdzielone notatki i briefy',
				'stack.name.testing': 'Testy',
				'stack.note.testing': 'testy manualne i automatyczne · ISTQB',
				'projects.h2': 'ŁawAppka',
				'projects.cardTitle': 'ŁawAppka – ławki na mapie',
				'projects.cardP1':
					'Aplikacja mobilna po to, żeby odkrywać, dodawać i oceniać ławki w okolicy. Masz mapę, punkty, odznaki i lekką rywalizację – można zbierać „rzadkie” ławki i dzielić się ulubionymi miejscami.',
				'projects.cardP2':
					'Zbudowana w React Native (Expo), TypeScript, Supabase – mapa, gamifikacja, osiągnięcia.',
				'projects.github': 'Zobacz na GitHub',
				'projects.note':
					'Własny projekt Mateusza: mapa ławek, punkty i odznaki. Tak wygląda aplikacja złożona od zera.',
				'offer.h2': 'Oferta',
				'offer.p':
					'Dla warsztatu, gabinetu, fryzjera, knajpy i rzemiosła. Ceny bez VAT. Połowa na start, reszta gdy strona jest gotowa. Dwie rundy poprawek w cenie.',
				'offer.includes': 'W cenie',
				'offer.cta': 'Wybierz',
				'offer.a.title': 'Wizytówka',
				'offer.a.body': 'Krótka strona dla lokalu, który chce być łatwy do znalezienia.',
				'offer.a.price': '2 199 zł',
				'offer.a.unit': 'jednorazowo',
				'offer.a.f1': 'Od jednej do czterech podstron',
				'offer.a.f2': 'Formularz, mapa i telefon',
				'offer.a.f3': 'Hosting w cenie',
				'offer.a.f4': 'Dwie rundy poprawek',
				'offer.b.title': 'Strona firmowa',
				'offer.b.body': 'Więcej miejsca na ofertę, ludzi i treści, które sam poprawisz.',
				'offer.b.price': '4 499 zł',
				'offer.b.unit': 'jednorazowo',
				'offer.b.f1': 'Do ośmiu podstron',
				'offer.b.f2': 'Panel do samodzielnej edycji',
				'offer.b.f3': 'Formularz, mapa i telefon',
				'offer.b.f4': 'Podstawy pod Google',
				'offer.b.f5': 'Dwie rundy poprawek',
				'offer.c.title': 'Opieka',
				'offer.c.body': 'Po odbiorze strony, żeby została aktualna.',
				'offer.c.price': '199 zł',
				'offer.c.unit': '/ miesiąc',
				'offer.c.f1': 'Drobne poprawki w treści',
				'offer.c.f2': 'Kopia zapasowa',
				'offer.c.f3': 'Sprawdzenie, czy strona działa',
				'offer.c.f4': 'Godzina pracy w miesiącu',
				'offer.mobile': 'Aplikację na telefon robimy na zamówienie, od 8 000 zł. Prosty zakres, jedna platforma.',
				'contact.h2': 'Porozmawiajmy',
				'contact.lead': 'Napisz, czym zajmuje się firma. Odezwiemy się i powiemy, który pakiet ma sens.',
				'contact.mailK': 'Email',
				'contact.phoneK': 'Telefon',
				'contact.copyMail': 'Skopiuj adres email',
				'contact.copyPhone': 'Skopiuj numer telefonu',
				'contact.copyMateuszMail': 'Skopiuj email Mateusza',
				'contact.copyMateuszPhone': 'Skopiuj telefon Mateusza',
				'contact.copySzymonMail': 'Skopiuj email Szymona',
				'contact.copySzymonPhone': 'Skopiuj telefon Szymona',
				'contact.copied': 'Skopiowano',
				'contact.nameLabel': 'Imię i nazwisko',
				'contact.namePh': 'Wpisz swoje imię i nazwisko',
				'contact.emailLabel': 'Adres email',
				'contact.emailPh': 'Wpisz swój adres email',
				'contact.subjectLabel': 'Temat',
				'contact.subjectPh': 'Wpisz temat wiadomości',
				'contact.bodyLabel': 'Treść wiadomości',
				'contact.bodyPh': 'Wpisz treść wiadomości',
				'contact.submit': 'Wyślij wiadomość',
				'contact.privacy':
					'Imię i email zostają u nas tylko po to, żeby odpisać.',
				'form.err.name': 'Imię i nazwisko jest wymagane.',
				'form.err.email': 'Adres email jest wymagany.',
				'form.err.emailInvalid': 'Adres email musi być prawidłowy.',
				'form.err.body': 'Treść wiadomości jest wymagana.',
				'form.msg.supabaseClient':
					'Formularz nie jest skonfigurowany – brak klienta Supabase.',
				'form.msg.supabaseKeys':
					'Formularz nie jest skonfigurowany – uzupełnij SUPABASE_URL i SUPABASE_ANON_KEY.',
				'form.msg.sending': 'Wysyłanie wiadomości...',
				'form.msg.fail': 'Nie udało się wysłać wiadomości.',
				'form.msg.ok': 'Dziękuję za wiadomość!',
				'form.msg.net': 'Błąd połączenia z Supabase.',
			},
			en: {
				'meta.title': 'Leaf Webs · websites for local businesses',
				'nav.home': 'Home',
				'nav.about': 'About us',
				'nav.stack': 'Stack',
				'nav.offer': 'Offer',
				'nav.projects': 'Projects',
				'nav.contact': 'Order a site',
				'nav.langGroup': 'Site language',
				'nav.menuAria': 'Navigation menu',
				'hero.badge': 'The first call is free',
				'hero.h1': 'Your website, ready in 2 weeks',
				'hero.p': 'For a workshop, a clinic, a salon or a café.',
				'hero.cta': 'Book a free call',
				'hero.secondary': 'See the offer',
				'hero.card1.title': 'The call',
				'hero.card1.text': 'We agree what the place does and what goes on the site.',
				'hero.card2.title': 'The site',
				'hero.card2.text': 'The number, the hours, a map and the words from that call.',
				'hero.card3.title': 'After delivery',
				'hero.card3.text': 'Two rounds of changes are included. Care when the hours or prices change.',
				'about.h2': 'Meet us',
				'about.p1':
					'From the first call you talk to the people who actually do the work.',
				'about.mateusz.role': 'Design and build',
				'about.szymon.role': 'Contact and content',
				'stack.show': 'Show the stack',
				'stack.hide': 'Hide the stack',
				'stack.h2': 'Tech stack',
				'stack.p':
					'What we use to build websites and apps — from the interface to the database and day-to-day collaboration.',
				'stack.tabsAria': 'Technology categories',
				'stack.tab.frontend': 'Frontend',
				'stack.tab.backend': 'Backend',
				'stack.tab.tools': 'Tools',
				'stack.tab.collab': 'Collaboration',
				'stack.col.tech': 'Technology',
				'stack.col.desc': 'Description',
				'stack.note.html': 'Living Standard – semantic markup',
				'stack.note.css': 'styling, layout, responsiveness',
				'stack.note.ts': 'typing for web and React Native',
				'stack.note.react': 'component–driven UI in the browser',
				'stack.note.rn': 'iOS, Android & web – one codebase (Expo SDK 54)',
				'stack.note.tailwind': 'fast, consistent utility classes',
				'stack.note.navigation': 'screen stack navigation in Benchy',
				'stack.note.maps': 'map and bench markers',
				'stack.note.location': 'permissions and GPS / proximity',
				'stack.note.three': '3D character rendering on selected screens',
				'stack.note.i18n': 'EN / PL internationalization',
				'stack.note.supabase': 'Auth, PostgreSQL and API in Benchy',
				'stack.note.sql': 'migrations and queries (PostgreSQL)',
				'stack.note.rest': 'REST API integrations',
				'stack.note.rls': 'policies, triggers and DB-side logic',
				'stack.note.python': 'scripts and backend work',
				'stack.note.fastapi': 'lightweight Python APIs',
				'stack.note.docker': 'local environments and services',
				'stack.note.async': 'local preferences (e.g. theme)',
				'stack.note.node': 'installs and developer scripts',
				'stack.note.vite': 'modern web bundler',
				'stack.note.webpack': 'bundling in web projects',
				'stack.note.metro': 'Expo / React Native bundler',
				'stack.note.devtools': 'debugging and performance',
				'stack.note.eas': 'store builds (optional)',
				'stack.note.tsc': 'static type checks in CI',
				'stack.note.jira': 'tasks and sprints',
				'stack.note.confluence': 'team documentation',
				'stack.note.figma': 'UI design and handoff',
				'stack.note.office': 'docs and project organisation',
				'stack.note.gdocs': 'shared notes and briefs',
				'stack.name.testing': 'Testing',
				'stack.note.testing': 'manual & automated testing · ISTQB',
				'projects.h2': 'Benchy',
				'projects.cardTitle': 'Benchy – benches on a map',
				'projects.cardP1':
					'A mobile app to discover, add, and rate benches nearby. There’s a map, points, badges, and light competition – you can collect “rare” benches and share favourite spots.',
				'projects.cardP2':
					'Built with React Native (Expo), TypeScript, Supabase – map, gamification, achievements.',
				'projects.github': 'View on GitHub',
				'projects.note':
					'Mateusz’s own project: a map of benches, points and badges. This is what an app looks like when it is built from scratch.',
				'offer.h2': 'Offer',
				'offer.p':
					'For a workshop, a clinic, a barber, a café or a trade. Prices without VAT. Half to start, the rest when the site is ready. Two rounds of changes are included.',
				'offer.includes': 'Included',
				'offer.cta': 'Choose',
				'offer.a.title': 'Brochure site',
				'offer.a.body': 'A short site for a place people should be able to find.',
				'offer.a.price': '2,199 zł',
				'offer.a.unit': 'one-time',
				'offer.a.f1': 'One to four pages',
				'offer.a.f2': 'Form, map and phone number',
				'offer.a.f3': 'Hosting included',
				'offer.a.f4': 'Two rounds of changes',
				'offer.b.title': 'Company site',
				'offer.b.body': 'More room for the offer, the people and text you can edit yourself.',
				'offer.b.price': '4,499 zł',
				'offer.b.unit': 'one-time',
				'offer.b.f1': 'Up to eight pages',
				'offer.b.f2': 'An editor for your own updates',
				'offer.b.f3': 'Form, map and phone number',
				'offer.b.f4': 'The basics for Google',
				'offer.b.f5': 'Two rounds of changes',
				'offer.c.title': 'Care',
				'offer.c.body': 'After the site is live, so it stays up to date.',
				'offer.c.price': '199 zł',
				'offer.c.unit': '/ month',
				'offer.c.f1': 'Small text edits',
				'offer.c.f2': 'A backup',
				'offer.c.f3': 'A check that the site is up',
				'offer.c.f4': 'One hour of work a month',
				'offer.mobile': 'A phone app is made to order, from 8,000 zł. A simple scope, one platform.',
				'contact.h2': 'Let’s talk',
				'contact.lead': 'Tell us what the business does. We’ll reply and say which package fits.',
				'contact.mailK': 'Email',
				'contact.phoneK': 'Phone',
				'contact.copyMail': 'Copy email address',
				'contact.copyPhone': 'Copy phone number',
				'contact.copyMateuszMail': 'Copy Mateusz’s email',
				'contact.copyMateuszPhone': 'Copy Mateusz’s phone',
				'contact.copySzymonMail': 'Copy Szymon’s email',
				'contact.copySzymonPhone': 'Copy Szymon’s phone',
				'contact.copied': 'Copied',
				'footer.note': 'Mateusz and Szymon',
				'contact.nameLabel': 'Full name',
				'contact.namePh': 'Enter your full name',
				'contact.emailLabel': 'Email address',
				'contact.emailPh': 'Enter your email address',
				'contact.subjectLabel': 'Subject',
				'contact.subjectPh': 'Enter the subject',
				'contact.bodyLabel': 'Message',
				'contact.bodyPh': 'Enter your message',
				'contact.submit': 'Send message',
				'contact.privacy':
					'We keep your name and email only so we can reply.',
				'form.err.name': 'Full name is required.',
				'form.err.email': 'Email is required.',
				'form.err.emailInvalid': 'Please enter a valid email address.',
				'form.err.body': 'Message is required.',
				'form.msg.supabaseClient':
					'The form is not configured – Supabase client is missing.',
				'form.msg.supabaseKeys':
					'The form is not configured – set SUPABASE_URL and SUPABASE_ANON_KEY.',
				'form.msg.sending': 'Sending...',
				'form.msg.fail': 'Could not send the message.',
				'form.msg.ok': 'Thanks for your message!',
				'form.msg.net': 'Could not connect to Supabase.',
			},
		};

    const LANG_SWITCHES = [
        { track: 'langSwitch', pl: 'langPl', en: 'langEn' },
        { track: 'langSwitchMobile', pl: 'langPlMobile', en: 'langEnMobile' },
    ];

    const currentLang = () => {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored === 'en' || stored === 'pl' ? stored : 'pl';
    };

    const resolveText = (key) => {
        const pack = STRINGS[currentLang()] || STRINGS.pl;
        return pack[key] ?? STRINGS.pl[key] ?? null;
    };

    const leafT = (key) => resolveText(key) ?? key;

    const applyAttr = (selector, attr) => {
        document.querySelectorAll(selector).forEach((el) => {
            const key = el.getAttribute(
                attr === 'text' ? 'data-i18n' : attr === 'html' ? 'data-i18n-html' : attr
            );
            if (!key) return;
            const text = resolveText(key);
            if (text == null) return;
            if (attr === 'text') el.textContent = text;
            else if (attr === 'html') el.innerHTML = text;
            else if (attr === 'data-i18n-placeholder') el.setAttribute('placeholder', text);
            else if (attr === 'data-i18n-aria') el.setAttribute('aria-label', text);
        });
    };

    const applyTexts = () => {
        document.documentElement.setAttribute('lang', currentLang());
        const title = resolveText('meta.title');
        if (title) document.title = title;
        applyAttr('[data-i18n]', 'text');
        applyAttr('[data-i18n-html]', 'html');
        applyAttr('[data-i18n-placeholder]', 'data-i18n-placeholder');
        applyAttr('[data-i18n-aria]', 'data-i18n-aria');
    };

    const updateLangButtons = () => {
        const lang = currentLang();
        for (const { track, pl, en } of LANG_SWITCHES) {
            document.getElementById(track)?.setAttribute('data-lang', lang);
            const plBtn = document.getElementById(pl);
            const enBtn = document.getElementById(en);
            plBtn?.classList.toggle('text-white', lang === 'pl');
            plBtn?.classList.toggle('text-zinc-400', lang !== 'pl');
            enBtn?.classList.toggle('text-white', lang === 'en');
            enBtn?.classList.toggle('text-zinc-400', lang !== 'en');
        }
    };

    const setLang = (lang) => {
        if (lang !== 'pl' && lang !== 'en') return;
        localStorage.setItem(STORAGE_KEY, lang);
        applyTexts();
        updateLangButtons();
    };

    const bindLangSwitch = () => {
        for (const { pl, en } of LANG_SWITCHES) {
            document.getElementById(pl)?.addEventListener('click', () => setLang('pl'));
            document.getElementById(en)?.addEventListener('click', () => setLang('en'));
        }
    };

    window.LEAF_I18N = { leafT, currentLang, setLang, applyTexts };

    applyTexts();
    updateLangButtons();
    document.addEventListener('DOMContentLoaded', bindLangSwitch);
})();
