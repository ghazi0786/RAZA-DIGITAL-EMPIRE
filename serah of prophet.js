/* RAZA DIGITAL EMPIRE — Seerah of Prophet ﷺ
 * Names source: Meri Web, 99 Names of Prophet Muhammad.
 * Display order: Arabic name, Urdu meaning, Roman transliteration.
 * This file is standalone; existing site files are not modified.
 */
(function () {
"use strict";
const names = [
  ["مُحَمَّدٌ","بہت تعریف کیا جانے والا","Muḥammad"],
  ["أَحْمَدٌ","سب سے زیادہ حمد کرنے والا","Aḥmad"],
  ["حَامِدٌ","تعریف کرنے والا","Ḥāmid"],
  ["مَحمُودٌ","بہت تعریف کیا گیا","Maḥmūd"],
  ["قَاسِمٌ","تقسیم کرنے والا","Qāsim"],
  ["عَاقِبٌ","پیچھے آنے والا","ʿĀqib"],
  ["فَاتِحٌ","کھولنے والا، کامیاب","Fātiḥ"],
  ["شَاهِدٌ","گواہی دینے والا","Shāhid"],
  ["حَاشِرٌ","جمع کرنے والا","Ḥāshir"],
  ["رَشِيدٌ","ہدایت یافتہ","Rashīd"],
  ["مَشهُودٌ","گواہی دیا گیا","Mashhūd"],
  ["بَشِيرٌ","خوشخبری دینے والا","Bashīr"],
  ["نَذِيرٌ","ڈرانے والا","Nadhīr"],
  ["دَاعٍ","اللہ کی طرف بلانے والا","Dāʿī"],
  ["شَافٍ","شفا دینے والا، شفاعت کرنے والا","Shāfī"],
  ["هَادٍ","راہنمائی کرنے والا","Hādī"],
  ["مَهدٍ","رہنماء","Mahdī"],
  ["مَاحٍ","مٹانے والا","Māḥī"],
  ["مُنجٍ","نجات دینے والا","Munjī"],
  ["نَاهٍ","منع کرنے والا","Nāhī"],
  ["رَسُولٌ","اللہ کا رسول","Rasūl"],
  ["نَبِيٌّ","نبی","Nabī"],
  ["أُمِّيٌّ","اَن پڑھ","Ummī"],
  ["تِهَامِيٌّ","تِہامی","Tihāmī"],
  ["هَاشِمِيٌّ","ہاشمی خاندان سے","Hāshimī"],
  ["أَبْطَحِيٌّ","بطحیٰ والا","Abṭaḥī"],
  ["عَزِيزٌ","عزیز، بلند مرتبہ","ʿAzīz"],
  ["حَرِيصٌ عَلَيْكُمْ","لوگوں کے ایمان کی فکر کرنے والا","Ḥarīṣ ʿalaykum"],
  ["رَؤُوفٌ","مہربان","Raʾūf"],
  ["رَحِيمٌ","رحم کرنے والا","Raḥīm"],
  ["طٰهٰ","طه","Ṭāhā"],
  ["مُجْتَبَىٰ","منتخب کیا ہوا","Mujtabā"],
  ["طٰسٓ","قرآنی حروفِ مقطعات","Ṭā-Sīn"],
  ["مُرْتَضَىٰ","پسندیدہ","Murtaḍā"],
  ["حٰمٓ","حم","Ḥā-Mīm"],
  ["مُصْطَفَىٰ","چنا ہوا","Muṣṭafā"],
  ["يٰسٓ","يس","Yā-Sīn"],
  ["أَوْلَىٰ","سب سے اعلیٰ","Awlā"],
  ["مُزَّمِّلٌ","کملی والا","Muzzammil"],
  ["وَلِيٌّ","دوست","Walī"],
  ["مُدَّثِّرٌ","چادر اوڑھنے والا","Mudaththir"],
  ["مَتِينٌ","مضبوط","Matīn"],
  ["مُصَدِّقٌ","سچ کی تصدیق کرنے والا","Muṣaddiq"],
  ["طَيِّبٌ","پاک","Ṭayyib"],
  ["نَاصِرٌ","مدد کرنے والا","Nāṣir"],
  ["مَنْصُورٌ","مدد دیا گیا","Manṣūr"],
  ["مِصْبَاحٌ","روشن چراغ","Miṣbāḥ"],
  ["آمِرٌ","حکم دینے والا","Āmir"],
  ["حِجَازِيٌّ","حجاز والا","Ḥijāzī"],
  ["نَزَارِيٌّ","مضر بن نزار کی اولاد سے","Nāzārī"],
  ["قُرَشِيٌّ","قبیلہ قریش سے","Quraishī"],
  ["مُضَرِيٌّ","قبیلہ مضر سے","Muḍariī"],
  ["نَبِيُّ التَّوْبَةِ","توبہ قبول ہونے کا سبب بننے والے نبی","Nabī al-Tawbah"],
  ["حَافِظٌ","ياد رکھنے والا","Ḥāfiẓ"],
  ["كَامِلٌ","مکمل","Kāmil"],
  ["صَادِقٌ","سچا","Ṣādiq"],
  ["أَمِينٌ","امانت دار","Amīn"],
  ["عَبْدُ اللّٰهِ","اللہ کا بندہ","ʿAbdūllāh"],
  ["كَلِيمُ اللّٰهِ","اللہ سے کلام کرنے والا","Kalīmūllāh"],
  ["حَبِيبُ اللّٰهِ","اللہ کا محبوب","Ḥabībūllāh"],
  ["نَجِيُّ اللّٰهِ","اللہ کا قریبی دوست","Najīyūllāh"],
  ["صَفِيُّ اللّٰهِ","اللہ کا برگزیدہ","Ṣafīullāh"],
  ["خَاتَمُ الْأَنْبِيَاءِ","تمام نبیوں کے خاتم","Khātām al-Añbiyāʾ"],
  ["حَسِيبٌ","قابلِ احترام، کافی","Ḥasīb"],
  ["مُجِيبٌ","قبول کرنے والا","Mujīb"],
  ["شَكُورٌ","شکر گزار","Shakūr"],
  ["مُقْتَصِدٌ","میانہ رو، معتدل","Muqtaṣid"],
  ["رَسُولُ الرَّحْمَةِ","رحمت والے رسول","Rasūl al-Raḥmah"],
  ["قَوِيٌّ","طاقت والا","Qawī"],
  ["حَفِيٌّ","خبر رکھنے والا","Hafī"],
  ["مَأْمُونٌ","امن و اعتماد والا","Maʾmūn"],
  ["مَعْلُومٌ","معروف","Maʿlūm"],
  ["حَقٌّ","سچا","Ḥaqq"],
  ["مُبِينٌ","روشن، عیاں","Mubīn"],
  ["مُطِيعٌ","تابعدار","Muṭīʿ"],
  ["أَوَّلٌ","سب سے پہلا","Awwāl"],
  ["آخِرٌ","سب سے  آخری","Āakhir"],
  ["ظَاهِرٌ","ظاہر","Ẓāhir"],
  ["بَاطِنٌ","پوشیدہ","Bāṭin"],
  ["يَتِيمٌ","یتیم","Yatīm "],
  ["كَرِيمٌ","کریم، معزز","Karīm"],
  ["حَكِيمٌ","صاحبِ حکمت","Ḥakīm"],
  ["سَيِّدٌ","پیشوا، سردار","Sayyid"],
  ["سِرَاجٌ","روشن چراغ","Sirāj"],
  ["مُنِيرٌ","چمکنے والا","Munīr"],
  ["مُحَرَّمٌ","قابلِ احترام","Muḥarram"],
  ["مُكَرَّمٌ","معزز","Mukarram"],
  ["مُبَشِّرٌ","خوشخبری دینے والا","Mubashshir"],
  ["مُذَكِّرٌ","سمجھانے والا، یاد دلانے والا","Muzakkir"],
  ["مُطَهَّرٌ","پاکیزہ","Muṭahhar"],
  ["قَرِيبٌ","قریب","Qarīb"],
  ["خَلِيلٌ","دوست، ہمدرد","Khalīl"],
  ["مَدْعُوٌّ","دعوت دیا گیا","Madʿū"],
  ["جَوَّادٌ","بخشش کرنے والا، سخی","Jawwād"],
  ["خَاتِمٌ","ختم کرنے والا","Khātim"],
  ["عَادِلٌ","منصف، عدل کرنے والا","ʿĀdil"],
  ["شَهِيرٌ","معروف، مشہور","Shahīr"],
  ["شَهِيدٌ","گواہ","Shahīd"],
  ["رَسُولُ الْمَلَاحِمِ","آخری زمانے کے معرکوں کے رسول","Rasūl al-Malāḥim"]
];
const style = document.createElement("style");
style.textContent = `
#seerahNamesRoot{width:100%;direction:rtl}
#seerahWiladatButton{position:relative;display:block;width:100%;max-width:760px;box-sizing:border-box;margin:0 auto 16px;padding:19px 42px 19px 18px;border:2px solid #e8bd55;border-radius:11px;background:linear-gradient(145deg,#164b9c,#061e50);color:#f4d98c;font-size:20px;font-weight:700;line-height:1.7;cursor:pointer;text-align:center;box-shadow:0 3px 0 rgba(232,189,85,.22);transition:filter .15s ease}
#seerahWiladatButton .seerah-wiladat-english{display:block;color:#fff;font-size:14px;font-weight:500;direction:ltr}
#seerahWiladatButton .seerah-wiladat-arrow{position:absolute;right:16px;top:50%;transform:translateY(-50%);display:block;font-size:24px;line-height:1;color:#fff;font-weight:400;direction:ltr}
#seerahWiladatButton:focus-visible{outline:3px solid #fff;outline-offset:3px}
#seerahWiladatButton:active{filter:brightness(1.18)}
#seerahWiladatMessage{max-width:760px;margin:0 auto 18px;padding:16px;border:1px solid #e8bd55;border-radius:9px;background:#08265f;color:#fff;direction:rtl;text-align:center;font-size:17px;line-height:2}
#seerahWiladatMessage[hidden]{display:none}
@media(min-width:601px){#seerahWiladatButton{width:100%;max-width:none}#seerahWiladatMessage{width:100%;max-width:none;box-sizing:border-box}}
@media(max-width:600px){#seerahWiladatButton .seerah-wiladat-urdu{font-size:17px;white-space:nowrap}#seerahWiladatButton .seerah-wiladat-english{font-size:12px}}
#seerahNamesMainButton{position:relative;display:block;width:100%;max-width:760px;box-sizing:border-box;margin:0 auto 16px;padding:19px 42px 19px 18px;border:2px solid #e8bd55;border-radius:11px;background:linear-gradient(145deg,#164b9c,#061e50);color:#f4d98c;font-size:20px;font-weight:700;line-height:1.7;cursor:pointer;text-align:center;box-shadow:0 3px 0 rgba(232,189,85,.22);transition:filter .15s ease}
 @media(min-width:601px){#seerahNamesMainButton{width:100%;max-width:none}}
#seerahNamesMainButton .seerah-title-urdu{display:block;color:#f4d98c;font-size:20px;font-weight:700;line-height:1.7}
#seerahNamesMainButton .seerah-title-english{display:block;color:#fff;font-size:14px;font-weight:500;direction:ltr;white-space:nowrap}
@media(max-width:600px){
 #seerahNamesMainButton .seerah-title-urdu{font-size:17px;white-space:nowrap}
 #seerahNamesMainButton .seerah-title-english{font-size:12px}
}
#seerahNamesMainButton .seerah-kalima-arrow{position:absolute;right:16px;top:50%;transform:translateY(-50%);display:block;font-size:24px;line-height:1;color:#fff;font-weight:400;direction:ltr}
#seerahNamesGrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
#seerahNamesGrid[hidden]{display:none}
.seerah-name-card{padding:17px 10px;background:linear-gradient(145deg,#164b9c,#061e50);border:1px solid #e8bd55;border-radius:11px;min-width:0;text-align:center}
.seerah-name-ar{font-family:serif;font-size:27px;line-height:1.8;color:#fff}
.seerah-name-ur{font-size:16px;line-height:1.8;color:#f4d98c}
.seerah-name-en{font-size:14px;line-height:1.6;color:#fff;direction:ltr;margin-top:5px}
@media(max-width:480px){#seerahNamesGrid{grid-template-columns:1fr}.seerah-name-card{padding:13px 8px}.seerah-name-ar{font-size:25px}}
`;
document.head.appendChild(style);
window.renderSeerahNames = function(target){
 const root = typeof target==="string" ? document.querySelector(target) : target;
 if(!root)return;
 root.innerHTML='<div id="seerahNamesRoot"><button id="seerahNamesMainButton" type="button"><span class="seerah-title-urdu">حضور پاک ﷺ کے صفاتی نام مبارک</span><span class="seerah-title-english">Blessed Attributes of Prophet Muhammad ﷺ</span><span class="seerah-kalima-arrow" aria-hidden="true">‹</span></button><div id="seerahNamesGrid" hidden></div><button id="seerahWiladatButton" type="button"><span class="seerah-wiladat-urdu">ولادتِ مصطفیٰ ﷺ</span><span class="seerah-wiladat-english">Birth of Prophet Muhammad ﷺ</span><span class="seerah-wiladat-arrow" aria-hidden="true">‹</span></button><div id="seerahWiladatMessage" hidden>اس حصے کا مواد ان شاء اللہ جلد شامل کیا جائے گا۔</div></div>';
 const btn=root.querySelector("#seerahNamesMainButton");
 const grid=root.querySelector("#seerahNamesGrid");
 const wiladatButton=root.querySelector("#seerahWiladatButton");
 const wiladatMessage=root.querySelector("#seerahWiladatMessage");
 wiladatButton.addEventListener("click",function(){
  wiladatMessage.hidden=!wiladatMessage.hidden;
 });
 btn.addEventListener("click",function(){
  grid.hidden=!grid.hidden;
  if(!grid.dataset.rendered){
   grid.innerHTML=names.map((n,i)=>'<article class="seerah-name-card"><div class="seerah-name-ar" lang="ar">'+n[0]+'</div><div class="seerah-name-ur" lang="ur">'+n[1]+'</div><div class="seerah-name-en" lang="en">'+n[2]+'</div></article>').join("");
   grid.dataset.rendered="1";
  }
 });
};
window.RDESeerahNames = names;
})();
