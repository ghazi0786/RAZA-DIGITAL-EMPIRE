
const $ = (id) => document.getElementById(id);

const menu = $("menuPanel");
const menuButton = $("menuButton");

let language = localStorage.getItem("rde-language") || "en";
let sound = localStorage.getItem("rde-sound") !== "off";
let vibration = localStorage.getItem("rde-vibration") !== "off";

const translations = {
  en: {
    home: "Home", games: "Games", apps: "Apps",
    wallpapers: "Wallpapers", islamic: "Islamic",
    search: "Search...", explore: "Explore Categories",
    featured: "Featured Items", latest: "Latest Updates",
    noFeatured: "No featured items yet.",
    noUpdates: "No updates yet.",
    welcome: "WELCOME TO RDE",
    hero: "Explore a Smarter Digital World",
    description: "Apps, Games, Wallpapers, Software, Digital Tools and Islamic Resources.",
    exploreNow: "Explore Now",
    menuLanguage: "Language: English",
    about: "About Us", privacy: "Privacy Policy",
    share: "Share Website", contact: "Contact Us",
    sound: "Sound: ", vibration: "Vibration: ",
    noResults: "No matching categories found.",
    coming: "Coming Soon",
    back: "Back to Home",
    copied: "Website link copied!",
    onlineApps: "Online Apps",
    offlineApps: "Offline Apps",
    onlineGames: "Online Games",
    offlineGames: "Offline Games",
    digitalTools: "Digital Tools",
    islamicSection: "Islamic Section"
  },
  ur: {
    home: "ہوم", games: "گیمز", apps: "ایپس",
    wallpapers: "وال پیپرز", islamic: "اسلامی",
    search: "تلاش کریں...", explore: "کیٹیگریز دیکھیں",
    featured: "نمایاں چیزیں", latest: "تازہ ترین اپڈیٹس",
    noFeatured: "ابھی کوئی نمایاں چیز موجود نہیں۔",
    noUpdates: "ابھی کوئی اپڈیٹ موجود نہیں۔",
    welcome: "RDE میں خوش آمدید",
    hero: "ایک بہتر ڈیجیٹل دنیا دریافت کریں",
    description: "ایپس، گیمز، وال پیپرز، سافٹ ویئر، ڈیجیٹل ٹولز اور اسلامی وسائل۔",
    exploreNow: "ابھی دیکھیں",
    menuLanguage: "زبان: اردو",
    about: "ہمارے بارے میں",
    privacy: "پرائیویسی پالیسی",
    share: "ویب سائٹ شیئر کریں",
    contact: "رابطہ کریں",
    sound: "آواز: ", vibration: "وائبریشن: ",
    noResults: "کوئی متعلقہ کیٹیگری نہیں ملی۔",
    coming: "جلد آرہا ہے",
    back: "ہوم پر واپس جائیں",
    onlineApps: "آن لائن ایپس",
    offlineApps: "آف لائن ایپس",
    onlineGames: "آن لائن گیمز",
    offlineGames: "آف لائن گیمز",
    digitalTools: "ڈیجیٹل ٹولز",
    islamicSection: "اسلامی سیکشن"
  }
};

const categories = [
  ["Online Apps", "onlineApps", ["آن لائن ایپس"]],
  ["Offline Apps", "offlineApps", ["آف لائن ایپس"]],
  ["Online Games", "onlineGames", ["آن لائن گیمز"]],
  ["Offline Games", "offlineGames", ["آف لائن گیمز"]],
  ["Wallpapers", "wallpapers", ["وال پیپرز"]],
  ["Software", "software", ["سافٹ ویئر"]],
  ["Digital Tools", "digitalTools", ["ڈیجیٹل ٹولز"]],
  ["Islamic Section", "islamicSection", ["اسلامی سیکشن"]]
];

