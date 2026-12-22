(() => {
    const STORAGE_KEY = 'leafLang';

    const STRINGS = {
			pl: {
				'meta.title': 'Leaf Webs · strony dla lokalnych firm',
				'meta.description':
					'Leaf Webs robi strony internetowe dla warsztatu, gabinetu, fryzjera i baru. Gotowe do 2 tygodni. Pierwsza konsultacja jest bezpłatna.',
				'meta.projectsTitle': 'Projekty · Leaf Webs',
				'meta.projectsDescription':
					'ŁawAppka to aplikacja mobilna do odkrywania, dodawania i oceniania ławek w okolicy. Mapa, miejsca i dzielenie się spostrzeżeniami.',
				'nav.home': 'Start',
				'nav.about': 'O nas',
				'nav.stack': 'Stack',
				'nav.offer': 'Oferta',
				'nav.projects': 'Projekty',
				'nav.contact': 'Zamów stronę',
				'nav.langGroup': 'Język strony',
				'nav.menuAria': 'Menu nawigacji',
				'hero.badge': 'Pierwsza konsultacja jest bezpłatna',
				'hero.h1': 'Twoja strona gotowa do 2 tygodni',
				'hero.p': 'Dla warsztatu, gabinetu, fryzjera czy baru.',
				'hero.cta': 'Umów bezpłatną konsultację',
				'hero.secondary': 'Zobacz ofertę',
				'hero.card1.title': 'Rozmowa',
				'hero.card1.text':
					'Ustalamy, czym zajmuje się firma i czego potrzebuje strona.',
				'hero.card2.title': 'Strona',
				'hero.card2.text':
					'Pomagamy odnaleźć lokal, godziny otwarcia i kontakt. Tekst przedstawi firmę i usytuuje ją w wyszukiwarkach. ',
				'hero.card3.title': 'Po odbiorze',
				'hero.card3.text':
					'Dwie rundy poprawek zawarte są w cenie. Zapewniamy opiekę nad stroną, gdy zmienią się godziny albo cennik.',
				'services.h2': 'Czym się zajmujemy',
				'services.p':
					'Leaf Webs robi strony internetowe dla warsztatu, gabinetu, fryzjera i baru. Na stronie są telefon, mapa, godziny otwarcia i formularz, żeby klient mógł od razu zadzwonić albo napisać.',
				'services.a.title': 'Strona dla lokalu',
				'services.a.text':
					'Wizytówka albo strona firmowa, dopasowana do tego, czym zajmuje się firma.',
				'services.b.title': 'Treść z rozmowy',
				'services.b.text':
					'Ustalamy ofertę, godziny i kontakt. Tekst przedstawia firmę i pomaga znaleźć ją w Google.',
				'services.c.title': 'Po odbiorze',
				'services.c.text':
					'Dwie rundy poprawek i hosting są w cenie. Gdy zmienią się godziny albo cennik, strona może zostać pod opieką.',
				'why.h2': 'Dlaczego warto z nami współpracować',
				'why.p':
					'Od pierwszej rozmowy piszesz do osób, które robią stronę. Zakres i cenę znasz przed startem.',
				'why.a.title': 'Bezpłatna konsultacja',
				'why.a.text': 'Pierwsza rozmowa nic nie kosztuje. Ustalamy, który pakiet pasuje.',
				'why.b.title': 'Do 2 tygodni',
				'why.b.text': 'Strona jest gotowa do 2 tygodni od startu prac.',
				'why.c.title': 'Dwie osoby',
				'why.c.text':
					'Szymon prowadzi kontakt i treść. Mateusz projektuje i buduje stronę.',
				'why.d.title': 'Po odbiorze',
				'why.d.text':
					'W cenie są dwie rundy poprawek i hosting. Opieka zostaje na później, gdy strona ma zostać aktualna.',
				'about.h2': 'Poznaj nas',
				'about.p1':
					'Napisz lub zadzwoń bezpośrednio do nas, do osób odpowiedzialnych za całokształt Twojej strony.',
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
					'Aplikacja mobilna stworzona po to, by odkrywać, dodawać i oceniać ławki w okolicy. Zawiera mapę, która umożliwia kolekcjonowanie interesujących miejsc i dzielenie się swoimi spostrzeżeniami z innymi użytkownikami.',
				'projects.github': 'Zobacz na GitHub',
				'offer.h2': 'Oferta',
				'offer.p':
					'Dla warsztatu, gabinetu, fryzjera, baru i rzemiosła. Ceny bez VAT. Połowa na start, reszta gdy strona jest gotowa. Dwie rundy poprawek w cenie.',
				'offer.includes': 'W cenie',
				'offer.cta': 'Wybierz',
				'offer.a.title': 'Wizytówka',
				'offer.a.body':
					'Krótka strona dla lokalu, który chce być łatwy do znalezienia.',
				'offer.a.price': '2 199 zł',
				'offer.a.unit': 'jednorazowo',
				'offer.a.f1': 'Od jednej do czterech podstron',
				'offer.a.f2': 'Formularz, mapa i kontakt',
				'offer.a.f3': 'Hosting w cenie',
				'offer.a.f4': 'Dwie rundy poprawek',
				'offer.b.title': 'Strona firmowa',
				'offer.b.body':
					'Więcej miejsca na ofertę, ludzi i treści, które sam poprawisz.',
				'offer.b.price': '4 499 zł',
				'offer.b.unit': 'jednorazowo',
				'offer.b.f1': 'Do ośmiu podstron',
				'offer.b.f2': 'Panel do samodzielnej edycji',
				'offer.b.f3': 'Formularz, mapa i kontakt',
				'offer.b.f4': 'Podstawy pod Google',
				'offer.b.f5': 'Dwie rundy poprawek',
				'offer.c.title': 'Opieka',
				'offer.c.body': 'Po odbiorze strony, żeby została aktualna.',
				'offer.c.price': '199 zł',
				'offer.c.unit': '/ miesiąc',
				'offer.c.f1': 'Drobne poprawki w treści',
				'offer.c.f2': 'Kopia zapasowa',
				'offer.c.f3': 'Weryfikacja dostępności i poprawności działania',
				'offer.c.f4': 'Godzina pracy w miesiącu',
				'offer.mobile':
					'Aplikację na telefon robimy na zamówienie, od 8 000 zł. Prosty zakres, jedna platforma.',
				'contact.h2': 'Porozmawiajmy',
				'contact.lead':
					'Napisz, czym zajmuje się firma. Odezwiemy się i ustalimy, który pakiet będzie odpowiedni.',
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
				'contact.consent':
					'Wyrażam zgodę na przetwarzanie moich danych osobowych w celu obsługi zapytania.',
				'contact.captcha': 'Weryfikowanie...',
				'contact.captchaOk': 'Sukces!',
				'contact.captchaPrivacy': 'Prywatność',
				'contact.captchaHelp': 'Pomoc',
				'form.err.name': 'Imię i nazwisko jest wymagane.',
				'form.err.consent': 'Zaznacz zgodę na przetwarzanie danych.',
				'form.err.captcha': 'Poczekaj na zakończenie weryfikacji.',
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
				'footer.blurb':
					'Strony dla warsztatu, gabinetu, fryzjera i baru. Gotowe do 2 tygodni.',
				'footer.services': 'Usługi',
				'footer.contact': 'Kontakt',
				'footer.links': 'Przydatne linki',
				'footer.servicesAbout': 'Czym się zajmujemy',
				'footer.why': 'Dlaczego warto',
				'footer.app': 'Aplikacja na telefon',
				'footer.privacy': 'Polityka prywatności',
				'footer.cookies': 'Pliki cookie',
				'footer.rights': 'Wszelkie prawa zastrzeżone',
				'meta.privacyTitle': 'Polityka prywatności · Leaf Webs',
				'meta.privacyDescription':
					'Jak Leaf Webs przetwarza dane z formularza kontaktowego i czego używa strona.',
				'meta.cookiesTitle': 'Pliki cookie · Leaf Webs',
				'meta.cookiesDescription':
					'Jakie dane zapisuje przeglądarka na stronie Leaf Webs i jak wyczyścić wybór języka.',
				'privacy.h1': 'Polityka prywatności',
				'privacy.lead':
					'Poniżej opisujemy, jakie dane zbiera ta strona i po co. Administrują nimi Mateusz Sygut i Szymon Nowak, którzy prowadzą Leaf Webs.',
				'privacy.h.who': 'Kto odpowiada za dane',
				'privacy.p.who':
					'W sprawach danych osobowych można napisać na szymonleafwebs@gmail.com albo mateuszleafwebs@gmail.com.',
				'privacy.h.form': 'Formularz kontaktowy',
				'privacy.p.form':
					'Gdy wysyłasz wiadomość, zapisujemy imię i nazwisko, adres email, temat oraz treść. Służą wyłącznie do obsługi zapytania i odpowiedzi.',
				'privacy.h.store': 'Gdzie trafiają wiadomości',
				'privacy.p.store':
					'Wiadomości zapisujemy w bazie Supabase. Odczytujemy je w panelu tej usługi. Strona nie udostępnia ich publicznie.',
				'privacy.h.keep': 'Jak długo je trzymamy',
				'privacy.p.keep':
					'Trzymamy wiadomość tak długo, jak jest potrzebna do rozmowy i ewentualnej współpracy. Potem ją usuwamy.',
				'privacy.h.rights': 'Twoje prawa',
				'privacy.p.rights':
					'Możesz poprosić o wgląd w swoje dane, ich poprawienie albo usunięcie. Wystarczy napisać na jeden z adresów powyżej.',
				'privacy.h.more': 'Więcej o zapisie w przeglądarce',
				'privacy.p.more':
					'Szczegóły o języku strony i zasobach zewnętrznych są na stronie o plikach cookie.',
				'cookies.h1': 'Pliki cookie',
				'cookies.lead':
					'Ta strona nie ustawia własnych plików cookie do reklam ani śledzenia. Wybór języka zapisujemy w pamięci przeglądarki.',
				'cookies.h.lang': 'Język strony',
				'cookies.p.lang':
					'Po przełączeniu na PL albo EN przeglądarka zapamiętuje ten wybór pod nazwą leafLang. Możesz go wyczyścić poniżej. Strona wróci wtedy do języka polskiego.',
				'cookies.clear': 'Wyczyść zapisany język',
				'cookies.cleared': 'Zapisany język został wyczyszczony.',
				'cookies.h.other': 'Zasoby zewnętrzne',
				'cookies.p.other':
					'Strona pobiera czcionki z Google Fonts, style z Tailwind CSS i bibliotekę formularza z jsDelivr. Formularz wysyła wiadomość do Supabase. Te usługi mogą zapisywać własne dane techniczne potrzebne do działania.',
			},
			en: {
				'meta.title': 'Leaf Webs · websites for local businesses',
				'meta.description':
					'Leaf Webs builds websites for a workshop, a clinic, a salon or a café. Ready within 2 weeks. The first consultation is free.',
				'meta.projectsTitle': 'Projects · Leaf Webs',
				'meta.projectsDescription':
					'Benchy is a mobile app for discovering, adding and rating benches nearby. A map, saved places and notes shared with other people.',
				'nav.home': 'Home',
				'nav.about': 'About us',
				'nav.stack': 'Stack',
				'nav.offer': 'Offer',
				'nav.projects': 'Projects',
				'nav.contact': 'Order a site',
				'nav.langGroup': 'Site language',
				'nav.menuAria': 'Navigation menu',
				'hero.badge': 'The first consultation is free',
				'hero.h1': 'Your website, ready within 2 weeks',
				'hero.p': 'For a workshop, a clinic, a salon or a café.',
				'hero.cta': 'Book a free call',
				'hero.secondary': 'See the offer',
				'hero.card1.title': 'The call',
				'hero.card1.text':
					'We agree what the place does and what goes on the site.',
				'hero.card2.title': 'The site',
				'hero.card2.text':
					'Help people find your location, opening hours, and contact. Text will introduce your business and help it appear in browsers.',
				'hero.card3.title': 'After delivery',
				'hero.card3.text':
					'Two rounds of changes are included. Care when the hours or prices change.',
				'services.h2': 'What we do',
				'services.p':
					'Leaf Webs builds websites for a workshop, a clinic, a salon or a café. The site has a phone number, a map, opening hours and a form, so a customer can call or write straight away.',
				'services.a.title': 'A site for the place',
				'services.a.text':
					'A brochure site or a company site, matched to what the business does.',
				'services.b.title': 'Text from the call',
				'services.b.text':
					'We agree the offer, the hours and the contact details. The text introduces the business and helps people find it on Google.',
				'services.c.title': 'After delivery',
				'services.c.text':
					'Two rounds of changes and hosting are included. When the hours or prices change, the site can stay under care.',
				'why.h2': 'Why work with us',
				'why.p':
					'From the first call you write to the people who make the site. You know the scope and the price before work starts.',
				'why.a.title': 'Free consultation',
				'why.a.text': 'The first call costs nothing. We agree which package fits.',
				'why.b.title': 'Within 2 weeks',
				'why.b.text': 'The site is ready within 2 weeks of starting the work.',
				'why.c.title': 'Two people',
				'why.c.text':
					'Szymon handles contact and text. Mateusz designs and builds the site.',
				'why.d.title': 'After delivery',
				'why.d.text':
					'Two rounds of changes and hosting are included. Care comes later, when the site needs to stay up to date.',
				'about.h2': 'Meet us',
				'about.p1':
					'From the first call you talk to the people who actually do the work.',
				'about.mateusz.role': 'Design and build',
				'about.szymon.role': 'Contact and content',
				'stack.show': 'Show the stack',
				'stack.hide': 'Hide the stack',
				'stack.h2': 'Tech stack',
				'stack.p':
					'What we use to build websites and apps – from the interface to the database and day-to-day collaboration.',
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
					'A mobile app designed for discovering, adding, and rating benches in your area. It features a map that allows you to collect interesting locations and share your observations with other users.',
				'projects.github': 'View on GitHub',
				'offer.h2': 'Offer',
				'offer.p':
					'For a workshop, a clinic, a barber, a café or a trade. Prices without VAT. Half to start, the rest when the site is ready. Two rounds of changes are included.',
				'offer.includes': 'Included',
				'offer.cta': 'Choose',
				'offer.a.title': 'Brochure site',
				'offer.a.body':
					'A short site for a place people should be able to find.',
				'offer.a.price': '2,199 zł',
				'offer.a.unit': 'one-time',
				'offer.a.f1': 'One to four pages',
				'offer.a.f2': 'Form, map and phone number',
				'offer.a.f3': 'Hosting included',
				'offer.a.f4': 'Two rounds of changes',
				'offer.b.title': 'Company site',
				'offer.b.body':
					'More room for the offer, the people and text you can edit yourself.',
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
				'offer.mobile':
					'A phone app is made to order, from 8,000 zł. A simple scope, one platform.',
				'contact.h2': 'Let’s talk',
				'contact.lead':
					'Tell us what the business does. We’ll reply and say which package fits.',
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
				'contact.consent':
					'I agree to the processing of my personal data in order to handle this inquiry.',
				'contact.captcha': 'Verifying...',
				'contact.captchaOk': 'Success!',
				'contact.captchaPrivacy': 'Privacy',
				'contact.captchaHelp': 'Help',
				'form.err.name': 'Full name is required.',
				'form.err.consent': 'Please agree to the processing of your data.',
				'form.err.captcha': 'Please wait for verification to finish.',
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
				'footer.blurb':
					'Websites for a workshop, a clinic, a salon or a café. Ready within 2 weeks.',
				'footer.services': 'Services',
				'footer.contact': 'Contact',
				'footer.links': 'Useful links',
				'footer.servicesAbout': 'What we do',
				'footer.why': 'Why work with us',
				'footer.app': 'Phone app',
				'footer.privacy': 'Privacy policy',
				'footer.cookies': 'Cookies',
				'footer.rights': 'All rights reserved',
				'meta.privacyTitle': 'Privacy policy · Leaf Webs',
				'meta.privacyDescription':
					'How Leaf Webs handles contact form data and what the site uses.',
				'meta.cookiesTitle': 'Cookies · Leaf Webs',
				'meta.cookiesDescription':
					'What the browser stores on the Leaf Webs site and how to clear the language choice.',
				'privacy.h1': 'Privacy policy',
				'privacy.lead':
					'This page explains what data the site collects and why. Mateusz Sygut and Szymon Nowak, who run Leaf Webs, are responsible for it.',
				'privacy.h.who': 'Who is responsible',
				'privacy.p.who':
					'For personal data questions, write to szymonleafwebs@gmail.com or mateuszleafwebs@gmail.com.',
				'privacy.h.form': 'Contact form',
				'privacy.p.form':
					'When you send a message, we store your name, email address, subject and message. We use them only to handle the inquiry and reply.',
				'privacy.h.store': 'Where messages go',
				'privacy.p.store':
					'Messages are stored in Supabase. We read them in that service’s dashboard. The site does not show them publicly.',
				'privacy.h.keep': 'How long we keep them',
				'privacy.p.keep':
					'We keep a message for as long as it is needed for the conversation and any later work. Then we delete it.',
				'privacy.h.rights': 'Your rights',
				'privacy.p.rights':
					'You can ask to see, correct or delete your data. Write to one of the addresses above.',
				'privacy.h.more': 'More about browser storage',
				'privacy.p.more':
					'Details about the site language and external resources are on the cookies page.',
				'cookies.h1': 'Cookies',
				'cookies.lead':
					'This site does not set its own cookies for ads or tracking. We store the language choice in the browser.',
				'cookies.h.lang': 'Site language',
				'cookies.p.lang':
					'When you switch to PL or EN, the browser remembers that choice under the name leafLang. You can clear it below. The site then returns to Polish.',
				'cookies.clear': 'Clear the saved language',
				'cookies.cleared': 'The saved language has been cleared.',
				'cookies.h.other': 'External resources',
				'cookies.p.other':
					'The site loads fonts from Google Fonts, styles from Tailwind CSS and the form library from jsDelivr. The form sends the message to Supabase. Those services may store their own technical data needed to work.',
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
        const page = document.body?.dataset.page;
        const titleKey =
            page === 'projects'
                ? 'meta.projectsTitle'
                : page === 'privacy'
                  ? 'meta.privacyTitle'
                  : page === 'cookies'
                    ? 'meta.cookiesTitle'
                    : 'meta.title';
        const descriptionKey =
            page === 'projects'
                ? 'meta.projectsDescription'
                : page === 'privacy'
                  ? 'meta.privacyDescription'
                  : page === 'cookies'
                    ? 'meta.cookiesDescription'
                    : 'meta.description';
        const title = resolveText(titleKey);
        if (title) document.title = title;
        const description = resolveText(descriptionKey);
        const meta = document.querySelector('meta[name="description"]');
        if (description && meta) meta.setAttribute('content', description);
        applyAttr('[data-i18n]', 'text');
        applyAttr('[data-i18n-html]', 'html');
        applyAttr('[data-i18n-placeholder]', 'data-i18n-placeholder');
        applyAttr('[data-i18n-aria]', 'data-i18n-aria');
    };

    const updateLangButtons = () => {
        const lang = currentLang();
        for (const { track, pl, en } of LANG_SWITCHES) {
            document.getElementById(track)?.setAttribute('data-lang', lang);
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
