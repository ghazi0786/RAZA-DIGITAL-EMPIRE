/* RAZA DIGITAL EMPIRE — Quran data
 * Source edition: Dawat-e-Islami, Al-Quran-ul-Kareem — Mushaf-ul-Madina.
 * Arabic Quran text and page mapping are intentionally not fabricated.
 * Page-wise Quran content will be added only from the verified source files.
 */
(function () {
  "use strict";

  const surahs = [
    ["الفَاتِحَة","Al-Fatihah"],["البَقَرَة","Al-Baqarah"],["آل عِمْرَان","Aal-e-Imran"],
    ["النِّسَاء","An-Nisa"],["المَائِدَة","Al-Ma'idah"],["الأَنْعَام","Al-An'am"],
    ["الأَعْرَاف","Al-A'raf"],["الأَنْفَال","Al-Anfal"],["التَّوْبَة","At-Tawbah"],
    ["يُونُس","Yunus"],["هُود","Hud"],["يُوسُف","Yusuf"],["الرَّعْد","Ar-Ra'd"],
    ["إِبْرَاهِيم","Ibrahim"],["الحِجْر","Al-Hijr"],["النَّحْل","An-Nahl"],
    ["الإِسْرَاء","Al-Isra"],["الكَهْف","Al-Kahf"],["مَرْيَم","Maryam"],
    ["طٰهٰ","Ta-Ha"],["الأَنْبِيَاء","Al-Anbiya"],["الحَجّ","Al-Hajj"],
    ["المُؤْمِنُون","Al-Mu'minun"],["النُّور","An-Nur"],["الفُرْقَان","Al-Furqan"],
    ["الشُّعَرَاء","Ash-Shu'ara"],["النَّمْل","An-Naml"],["القَصَص","Al-Qasas"],
    ["العَنْكَبُوت","Al-Ankabut"],["الرُّوم","Ar-Rum"],["لُقْمَان","Luqman"],
    ["السَّجْدَة","As-Sajdah"],["الأَحْزَاب","Al-Ahzab"],["سَبَأ","Saba"],
    ["فَاطِر","Fatir"],["يٰسٓ","Ya-Sin"],["الصَّافَّات","As-Saffat"],
    ["صٓ","Sad"],["الزُّمَر","Az-Zumar"],["غَافِر","Ghafir"],
    ["فُصِّلَت","Fussilat"],["الشُّورَى","Ash-Shura"],["الزُّخْرُف","Az-Zukhruf"],
    ["الدُّخَان","Ad-Dukhan"],["الجَاثِيَة","Al-Jathiyah"],["الأَحْقَاف","Al-Ahqaf"],
    ["مُحَمَّد","Muhammad"],["الفَتْح","Al-Fath"],["الحُجُرَات","Al-Hujurat"],
    ["قٓ","Qaf"],["الذَّارِيَات","Adh-Dhariyat"],["الطُّور","At-Tur"],
    ["النَّجْم","An-Najm"],["القَمَر","Al-Qamar"],["الرَّحْمَٰن","Ar-Rahman"],
    ["الوَاقِعَة","Al-Waqi'ah"],["الحَدِيد","Al-Hadid"],["المُجَادِلَة","Al-Mujadilah"],
    ["الحَشْر","Al-Hashr"],["المُمْتَحَنَة","Al-Mumtahanah"],["الصَّفّ","As-Saff"],
    ["الجُمُعَة","Al-Jumu'ah"],["المُنَافِقُون","Al-Munafiqun"],["التَّغَابُن","At-Taghabun"],
    ["الطَّلَاق","At-Talaq"],["التَّحْرِيم","At-Tahrim"],["المُلْك","Al-Mulk"],
    ["القَلَم","Al-Qalam"],["الحَاقَّة","Al-Haqqah"],["المَعَارِج","Al-Ma'arij"],
    ["نُوح","Nuh"],["الجِنّ","Al-Jinn"],["المُزَّمِّل","Al-Muzzammil"],
    ["المُدَّثِّر","Al-Muddaththir"],["القِيَامَة","Al-Qiyamah"],["الإِنْسَان","Al-Insan"],
    ["المُرْسَلَات","Al-Mursalat"],["النَّبَأ","An-Naba"],["النَّازِعَات","An-Nazi'at"],
    ["عَبَسَ","Abasa"],["التَّكْوِير","At-Takwir"],["الانْفِطَار","Al-Infitar"],
    ["المُطَفِّفِين","Al-Mutaffifin"],["الانْشِقَاق","Al-Inshiqaq"],["البُرُوج","Al-Buruj"],
    ["الطَّارِق","At-Tariq"],["الأَعْلَى","Al-A'la"],["الغَاشِيَة","Al-Ghashiyah"],
    ["الفَجْر","Al-Fajr"],["البَلَد","Al-Balad"],["الشَّمْس","Ash-Shams"],
    ["اللَّيْل","Al-Layl"],["الضُّحَى","Ad-Duha"],["الشَّرْح","Ash-Sharh"],
    ["التِّين","At-Tin"],["العَلَق","Al-Alaq"],["القَدْر","Al-Qadr"],
    ["البَيِّنَة","Al-Bayyinah"],["الزَّلْزَلَة","Az-Zalzalah"],["العَادِيَات","Al-Adiyat"],
    ["القَارِعَة","Al-Qari'ah"],["التَّكَاثُر","At-Takathur"],["العَصْر","Al-Asr"],
    ["الهُمَزَة","Al-Humazah"],["الفِيل","Al-Fil"],["قُرَيْش","Quraysh"],
    ["المَاعُون","Al-Ma'un"],["الكَوْثَر","Al-Kawthar"],["الكَافِرُون","Al-Kafirun"],
    ["النَّصْر","An-Nasr"],["المَسَد","Al-Masad"],["الإِخْلَاص","Al-Ikhlas"],
    ["الفَلَق","Al-Falaq"],["النَّاس","An-Nas"]
  ].map((item, index) => ({ number: index + 1, arabic: item[0], english: item[1] }));

  const paraNames = [
    "الٓمّٓ","سَیَقُوْلُ","تِلْكَ الرُّسُلُ","لَنْ تَنَالُوا","وَ الْمُحْصَنٰتُ",
    "لَا یُحِبُّ اللّٰهُ","وَ اِذَا سَمِعُوْا","وَ لَوْ اَنَّنَا","قَالَ الْمَلَاُ",
    "وَ اعْلَمُوْۤا","یَعْتَذِرُوْنَ","وَ مَا مِنْ دَآبَّةٍ","وَ مَاۤ اُبَرِّئُ","رُبَمَا",
    "سُبْحٰنَ الَّذِیْۤ","قَالَ اَلَمْ","اِقْتَرَبَ لِلنَّاسِ","قَدْ اَفْلَحَ",
    "وَ قَالَ الَّذِیْنَ","اَمَّنْ خَلَقَ","اُتْلُ مَاۤ اُوْحِیَ","وَ مَنْ یَّقْنُتْ",
    "وَ مَا لِیَ","فَمَنْ اَظْلَمُ","اِلَیْهِ یُرَدُّ","حٰمٓ","قَالَ فَمَا خَطْبُكُمْ",
    "قَدْ سَمِعَ اللّٰهُ","تَبٰرَكَ الَّذِیْ","عَمَّ"
  ].map((name, index) => ({ number: index + 1, arabic: name }));

  window.RDEQuranData = Object.freeze({
    edition: "القرآن الکریم — مصحف المدینہ",
    source: "Dawat-e-Islami",
    surahs,
    paras: paraNames,
    pageCount: null,
    pages: []
  });

  function installQuranDirectory() {
    if (typeof window.showActiveCard !== "function") return;
    const originalShowActiveCard = window.showActiveCard;
    window.showActiveCard = function () {
      const card = window.activeCard;
      if (!card || card.id !== "holy-quran") {
        originalShowActiveCard();
        return;
      }

      const lang = localStorage.getItem("rde-language") || "en";
      const title = document.getElementById("detailTitle");
      const area = document.getElementById("contentArea");
      if (!title || !area) return;
      title.textContent = lang === "ur" ? "قرآن پاک" : "Holy Quran";
      title.classList.toggle("urdu-text", lang === "ur");

      area.innerHTML = `
        <div class="rde-quran-tabs" role="tablist" style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-bottom:18px">
          <button type="button" data-qtab="surah">${lang === "ur" ? "سورتیں" : "Surahs"}</button>
          <button type="button" data-qtab="para">${lang === "ur" ? "پارے" : "Paras"}</button>
        </div>
        <input id="rdeQuranSearch" type="search" autocomplete="off"
          placeholder="${lang === "ur" ? "سورت یا پارہ تلاش کریں" : "Search Surah or Para"}"
          style="box-sizing:border-box;width:100%;max-width:520px;padding:12px;border:1px solid #e8bd55;border-radius:8px;margin-bottom:15px">
        <div id="rdeQuranList" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:9px"></div>
        <p style="margin-top:18px;font-size:14px;opacity:.9">${lang === "ur" ? "اصل عربی متن اور صفحہ وار ترتیب کی تصدیق کے بعد شامل کی جائے گی۔" : "The Arabic text and page-by-page navigation will be added after source verification."}</p>
      `;

      const buttons = area.querySelectorAll("[data-qtab]");
      const search = area.querySelector("#rdeQuranSearch");
      const list = area.querySelector("#rdeQuranList");
      let currentTab = "surah";

      function render() {
        const query = search.value.trim().toLocaleLowerCase();
        const items = currentTab === "surah" ? surahs : paraNames;
        list.innerHTML = "";
        items.filter(item => {
          const number = String(item.number);
          const arabic = item.arabic.toLocaleLowerCase();
          const english = (item.english || "").toLocaleLowerCase();
          return !query || number.includes(query) || arabic.includes(query) || english.includes(query);
        }).forEach(item => {
          const button = document.createElement("button");
          button.type = "button";
          button.style.cssText = "padding:12px 8px;border:1px solid #e8bd55;border-radius:8px;background:#061e50;color:#fff;cursor:pointer";
          button.textContent = currentTab === "surah"
            ? item.number + ". " + item.arabic + " — " + item.english
            : item.number + ". " + item.arabic;
          button.addEventListener("click", () => {
            const note = lang === "ur"
              ? "اس سورت/پارے کا اصل متن اور درست صفحہ نمبر ابھی شامل نہیں کیا گیا۔"
              : "The verified Arabic text and exact page mapping for this selection have not been added yet.";
            let status = area.querySelector("#rdeQuranSelection");
            if (!status) {
              status = document.createElement("p");
              status.id = "rdeQuranSelection";
              status.style.cssText = "margin:16px 0 0;color:#e8bd55;font-weight:700";
              area.appendChild(status);
            }
            status.textContent = note;
          });
          list.appendChild(button);
        });
      }

      buttons.forEach(button => button.addEventListener("click", () => {
        currentTab = button.dataset.qtab;
        search.value = "";
        render();
      }));
      search.addEventListener("input", render);
      render();
    };
  }

  installQuranDirectory();
})();