function applyLanguage() {
  const t = translations[language];
  document.documentElement.lang = language;
  document.documentElement.dir = language === "ur" ? "rtl" : "ltr";

  const nav = document.querySelectorAll(".navigation a");
  const navKeys = ["home", "games", "apps", "wallpapers", "islamic"];
  nav.forEach((item, i) => item.textContent = t[navKeys[i]]);

  $("searchInput").placeholder = t.search;
  document.querySelector(".section-title").textContent = t.explore;

  const panels = document.querySelectorAll(".content-panel");
  panels[0].querySelector("h2").textContent = t.featured;
  panels[0].querySelector("p").textContent = t.noFeatured;
  panels[1].querySelector("h2").textContent = t.latest;
  panels[1].querySelector("p").textContent = t.noUpdates;

  document.querySelector(".hero-label").textContent = t.welcome;
  document.querySelector(".hero-content h2").textContent = t.hero;
  document.querySelector(".hero-content > p").textContent = t.description;
  document.querySelector(".gold-button").textContent = t.exploreNow;

  document.querySelectorAll(".category-card").forEach((card, i) => {
    const key = categories[i][1];
    card.querySelector("span:last-child").textContent =
      t[key] || categories[i][0];
  });

  const links = document.querySelectorAll(".menu-panel a");
  links[0].textContent = t.about;
  links[1].textContent = t.privacy;
  links[2].textContent = t.contact;

  $("languageButton").textContent = t.menuLanguage;
  $("soundButton").textContent = t.sound + (sound ? "ON" : "OFF");
  $("vibrationButton").textContent = t.vibration + (vibration ? "ON" : "OFF");
  $("shareButton").textContent = t.share;
  $("footerShareButton").textContent = t.share;

  document.querySelectorAll(".footer-links a").forEach((link, i) => {
    link.textContent = i === 0 ? t.about : i === 1 ? t.privacy : t.contact;
  });
}

menuButton.addEventListener("click", () => {
  menu.hidden = !menu.hidden;
});

document.addEventListener("click", (event) => {
  if (!menu.contains(event.target) && !menuButton.contains(event.target)) {
    menu.hidden = true;
  }
});

$("languageButton").addEventListener("click", () => {
  language = language === "en" ? "ur" : "en";
  localStorage.setItem("rde-language", language);
  applyLanguage();
});

$("soundButton").addEventListener("click", () => {
  sound = !sound;
  localStorage.setItem("rde-sound", sound ? "on" : "off");
  applyLanguage();
});

$("vibrationButton").addEventListener("click", () => {
  vibration = !vibration;
  localStorage.setItem("rde-vibration", vibration ? "on" : "off");
  applyLanguage();
  if (vibration && navigator.vibrate) navigator.vibrate(80);
});

async function shareWebsite() {
  const url = window.location.href;

  if (navigator.share) {
    try {
      await navigator.share({
        title: "RAZA DIGITAL EMPIRE",
        text: "Building a Smarter Digital World",
        url
      });
    } catch (error) {
      if (error.name !== "AbortError") console.error(error);
    }
  } else {
    try {
      await navigator.clipboard.writeText(url);
      alert(translations[language].copied);
    } catch {
      prompt("Copy website link:", url);
    }
  }
}

$("shareButton").addEventListener("click", shareWebsite);
$("footerShareButton").addEventListener("click", shareWebsite);

function openComingSoon() {
  const t = translations[language];
  document.querySelector("main").innerHTML = `
    <section class="content-panel">
      <h2>${t.coming}</h2>
      <button class="gold-button" id="backHome">${t.back}</button>
    </section>`;
  $("backHome").addEventListener("click", () => {
    window.location.href = "index.html";
  });
}

document.querySelectorAll(".category-card[data-category]").forEach(card => {
  card.addEventListener("click", openComingSoon);
});

const searchInput = $("searchInput");
const searchMessage = $("searchMessage");

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim().toLowerCase();
  const cards = document.querySelectorAll(".category-card");
  let found = 0;

  cards.forEach((card, i) => {
    const names = [
      categories[i][0].toLowerCase(),
      ...categories[i][2]
    ];
    const match = !query || names.some(name => name.includes(query));
    card.hidden = !match;
    if (match) found++;
  });

  searchMessage.textContent =
    query && found === 0 ? translations[language].noResults : "";
});

applyLanguage();
   
