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

  const juzStartSurah = [1,2,2,3,4,4,5,6,7,8,9,11,12,15,17,18,21,23,25,27,29,33,36,39,41,46,51,58,67,78];

  function renderQuranDirectory(area, lang) {
    area.innerHTML = `
      <div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin-bottom:18px">
        <button type="button" data-qtab="surah">${lang === "ur" ? "سورتیں" : "Surahs"}</button>
        <button type="button" data-qtab="para">${lang === "ur" ? "پارے" : "Paras"}</button>
      </div>
      <input id="rdeQuranSearch" type="search" autocomplete="off" placeholder="${lang === "ur" ? "سورت یا پارہ تلاش کریں" : "Search Surah or Para"}" style="box-sizing:border-box;width:100%;max-width:520px;padding:12px;border:1px solid #e8bd55;border-radius:8px;margin-bottom:15px">
      <div id="rdeQuranList" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:9px;margin-bottom:16px"></div>
      <div id="rdeQuranReader" style="display:none;padding:14px;border:1px solid #c99b38;border-radius:8px;text-align:center">
        <p id="rdeQuranSelected" style="font-weight:700;margin:0 0 12px"></p>
        <label for="rdeQuranPageNumber">${lang === "ur" ? "دعوتِ اسلامی کے منتخب پارے کا صفحہ نمبر:" : "Page number in selected Dawat-e-Islami Juz:"}</label>
        <div style="display:flex;gap:8px;justify-content:center;align-items:center;flex-wrap:wrap;margin:10px 0">
          <input id="rdeQuranPageNumber" type="number" min="1" value="1" style="width:90px;padding:10px;border:1px solid #e8bd55;border-radius:7px">
          <button type="button" id="rdeQuranOpen">${lang === "ur" ? "صفحہ دکھائیں" : "Show page"}</button>
          <button type="button" id="rdeQuranExternal">${lang === "ur" ? "نئی ونڈو میں کھولیں" : "Open in new tab"}</button>
        </div>
        <iframe id="rdeQuranFrame" title="Dawat-e-Islami Mushaf-ul-Madina Quran page" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" style="display:block;width:100%;height:75vh;min-height:480px;border:0;border-radius:8px;background:#fff"></iframe>
        <p style="font-size:13px;margin:8px 0">${lang === "ur" ? "یہ اصل عربی صفحہ دعوتِ اسلامی کی لائبریری سے دکھایا جاتا ہے۔ اگر صفحہ یہاں نہ کھلے تو نئی ونڈو والا بٹن استعمال کریں۔" : "This is the original Arabic page from Dawat-e-Islami's library. If it cannot be embedded, use Open in new tab."}</p>
      </div>`;
    const search = area.querySelector("#rdeQuranSearch");
    const list = area.querySelector("#rdeQuranList");
    const reader = area.querySelector("#rdeQuranReader");
    const pageInput = area.querySelector("#rdeQuranPageNumber");
    const selectedLabel = area.querySelector("#rdeQuranSelected");
    let tab = "surah";
    let selectedPara = 1;
    function showSelection(para, label) {
      selectedPara = para;
      pageInput.value = 1;
      selectedLabel.textContent = label;
      reader.style.display = "block";
    }
    function sourcePageUrl() {
      const page = Math.max(1, Math.floor(Number(pageInput.value) || 1));
      return "https://www.dawateislami.net/bookslibrary/ar/al-quran-ul-kareem-mushaf-ul-madina-juz-" + selectedPara + "/page-" + page;
    }
    function openSourcePage() {
      area.querySelector("#rdeQuranFrame").src = sourcePageUrl();
    }
    function openSourceExternal() {
      window.open(sourcePageUrl(), "_blank", "noopener");
    }
    function render() {
      const q = search.value.trim().toLocaleLowerCase();
      const items = tab === "surah" ? surahs : paraNames;
      list.innerHTML = "";
      items.filter(x => !q || String(x.number).includes(q) || x.arabic.toLocaleLowerCase().includes(q) || (x.english || "").toLocaleLowerCase().includes(q)).forEach(x => {
        const b = document.createElement("button");
        b.type = "button";
        b.style.cssText = "padding:12px 8px;border:1px solid #e8bd55;border-radius:8px;background:#061e50;color:#fff;cursor:pointer";
        b.textContent = tab === "surah" ? x.number + ". " + x.arabic + " — " + x.english : x.number + ". " + x.arabic;
        b.addEventListener("click", () => {
          if (tab === "para") showSelection(x.number, (lang === "ur" ? "پارہ " : "Juz ") + x.number + " — " + x.arabic);
          else {
            let juz = 1;
            for (let i = 0; i < juzStartSurah.length; i++) if (juzStartSurah[i] <= x.number) juz = i + 1;
            showSelection(juz, (lang === "ur" ? "سورۃ " : "Surah ") + x.number + " — " + x.arabic + " (" + (lang === "ur" ? "متعلقہ پارہ" : "containing Juz") + " " + juz + ")");
          }
        });
        list.appendChild(b);
      });
    }
    area.querySelectorAll("[data-qtab]").forEach(b => b.addEventListener("click", () => {
      tab = b.dataset.qtab; search.value = ""; reader.style.display = "none"; render();
    }));
    search.addEventListener("input", render);
    area.querySelector("#rdeQuranOpen").addEventListener("click", openSourcePage);
    area.querySelector("#rdeQuranExternal").addEventListener("click", openSourceExternal);
    pageInput.addEventListener("keydown", event => { if (event.key === "Enter") openSourcePage(); });
    render();
  }
  window.RDEQuranData.renderDirectory = renderQuranDirectory;
})();