"use strict";

/* =====================================
   RAZA DIGITAL EMPIRE - MAIN SCRIPT
===================================== */

const $ = (id) => document.getElementById(id);

const menu = $("menuPanel");
const menuButton = $("menuButton");
const main = $("mainContent");
const searchInput = $("searchInput");
const searchForm = $("searchForm");
const searchResults = $("searchResults");
const searchMessage = $("searchMessage");

const HOME_CONTENT = main.innerHTML;

let language = localStorage.getItem("rde-language") || "en";
let sound = localStorage.getItem("rde-sound") !== "off";
let vibration = localStorage.getItem("rde-vibration") !== "off";

const translations = {
  en: {
    home: "Home",
    games: "Games",
    apps: "Apps",
    wallpapers: "Wallpapers",
    islamic: "Islamic Section",

    search: "Search anything...",
    searchButton: "Search",
    explore: "Explore Categories",

    featured: "Featured Items",
    latest: "Latest Updates",

    futureMessage:
      "Games, Apps, Wallpapers, Software and Islamic Information will be added soon.",

    welcome: "WELCOME TO RDE",
    hero: "Explore a Smarter Digital World",
    description:
      "Apps, Games, Wallpapers, Desktop Applications, Digital Tools and Islamic Resources.",
    exploreNow: "Explore Now",

    menuLanguage: "Language: English",
    sound: "Sound: ",
    vibration: "Vibration: ",

    about: "About Us",
    privacy: "Privacy Policy",
    share: "Share Website",
    contact: "Contact Us",

    searchNoResults: "No matching categories found.",
    coming: "Coming Soon",
    back: "Back",

    copied: "Website link copied!",
    copyFailed: "Unable to copy automatically. Please copy the link.",

    onlineApps: "Online Apps",
    offlineApps: "Offline Apps",
    onlineGames: "Online Games",
    offlineGames: "Offline Games",
    digitalTools: "Digital Tools",
    desktopApplications: "Desktop Applications",
    islamicSection: "Islamic Section"
  },

  ur: {
    home: "ہوم",
    games: "گیمز",
    apps: "ایپس",
    wallpapers: "وال پیپرز",
    islamic: "اسلامی سیکشن",

    search: "کچھ بھی تلاش کریں...",
    searchButton: "تلاش",
    explore: "کیٹیگریز دیکھیں",

    featured: "نمایاں چیزیں",
    latest: "تازہ ترین اپڈیٹس",

    futureMessage:
      "گیمز، ایپس، وال پیپرز، سافٹ ویئر اور اسلامی معلومات جلد شامل کی جائیں گی۔",

    welcome: "RDE میں خوش آمدید",
    hero: "ایک بہتر ڈیجیٹل دنیا دریافت کریں",
    description:
      "ایپس، گیمز، وال پیپرز، ڈیسک ٹاپ ایپلی کیشنز، ڈیجیٹل ٹولز اور اسلامی معلومات۔",
    exploreNow: "ابھی دیکھیں",

    menuLanguage: "زبان: اردو",
    sound: "آواز: ",
    vibration: "وائبریشن: ",

    about: "ہمارے بارے میں",
    privacy: "پرائیویسی پالیسی",
    share: "ویب سائٹ شیئر کریں",
    contact: "رابطہ کریں",

    searchNoResults: "کوئی متعلقہ کیٹیگری نہیں ملی۔",
    coming: "جلد آرہا ہے",
    back: "واپس جائیں",

    copied: "ویب سائٹ کا لنک کاپی ہوگیا!",
    copyFailed: "لنک خودکار طور پر کاپی نہیں ہوسکا۔",

    onlineApps: "آن لائن ایپس",
    offlineApps: "آف لائن ایپس",
    onlineGames: "آن لائن گیمز",
    offlineGames: "آف لائن گیمز",
    digitalTools: "ڈیجیٹل ٹولز",
    desktopApplications: "ڈیسک ٹاپ ایپلی کیشنز",
    islamicSection: "اسلامی سیکشن"
  }
};


/* =====================================
   CATEGORY DATA
===================================== */

const categories = [
  {
    name: "Online Apps",
    key: "onlineApps",
    aliases: ["آن لائن ایپس"],
    id: "category-online-apps"
  },
  {
    name: "Offline Apps",
    key: "offlineApps",
    aliases: ["آف لائن ایپس"],
    id: "category-offline-apps"
  },
  {
    name: "Online Games",
    key: "onlineGames",
    aliases: ["آن لائن گیمز"],
    id: "category-online-games"
  },
  {
    name: "Offline Games",
    key: "offlineGames",
    aliases: ["آف لائن گیمز"],
    id: "category-offline-games"
  },
  {
    name: "Wallpapers",
    key: "wallpapers",
    aliases: ["وال پیپرز", "وال پیپر"],
    id: "category-wallpapers"
  },
  {
    name: "Desktop Applications",
    key: "desktopApplications",
    aliases: ["ڈیسک ٹاپ ایپلی کیشنز", "سافٹ ویئر"],
    id: "category-desktop-applications"
  },
  {
    name: "Digital Tools",
    key: "digitalTools",
    aliases: ["ڈیجیٹل ٹولز"],
    id: "category-digital-tools"
  },
  {
    name: "Islamic Section",
    key: "islamicSection",
    aliases: ["اسلامی سیکشن", "اسلامی"],
    id: "category-islamic-section",
    url: "islamic.html"
  }
];


