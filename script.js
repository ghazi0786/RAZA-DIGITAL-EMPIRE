(() => {
  "use strict";

  const $ = (s, p = document) => p.querySelector(s);
  const $$ = (s, p = document) => [...p.querySelectorAll(s)];

  const main = $("#mainContent");
  if (!main) return;

  const siteFooter = $(".footer");
  const footerLinks = $(".footer-links", siteFooter);
  const footerCopyright = $(".copyright", siteFooter);

  const STORAGE_KEY = "rde-language";

  const readLanguage = () => {
    try {
      return localStorage.getItem(STORAGE_KEY) === "ur" ? "ur" : "en";
    } catch {
      return "en";
    }
  };

  let language = readLanguage();
  const originalHome = main.innerHTML;
  let currentCategory = null;

  const translations = {
    en: {
      searchPlaceholder: "Search anything...",
      searchButton: "Search",
      searchEmpty: "Please enter something to search.",
      searchNoResults: "No matching content found.",
      searchResults: "Search Results",
      home: "Home",
      games: "Games",
      apps: "Apps",
      wallpapers: "Images",
      islamic: "Islamic",
      welcome: "WELCOME TO RDE",
      heroTitle: "Explore a Smarter Digital World",
      heroDescription: "Apps, Games, Images and Digital Resources.",
      categories: "Explore Categories",
      onlineApps: "Online Apps",
      offlineApps: "Offline Apps",
      onlineGames: "Online Games",
      offlineGames: "Offline Games",
      desktop: "Desktop Applications",
      tools: "Tools",
      digitalTools: "Digital Tools",
      islamicSection: "Islamic Section",
      latest: "Latest Updates",
      latestMessage: "Games, Apps, Images, Software and Islamic Information will be added soon.",
      language: "Language",
      about: "About Us",
      privacy: "Privacy Policy",
      share: "Share Website",
      contact: "Contact Us",
      back: "Back",
      comingSoon: "Coming Soon",
      rdeCalculator: "RDE Calculator",
      qrScanner: "QR Scanner",
      qrGenerator: "QR Code Generator",
      imageToPdf: "Image to PDF",
      pdfToImage: "PDF to Image",
      pdfSplitter: "PDF Splitter",
      imageCompressor: "Image Compressor",
      pdfMerger: "PDF Merger",
      imageCropper: "Image Cropper",
      imageConverter: "Image Converter",
      imageBackgroundRemover: "Image Background Remover",
      imageWatermark: "Image Watermark",
      imageColorPicker: "Image Color Picker",
      imageTextExtractor: "Image Text Extractor",
      imageToBase64: "Image to Base64",
      imageCollageMaker: "Image Collage Maker",
      photoEditor: "Photo Editor",
      typingSpeedTest: "Typing Speed Test",
      notes: "Notes",
      stopwatch: "Stopwatch",
      videoCompressor: "Video Compressor",
      videoConverter: "Video Converter",
      imageToVideo: "Image to Video",
      equalizer: "Equalizer",
      audioConverter: "Audio Converter",
      audioMerger: "Audio Merger",
      stylishFonts: "Stylish Fonts",
      textToEmoji: "Text to Emoji",
      onlineTextCase: "Text Case",
      invoiceMaker: "Invoice Maker",
      receiptMaker: "Receipt Maker",
      barcodeGenerator: "Barcode Generator",
      businessCard: "Business Card",
      priceTagMaker: "Price Tag Maker",
      colorLibrary: "Color Library",
      bookMaker: "Book Maker",
      videoEditor: "Video Editor",
      categoryMessage: "Content in this section will be added soon.",
      shareError: "Sharing is not available on this device.",
      copyright: "© 2026 RAZA DIGITAL EMPIRE. All Rights Reserved."
    },

    ur: {
      searchPlaceholder: "کچھ بھی تلاش کریں...",
      searchButton: "تلاش",
      searchEmpty: "براہ کرم تلاش کے لیے کچھ لکھیں۔",
      searchNoResults: "کوئی متعلقہ مواد نہیں ملا۔",
      searchResults: "تلاش کے نتائج",
      home: "ہوم",
      games: "گیمز",
      apps: "ایپس",
      wallpapers: "تصاویر",
      islamic: "اسلامی",
      welcome: "RDE میں خوش آمدید",
      heroTitle: "ایک بہتر ڈیجیٹل دنیا دریافت کریں",
      heroDescription: "ایپس، گیمز، وال پیپرز اور ڈیجیٹل سہولیات۔",
      categories: "کیٹیگریز دیکھیں",
      onlineApps: "آن لائن ایپس",
      offlineApps: "آف لائن ایپس",
      onlineGames: "آن لائن گیمز",
      offlineGames: "آف لائن گیمز",
      desktop: "کمپیوٹر ایپلی کیشنز",
      tools: "ٹولز",
      digitalTools: "ڈیجیٹل ٹولز",
      islamicSection: "اسلامی سیکشن",
      latest: "تازہ ترین اپ ڈیٹس",
      latestMessage: "گیمز، ایپس، وال پیپرز، سافٹ ویئر اور اسلامی معلومات جلد شامل کی جائیں گی۔",
      language: "زبان",
      about: "ہمارے بارے میں",
      privacy: "پرائیویسی پالیسی",
      share: "ویب سائٹ شیئر کریں",
      contact: "رابطہ کریں",
      back: "واپس",
      comingSoon: "جلد دستیاب ہوگا",
      rdeCalculator: "آر ڈی ای کیلکولیٹر",
      qrScanner: "کیو آر اسکینر",
      qrGenerator: "کیو آر کوڈ جنریٹر",
      imageToPdf: "تصویر سے پی ڈی ایف",
      pdfToImage: "پی ڈی ایف سے تصویر",
      pdfSplitter: "پی ڈی ایف اسپلٹر",
      imageCompressor: "امیج کمپریسر",
      pdfMerger: "پی ڈی ایف مرجر",
      imageCropper: "امیج کراپر",
      imageConverter: "امیج کنورٹر",
      imageBackgroundRemover: "امیج بیک گراؤنڈ ریموور",
      imageWatermark: "امیج واٹرمارک",
      imageColorPicker: "امیج کلر پکر",
      imageTextExtractor: "امیج ٹیکسٹ ایکسٹریکٹر",
      imageToBase64: "امیج ٹو بیس 64",
      imageCollageMaker: "امیج کولیج میکر",
      photoEditor: "فوٹو ایڈیٹر",
      typingSpeedTest: "ٹائپنگ اسپیڈ ٹیسٹ",
      notes: "نوٹس",
      stopwatch: "اسٹاپ واچ",
      videoCompressor: "ویڈیو کمپریسر",
      videoConverter: "ویڈیو کنورٹر",
      imageToVideo: "امیج ٹو ویڈیو",
      equalizer: "ایکولائزر",
      audioConverter: "آڈیو کنورٹر",
      audioMerger: "آڈیو مرجر",
      stylishFonts: "اسٹائلش فونٹس",
      textToEmoji: "ٹیکسٹ ٹو ایموجی",
      onlineTextCase: "ٹیکسٹ کیس",
      invoiceMaker: "بل بنانے والا",
      receiptMaker: "رسید بنانے والا",
      barcodeGenerator: "بارکوڈ جنریٹر",
      businessCard: "بزنس کارڈ",
      priceTagMaker: "پرائس ٹیگ میکر",
      colorLibrary: "کلر لائبریری",
      bookMaker: "کتاب بنانے والا",
      videoEditor: "ویڈیو ایڈیٹر",
      categoryMessage: "اس سیکشن کا مواد جلد شامل کیا جائے گا۔",
      shareError: "اس ڈیوائس پر شیئر کی سہولت دستیاب نہیں۔",
      copyright: "© 2026 رضا ڈیجیٹل ایمپائر۔ جملہ حقوق محفوظ ہیں۔"
    }
  };

  const text = key => translations[language][key] || key;

  const categories = [
    { id: "online-apps", key: "onlineApps", name: "Online Apps", words: ["online apps", "apps", "آن لائن ایپس"] },
    { id: "offline-apps", key: "offlineApps", name: "Offline Apps", words: ["offline apps", "آف لائن ایپس"] },
    { id: "online-games", key: "onlineGames", name: "Online Games", words: ["online games", "games", "آن لائن گیمز"] },
    { id: "offline-games", key: "offlineGames", name: "Offline Games", words: ["offline games", "گیمز", "آف لائن گیمز"] },
    { id: "wallpapers", key: "wallpapers", name: "Images", words: ["images", "wallpapers", "تصاویر", "وال پیپرز"] },
    { id: "desktop-applications", key: "desktop", name: "Desktop Applications", words: ["desktop applications", "software", "pc applications", "pc games", "سافٹ ویئر"] },
    { id: "digital-tools", key: "digitalTools", name: "Digital Tools", words: ["digital tools", "tools", "ڈیجیٹل ٹولز"] },
    { id: "islamic-section", key: "islamicSection", name: "Islamic Section", words: ["islamic", "islamic section", "اسلامی"] }
  ];

  const islamicItems = [
    ["Holy Quran", "قرآن پاک", "holy-quran", ["quran", "quran pak", "holy quran", "قرآن", "قرآن پاک"]],
    ["99 Names of Allah", "اللہ کے 99 نام", "99-names-of-allah", ["99 names", "names of allah", "asma ul husna", "اللہ کے نام"]],
    ["Kalimas", "کلمے", "kalimas", ["kalima", "kalimas", "کلمہ", "کلمے"]],
    ["Hadith", "احادیث", "hadith", ["hadith", "hadees", "ahadith", "احادیث", "حدیث"]],
    ["Seerah of Prophet ﷺ", "سیرت النبی ﷺ", "seerah-of-prophet", ["seerah", "sirah", "prophet", "سیرت", "سیرت النبی"]],
    ["Durood Sharif", "درود شریف", "durood-sharif", ["durood", "darood", "durood sharif", "درود", "درود شریف"]],
    ["Supplications", "دعائیں", "supplications", ["dua", "duas", "supplications", "دعائیں", "دعا"]],
    ["Prayer Method", "نماز کا طریقہ", "prayer-method", ["prayer", "namaz", "salah", "نماز", "نماز کا طریقہ"]],
    ["Virtues of Friday", "جمعہ کی فضیلت", "virtues-of-friday", ["friday", "jummah", "juma", "جمعہ", "جمعہ کی فضیلت"]],
    ["Fasting", "روزہ", "fasting", ["fasting", "roza", "sawm", "روزہ", "روزے"]],
    ["Zakat", "زکوٰۃ", "zakat", ["zakat", "zakaat", "زکوٰۃ", "زکات"]],
    ["Hajj & Umrah", "حج و عمرہ", "hajj-umrah", ["hajj", "umrah", "حج", "عمرہ"]],
    ["Wazaif", "وظائف", "wazaif", ["wazaif", "wazifa", "وظائف", "وظیفہ"]],
    ["Islamic Events", "اسلامی واقعات", "islamic-events", ["islamic events", "events", "واقعات", "اسلامی واقعات"]],
    ["Donation", "عطیہ", "donation", ["donation", "charity", "sadqah", "عطیہ", "صدقہ", "خیرات"]]
  ].map(([name, urdu, id, words]) => ({
    name,
    urdu,
    id,
    words,
    type: "islamic",
    url: `islamic.html#${id}`
  }));

  function normalize(value) {
    return String(value || "")
      .toLocaleLowerCase()
      .trim()
      .replace(/[ً-ٰٟـ]/g, "")
      .replace(/\s+/g, " ");
  }

  function setText(selector, value) {
    const element = $(selector);
    if (element) element.textContent = value;
  }

  function setLanguageText(element, value) {
    if (!element) return;
    element.textContent = value;
    element.lang = language;
    element.dir = language === "ur" ? "rtl" : "ltr";
  }

  function saveLanguage() {
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch {}
  }

  function updateMenu() {
    setText(
      "#languageButton",
      `${text("language")}: ${language === "en" ? "English" : "اردو"}`
    );

    const menuLinks = {
      "about.html": "about",
      "privacy.html": "privacy",
      "about.html#contact": "contact"
    };

    $$("#menuPanel a").forEach(link => {
      const key = menuLinks[link.getAttribute("href")];
      if (key) setLanguageText(link, text(key));
    });
  }

  function applyLanguage() {
    const t = translations[language];

    document.documentElement.lang = language;
    document.documentElement.dir = "ltr";
    document.body.dir = "ltr";

    const input = $("#searchInput");
    if (input) {
      input.placeholder = t.searchPlaceholder;
      input.lang = language;
    }

    setText("#searchButton", t.searchButton);

    $$("[data-nav]").forEach(element => {
      const key = element.dataset.nav;
      if (t[key]) setLanguageText(element, t[key]);
    });

    setText(".hero-label", t.welcome);
    setText(".hero-content h2", t.heroTitle);
    setText(".hero-description", t.heroDescription);
    setText(".section-title", t.categories);
    setText(".updates-title", t.latest);
    setText(".information-message", t.latestMessage);

    $$("[data-category-label]").forEach(element => {
      const item = categories.find(
        category => category.id === element.dataset.categoryLabel
      );
      if (item) setLanguageText(element, text(item.key));
    });

    $$("[data-footer]").forEach(element => {
      const key = element.dataset.footer;
      if (t[key]) setLanguageText(element, t[key]);
    });

    setText("#shareButton", t.share);
    setText("#footerShareButton", t.share);
    setText("#copyrightText", "© 2026 RAZA DIGITAL EMPIRE. All Rights Reserved.");
    setText(".copyright", "© 2026 RAZA DIGITAL EMPIRE. All Rights Reserved.");

    updateMenu();

    if (currentCategory) {
      renderCategory(currentCategory, false);
    }

    saveLanguage();
  }

  /* MENU */

  const menuButton = $("#menuButton");
  const menuPanel = $("#menuPanel");

  function closeMenu() {
    if (!menuPanel || !menuButton) return;
    menuPanel.hidden = true;
    menuButton.setAttribute("aria-expanded", "false");
  }

  if (menuButton && menuPanel) {
    menuButton.addEventListener("click", () => {
      const opening = menuPanel.hidden;
      menuPanel.hidden = !opening;
      menuButton.setAttribute("aria-expanded", String(opening));
    });

    document.addEventListener("click", event => {
      if (
        !menuPanel.hidden &&
        !menuPanel.contains(event.target) &&
        !menuButton.contains(event.target)
      ) {
        closeMenu();
      }
    });
  }

  $("#languageButton")?.addEventListener("click", () => {
    language = language === "en" ? "ur" : "en";
    applyLanguage();
    closeMenu();
  });

  /* SHARE */

  async function shareWebsite() {
    const url = window.location.origin + window.location.pathname;

    try {
      if (navigator.share) {
        await navigator.share({
          title: "RAZA DIGITAL EMPIRE",
          text: "Explore a Smarter Digital World",
          url
        });
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url);
        alert(language === "ur" ? "ویب سائٹ کا لنک کاپی ہوگیا۔" : "Website link copied.");
      } else {
        window.prompt("Copy website link:", url);
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        alert(text("shareError"));
      }
    }
  }

  $("#shareButton")?.addEventListener("click", () => {
    closeMenu();
    shareWebsite();
  });

  $("#footerShareButton")?.addEventListener("click", shareWebsite);

  /* CATEGORY PAGES AND HISTORY */

  function findCategory(id) {
    return categories.find(item => item.id === id);
  }

  function categoryFromHash() {
    const match = location.hash.match(/^#category-(.+)$/);
    return match ? findCategory(match[1]) : null;
  }

  function updateSelectedNavigation(categoryId = null) {
    const links = $$(".navigation a");
    links.forEach(link => {
      link.classList.remove("is-selected");
      link.removeAttribute("aria-current");
    });

    const categoryNav = {
      "online-games": "games",
      "offline-games": "games",
      "online-apps": "apps",
      "offline-apps": "apps",
      "desktop-applications": "apps",
      "wallpapers": "wallpapers",
      "digital-tools": "tools"
    };
    const selectedNav = categoryId ? categoryNav[categoryId] : "home";
    const selectedLink = links.find(link => link.dataset.nav === selectedNav);
    if (selectedLink) {
      selectedLink.classList.add("is-selected");
      selectedLink.setAttribute("aria-current", "page");
    }
  }

  function renderCategory(category, scroll = true) {
    currentCategory = category;
    updateSelectedNavigation(category.id);

    const isToolsCategory = category.id === "digital-tools";

    main.innerHTML = `
      ${isToolsCategory ? `<style>
        .tools-page{width:100%;margin:0;padding:0;border:0;border-radius:0;background:#092f78;box-shadow:none}
        .tools-page .tools-heading{padding:30px 15px;text-align:center;background:linear-gradient(110deg,#061e50,#092f78);border-bottom:2px solid #e8bd55}
        .tools-page .back-button{display:block;margin:0 0 12px;padding:10px 18px;background:#061e50;color:#e8bd55;border:1px solid #e8bd55;border-radius:8px;font-size:16px}
        .tools-page .updates-title{margin:15px 0 0;color:#e8bd55;font-family:Georgia,serif;font-size:clamp(30px,5vw,42px);text-align:center}
        .tools-page .category-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px;padding:25px 5%;background:#092f78}
        @media(max-width:600px){.tools-page .category-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;padding:18px 12px}}
      </style>` : ""}
      <section class="${isToolsCategory ? "tools-page" : "content-panel category-coming-soon"}">
        <div class="${isToolsCategory ? "tools-heading" : ""}">
          <button class="back-button" type="button" data-action="back">
            ← ${text("back")}
          </button>
          <h2 class="updates-title"></h2>
        </div>
        <p class="information-message"></p>
        ${isToolsCategory
          ? '<div class="category-grid tools-grid"><a class="category-card" href="calculator.html" data-calculator-link><svg class="category-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.53" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="2" width="16" height="20" rx="2"/><rect x="7" y="5" width="10" height="4" rx="1"/><path d="M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01M16 17h.01"/></svg><span data-calculator-label></span></a><a class="category-card" href="qr-scanner.html" data-qr-scanner-link><svg class="category-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.53" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3"/><path d="M7 7h4v4H7zM13 7h4v4h-4zM7 13h4v4H7zM14 14h1v1h-1zM17 13v2M14 17h3v-1"/></svg><span data-qr-scanner-label></span></a><a class="category-card" href="qr-generator.html" data-qr-generator-link><svg class="category-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.53" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3z"/><path d="M14 14h3v3h-3zM19 14h2v2h-2zM19 19h2v2h-2zM14 19h2v2h-2z"/></svg><span data-qr-generator-label></span></a><a class="category-card" href="Image-to-PDF.html" data-image-to-pdf-link><svg class="category-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.53" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21M14 21h7M17.5 18.5V21"/></svg><span data-image-to-pdf-label></span></a><a class="category-card" href="PDF-to-Image.html" data-pdf-to-image-link><svg class="category-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.53" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8"/></svg><span data-pdf-to-image-label></span></a><a class="category-card" href="PDF-Splitter.html" data-pdf-splitter-link><svg class="category-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="28" height="28" fill="none" stroke="#E8BD55" stroke-width="4.08" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="19" height="48" rx="2"/><rect x="42" y="7" width="19" height="48" rx="2"/><path d="M7 18h11M7 25h11M46 18h11M46 25h11"/><path d="M24 32h15m-6-6 6 6-6 6"/></svg><span data-pdf-splitter-label></span></a><a class="category-card" href="Image-Compressor.html" data-image-compressor-link><svg class="category-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.53" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7V4h3M17 4h3v3M20 17v3h-3M7 20H4v-3"/><path d="M8 8h8v8H8z"/><path d="m10 10 4 4M14 10l-4 4"/></svg><span data-image-compressor-label></span></a><a class="category-card" href="PDF-Merger.html" data-pdf-merger-link><svg class="category-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.53" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h3M15 17h1"/></svg><span data-pdf-merger-label></span></a><a class="category-card" href="Image-Cropper.html" data-image-cropper-link><svg class="category-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.53" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8V5a2 2 0 0 1 2-2h3M16 3h3a2 2 0 0 1 2 2v3M21 16v3a2 2 0 0 1-2 2h-3M8 21H5a2 2 0 0 1-2-2v-3"/><path d="M8 8h8v8H8z"/></svg><span data-image-cropper-label></span></a><a class="category-card" href="Image-Converter.html" data-image-converter-link><svg class="category-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#E8BD55" stroke-width="1.53" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h7v7H4z M13 13h7v7h-7z M13 5h6m-2-2 2 2-2 2 M5 13v6m-2-2 2 2 2-2"/></svg><span data-image-converter-label></span></a><a class="category-card" href="Image-Background-Remover.html" data-image-background-remover-link><svg class="category-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#E8BD55" stroke-width="1.53" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16v16H4z"/><circle cx="9" cy="9" r="2"/><path d="m5 18 5-5 3 3 2-2 4 4"/><path d="M17 3v4M15 5h4"/></svg><span data-image-background-remover-label></span></a><a class="category-card" href="Image-Watermark.html" data-image-watermark-link><svg class="category-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#E8BD55" stroke-width="1.53" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.5-3.5L5 21"/><path d="M19 2v6M16 5h6"/></svg><span data-image-watermark-label></span></a><a class="category-card" href="Image-Text-Extractor.html" data-image-text-extractor-link><svg class="category-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#E8BD55" stroke-width="1.53" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 6.1H3"/><path d="M21 12.1H3"/><path d="M15.1 18H3"/></svg><span data-image-text-extractor-label></span></a><a class="category-card" href="Image-to-Base64.html" data-image-to-base64-link><svg class="category-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#E8BD55" stroke-width="1.53" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13v7m0-7h2m3 0h3a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1h-2a1 1 0 0 0-1 1v1a1 1 0 0 0 1 1h3"/></svg><span data-image-to-base64-label></span></a><a class="category-card" href="Image-Color-Picker.html" data-image-color-picker-link><svg class="category-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#E8BD55" stroke-width="1.53" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18h1.2a2.3 2.3 0 0 0 1.7-3.8 1.5 1.5 0 0 1 1.1-2.5H18a3 3 0 0 0 3-3c0-4.8-4-8.7-9-8.7Z"/><circle cx="7.5" cy="10" r="1"/><circle cx="11" cy="7" r="1"/><circle cx="16" cy="8" r="1"/><circle cx="8" cy="15" r="1"/></svg><span data-image-color-picker-label></span></a><a class="category-card" href="Image-Collage-Maker.html" data-image-collage-maker-link><svg class="category-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="28" height="28" fill="none" stroke="#E8BD55" stroke-width="4.08" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="7" width="54" height="50" rx="3"/><path d="M32 7V57M5 32H32"/></svg><span data-image-collage-maker-label></span></a><a class="category-card" href="Photo-Editor.html" data-photo-editor-link><svg class="category-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="28" height="28" fill="none" stroke="#E8BD55" stroke-width="4.08" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 22h11l5-7h14l5 7h11v29H9z"/><circle cx="32" cy="36" r="10"/><path d="M47 29h.1"/></svg><span data-photo-editor-label></span></a><a class="category-card" href="Typing-Speed-Test.html" data-typing-speed-test-link><svg class="category-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="28" height="28" fill="none" stroke="#E8BD55" stroke-width="4.08" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="32" width="54" height="23" rx="3"/><path d="M12 39h5m5 0h5m5 0h5m5 0h5m5 0h5M17 47h5m5 0h5m5 0h5m5 0h5M23 52h18"/><path d="M36 25V8m-7 7 7-7 7 7"/></svg><span data-typing-speed-test-label></span></a><a class="category-card" href="Notes.html" data-notes-link><svg class="category-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.53" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h8l4 4v5M14 3v4h4M6 3v18h7"/><path d="M9 11h5M9 14h3"/><path d="m14 19 5-5 2 2-5 5-3 1z"/></svg><span data-notes-label></span></a><a class="category-card" href="Stopwatch.html" data-stopwatch-link><svg class="category-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="28" height="28" fill="none" stroke="#E8BD55" stroke-width="4.08" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="32" cy="36" r="21"/><path d="M32 15V8M25 8h14M32 36V23M32 36l10 7M47 12l5 5"/></svg><span data-stopwatch-label></span></a><a class="category-card" href="Video-Compressor.html" data-video-compressor-link><svg class="category-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="28" height="28" fill="none" stroke="#E8BD55" stroke-width="4.08" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="17" width="36" height="30" rx="4"/><path d="m43 26 13-7v26l-13-7M18 25l13 7-13 7zM32 8v8M26 11l6 6 6-6"/></svg><span data-video-compressor-label></span></a><a class="category-card" href="Video-Converter.html" data-video-converter-link><svg class="category-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#E8BD55" stroke-width="1.53" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 7A8 8 0 0 0 4 8l-1 2M3 6v4h4M6 17a8 8 0 0 0 14-1l1-2m0 4v-4h-4"/><rect x="8" y="8" width="8" height="8" rx="1.5"/><path d="m11 10 3 2-3 2z" fill="#E8BD55"/></svg><span data-video-converter-label></span></a><a class="category-card" href="Image-to-Video.html" data-image-to-video-link><svg class="category-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="28" height="28" fill="none" stroke="#E8BD55" stroke-width="4.08" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="8" width="37" height="43" rx="4"/><rect x="17" y="17" width="37" height="39" rx="4"/><path d="m31 28 13 8-13 8z"/></svg><span data-image-to-video-label></span></a><a class="category-card" href="Equalizer.html?v=20261226-8" data-equalizer-link><svg class="category-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#E8BD55" stroke-width="1.53" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4v16M10 4v16M16 4v16M22 4v16M2 9h4M8 15h4M14 7h4M20 12h3"/></svg><span data-equalizer-label></span></a><a class="category-card" href="Audio-Converter.html" data-audio-converter-link><svg class="category-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#E8BD55" stroke-width="1.53" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg><span data-audio-converter-label></span></a><a class="category-card" href="Audio-Merger.html" data-audio-merger-link><svg class="category-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#E8BD55" stroke-width="1.53" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7v10M7 10v4M10 4v16M14 8v8M17 5v14M20 9v6M2 12h20"/></svg><span data-audio-merger-label></span></a><a class="category-card" href="Stylish-Fonts.html" data-stylish-fonts-link><svg class="category-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.53" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path transform="scale(0.24)" d="M26 80V18H52C79 18 78 51 52 51H26M52 51L80 80M80 80Q94 91 93 77Q92 69 83 69" stroke-width="6.375"/></svg><span data-stylish-fonts-label></span></a><a class="category-card" href="Text-to-Emoji.html" data-text-to-emoji-link><svg class="category-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#E8BD55" stroke-width="1.53" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/></svg><span data-text-to-emoji-label></span></a><a class="category-card" href="text%20case.html" data-online-text-case-link><svg class="category-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#E8BD55" stroke-width="1.53" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19 9 5l5 14M6 14h6"/><path d="M15.5 12.5c.8-1 2.7-1 3.5 0 .4.5.5 1 .5 1.8v4.2M19.5 16h-2.2c-2.4 0-2.4 3 0 3h2.2"/></svg><span data-online-text-case-label></span></a><a class="category-card" href="Color-Library.html" data-color-library-link><svg class="category-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#E8BD55" stroke-width="1.53" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18h1.2a2.3 2.3 0 0 0 1.7-3.8 1.5 1.5 0 0 1 1.1-2.5H18a3 3 0 0 0 3-3c0-4.8-4-8.7-9-8.7Z"/><circle cx="7.5" cy="10" r="1"/><circle cx="11" cy="7" r="1"/><circle cx="16" cy="8" r="1"/><circle cx="8" cy="15" r="1"/></svg><span data-color-library-label></span></a><a class="category-card" href="invoice%20maker.html" data-invoice-maker-link><svg class="category-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#E8BD55" stroke-width="1.53" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="2"/><path d="M9 7h6M9 11h6M9 15h6M9 19h4"/></svg><span data-invoice-maker-label></span></a><a class="category-card" href="receipt%20maker.html" data-receipt-maker-link><svg class="category-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#E8BD55" stroke-width="1.53" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5.5 2.5h13v19l-3-1.8-3.5 1.8-3.5-1.8-3 1.8z"/><path d="M8.5 7h7M8.5 10.5h7M8.5 14h7"/></svg><span data-receipt-maker-label></span></a><a class="category-card" href="barcode-generator.html" data-barcode-generator-link><svg class="category-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.53" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5v14 M7 5v14 M10 5v14 M13 5v14 M16 5v14 M20 5v14"/></svg><span data-barcode-generator-label></span></a><a class="category-card" href="business%20card.html" data-business-card-link><svg class="category-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#E8BD55" stroke-width="1.53" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8" cy="10" r="2"/><path d="M5 16c.8-2 5.2-2 6 0M13 9h5M13 12h5M13 15h3"/></svg><span data-business-card-label></span></a><a class="category-card" href="price%20tag%20maker.html" data-price-tag-maker-link><svg class="category-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.53" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z"/><circle cx="7.5" cy="7.5" r="1.2"/></svg><span data-price-tag-maker-label></span></a><a class="category-card" href="book%20maker.html" data-book-maker-link><svg class="category-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.53" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6.5C9.5 4.8 6.5 4.5 3 5.5v13c3.5-1 6.5-.7 9 1 2.5-1.7 5.5-2 9-1v-13c-3.5-1-6.5-.7-9 1Z"/><path d="M12 6.5v13M5.5 9.5h5M5.5 12.5h5M5.5 15.5h5M13.5 9.5h5M13.5 12.5h5M13.5 15.5h5"/></svg><span data-book-maker-label></span></a></div>'
          : '<p class="coming-soon-label"></p>'}
      </section>
    `;

    if (footerLinks) footerLinks.style.display = "none";
    if (footerCopyright) {
      footerCopyright.textContent = "© 2026 RAZA DIGITAL EMPIRE. All Rights Reserved.";
    }

    setLanguageText($(".updates-title", main), text(category.key));
    const informationMessage = $(".information-message", main);
    informationMessage.hidden = isToolsCategory;
    if (!isToolsCategory) setLanguageText(informationMessage, text("categoryMessage"));
    if (isToolsCategory) {
      setLanguageText($("[data-calculator-label]", main), text("rdeCalculator"));
      setLanguageText($("[data-qr-scanner-label]", main), text("qrScanner"));
      setLanguageText($("[data-qr-generator-label]", main), text("qrGenerator"));
      setLanguageText($("[data-image-to-pdf-label]", main), text("imageToPdf"));
      setLanguageText($("[data-pdf-to-image-label]", main), text("pdfToImage"));
      setLanguageText($("[data-pdf-splitter-label]", main), text("pdfSplitter"));
      setLanguageText($("[data-image-compressor-label]", main), text("imageCompressor"));
      setLanguageText($("[data-pdf-merger-label]", main), text("pdfMerger"));
      setLanguageText($("[data-image-cropper-label]", main), text("imageCropper"));
      setLanguageText($("[data-image-converter-label]", main), text("imageConverter"));
      setLanguageText($("[data-image-background-remover-label]", main), text("imageBackgroundRemover"));
      setLanguageText($("[data-image-watermark-label]", main), text("imageWatermark"));
      setLanguageText($("[data-image-color-picker-label]", main), text("imageColorPicker"));
      setLanguageText($("[data-image-text-extractor-label]", main), text("imageTextExtractor"));
      setLanguageText($("[data-image-to-base64-label]", main), text("imageToBase64"));
      setLanguageText($("[data-image-collage-maker-label]", main), text("imageCollageMaker"));
      setLanguageText($("[data-photo-editor-label]", main), text("photoEditor"));
      setLanguageText($("[data-typing-speed-test-label]", main), text("typingSpeedTest"));
      setLanguageText($("[data-notes-label]", main), text("notes"));
      setLanguageText($("[data-stopwatch-label]", main), text("stopwatch"));
      setLanguageText($("[data-video-compressor-label]", main), text("videoCompressor"));
      setLanguageText($("[data-video-converter-label]", main), text("videoConverter"));
      setLanguageText($("[data-image-to-video-label]", main), text("imageToVideo"));
      setLanguageText($("[data-equalizer-label]", main), text("equalizer"));
      setLanguageText($("[data-audio-converter-label]", main), text("audioConverter"));
      setLanguageText($("[data-audio-merger-label]", main), text("audioMerger"));
      setLanguageText($("[data-stylish-fonts-label]", main), text("stylishFonts"));
      setLanguageText($("[data-text-to-emoji-label]", main), text("textToEmoji"));
      setLanguageText($("[data-online-text-case-label]", main), text("onlineTextCase"));
      setLanguageText($("[data-invoice-maker-label]", main), text("invoiceMaker"));
      setLanguageText($("[data-receipt-maker-label]", main), text("receiptMaker"));
      setLanguageText($("[data-barcode-generator-label]", main), text("barcodeGenerator"));
      setLanguageText($("[data-business-card-label]", main), text("businessCard"));
      setLanguageText($("[data-price-tag-maker-label]", main), text("priceTagMaker"));
      setLanguageText($("[data-book-maker-label]", main), text("bookMaker"));
      setLanguageText($("[data-color-library-label]", main), text("colorLibrary"));
    } else {
      setLanguageText($(".coming-soon-label", main), text("comingSoon"));
    }

    if (scroll) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }

  function openCategory(category) {
    if (!category) return;

    closeMenu();

    const nextState = { rdePage: "category", categoryId: category.id };
    const nextUrl = `#category-${category.id}`;

    // Keep only one history entry for the in-page category view.
    // Switching between categories replaces that entry instead of
    // adding another Back step for every category opened.
    if (currentCategory) {
      history.replaceState(nextState, "", nextUrl);
    } else {
      history.pushState(nextState, "", nextUrl);
    }

    renderCategory(category);
  }

  function restoreHome(scroll = true) {
    currentCategory = null;
    updateSelectedNavigation();
    if (footerLinks) footerLinks.style.display = "";
    main.innerHTML = originalHome;
    applyLanguage();

    if (scroll) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }

  /* MAIN PAGE CLICK EVENTS */

  main.addEventListener("click", event => {
    const backButton = event.target.closest('[data-action="back"]');

    if (backButton) {
      if (history.state?.rdePage === "category") {
        history.back();
      } else {
        restoreHome();
      }
      return;
    }

    const latestButton = event.target.closest("#latestToggle");

    if (latestButton) {
      const message = $("#latestMessage");
      if (!message) return;

      const opening = message.hidden;
      message.hidden = !opening;
      latestButton.setAttribute("aria-expanded", String(opening));
      latestButton.textContent = opening ? "🔺" : "🔻";
      return;
    }

    const card = event.target.closest(".category-card[data-category]");

    if (card && card.tagName === "BUTTON") {
      const categoryId = card.id.startsWith("category-")
        ? card.id.slice("category-".length)
        : "";

      const category = findCategory(categoryId) ||
        categories.find(item => item.name === card.dataset.category);

      if (category) openCategory(category);
    }
  });

  window.addEventListener("popstate", event => {
    const category =
      event.state?.rdePage === "category"
        ? findCategory(event.state.categoryId)
        : categoryFromHash();

    if (category) {
      renderCategory(category);
    } else {
      restoreHome();
    }
  });

  /* SEARCH */

  const searchForm = $("#searchForm");
  const searchInput = $("#searchInput");
  const searchResults = $("#searchResults");
  const searchMessage = $("#searchMessage");

  function getPageSearchItems() {
    return $$("[data-search-item]").map(element => ({
      name: element.dataset.searchTitle || element.textContent.trim(),
      words: (element.dataset.searchKeywords || "")
        .split(",")
        .map(word => word.trim())
        .filter(Boolean),
      type: "page",
      url: element.dataset.searchUrl || element.getAttribute("href") || ""
    })).filter(item => item.name && item.url);
  }

  function getAllSearchItems() {
    const categoryItems = categories.map(item => ({
      ...item,
      type: "category",
      words: item.words,
      url: item.id === "islamic-section"
        ? "islamic.html"
        : `#category-${item.id}`
    }));

    const toolItems = [
      { name: "Image Cropper", urdu: "امیج کراپر", words: ["image cropper", "crop image", "image cut", "تصویر کاٹیں", "تصویر کو کاٹنا"], type: "page", url: "Image-Cropper.html" },
      { name: "Image Converter", urdu: "امیج کنورٹر", words: ["image converter", "convert image", "jpg to png", "png to jpg", "webp", "تصویر تبدیل کریں", "امیج کنورٹر"], type: "page", url: "Image-Converter.html" },
      { name: "Image Background Remover", urdu: "امیج بیک گراؤنڈ ریموور", words: ["image background remover", "remove background", "background remover", "transparent png", "بیک گراؤنڈ ختم کریں", "تصویر کا بیک گراؤنڈ ہٹائیں"], type: "page", url: "Image-Background-Remover.html" },
      { name: "Image Watermark", urdu: "امیج واٹرمارک", words: ["image watermark", "watermark", "add watermark", "logo on image", "text on image", "تصویر پر واٹرمارک", "تصویر پر نام لکھیں", "تصویر پر لوگو لگائیں"], type: "page", url: "Image-Watermark.html" },
      { name: "Image Color Picker", urdu: "امیج کلر پکر", words: ["image color picker", "color picker", "pick color from image", "color code", "hex color", "rgb color", "hsl color", "تصویر سے رنگ منتخب کریں", "رنگ کا کوڈ", "کلر پکر"], type: "page", url: "Image-Color-Picker.html" },
      { name: "PDF Splitter", urdu: "پی ڈی ایف اسپلٹر", words: ["pdf splitter", "split pdf", "separate pdf pages", "extract pdf pages", "پی ڈی ایف تقسیم", "پی ڈی ایف اسپلٹر"], type: "page", url: "PDF-Splitter.html" },
      { name: "Image to Base64", urdu: "امیج ٹو بیس 64", words: ["image to base64", "base64 image", "image to code", "convert image to base64", "base64 to image", "تصویر کو کوڈ میں تبدیل کریں", "امیج ٹو بیس 64"], type: "page", url: "Image-to-Base64.html" },
      { name: "Photo Editor", urdu: "فوٹو ایڈیٹر", words: ["photo editor", "photo editing", "edit photo", "image editor", "تصویر ایڈٹ کریں", "فوٹو ایڈیٹنگ"], type: "page", url: "Photo-Editor.html" },
      { name: "Typing Speed Test", urdu: "ٹائپنگ اسپیڈ ٹیسٹ", words: ["typing speed test", "typing test", "typing speed", "wpm", "words per minute", "typing accuracy", "ٹائپنگ اسپیڈ ٹیسٹ", "ٹائپنگ ٹیسٹ", "ٹائپنگ کی رفتار", "الفاظ فی منٹ"], type: "page", url: "Typing-Speed-Test.html" },
      { name: "Notes", urdu: "Notes", words: ["notes", "note", "write notes", "saved notes", "نوٹس", "نوٹ لکھیں"], type: "page", url: "Notes.html" },
      { name: "Video Compressor", urdu: "ویڈیو کمپریسر", words: ["video compressor", "compress video", "video size reducer", "ویڈیو کمپریسر", "ویڈیو کا سائز کم کریں"], type: "page", url: "Video-Compressor.html" },
      { name: "Video Converter", urdu: "ویڈیو کنورٹر", words: ["video converter", "video to audio", "video to mp4", "convert video", "ویڈیو کنورٹر", "ویڈیو سے آڈیو", "ویڈیو سے ایم پی فور"], type: "page", url: "Video-Converter.html" },
      { name: "Image to Video", urdu: "امیج ٹو ویڈیو", words: ["image to video", "photos to video", "pictures to video", "slideshow video", "تصاویر سے ویڈیو", "تصویر سے ویڈیو"], type: "page", url: "Image-to-Video.html" },
      { name: "Audio Merger", urdu: "آڈیو مرجر", words: ["audio merger", "merge audio", "join audio files", "آڈیو مرجر", "آڈیو جوڑیں"], type: "page", url: "Audio-Merger.html" },
      { name: "Text to Emoji", urdu: "ٹیکسٹ ٹو ایموجی", words: ["text to emoji", "emoji text", "emoji letters", "ایموجی", "ٹیکسٹ ٹو ایموجی"], type: "page", url: "Text-to-Emoji.html" },
      { name: "Text Case", urdu: "ٹیکسٹ کیس", words: ["online text case", "text case", "uppercase", "lowercase", "title case", "sentence case", "alternating case", "ٹیکسٹ کیس", "بڑے حروف", "چھوٹے حروف"], type: "page", url: "text%20case.html" },
      { name: "Color Library", urdu: "کلر لائبریری", words: ["color library", "color names", "color codes", "color mixer", "paint colors", "رنگوں کی لائبریری", "رنگوں کے نام", "رنگوں کے کوڈ"], type: "page", url: "Color-Library.html" },
      { name: "Receipt Maker", urdu: "رسید بنانے والا", words: ["receipt maker", "receipt", "payment receipt", "رسید", "رسید بنانے والا"], type: "page", url: "receipt%20maker.html" },
      { name: "Barcode Generator", urdu: "بارکوڈ جنریٹر", words: ["barcode generator", "barcode", "بارکوڈ جنریٹر", "بارکوڈ بنائیں"], type: "page", url: "barcode-generator.html" },
      { name: "Business Card", urdu: "بزنس کارڈ", words: ["business card", "visiting card", "business card maker", "وزٹنگ کارڈ", "بزنس کارڈ"], type: "page", url: "business%20card.html" },
      { name: "Price Tag Maker", urdu: "پرائس ٹیگ میکر", words: ["price tag maker", "price tag", "price label", "د price ٹیگ", "قیمت کا ٹیگ", "پرائس ٹیگ"], type: "page", url: "price%20tag%20maker.html" },
    ];

    const pageItems = [
      {
        name: "About Us",
        words: ["about", "about us", "ہمارے بارے میں"],
        type: "page",
        url: "about.html"
      },
      {
        name: "Privacy Policy",
        words: ["privacy", "privacy policy", "رازداری"],
        type: "page",
        url: "privacy.html"
      },
      {
        name: "Contact Us",
        words: ["contact", "contact us", "رابطہ"],
        type: "page",
        url: "about.html#contact"
      }
    ];

    return [
      ...categoryItems,
      ...islamicItems,
      ...toolItems,
      ...pageItems,
      ...getPageSearchItems()
    ];
  }

  function performSearch(query) {
    const q = normalize(query);

    if (!q) {
      if (searchResults) searchResults.hidden = true;
      if (searchMessage) searchMessage.textContent = text("searchEmpty");
      return;
    }

    const matches = getAllSearchItems()
      .map(item => {
        const fields = [
          item.name,
          item.urdu,
          item.key,
          ...(item.words || [])
        ].filter(Boolean).map(normalize);

        let score = 0;

        fields.forEach(field => {
          if (field === q) score = Math.max(score, 100);
          else if (field.startsWith(q)) score = Math.max(score, 70);
          else if (field.includes(q)) score = Math.max(score, 45);
          else {
            const words = q.split(" ");
            if (words.every(word => field.includes(word))) {
              score = Math.max(score, 25);
            }
          }
        });

        return { item, score };
      })
      .filter(result => result.score > 0)
      .sort((a, b) => b.score - a.score)
      .map(result => result.item);

    if (!searchResults || !searchMessage) return;

    searchResults.replaceChildren();
    searchMessage.textContent = "";

    if (!matches.length) {
      searchResults.hidden = true;
      searchMessage.textContent = text("searchNoResults");
      return;
    }

    const heading = document.createElement("strong");
    heading.textContent = text("searchResults");
    searchResults.appendChild(heading);

    matches.slice(0, 30).forEach(item => {
      const button = document.createElement("button");

      button.type = "button";
      button.className = "search-result-item";
      button.textContent =
        language === "ur" && item.urdu
          ? item.urdu
          : (item.key ? text(item.key) : item.name);

      button.addEventListener("click", () => {
        searchResults.hidden = true;
        searchInput.value = "";

        if (item.type === "category") {
          if (item.id === "islamic-section") {
            window.location.href = "islamic.html";
          } else {
            openCategory(item);
          }
        } else {
          window.location.href = item.url;
        }
      });

      searchResults.appendChild(button);
    });

    searchResults.hidden = false;
  }

  searchForm?.addEventListener("submit", event => {
    event.preventDefault();
    performSearch(searchInput?.value || "");
  });

  searchInput?.addEventListener("input", () => {
    if (!searchInput.value.trim()) {
      if (searchResults) searchResults.hidden = true;
      if (searchMessage) searchMessage.textContent = "";
    }
  });

  /* NAVIGATION */

  // Keep same-page Home links from reloading index.html and
  // adding another browser-history entry each time they are tapped.
  $$('a[href="index.html"]').forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      history.replaceState({ rdePage: "home" }, "", location.pathname + location.search);
      restoreHome();
      closeMenu();
      link.blur();
    });
  });

  $$(".navigation a").forEach(link => {
    link.addEventListener("click", event => {
      const href = link.getAttribute("href") || "";

      if (href.startsWith("#category-")) {
        event.preventDefault();

        const category = findCategory(
          href.replace("#category-", "")
        );

        if (category) openCategory(category);
      }

      closeMenu();
      link.blur();
    });
  });

  /* INITIAL PAGE RESTORE */

  const startingCategory = categoryFromHash();

  if (startingCategory) {
    const currentState = history.state;
    const isExistingCategoryEntry =
      currentState?.rdePage === "category" &&
      currentState.categoryId === startingCategory.id;

    // A refresh keeps the existing category history entry.
    // Create the Home -> Category pair only when this URL has no matching entry.
    if (!isExistingCategoryEntry) {
      const startingUrl = location.href;

      history.replaceState(
        { rdePage: "home" },
        "",
        location.pathname + location.search
      );
      history.pushState(
        { rdePage: "category", categoryId: startingCategory.id },
        "",
        startingUrl
      );
    }

    renderCategory(startingCategory, false);
  } else {
    history.replaceState(
      { rdePage: "home" },
      "",
      location.href
    );
    updateSelectedNavigation();
  }

  applyLanguage();
})();
        
