/* RAZA DIGITAL EMPIRE — Quran data module
 *
 * IMPORTANT:
 * - No Quran text or Kanzul Iman translation is included in this file yet.
 * - Populate only from verified, permission-cleared source material.
 * - Preserve the source text exactly; do not edit Arabic, diacritics, verse
 *   order, verse numbers, or translation wording.
 * - Each verse record must pair one Arabic verse with its exact translation.
 */
(function (root) {
  "use strict";

  // Data remains empty until a verified source is reviewed and approved.
  // Expected shape:
  // {
  //   surahs: [{ number, arabicName, urduName, type, ayahCount }],
  //   juz: [{ number, arabicName, urduName, startSurah, startAyah,
  //           endSurah, endAyah }],
  //   verses: [{ surahNumber, ayahNumber, juzNumber, arabic, translation }]
  // }
  const DATA = Object.freeze({
    surahs: Object.freeze([]),
    juz: Object.freeze([]),
    verses: Object.freeze([])
  });

  function normalize(value) {
    return String(value == null ? "" : value)
      .normalize("NFKC")
      .toLocaleLowerCase()
      .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, "")
      .replace(/[\u0640]/g, "")
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ؤ/g, "و")
      .replace(/ئ/g, "ي")
      .replace(/\s+/g, " ")
      .trim();
  }

  function search(query, options) {
    const q = normalize(query);
    if (!q) return [];
    const opts = options || {};
    const scope = opts.scope || "all";
    const results = [];

    if (scope === "all" || scope === "surah") {
      DATA.surahs.forEach(function (surah) {
        const haystack = normalize(
          [surah.number, surah.arabicName, surah.urduName].join(" ")
        );
        if (haystack.includes(q)) {
          results.push({ type: "surah", surah: surah });
        }
      });
    }

    if (scope === "all" || scope === "juz") {
      DATA.juz.forEach(function (juz) {
        const haystack = normalize(
          [juz.number, juz.arabicName, juz.urduName].join(" ")
        );
        if (haystack.includes(q)) {
          results.push({ type: "juz", juz: juz });
        }
      });
    }

    if (scope === "all" || scope === "verse" || scope === "arabic" || scope === "translation") {
      DATA.verses.forEach(function (verse) {
        const arabicMatch =
          (scope === "all" || scope === "verse" || scope === "arabic") &&
          normalize(verse.arabic).includes(q);
        const translationMatch =
          (scope === "all" || scope === "verse" || scope === "translation") &&
          normalize(verse.translation).includes(q);
        const numberMatch =
          (scope === "all" || scope === "verse") &&
          normalize([verse.surahNumber, verse.ayahNumber, verse.juzNumber].join(":")).includes(q);

        if (arabicMatch || translationMatch || numberMatch) {
          results.push({ type: "verse", verse: verse });
        }
      });
    }

    return results;
  }

  function getSurah(number) {
    return DATA.surahs.find(function (item) {
      return Number(item.number) === Number(number);
    }) || null;
  }

  function getJuz(number) {
    return DATA.juz.find(function (item) {
      return Number(item.number) === Number(number);
    }) || null;
  }

  function getSurahVerses(surahNumber) {
    return DATA.verses.filter(function (verse) {
      return Number(verse.surahNumber) === Number(surahNumber);
    });
  }

  function getJuzVerses(juzNumber) {
    return DATA.verses.filter(function (verse) {
      return Number(verse.juzNumber) === Number(juzNumber);
    });
  }

  root.RDEQuranData = Object.freeze({
    data: DATA,
    search: search,
    getSurah: getSurah,
    getJuz: getJuz,
    getSurahVerses: getSurahVerses,
    getJuzVerses: getJuzVerses,
    isPopulated: function () {
      return DATA.surahs.length === 114 &&
        DATA.juz.length === 30 &&
        DATA.verses.length > 0;
    }
  });
})(typeof window !== "undefined" ? window : this);
