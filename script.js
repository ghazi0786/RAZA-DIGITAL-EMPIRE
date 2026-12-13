
(() => {
  "use strict";

  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];
  const main = $("#mainContent");
  if (!main) return;

  const STORAGE = { language: "rde-language" };

  const readSetting = (key, fallback) => {
    try { return localStorage.getItem(key) ?? fallback; }
    catch { return fallback; }
  };

  const saveSetting = (key, value) => {
    try { localStorage.setItem(key, value); }
    catch {}
  };

  let language = readSetting(STORAGE.language, "en");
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
      latestMessage: "Games, Apps, Wallpapers, Software and Islamic Information will be added soon.",
      language: "Language",
      about: "About Us",
      privacy: "Privacy Policy",
      share: "Share Website",
      contact: "Contact Us",
      back: "Back",
      comingSoon: "Coming Soon",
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
      latestMessage: "گیمز، ایپس، وال پیپرز، سافٹ ویئر اور اسلامی معلومات جلد شامل کی جائیں گی۔",
      language: "زبان",
      about: "ہمارے بارے میں",
      privacy: "پرائیویسی پالیسی",
      share: "ویب سائٹ شیئر کریں",
      contact: "رابطہ کریں",
      back: "واپس",
      comingSoon: "جلد دستیاب ہوگا",
      categoryMessage: "اس سیکشن کا مواد جلد شامل کیا جائے گا۔",
      shareError: "اس ڈیوائس پر شیئر کی سہولت دستیاب نہیں۔",
      copyright: "© 2026 رضا ڈیجیٹل ایمپائر۔ جملہ حقوق محفوظ ہیں۔"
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

  const islamicData = [
    ["Holy Quran", "قرآن پاک", ["quran", "quran pak", "holy quran", "قرآن", "قرآن پاک"]],
    ["99 Names of Allah", "اللہ کے 99 نام", ["99 names", "names of allah", "asma ul husna", "اللہ کے نام"]],
    ["Kalimas", "کلمے", ["kalima", "kalimas", "کلمہ", "کلمے"]],
    ["Hadith", "احادیث", ["hadith", "hadees", "ahadith", "احادیث", "حدیث"]],
    ["Seerah of Prophet ﷺ", "سیرت النبی ﷺ", ["seerah", "sirah", "prophet", "سیرت", "سیرت النبی"]],
    ["Durood Sharif", "درود شریف", ["durood", "darood", "durood sharif", "درود", "درود شریف"]],
    ["Supplications", "دعائیں", ["dua", "duas", "supplications", "دعائیں", "دعا"]],
    ["Prayer Method", "نماز کا طریقہ", ["prayer", "namaz", "salah", "نماز", "نماز کا طریقہ"]],
    ["Virtues of Friday", "جمعہ کی فضیلت", ["friday", "jummah", "juma", "جمعہ", "جمعہ کی فضیلت"]],
    ["Fasting", "روزہ", ["fasting", "roza", "sawm", "روزہ", "روزے"]],
    ["Zakat", "زکوٰۃ", ["zakat", "zakaat", "زکوٰۃ", "زکات"]],
    ["Hajj & Umrah", "حج و عمرہ", ["hajj", "umrah", "حج", "عمرہ"]],
    ["Wazaif", "وظائف", ["wazaif", "wazifa", "وظائف", "وظیفہ"]],
    ["Islamic Events", "اسلامی واقعات", ["islamic events", "events", "واقعات", "اسلامی واقعات"]],
    ["Donation", "عطیہ", ["donation", "charity", "sadqah", "عطیہ", "صدقہ", "خیرات"]]
  ].map(([name, urdu, keywords]) => ({
    name,
    urdu,
    keywords,
    type: "islamic",
    url: `islamic.html?search=${encodeURIComponent(name)}`
  }));

  const originalHome = main.innerHTML;
  let currentCategory = null;

  history.replaceState({ rdePage: "home" }, "", location.href);

  const text = key => translations[language][key] || key;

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

    $$("[data-nav]").forEach(el => {
      const key = el.dataset.nav;
      if (t[key]) setLanguageText(el, t[key]);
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
      wallpapers: "wallpapers",
      "desktop-applications": "desktop",
      "digital-tools": "tools",
      "islamic-section": "islamicSection"
    };

    $$("[data-category-label]").forEach(el => {
      const key = categoryKeys[el.dataset.categoryLabel];
      if (key) setLanguageText(el, t[key]);
    });

    $$("[data-footer]").forEach(el => {
      const key = el.dataset.footer;
      if (t[key]) setLanguageText(el, t[key]);
    });

    setText("#shareButton", t.share);
    setText("#footerShareButton", t.share);
    setText("#copyrightText", t.copyright);

    updateMenuLabels();

    if (currentCategory) renderCategory(currentCategory, false);

    saveSetting(STORAGE.language, language);
  }

  function updateMenuLabels() {
    setText(
      "#languageButton",
      `${text("language")}: ${language === "en" ? "English" : "اردو"}`
    );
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
    const shareData = {
      title: "RAZA DIGITAL EMPIRE",
      text: "Explore a Smarter Digital World",
      url: window.location.origin + window.location.pathname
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
      if (error.name !== "AbortError") alert(text("shareError"));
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

    setLanguageText($(".updates-title", main), text(category.key));
    setLanguageText($(".information-message", main), text("categoryMessage"));
    setLanguageText($(".coming-soon-label", main), text("comingSoon"));

    if (scroll) window.scrollTo({ top: 0, behavior: "auto" });
  }

  function openCategory(category) {
    if (!category) return;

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

    if (scroll) window.scrollTo({ top: 0, behavior: "auto" });
  }

  const findCategory = id =>
    categoryData.find(category => category.id === id);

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

    const card = event.target.closest("[data-category]");

    if (card && card.tagName === "BUTTON") {
      const category = categoryData.find(
        item => item.name === card.dataset.category
      );

      if (category) {
        if (category.id === "islamic-section") {
          window.location.href = "islamic.html";
        } else {
          openCategory(category);
        }
      }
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

  /* FULL WEBSITE SEARCH */

  const searchForm = $("#searchForm");
  const searchInput = $("#searchInput");
  const searchResults = $("#searchResults");
  const searchMessage = $("#searchMessage");

  const normalize = value =>
    String(value || "")
      .toLocaleLowerCase()
      .trim()
      .replace(/[ً-ٰٟـ]/g, "")
      .replace(/\s+/g, " ");

  function getPageSearchItems() {
    return $$("[data-search-item]").map(el => ({
      name: el.dataset.searchTitle || el.textContent.trim(),
      keywords: (el.dataset.searchKeywords || "")
        .split(",")
        .map(s => s.trim())
        .filter(Boolean),
      type: "page",
      url: el.dataset.searchUrl || el.getAttribute("href") || "#"
    })).filter(item => item.name && item.url !== "#");
  }

  function performSearch(query) {
    const q = normalize(query);

    if (!q) {
      if (searchResults) searchResults.hidden = true;
      if (searchMessage) searchMessage.textContent = text("searchEmpty");
      return;
    }

    const allItems = [
      ...categoryData.map(item => ({
        ...item,
        type: "category",
        url: item.id === "islamic-section"
          ? "islamic.html"
          : `#category-${item.id}`
      })),
      ...islamicData,
      ...getPageSearchItems()
    ];

    const matches = allItems
      .map(item => {
        const fields = [
          item.name,
          item.urdu,
          item.key,
          ...(item.keywords || [])
        ].filter(Boolean).map(normalize);

        const score = fields.reduce((best, field) => {
          if (field === q) return Math.max(best, 100);
          if (field.startsWith(q)) return Math.max(best, 70);
          if (field.includes(q) || q.includes(field)) {
            return Math.max(best, 45);
          }

          const words = q.split(" ");

          if (words.every(word => field.includes(word))) {
            return Math.max(best, 25);
          }

          return best;
        }, 0);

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

        if (item.type === "category" && item.id === "islamic-section") {
          window.location.href = "islamic.html";
        } else if (item.type === "category") {
          openCategory(item);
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
    });
  });

  /* INITIAL SETTINGS */

  applyLanguage();
  updateMenuLabels();
})();

/* LATEST UPDATES COLLAPSE */

const latestToggle = document.getElementById("latestToggle");
const latestMessage = document.getElementById("latestMessage");

if (latestToggle && latestMessage) {
  latestToggle.addEventListener("click", () => {
    const isOpen = !latestMessage.hidden;

    latestMessage.hidden = isOpen;
    latestToggle.setAttribute("aria-expanded", String(!isOpen));
  });
                 }
      