/* =====================================
   LANGUAGE HELPERS
===================================== */

function setText(element, text) {
  if (!element) return;

  element.textContent = text;

  if (language === "ur") {
    element.lang = "ur";
    element.dir = "rtl";
    element.classList.add("urdu-text");
  } else {
    element.lang = "en";
    element.dir = "ltr";
    element.classList.remove("urdu-text");
  }
}

function applyLanguage() {
  const t = translations[language];

  document.documentElement.lang = language;
  document.documentElement.dir = "ltr";

  const navItems = document.querySelectorAll(
    ".navigation [data-nav]"
  );

  navItems.forEach((item) => {
    const key = item.dataset.nav;
    setText(item, t[key]);
  });

  if (searchInput) {
    searchInput.placeholder = t.search;
    searchInput.lang = language;
    searchInput.dir = language === "ur" ? "rtl" : "ltr";
  }

  const searchButton = $("searchButton");
  setText(searchButton, t.searchButton);

  setText(
    document.querySelector(".section-title"),
    t.explore
  );

  setText(
    document.querySelector(".hero-label"),
    t.welcome
  );

  setText(
    document.querySelector(".hero-content h2"),
    t.hero
  );

  setText(
    document.querySelector(".hero-description"),
    t.description
  );

  setText(
    document.querySelector(".hero-content .gold-button"),
    t.exploreNow
  );

  setText(
    document.querySelector("#featuredItems summary"),
    t.featured
  );

  setText(
    document.querySelector("#latestUpdates summary"),
    t.latest
  );

  document.querySelectorAll("[data-message]").forEach((item) => {
    setText(item, t.futureMessage);
  });

  categories.forEach((category) => {
    const label = document.querySelector(
      `[data-category-label="${category.key.replace(
        /([A-Z])/g,
        "-$1"
      ).toLowerCase()}"]`
    );

    setText(label, t[category.key]);
  });

  setText($("languageButton"), t.menuLanguage);

  setText(
    $("soundButton"),
    t.sound + (sound ? "ON" : "OFF")
  );

  setText(
    $("vibrationButton"),
    t.vibration + (vibration ? "ON" : "OFF")
  );

  setText($("shareButton"), t.share);
  setText($("footerShareButton"), t.share);

  document.querySelectorAll("[data-footer]").forEach((item) => {
    setText(item, t[item.dataset.footer]);
  });

  if (main.dataset.currentCategory) {
    const current = categories.find(
      (item) => item.name === main.dataset.currentCategory
    );

    if (current) {
      renderComingSoon(current);
    }
  }

  if (searchInput && searchInput.value.trim()) {
    performSearch(searchInput.value);
  }
}


/* =====================================
   MENU
===================================== */

function closeMenu() {
  if (!menu || !menuButton) return;

  menu.hidden = true;
  menuButton.setAttribute("aria-expanded", "false");
}

function toggleMenu() {
  if (!menu || !menuButton) return;

  menu.hidden = !menu.hidden;

  menuButton.setAttribute(
    "aria-expanded",
    String(!menu.hidden)
  );
}

menuButton.addEventListener("click", (event) => {
  event.stopPropagation();
  toggleMenu();
});

document.addEventListener("click", (event) => {
  if (
    menu &&
    !menu.contains(event.target) &&
    !menuButton.contains(event.target)
  ) {
    closeMenu();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
    closeSearchResults();
  }
});


/* =====================================
   LANGUAGE SETTING
===================================== */

$("languageButton").addEventListener("click", () => {
  language = language === "en" ? "ur" : "en";

  localStorage.setItem("rde-language", language);

  applyLanguage();
});


/* =====================================
   SOUND SETTING
===================================== */

$("soundButton").addEventListener("click", () => {
  sound = !sound;

  localStorage.setItem(
    "rde-sound",
    sound ? "on" : "off"
  );

  applyLanguage();
});


/* =====================================
   VIBRATION SETTING
===================================== */

$("vibrationButton").addEventListener("click", () => {
  vibration = !vibration;

  localStorage.setItem(
    "rde-vibration",
    vibration ? "on" : "off"
  );

  applyLanguage();

  if (vibration && navigator.vibrate) {
    navigator.vibrate(80);
  }
});


