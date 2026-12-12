
(() => {
  "use strict";

  const $ = (selector, parent = document) =>
    parent.querySelector(selector);

  const $$ = (selector, parent = document) =>
    [...parent.querySelectorAll(selector)];

  const main = $("#mainContent");
  if (!main) return;

  const STORAGE = {
    language: "rde-language",
    sound: "rde-sound",
    vibration: "rde-vibration"
  };

  const readSetting = (key, fallback) => {
    try {
      const value = localStorage.getItem(key);
      return value === null ? fallback : value;
    } catch {
      return fallback;
    }
  };

  const saveSetting = (key, value) => {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Website continues if storage is unavailable.
    }
  };

  let language = readSetting(STORAGE.language, "en");
  let soundEnabled = readSetting(STORAGE.sound, "on") === "on";
  let vibrationEnabled =
    readSetting(STORAGE.vibration, "on") === "on";

  if (language !== "ur") language = "en";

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
      wallpapers: "Wallpapers",
      islamic: "Islamic",
      welcome: "WELCOME TO RDE",
      heroTitle: "Explore a Smarter Digital World",
      heroDescription: "Apps, Games, Wallpapers and Digital Resources.",
      categories: "Explore Categories",
      onlineApps: "Online Apps",
      offlineApps: "Offline Apps",
      onlineGames: "Online Games",
      offlineGames: "Offline Games",
      desktop: "Desktop Applications",
      tools: "Digital Tools",
      islamicSection: "Islamic Section",
      latest: "Latest Updates",
      latestMessage:
        "Games, Apps, Wallpapers, Software and Islamic Information will be added soon.",
      language: "Language",
      sound: "Sound",
      vibration: "Vibration",
      about: "About Us",
      privacy: "Privacy Policy",
      share: "Share Website",
      contact: "Contact Us",
      on: "ON",
      off: "OFF",
      back: "Back",
      comingSoon: "Coming Soon",
      categoryMessage:
        "Content in this section will be added soon.",
      shareError: "Sharing is not available on this device.",
      copyright:
        "© 2026 RAZA DIGITAL EMPIRE. All Rights Reserved."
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
      wallpapers: "وال پیپرز",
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
      tools: "ڈیجیٹل ٹولز",
      islamicSection: "اسلامی سیکشن",
      latest: "تازہ ترین اپ ڈیٹس",
      latestMessage:
        "گیمز، ایپس، وال پیپرز، سافٹ ویئر اور اسلامی معلومات جلد شامل کی جائیں گی۔",
      language: "زبان",
      sound: "آواز",
      vibration: "وائبریشن",
      about: "ہمارے بارے میں",
      privacy: "پرائیویسی پالیسی",
      share: "ویب سائٹ شیئر کریں",
      contact: "رابطہ کریں",
      on: "آن",
      off: "آف",
      back: "واپس",
      comingSoon: "جلد دستیاب ہوگا",
      categoryMessage: "اس سیکشن کا مواد جلد شامل کیا جائے گا۔",
      shareError: "اس ڈیوائس پر شیئر کی سہولت دستیاب نہیں۔",
      copyright:
        "© 2026 رضا ڈیجیٹل ایمپائر۔ جملہ حقوق محفوظ ہیں۔"
    }
  };

  const categoryData = [
    {
      id: "online-apps",
      key: "onlineApps",
      name: "Online Apps",
      keywords: ["online apps", "apps", "آن لائن ایپس"]
    },
    {
      id: "offline-apps",
      key: "offlineApps",
      name: "Offline Apps",
      keywords: ["offline apps", "آف لائن ایپس"]
    },
    {
      id: "online-games",
      key: "onlineGames",
      name: "Online Games",
      keywords: ["online games", "games", "آن لائن گیمز"]
    },
    {
      id: "offline-games",
      key: "offlineGames",
      name: "Offline Games",
      keywords: ["offline games", "آف لائن گیمز"]
    },
    {
      id: "wallpapers",
      key: "wallpapers",
      name: "Wallpapers",
      keywords: ["wallpapers", "وال پیپرز"]
    },
    {
      id: "desktop-applications",
      key: "desktop",
      name: "Desktop Applications",
      keywords: ["desktop applications", "software", "سافٹ ویئر"]
    },
    {
      id: "digital-tools",
      key: "tools",
      name: "Digital Tools",
      keywords: ["digital tools", "tools", "ڈیجیٹل ٹولز"]
    },
    {
      id: "islamic-section",
      key: "islamicSection",
      name: "Islamic Section",
      keywords: ["islamic", "islamic section", "اسلامی"]
    }
  ];

  const originalHome = main.innerHTML;
  let currentCategory = null;

  function text(key) {
    return translations[language][key] || key;
  }

  function setText(selector, value) {
    const element = $(selector);
    if (element) element.textContent = value;
  }

  function setLanguageText(element, value) {
    if (!element) return;

    element.textContent = value;

    if (language === "ur") {
      element.lang = "ur";
      element.dir = "rtl";
    } else {
      element.lang = "en";
      element.dir = "ltr";
    }
  }

  function applyLanguage() {
    const t = translations[language];

    document.documentElement.lang = language;
    document.documentElement.dir = "ltr";
    document.body.dir = "ltr";

    const searchInput = $("#searchInput");
    if (searchInput) {
      searchInput.placeholder = t.searchPlaceholder;
      searchInput.lang = language;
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

    const categoryKeys = {
      "online-apps": "onlineApps",
      "offline-apps": "offlineApps",
      "online-games": "onlineGames",
      "offline-games": "offlineGames",
      "wallpapers": "wallpapers",
      "desktop-applications": "desktop",
      "digital-tools": "tools",
      "islamic-section": "islamicSection"
    };

    $$("[data-category-label]").forEach(element => {
      const key = categoryKeys[element.dataset.categoryLabel];
      if (key) setLanguageText(element, t[key]);
    });

    $$("[data-footer]").forEach(element => {
      const key = element.dataset.footer;
      if (t[key]) setLanguageText(element, t[key]);
    });

    setText("#shareButton", `${t.share}`);
    setText("#footerShareButton", t.share);
    setText("#copyrightText", t.copyright);

    updateMenuLabels();

    if (currentCategory) {
      renderCategory(currentCategory, false);
    }

    saveSetting(STORAGE.language, language);
  }

  function updateMenuLabels() {
    const t = translations[language];

    setText(
      "#languageButton",
      `${t.language}: ${language === "en" ? "English" : "اردو"}`
    );

    setText(
      "#soundButton",
      `${t.sound}: ${soundEnabled ? t.on : t.off}`
    );

    setText(
      "#vibrationButton",
      `${t.vibration}: ${vibrationEnabled ? t.on : t.off}`
    );
  }

  function playFeedback() {
    if (vibrationEnabled && navigator.vibrate) {
      navigator.vibrate(25);
    }

    if (!soundEnabled) return;

    try {
      const AudioContext =
        window.AudioContext || window.webkitAudioContext;

      if (!AudioContext) return;

      const context = new AudioContext();
      const oscillator = context.createOscillator();
      const gain = context.createGain();

      oscillator.frequency.value = 600;
      gain.gain.value = 0.035;

      oscillator.connect(gain);
      gain.connect(context.destination);

      oscillator.start();
      oscillator.stop(context.currentTime + 0.045);

      oscillator.onended = () => context.close();
    } catch {
      // Sound is optional.
    }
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
      playFeedback();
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

  /* LANGUAGE */

  $("#languageButton")?.addEventListener("click", () => {
    language = language === "en" ? "ur" : "en";
    applyLanguage();
    closeMenu();
    playFeedback();
  });

  /* SOUND AND VIBRATION */

  $("#soundButton")?.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    saveSetting(STORAGE.sound, soundEnabled ? "on" : "off");
    updateMenuLabels();
    closeMenu();
    playFeedback();
  });

  $("#vibrationButton")?.addEventListener("click", () => {
    vibrationEnabled = !vibrationEnabled;
    saveSetting(
      STORAGE.vibration,
      vibrationEnabled ? "on" : "off"
    );
    updateMenuLabels();
    closeMenu();
    playFeedback();
  });

  /* SHARE */

  async function shareWebsite() {
    const shareData = {
      title: "RAZA DIGITAL EMPIRE",
      text: "Explore a Smarter Digital World",
      url: window.location.origin +
        window.location.pathname
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareData.url);
        alert("Website link copied.");
      } else {
        window.prompt("Copy website link:", shareData.url);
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

  /* CATEGORY PAGES AND BACK NAVIGATION */

  function renderCategory(category, scroll = true) {
    currentCategory = category;

    const title = text(category.key);

    main.innerHTML = `
      <section class="content-panel category-coming-soon">
        <button class="back-button" type="button" data-action="back">
          ← ${text("back")}
        </button>
        <h2 class="updates-title"></h2>
        <p class="information-message"></p>
        <p class="coming-soon-label"></p>
      </section>
    `;

    const heading = $(".updates-title", main);
    const message = $(".information-message", main);
    const status = $(".coming-soon-label", main);

    setLanguageText(heading, title);
    setLanguageText(message, text("categoryMessage"));
    setLanguageText(status, text("comingSoon"));

    if (scroll) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }

  function openCategory(category) {
    if (!category) return;

    playFeedback();
    closeMenu();

    history.pushState(
      { rdePage: "category", categoryId: category.id },
      "",
      `#category-${category.id}`
    );

    renderCategory(category);
  }

  function restoreHome(scroll = true) {
    currentCategory = null;
    main.innerHTML = originalHome;
    applyLanguage();

    if (scroll) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }

  function findCategory(id) {
    return categoryData.find(category => category.id === id);
  }

  main.addEventListener("click", event => {
    const backButton = event.target.closest('[data-action="back"]');

    if (backButton) {
      playFeedback();

      if (history.state?.rdePage === "category") {
        history.back();
      } else {
        restoreHome();
      }
      return;
    }

    const card = event.target.closest("[data-category]");

    if (card && card.tagName === "BUTTON") {
      const category = categoryData.find(
        item => item.name === card.dataset.category
      );

      if (category) openCategory(category);
    }
  });

  window.addEventListener("popstate", event => {
    if (event.state?.rdePage === "category") {
      const category = findCategory(event.state.categoryId);
      if (category) {
        renderCategory(category);
        return;
      }
    }

    restoreHome();
  });

  /* SEARCH - ONLY REAL WEBSITE CONTENT */

  const searchForm = $("#searchForm");
  const searchInput = $("#searchInput");
  const searchResults = $("#searchResults");
  const searchMessage = $("#searchMessage");

  function normalize(value) {
    return value
      .toLocaleLowerCase()
      .trim()
      .replace(/\s+/g, " ");
  }

  function performSearch(query) {
    const q = normalize(query);

    if (!q) {
      searchResults.hidden = true;
      searchMessage.textContent = text("searchEmpty");
      return;
    }

    const matches = categoryData.filter(category => {
      const searchable = [
        category.name,
        text(category.key),
        ...category.keywords
      ].map(normalize);

      return searchable.some(item => item.includes(q) || q.includes(item));
    });

    searchResults.innerHTML = "";
    searchMessage.textContent = "";

    if (!matches.length) {
      searchResults.hidden = false;
      searchMessage.textContent = text("searchNoResults");
      return;
    }

    const heading = document.createElement("strong");
    heading.textContent = text("searchResults");
    searchResults.appendChild(heading);

    matches.forEach(category => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "search-result-item";
      button.textContent = text(category.key);

      button.addEventListener("click", () => {
        searchResults.hidden = true;
        searchInput.value = "";
        openCategory(category);
      });

      searchResults.appendChild(button);
    });

    searchResults.hidden = false;
  }

  searchForm?.addEventListener("submit", event => {
    event.preventDefault();
    performSearch(searchInput.value);
    playFeedback();
  });

  searchInput?.addEventListener("input", () => {
    if (!searchInput.value.trim()) {
      searchResults.hidden = true;
      searchMessage.textContent = "";
    }
  });

  /* NAVIGATION */

  $$(".navigation a").forEach(link => {
    link.addEventListener("click", event => {
      const href = link.getAttribute("href") || "";

      if (href.startsWith("#category-")) {
        event.preventDefault();

        const id = href.replace("#category-", "");
        const category = findCategory(id);

        if (category) {
          openCategory(category);
        }
      }

      closeMenu();
    });
  });

  /* INITIAL SETTINGS */

  applyLanguage();
  updateMenuLabels();

})();
       
