const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

const toggle = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");
const langToggle = document.getElementById("langToggle");

const I18N = {
  pl: {
    nav_scripts: "Skrypty",
    nav_portfolio: "Portfolio",
    nav_why: "Dlaczego my",
    nav_services: "Usługi",
    nav_faq: "FAQ",
    nav_contact: "Kontakt",
    nav_buy: "Kup teraz",
    nav_lang: "EN",
    hero_eyebrow: "Premium FiveM Assets",
    hero_title: "Skrypty FiveM, które podnoszą poziom Twojego serwera",
    hero_desc: "Struna Community to dopracowane, lekkie i estetyczne rozwiązania pod serwery RP. Kupujesz gotowe produkty z jasną dokumentacją, realnym wsparciem i regularnymi aktualizacjami.",
    hero_cta_buy: "Kup skrypty na Tebex",
    hero_cta_discord: "Dołącz na Discord",
    hero_badge_1: "Wydajność i czytelny kod",
    hero_badge_2: "Spójny styl black-gold",
    hero_badge_3: "Wsparcie instalacyjne",
    scripts_title: "Najpopularniejsze skrypty",
    scripts_all: "Zobacz cały sklep",
    tag_bestseller: "BESTSELLER",
    tag_lightweight: "LIGHTWEIGHT",
    ls_meta: "Wersja: 1.2.0 | Autor: Struna",
    ls_desc: "Kinowy loadscreen FiveM: animacja cząsteczek, muzyka z regulacją głośności, realny pasek postępu i log ładowania, aktywny kursor.",
    ls_li_1: "Prawdziwy progress (loadFraction) i logi ładowania",
    ls_li_2: "Muzyka tła + suwak głośności + płynne fade in/out",
    ls_li_3: "Premium UI: ciemne tło, złote akcenty, subtelne animacje",
    ls_li_4: "Dla kogo: serwery RP stawiające na pierwsze wrażenie",
    wm_meta: "Wersja: 1.0.0 | Autor: Struna",
    wm_desc: "Lekki watermark w prawym górnym rogu: złota poświata, czytelna typografia, brak ciężkiego tła i pełna kompatybilność standalone.",
    wm_li_1: "ID gracza + zegar na żywo HH:mm:ss",
    wm_li_2: "Własne logo z pliku <code>ui/logo.png</code>",
    wm_li_3: "Komenda <code>/watermark</code> do ukrycia/pokazania",
    wm_li_4: "Dla kogo: serwery, które chcą czytelnego i lekkiego watermarka",
    btn_buy_tebex: "Kup na Tebex",
    btn_demo: "Prezentacja",
    portfolio_title: "Portfolio i podgląd UI",
    portfolio_link: "Zobacz wideo demo",
    portfolio_item_1: "Loadscreen - styl cinematic",
    portfolio_item_2: "Watermark - styl lightweight",
    portfolio_item_3: "Branding black-gold",
    why_title: "Dlaczego Struna Community",
    why_h3_1: "Czytelna jakość",
    why_h3_2: "Wydajność",
    why_h3_3: "Spójna estetyka",
    why_h3_4: "Szybki kontakt",
    why_p_1: "Interfejsy są przejrzyste, nowoczesne i dobrze wyglądają na każdym monitorze.",
    why_p_2: "Skrypty projektowane pod płynność i stabilność, bez zbędnego obciążenia serwera.",
    why_p_3: "Jedna linia wizualna black-gold dla całej paczki, dzięki czemu serwer wygląda premium.",
    why_p_4: "Support i pytania techniczne ogarniamy przez Discord Struna Community.",
    trust_1: "Gotowe produkty z dokumentacją",
    trust_2: "Przejrzyste wymagania techniczne",
    trust_3: "Stała estetyka premium black-gold",
    services_title: "Usługi developerskie FiveM",
    services_desc: "Wykonujemy skrypty, UI i integracje pod serwery RP. Każdy projekt wyceniamy indywidualnie po krótkim briefie.",
    services_chip_1: "Skrypty custom",
    services_chip_2: "UI / NUI",
    services_chip_3: "Integracje ESX / ox",
    services_price: "Cennik usług: <strong>wycena indywidualna</strong>",
    services_cta: "Wyślij brief na Discord",
    steps_title: "Jak kupić? 3 proste kroki",
    step_1: "Wybierz skrypt w sekcji „Skrypty” lub w sklepie Tebex.",
    step_2: "Przejdź do płatności przez Tebex i finalizuj zakup.",
    step_3: "W razie pytań instalacyjnych dołącz na Discord i napisz do nas.",
    faq_title: "FAQ",
    faq_q_1: "Czy skrypty działają tylko na ESX?",
    faq_a_1: "To zależy od produktu. Przy każdym skrypcie podane są wymagania i kompatybilność.",
    faq_q_2: "Czy dostaję aktualizacje po zakupie?",
    faq_a_2: "Tak, aktualizacje i changelog są realizowane zgodnie z zasadami produktu na Tebex.",
    faq_q_3: "Czy pomagacie z instalacją?",
    faq_a_3: "Tak, podstawowe wsparcie instalacyjne realizujemy przez Discord.",
    faq_q_4: "Jak szybko odpowiadacie na wiadomości?",
    faq_a_4: "Staramy się odpowiadać możliwie szybko. Najsprawniej działa kontakt przez Discord.",
    faq_q_5: "Czy usługi developerskie mają stały cennik?",
    faq_a_5: "Nie. Każde zlecenie jest wyceniane indywidualnie na podstawie zakresu.",
    faq_q_6: "Czy mogę używać skryptu na wielu serwerach?",
    faq_a_6: "Zasady licencji zależą od produktu i platformy sprzedażowej. Szczegóły są w regulaminie i opisie produktu.",
    contact_title: "Kontakt i linki",
    contact_discord: "Dołącz do społeczności Struna Community",
    contact_tebex: "Sklep ze skryptami i aktualną ofertą",
    footer_copy: "© <span id=\"year\"></span> Struna Community. All rights reserved.",
    footer_home: "Powrót na stronę główną",
    footer_rules: "Regulamin / Licencja",
    footer_privacy: "Polityka prywatności",
    footer_support: "Wsparcie Discord",
    legal_tebex_cta: "Sklep Tebex",
    legal_title: "Regulamin i licencja",
    legal_lead: "Poniższy dokument określa podstawowe zasady korzystania z produktów i usług Struna Community. W razie indywidualnych ustaleń obowiązuje również treść zamówienia.",
    legal_q_1: "1. Zakup skryptów i dostęp",
    legal_a_1: "Zakup produktów realizowany jest przez platformę Tebex. Dostęp do plików i licencji jest zgodny z zasadami platformy oraz opisem danego produktu.",
    legal_q_2: "2. Licencja użytkowania",
    legal_a_2: "Skrypty mogą być używane wyłącznie na serwerach należących do nabywcy. Zabrania się odsprzedaży, udostępniania i publikowania produktów jako własnych bez zgody autora.",
    legal_q_3: "3. Aktualizacje produktów",
    legal_a_3: "Aktualizacje udostępniane są zgodnie z opisem produktu i zasadami platformy Tebex. Zakres wsparcia nie obejmuje darmowej realizacji funkcji spoza opisu produktu.",
    legal_q_4: "4. Zwroty i reklamacje",
    legal_a_4: "Zwroty realizowane są zgodnie z polityką platformy sprzedażowej oraz indywidualnymi ustaleniami z klientem. W przypadku problemów technicznych prosimy o kontakt na Discord.",
    legal_q_5: "5. Wsparcie techniczne",
    legal_a_5: "Wsparcie obejmuje pomoc przy podstawowej instalacji i konfiguracji zgodnie z dokumentacją. Rozszerzone wdrożenia i customowe modyfikacje wyceniane są osobno.",
    legal_q_6: "6. Usługi developerskie",
    legal_a_6: "Wszystkie usługi custom podlegają wycenie indywidualnej. Zakres, termin i koszt ustalane są przed rozpoczęciem prac i potwierdzane w wiadomości lub ofercie.",
    privacy_title: "Polityka prywatności",
    privacy_lead: "Niniejsza polityka opisuje podstawowe zasady przetwarzania danych w ramach strony Struna Community.",
    privacy_q_1: "1. Administrator danych",
    privacy_a_1: "Administratorem danych jest właściciel marki Struna Community. Kontakt podstawowy: <a href=\"https://discord.gg/NcTzUFNVcD\" target=\"_blank\" rel=\"noopener noreferrer\">Discord</a>.",
    privacy_q_2: "2. Jakie dane mogą być przetwarzane",
    privacy_a_2: "W przypadku kontaktu mogą być przetwarzane dane podane dobrowolnie przez użytkownika, np. nazwa konta Discord lub treść wiadomości.",
    privacy_q_3: "3. Cel przetwarzania",
    privacy_a_3: "Dane przetwarzane są wyłącznie w celu obsługi zapytań, realizacji zamówień i wsparcia technicznego.",
    privacy_q_4: "4. Udostępnianie danych",
    privacy_a_4: "Dane nie są sprzedawane podmiotom trzecim. Płatności i zamówienia realizowane przez platformy zewnętrzne (np. Tebex) podlegają ich politykom prywatności.",
    privacy_q_5: "5. Prawa użytkownika",
    privacy_a_5: "Użytkownik ma prawo do wglądu, poprawiania i żądania usunięcia swoich danych w zakresie przewidzianym przez obowiązujące przepisy.",
  },
  en: {
    nav_scripts: "Scripts",
    nav_portfolio: "Portfolio",
    nav_why: "Why us",
    nav_services: "Services",
    nav_faq: "FAQ",
    nav_contact: "Contact",
    nav_buy: "Buy now",
    nav_lang: "PL",
    hero_eyebrow: "Premium FiveM Assets",
    hero_title: "FiveM scripts that elevate your server",
    hero_desc: "Struna Community delivers polished, lightweight and aesthetic solutions for RP servers. You get ready-to-use products with clear documentation, real support and regular updates.",
    hero_cta_buy: "Buy scripts on Tebex",
    hero_cta_discord: "Join Discord",
    hero_badge_1: "Performance and clean code",
    hero_badge_2: "Consistent black-gold style",
    hero_badge_3: "Installation support",
    scripts_title: "Most popular scripts",
    scripts_all: "View full store",
    tag_bestseller: "BESTSELLER",
    tag_lightweight: "LIGHTWEIGHT",
    ls_meta: "Version: 1.2.0 | Author: Struna",
    ls_desc: "Cinematic FiveM loadscreen: particle animation, music volume control, real progress bar and loading logs, plus active cursor.",
    ls_li_1: "Real progress (loadFraction) and loading logs",
    ls_li_2: "Background music + volume slider + smooth fade in/out",
    ls_li_3: "Premium UI: dark background, gold accents, subtle animations",
    ls_li_4: "For who: RP servers focused on first impression",
    wm_meta: "Version: 1.0.0 | Author: Struna",
    wm_desc: "Lightweight top-right watermark: golden glow, readable typography, no heavy background and full standalone compatibility.",
    wm_li_1: "Player ID + live HH:mm:ss clock",
    wm_li_2: "Custom logo from <code>ui/logo.png</code>",
    wm_li_3: "<code>/watermark</code> command to hide/show",
    wm_li_4: "For who: servers needing a clean lightweight watermark",
    btn_buy_tebex: "Buy on Tebex",
    btn_demo: "Demo",
    portfolio_title: "Portfolio and UI preview",
    portfolio_link: "Watch video demo",
    portfolio_item_1: "Loadscreen - cinematic style",
    portfolio_item_2: "Watermark - lightweight style",
    portfolio_item_3: "Black-gold branding",
    why_title: "Why Struna Community",
    why_h3_1: "Readable quality",
    why_h3_2: "Performance",
    why_h3_3: "Consistent aesthetics",
    why_h3_4: "Fast contact",
    why_p_1: "Interfaces are clear, modern and look great on every screen.",
    why_p_2: "Scripts are built for smoothness and stability without unnecessary load.",
    why_p_3: "One black-gold visual line across assets makes your server feel premium.",
    why_p_4: "Support and technical questions are handled via Struna Community Discord.",
    trust_1: "Ready products with documentation",
    trust_2: "Clear technical requirements",
    trust_3: "Consistent premium black-gold style",
    services_title: "FiveM development services",
    services_desc: "We build custom scripts, UI and integrations for RP servers. Every project is priced individually after a short brief.",
    services_chip_1: "Custom scripts",
    services_chip_2: "UI / NUI",
    services_chip_3: "ESX / ox integrations",
    services_price: "Service pricing: <strong>individual quote</strong>",
    services_cta: "Send brief on Discord",
    steps_title: "How to buy? 3 simple steps",
    step_1: "Pick a script in the 'Scripts' section or directly in the Tebex store.",
    step_2: "Complete checkout through Tebex.",
    step_3: "For installation help, join Discord and message us.",
    faq_title: "FAQ",
    faq_q_1: "Do scripts work only on ESX?",
    faq_a_1: "It depends on the product. Compatibility and requirements are listed per script.",
    faq_q_2: "Do I get updates after purchase?",
    faq_a_2: "Yes, updates and changelog are delivered according to Tebex product rules.",
    faq_q_3: "Do you help with installation?",
    faq_a_3: "Yes, we provide basic installation support via Discord.",
    faq_q_4: "How fast do you respond?",
    faq_a_4: "We aim to reply as fast as possible. Discord is the quickest channel.",
    faq_q_5: "Do development services have fixed pricing?",
    faq_a_5: "No. Each custom order is quoted individually based on scope.",
    faq_q_6: "Can I use one script on multiple servers?",
    faq_a_6: "License terms depend on the product and sales platform. See rules and product description.",
    contact_title: "Contact and links",
    contact_discord: "Join the Struna Community Discord",
    contact_tebex: "Store with scripts and latest offers",
    footer_copy: "© <span id=\"year\"></span> Struna Community. All rights reserved.",
    footer_home: "Back to homepage",
    footer_rules: "Terms / License",
    footer_privacy: "Privacy policy",
    footer_support: "Discord support",
    legal_tebex_cta: "Tebex store",
    legal_title: "Terms and license",
    legal_lead: "This document defines the basic rules for using Struna Community products and services. In case of individual arrangements, the order agreement also applies.",
    legal_q_1: "1. Script purchase and access",
    legal_a_1: "Products are sold through Tebex. Access to files and licenses follows platform rules and each product description.",
    legal_q_2: "2. Usage license",
    legal_a_2: "Scripts may only be used on servers owned by the buyer. Reselling, sharing, or republishing as your own is prohibited without author consent.",
    legal_q_3: "3. Product updates",
    legal_a_3: "Updates are provided according to product description and Tebex policies. Support scope does not include free implementation of features outside product description.",
    legal_q_4: "4. Refunds and complaints",
    legal_a_4: "Refunds are handled according to sales platform policy and individual arrangements. For technical issues, contact us on Discord.",
    legal_q_5: "5. Technical support",
    legal_a_5: "Support includes help with basic installation and configuration according to documentation. Extended deployments and custom modifications are priced separately.",
    legal_q_6: "6. Development services",
    legal_a_6: "All custom services are individually quoted. Scope, timeline and cost are agreed before work starts and confirmed in message or offer.",
    privacy_title: "Privacy policy",
    privacy_lead: "This policy outlines the basic rules for processing data on the Struna Community website.",
    privacy_q_1: "1. Data controller",
    privacy_a_1: "The data controller is the owner of Struna Community brand. Primary contact: <a href=\"https://discord.gg/NcTzUFNVcD\" target=\"_blank\" rel=\"noopener noreferrer\">Discord</a>.",
    privacy_q_2: "2. What data may be processed",
    privacy_a_2: "When contacting us, data provided voluntarily by the user may be processed, e.g., Discord account name or message content.",
    privacy_q_3: "3. Purpose of processing",
    privacy_a_3: "Data is processed only to handle inquiries, fulfill orders, and provide technical support.",
    privacy_q_4: "4. Data sharing",
    privacy_a_4: "Data is not sold to third parties. Payments and orders handled by external platforms (e.g., Tebex) are subject to their privacy policies.",
    privacy_q_5: "5. User rights",
    privacy_a_5: "Users have the right to access, correct and request deletion of their data within applicable law.",
  },
};

function applyLanguage(lang) {
  const set = I18N[lang] || I18N.pl;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (!key || set[key] === undefined) return;
    el.innerHTML = set[key];
  });

  if (langToggle) {
    const segments = langToggle.querySelectorAll(".lang-seg");
    segments.forEach((seg) => {
      seg.classList.toggle("is-active", seg.dataset.lang === lang);
    });
    langToggle.setAttribute("data-active", lang);
  }

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
  localStorage.setItem("struna_lang", lang);
}

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    nav.classList.toggle("open");
  });

  nav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => nav.classList.remove("open"));
  });

  document.addEventListener("click", (event) => {
    if (!nav.classList.contains("open")) return;
    const clickInsideNav = nav.contains(event.target);
    const clickToggle = toggle.contains(event.target);
    if (!clickInsideNav && !clickToggle) nav.classList.remove("open");
  });
}

if (langToggle) {
  langToggle.addEventListener("click", (event) => {
    const button = event.target.closest(".lang-seg");
    if (!button || !button.dataset.lang) return;
    applyLanguage(button.dataset.lang);
  });
}

applyLanguage(localStorage.getItem("struna_lang") || "pl");
