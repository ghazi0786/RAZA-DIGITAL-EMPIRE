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
})();