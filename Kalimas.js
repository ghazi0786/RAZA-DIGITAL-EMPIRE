/* Kalimas.js — RAZA DIGITAL EMPIRE
   Eight Islamic declarations with Arabic text and Urdu/English translations.
   This file is self-contained; islamic.html integration is a separate step.
*/
(function () {
  "use strict";

  const items = [
    {
      id: "iman-mufassal",
      ur: "ایمانِ مفصل",
      en: "Iman-e-Mufassal",
      ar: "اٰمَنْتُ بِاللّٰهِ وَمَلٰئِکَتِہٖ وَکُتُبِہٖ وَرُسُلِہٖ وَالْیَوْمِ الْاٰخِرِ وَالْقَدْرِ خَیْرِہٖ وَشَرِّہٖ مِنَ اللّٰهِ تَعَالٰی وَالْبَعْثِ بَعْدَ الْمَوْتِ",
      urdu: "میں اللہ تعالیٰ پر، اس کے فرشتوں پر، اس کی کتابوں پر، اس کے رسولوں پر، قیامت کے دن پر، اچھی اور بری تقدیر کے اللہ تعالیٰ کی طرف سے ہونے پر، اور موت کے بعد دوبارہ اٹھائے جانے پر ایمان لایا۔",
      english: "I believe in Allah, His angels, His books, His messengers, the Last Day, the good and bad of destiny being from Allah Almighty, and resurrection after death."
    },
    {
      id: "iman-mujmal",
      ur: "ایمانِ مجمل",
      en: "Iman-e-Mujmal",
      ar: "اٰمَنْتُ بِاللّٰهِ کَمَا ھُوَ بِاَسْمَآئِہٖ وَصِفَاتِہٖ وَقَبِلْتُ جَمِیْعَ اَحْکَامِہٖ اِقْرَارٌ بِاللِّسَانِ وَتَصْدِیْقٌ بِالْقَلْبِ",
      urdu: "میں اللہ تعالیٰ پر ایمان لایا جیسا کہ وہ اپنے ناموں اور صفات کے ساتھ ہے، اور میں نے اس کے تمام احکام قبول کیے، زبان سے اقرار کرتے ہوئے اور دل سے تصدیق کرتے ہوئے۔",
      english: "I believe in Allah as He is with His names and attributes, and I accept all His commands, declaring this with my tongue and affirming it with my heart."
    },
    {
      id: "kalima-tayyibah",
      ur: "پہلا کلمہ طیب",
      en: "First Kalima Tayyibah",
      ar: "لَا اِلٰہَ اِلَّا اللّٰهُ مُحَمَّدٌ رَّسُوْلُ اللّٰهِ",
      urdu: "اللہ تعالیٰ کے سوا کوئی عبادت کے لائق نہیں، محمد ﷺ اللہ کے رسول ہیں۔",
      english: "There is none worthy of worship except Allah; Muhammad ﷺ is the Messenger of Allah."
    },
    {
      id: "kalima-shahadat",
      ur: "دوسرا کلمہ شہادت",
      en: "Second Kalima Shahadat",
      ar: "اَشْھَدُ اَنْ لَّا اِلٰہَ اِلَّا اللّٰهُ وَحْدَہٗ لَا شَرِیْکَ لَہٗ وَ اَشْھَدُ اَنَّ مُحَمَّدًا عَبْدُہٗ وَرَسُوْلُہٗ",
      urdu: "میں گواہی دیتا ہوں کہ اللہ تعالیٰ کے سوا کوئی معبود نہیں، وہ اکیلا ہے، اس کا کوئی شریک نہیں، اور میں گواہی دیتا ہوں کہ بے شک محمد ﷺ اللہ تعالیٰ کے بندے اور رسول ہیں۔",
      english: "I bear witness that there is no deity except Allah alone; He has no partner. And I bear witness that Muhammad ﷺ is His servant and Messenger."
    },
    {
      id: "kalima-tamjeed",
      ur: "تیسرا کلمہ تمجید",
      en: "Third Kalima Tamjeed",
      ar: "سُبْحَانَ اللّٰهِ وَالْحَمْدُ لِلّٰهِ وَلَا اِلٰہَ اِلَّا اللّٰهُ وَاللّٰهُ اَکْبَرُ وَلَا حَوْلَ وَلَا قُوَّۃَ اِلَّا بِاللّٰهِ الْعَلِیِّ الْعَظِیْمِ",
      urdu: "اللہ پاک ہے، تمام خوبیاں اللہ ہی کے لیے ہیں، اللہ کے سوا کوئی معبود نہیں، اللہ سب سے بڑا ہے، اور گناہوں سے بچنے کی طاقت اور نیکی کرنے کی توفیق اللہ ہی کی طرف سے ہے، جو سب سے بلند اور عظمت والا ہے۔",
      english: "Glory be to Allah; all praise is for Allah; there is no deity except Allah; Allah is the Greatest. There is no power to avoid evil or strength to do good except through Allah, the Most High, the Magnificent."
    },
    {
      id: "kalima-tauheed",
      ur: "چوتھا کلمہ توحید",
      en: "Fourth Kalima Tauheed",
      ar: "لَا اِلٰہَ اِلَّا اللّٰهُ وَحْدَہٗ لَا شَرِیْکَ لَہٗ لَہُ الْمُلْکُ وَلَہُ الْحَمْدُ یُحْیٖ وَیُمِیْتُ وَھُوَ حَیٌّ لَّا یَمُوْتُ اَبَدًا اَبَدًا ذُوالْجَلَالِ وَالْاِکْرَامِ بِیَدِہِ الْخَیْرُ وَھُوَ عَلٰی کُلِّ شَیْءٍ قَدِیْرٌ",
      urdu: "اللہ تعالیٰ کے سوا کوئی معبود نہیں، وہ اکیلا ہے، اس کا کوئی شریک نہیں۔ اسی کی بادشاہی ہے اور اسی کے لیے تمام تعریفیں ہیں۔ وہی زندہ کرتا اور موت دیتا ہے، وہ زندہ ہے، اسے کبھی موت نہیں آئے گی۔ وہ بڑے جلال اور بزرگی والا ہے۔ بھلائی اسی کے ہاتھ میں ہے اور وہ ہر چیز پر قادر ہے۔",
      english: "There is no deity except Allah alone; He has no partner. His is the dominion and all praise. He gives life and causes death, and He is Ever-Living and will never die. He is the Lord of Majesty and Honour. All good is in His hand, and He has power over everything."
    },
    {
      id: "kalima-istighfar",
      ur: "پانچواں کلمہ استغفار",
      en: "Fifth Kalima Istighfar",
      ar: "اَسْتَغْفِرُ اللّٰهَ رَبِّیْ مِنْ کُلِّ ذَنْبٍ اَذْنَبْتُہٗ عَمَدًا اَوْ خَطَأً سِرًّا اَوْ عَلَانِیَۃً وَّاَتُوْبُ اِلَیْہِ مِنَ الذَّنْبِ الَّذِیْ اَعْلَمُ وَمِنَ الذَّنْبِ الَّذِیْ لَا اَعْلَمُ اِنَّکَ اَنْتَ عَلَّامُ الْغُیُوْبِ وَسَتَّارُ الْعُیُوْبِ وَغَفَّارُ الذُّنُوْبِ وَلَا حَوْلَ وَلَا قُوَّۃَ اِلَّا بِاللّٰهِ الْعَلِیِّ الْعَظِیْمِ",
      urdu: "میں اللہ تعالیٰ سے، جو میرا پروردگار ہے، اپنے ہر گناہ کی معافی مانگتا ہوں، جو میں نے جان بوجھ کر یا بھول کر، چھپ کر یا علانیہ کیا۔ اور میں اس گناہ سے بھی توبہ کرتا ہوں جسے میں جانتا ہوں اور اس گناہ سے بھی جسے میں نہیں جانتا۔ بے شک تو غیبوں کو جاننے والا، عیبوں کو چھپانے والا اور گناہوں کو بخشنے والا ہے۔ گناہوں سے بچنے کی طاقت اور نیکی کرنے کی قوت اللہ ہی کی مدد سے ہے، جو بلند و عظمت والا ہے۔",
      english: "I seek forgiveness from Allah, my Lord, for every sin I committed deliberately or by mistake, secretly or openly. I repent to Him for the sins I know and those I do not know. Indeed, You are the Knower of the unseen, the Concealer of faults and the Forgiver of sins. There is no power to avoid evil or strength to do good except through Allah, the Most High, the Magnificent."
    },
    {
      id: "kalima-radd-kufr",
      ur: "چھٹا کلمہ ردِّ کفر",
      en: "Sixth Kalima Radd-e-Kufr",
      ar: "اَللّٰهُمَّ اِنِّیْٓ اَعُوْذُ بِکَ مِنْ اَنْ اُشْرِکَ بِکَ شَیْئًا وَّاَنَا اَعْلَمُ بِہٖ وَاَسْتَغْفِرُکَ لِمَا لَآ اَعْلَمُ بِہٖ تُبْتُ عَنْہُ وَتَبَرَّأْتُ مِنَ الْکُفْرِ وَالشِّرْکِ وَالْکِذْبِ وَالْغِیْبَۃِ وَالْبِدْعَۃِ وَالنَّمِیْمَۃِ وَالْفَوَاحِشِ وَالْبُھْتَانِ وَالْمَعَاصِیْ کُلِّھَا وَاَسْلَمْتُ وَاَقُوْلُ لَا اِلٰہَ اِلَّا اللّٰهُ مُحَمَّدٌ رَّسُوْلُ اللّٰهِ",
      urdu: "اے اللہ! میں تیری پناہ مانگتا ہوں اس بات سے کہ جانتے ہوئے کسی چیز کو تیرا شریک بناؤں، اور اس بات کی معافی مانگتا ہوں جسے میں نہیں جانتا۔ میں اس سے توبہ کرتا ہوں اور کفر، شرک، جھوٹ، غیبت، بدعت، چغلی، بے حیائی، بہتان اور تمام گناہوں سے بیزاری اختیار کرتا ہوں۔ میں اسلام لایا اور کہتا ہوں کہ اللہ تعالیٰ کے سوا کوئی معبود نہیں، محمد ﷺ اللہ کے رسول ہیں۔",
      english: "O Allah, I seek Your protection from knowingly associating anything with You, and I ask Your forgiveness for what I do not know. I repent from it and disassociate myself from disbelief, associating partners with Allah, lying, backbiting, religious innovation, tale-bearing, indecency, slander and all sins. I submit to Islam and say: There is no deity except Allah; Muhammad ﷺ is the Messenger of Allah."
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
    if (container.parentElement) container.parentElement.style.padding = window.matchMedia("(min-width: 601px)").matches ? "25px 5%" : "25px 9px";
    const style = document.createElement("style");
    style.textContent = `
      .rde-kalimas-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:0 auto 16px;align-items:start}
      .rde-kalima-item{min-width:0}
      .rde-kalima-button{position:relative;display:flex;align-items:center;justify-content:center;gap:10px;width:100%;max-width:760px;box-sizing:border-box;margin:0 auto;padding:19px 42px 19px 18px;border:2px solid #e8bd55;border-radius:11px;background:linear-gradient(145deg,#164b9c,#061e50);color:#f4d98c;font-family:inherit;font-size:20px;font-weight:700;line-height:1.7;cursor:pointer;text-align:center;box-shadow:0 3px 0 rgba(232,189,85,.22);transition:filter .15s ease}
      .rde-kalima-button-titles{display:flex;flex:1;flex-direction:column;align-items:center;justify-content:center;text-align:center}
      .rde-kalima-title-ur{display:block;color:#f4d98c;text-align:center}
      .rde-kalima-title-en{display:block;color:#fff;text-align:center}

      .rde-kalima-button:focus-visible{outline:3px solid #fff;outline-offset:3px}.rde-kalima-button:active{filter:brightness(1.18)}
      .rde-kalima-arrow{position:absolute;right:16px;top:50%;transform:translateY(-50%);font-size:24px;line-height:1;color:#fff;flex:0 0 auto}
      .rde-kalima-detail{display:none;background:transparent;color:#fff;text-align:center;padding:10px 0 0;border:0}
      .rde-kalima-detail.is-open{display:block}
      .rde-kalima-text-panel{background:#fff!important;color:#000!important;text-align:center;padding:18px 12px;border-radius:8px;box-sizing:border-box}
      .rde-kalima-detail h3{color:#111;margin:0 0 18px}
      .rde-kalima-arabic{direction:rtl;unicode-bidi:plaintext;font-family:serif;font-size:clamp(23px,4vw,31px);line-height:2.1;color:#000;margin:16px 0 22px}
      .rde-kalima-translation{color:#000;font-size:17px;line-height:1.9;margin:12px 0;text-align:start}
      .rde-kalima-translation.urdu{direction:rtl;unicode-bidi:plaintext;text-align:right}
      @media(max-width:520px){.rde-kalimas-list{grid-template-columns:1fr}.rde-kalima-button{font-size:17px}}
    `;
    container.appendChild(style);

    const list = make("div", "rde-kalimas-list");

    items.forEach((item) => {
      const itemBox = make("div", "rde-kalima-item");
      const button = make("button", "rde-kalima-button");
      button.type = "button";
      const titles = make("span", "rde-kalima-button-titles");
      titles.append(make("span", "rde-kalima-title-ur", item.ur));
      titles.append(make("span", "rde-kalima-title-en", item.en));
      button.append(titles);
      button.append(make("span", "rde-kalima-arrow", "‹"));
      button.setAttribute("aria-label", item.ur + " — " + item.en);
      button.setAttribute("aria-expanded", "false");

      const detail = make("section", "rde-kalima-detail");
      detail.setAttribute("aria-live", "polite");
      const textPanel = make("div", "rde-kalima-text-panel");
      const heading = make("h3", "", item[lang]);
      const arabic = make("p", "rde-kalima-arabic", item.ar);
      const urduLabel = make("strong", "", lang === "ur" ? "اردو ترجمہ" : "Urdu Translation");
      const urdu = make("p", "rde-kalima-translation urdu", item.urdu);
      const englishLabel = make("strong", "", "English Translation");
      const english = make("p", "rde-kalima-translation", item.english);
      textPanel.append(heading, arabic, urduLabel, urdu, englishLabel, english);
      detail.appendChild(textPanel);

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

  window.RDEKalimas = { render: render, items: items };
})();
