/* Hadith.js — RAZA DIGITAL EMPIRE
   40 Hadith titles based on Dawat-e-Islami's "40 Faramain-e-Mustafa".
   Hadith text, Urdu translation and references are intentionally left blank
   until each is checked against the source booklet.
*/
(function () {
  "use strict";

  const items = [
  {
    "id": "hadith-1",
    "ur": "قربِ مصطفیٰ ﷺ",
    "en": "The Prophet’s Nearness",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-2",
    "ur": "رحمتوں کی برسات",
    "en": "A Shower of Mercy",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-3",
    "ur": "دس رحمتیں",
    "en": "Ten Mercies",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-4",
    "ur": "نیت کی اہمیت",
    "en": "The Importance of Intention",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-5",
    "ur": "نیت عمل سے بہتر ہے",
    "en": "Intention Is Better Than Action",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-6",
    "ur": "حصولِ علم کی ترغیب",
    "en": "Encouragement to Seek Knowledge",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-7",
    "ur": "بہترین شخص",
    "en": "The Best Person",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-8",
    "ur": "علم حاصل کرنا فرض ہے",
    "en": "Seeking Knowledge Is Obligatory",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-9",
    "ur": "رزق کا ضامن",
    "en": "The Guarantor of Sustenance",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-10",
    "ur": "راہِ خدا کا مسافر",
    "en": "A Traveller on the Path of Allah",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-11",
    "ur": "گناہوں کا کفارہ",
    "en": "Atonement for Sins",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-12",
    "ur": "دین کی سمجھ",
    "en": "Understanding Religion",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-13",
    "ur": "بولنے کا نقصان",
    "en": "The Harm of Speaking",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-14",
    "ur": "رہنمائی کی فضیلت",
    "en": "The Virtue of Guiding Others",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-15",
    "ur": "نیکی کی دعوت",
    "en": "Calling to Goodness",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-16",
    "ur": "دعا کی اہمیت",
    "en": "The Importance of Supplication",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-17",
    "ur": "دعا بلا کو ٹال دیتی ہے",
    "en": "Supplication Repels Calamity",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-18",
    "ur": "دھوکہ دینے کا نقصان",
    "en": "The Harm of Deception",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-19",
    "ur": "توبہ کی بنیاد",
    "en": "The Foundation of Repentance",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-20",
    "ur": "تائب کی فضیلت",
    "en": "The Virtue of Repentance",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-21",
    "ur": "نماز کی اہمیت",
    "en": "The Importance of Prayer",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-22",
    "ur": "روضۂ اقدس کی حاضری",
    "en": "Visiting the Sacred Mausoleum",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-23",
    "ur": "عذابِ قبر",
    "en": "The Punishment of the Grave",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-24",
    "ur": "دنیا مؤمن کے لیے قید خانہ ہے",
    "en": "The World Is a Prison for the Believer",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-25",
    "ur": "جمعہ مساکین کا حج",
    "en": "Friday Is the Hajj of the Needy",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-26",
    "ur": "خوشخبری سناؤ",
    "en": "Give Glad Tidings",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-27",
    "ur": "سلام کی اہمیت",
    "en": "The Importance of Greeting with Salam",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-28",
    "ur": "تکبر کا علاج",
    "en": "The Cure for Arrogance",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-29",
    "ur": "مسجد میں ہنسنے کا نقصان",
    "en": "The Harm of Laughing in the Mosque",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-30",
    "ur": "قہقہے کی مذمت",
    "en": "Condemnation of Loud Laughter",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-31",
    "ur": "مسواک کی فضیلت",
    "en": "The Virtue of Miswak",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-32",
    "ur": "جماعت کی فضیلت",
    "en": "The Virtue of Congregational Prayer",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-33",
    "ur": "چغل خور کی مذمت",
    "en": "Condemnation of Tale-Bearing",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-34",
    "ur": "رزّاق کا کرم",
    "en": "The Generosity of the Provider",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-35",
    "ur": "حیا ایمان سے ہے",
    "en": "Modesty Is Part of Faith",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-36",
    "ur": "ساقیِ کوثر ﷺ کا فرمان",
    "en": "The Saying of the Cupbearer of Kawthar ﷺ",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-37",
    "ur": "آقا ﷺ کا مہینہ",
    "en": "The Prophet’s Month ﷺ",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-38",
    "ur": "فتنہ باز کی مذمت",
    "en": "Condemnation of Stirring Discord",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-39",
    "ur": "اللہ کے لیے محبت کرنا",
    "en": "Loving for the Sake of Allah",
    "ar": "",
    "urdu": "",
    "reference": ""
  },
  {
    "id": "hadith-40",
    "ur": "نماز قضا کرنے کا وبال",
    "en": "The Consequence of Missing a Prayer",
    "ar": "",
    "urdu": "",
    "reference": ""
  }
];

  function make(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function render(container, language) {
    if (!container) return;
    const lang = language === "ur" ? "ur" : "en";
    container.replaceChildren();
    container.style.cssText += ";background:#08265f!important;color:#fff!important;padding:10px;box-sizing:border-box;text-align:center;";
    if (container.parentElement) container.parentElement.style.padding = "25px 9px";

    const style = document.createElement("style");
    style.textContent = `
      .rde-hadith-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:0 auto 16px;max-width:850px;align-items:start}
      .rde-hadith-item{min-width:0}
      .rde-hadith-button{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;box-sizing:border-box;margin:0 auto;padding:19px 18px;border:2px solid #e8bd55;border-radius:11px;background:linear-gradient(145deg,#164b9c,#061e50);color:#f4d98c;font-family:inherit;font-size:19px;font-weight:700;line-height:1.7;cursor:pointer;text-align:start;box-shadow:0 3px 0 rgba(232,189,85,.22)}
      .rde-hadith-button:focus-visible{outline:3px solid #fff;outline-offset:3px}
      .rde-hadith-arrow{font-size:24px;line-height:1;color:#fff;flex:0 0 auto}
      .rde-hadith-detail{display:none;padding:10px 0 0}
      .rde-hadith-detail.is-open{display:block}
      .rde-hadith-panel{background:#fff!important;color:#000!important;text-align:center;padding:18px 12px;border-radius:8px;box-sizing:border-box}
      .rde-hadith-panel h3{color:#111;margin:0 0 18px}
      .rde-hadith-arabic{direction:rtl;unicode-bidi:plaintext;font-family:serif;font-size:clamp(23px,4vw,31px);line-height:2.1;color:#000;margin:16px 0 22px}
      .rde-hadith-translation{direction:rtl;unicode-bidi:plaintext;color:#000;font-size:17px;line-height:1.9;margin:12px 0;text-align:right}
      .rde-hadith-reference{direction:rtl;unicode-bidi:plaintext;color:#000;font-size:15px;line-height:1.8;margin:12px 0;text-align:right}
      .rde-hadith-pending{direction:rtl;color:#555;font-size:14px;line-height:1.8}
      @media(max-width:520px){.rde-hadith-list{grid-template-columns:1fr}.rde-hadith-button{font-size:17px}}
    `;
    container.appendChild(style);

    const list = make("div", "rde-hadith-list");
    items.forEach((item) => {
      const itemBox = make("div", "rde-hadith-item");
      const button = make("button", "rde-hadith-button");
      button.type = "button";
      button.append(make("span", "", item[lang]));
      button.append(make("span", "rde-hadith-arrow", "‹"));
      button.setAttribute("aria-label", item[lang]);
      button.setAttribute("aria-expanded", "false");

      const detail = make("section", "rde-hadith-detail");
      detail.setAttribute("aria-live", "polite");
      const panel = make("div", "rde-hadith-panel");
      panel.appendChild(make("h3", "", item[lang]));
      panel.appendChild(make("p", "rde-hadith-arabic", item.ar || "عربی متن تصدیق کے بعد شامل کیا جائے گا"));
      panel.appendChild(make("strong", "", "اردو ترجمہ"));
      panel.appendChild(make("p", "rde-hadith-translation", item.urdu || "اردو ترجمہ تصدیق کے بعد شامل کیا جائے گا"));
      panel.appendChild(make("strong", "", "حوالہ"));
      panel.appendChild(make("p", "rde-hadith-reference", item.reference || "اصل کتاب اور حدیث نمبر کی تصدیق کے بعد شامل کیا جائے گا"));
      detail.appendChild(panel);

      button.addEventListener("click", () => {
        const willOpen = !detail.classList.contains("is-open");
        detail.classList.toggle("is-open", willOpen);
        button.setAttribute("aria-expanded", String(willOpen));
      });
      itemBox.append(button, detail);
      list.appendChild(itemBox);
    });
    container.appendChild(list);
  }

  window.RDEHadith = { render, items };
})();