/* =====================================
   SHARE WEBSITE
===================================== */

async function shareWebsite() {
  const url = window.location.origin +
    window.location.pathname;

  const t = translations[language];

  if (navigator.share) {
    try {
      await navigator.share({
        title: "RAZA DIGITAL EMPIRE",
        text: "Building a Smarter Digital World",
        url
      });
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error("Share failed:", error);
      }
    }

    return;
  }

  try {
    await navigator.clipboard.writeText(url);
    alert(t.copied);
  } catch (error) {
    window.prompt(t.copyFailed, url);
  }
}

$("shareButton").addEventListener("click", shareWebsite);

$("footerShareButton").addEventListener(
  "click",
  shareWebsite
);


/* =====================================
   SEARCH
===================================== */

function normalize(value) {
  return value
    .toLocaleLowerCase()
    .trim();
}

function closeSearchResults() {
  if (!searchResults) return;

  searchResults.hidden = true;
  searchResults.innerHTML = "";
}

function performSearch(value) {
  const query = normalize(value);

  searchResults.innerHTML = "";
  searchMessage.textContent = "";

  if (!query) {
    closeSearchResults();
    return;
  }

  const matches = categories.filter((category) => {
    const names = [
      category.name,
      translations.en[category.key],
      translations.ur[category.key],
      ...category.aliases
    ];

    return names.some((name) =>
      normalize(name).includes(query)
    );
  });

  if (matches.length === 0) {
    searchResults.hidden = true;
    searchMessage.textContent =
      translations[language].searchNoResults;
    return;
  }

  matches.forEach((category) => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "search-result";
    button.dataset.searchCategory = category.name;

    setText(
      button,
      translations[language][category.key]
    );

    searchResults.appendChild(button);
  });

  searchResults.hidden = false;
}

searchInput.addEventListener("input", () => {
  performSearch(searchInput.value);
});

searchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  performSearch(searchInput.value);
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".search-section")) {
    closeSearchResults();
  }
});


/* =====================================
   CATEGORY NAVIGATION
===================================== */

function renderComingSoon(category) {
  const t = translations[language];

  main.innerHTML = `
    <section class="category-page">
      <h2 id="categoryPageTitle"></h2>
      <button
        class="gold-button"
        id="backToParent"
        type="button">
      </button>
    </section>
  `;

  const title = $("categoryPageTitle");
  const backButton = $("backToParent");

  setText(title, t[category.key]);
  setText(backButton, t.back);

  main.dataset.currentCategory = category.name;
}

function openCategory(category) {
  if (category.url) {
    window.location.href = category.url;
    return;
  }

  if (main.dataset.currentCategory === category.name) {
    return;
  }

  closeMenu();
  closeSearchResults();

  history.pushState(
    {
      rdePage: "category",
      category: category.name
    },
    "",
    "#category-" +
      category.name.toLowerCase().replace(/\s+/g, "-")
  );

  renderComingSoon(category);

  window.scrollTo({
    top: 0,
    behavior: "instant"
  });
}

function returnHome() {
  if (main.dataset.currentCategory) {
    history.back();
  } else {
    window.location.href = "index.html";
  }
}


/* =====================================
   EVENT DELEGATION
===================================== */

document.addEventListener("click", (event) => {
  const categoryCard = event.target.closest(
    ".category-card[data-category]"
  );

  if (categoryCard) {
    const category = categories.find(
      (item) =>
        item.name === categoryCard.dataset.category
    );

    if (category) {
      openCategory(category);
    }

    return;
  }

  const searchResult = event.target.closest(
    "[data-search-category]"
  );

  if (searchResult) {
    const category = categories.find(
      (item) =>
        item.name === searchResult.dataset.searchCategory
    );

    closeSearchResults();

    if (category) {
      openCategory(category);
    }

    return;
  }

  if (event.target.closest("#backToParent")) {
    returnHome();
  }
});


/* =====================================
   BROWSER BACK / FORWARD HANDLING
===================================== */

window.addEventListener("popstate", (event) => {
  closeMenu();
  closeSearchResults();

  if (
    event.state &&
    event.state.rdePage === "category"
  ) {
    const category = categories.find(
      (item) => item.name === event.state.category
    );

    if (category) {
      renderComingSoon(category);
    }

    return;
  }

  main.innerHTML = HOME_CONTENT;
  delete main.dataset.currentCategory;

  applyLanguage();

  window.scrollTo({
    top: 0,
    behavior: "instant"
  });
});


/* =====================================
   INITIAL PAGE SETUP
===================================== */

if (!["en", "ur"].includes(language)) {
  language = "en";
}

applyLanguage();

closeMenu();
closeSearchResults();
