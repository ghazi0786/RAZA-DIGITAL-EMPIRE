/* RAZA DIGITAL EMPIRE — Seerah of Prophet ﷺ
 * Names source: Meri Web, 99 Names of Prophet Muhammad.
 * Display order: Arabic name, Urdu meaning, Roman transliteration.
 * This file is standalone; existing site files are not modified.
 */
(function () {
"use strict";
const names = [
["مُحَمَّدٌ","بہت تعریف کیا جانے والا","Muhammad"],
["أَحْمَدٌ","سب سے زیادہ حمد کرنے والا","Ahmad"],
["حَامِدٌ","تعریف کرنے والا","Haamid"],
["مَحمُودٌ","بہت تعریف کیا گیا","Mahmud"],
["قَاسِمٌ","تقسیم کرنے والا","Qaasim"],
["عَاقِبٌ","پیچھے آنے والا، جانشین","Aqib"],
["فَاتِحٌ","کھولنے والا، کامیاب","Faateh"],
["شَاهِدٌ","گواہی دینے والا","Shahid"],
["حَاشِرٌ","جمع کرنے والا","Hashir"],
["رَشِيدٌ","ہدایت یافتہ","Rasheed"],
["مَشهُودٌ","گواہی دیا گیا","Mashhood"],
["بَشِيرٌ","خوشخبری سنانے والا","Basheer"],
["نَذِيرٌ","ڈرانے والا","Nazeer"],
["دَاعٍ","اللہ کی طرف بلانے والا","Dai"],
["شَافٍ","شفا دینے والا، شفاعت کرنے والا","Shafi"],
["هَادٍ","راہنمائی کرنے والا","Haad"],
["مَهدٍ","رہنمائی شدہ","Mahd"],
["مَاحٍ","مٹانے والا","Maah"],
["مُنجٍ","نجات دینے والا","Munji"],
["نَاهٍ","منع کرنے والا","Nahi"],
["رَسُولٌ","اللہ کا رسول","Rasul"],
["نَبِيٌّ","نبی","Nabi"],
["أُمِّيٌّ","اَن پڑھ","Ummi"],
["تِهَامِيٌّ","حجاز والا","Tihami"],
["هَاشِمِيٌّ","ہاشمی خاندان سے","Hashami"],
["أَبْطَحِيٌّ","بطحیٰ والا","Abtahi"],
["عَزِيزٌ","عزیز، بلند مرتبہ","Aziz"],
["حَرِيصٌ عَلَيْكُمْ","لوگوں کے ایمان کی فکر کرنے والا","Haris Alaikum"],
["رَؤُوفٌ","مہربان","Rauf"],
["رَحِيمٌ","رحم کرنے والا","Rahim"],
["طٰهٰ","قرآنِ عظیم کی سورت کا نام","Taha"],
["مُجْتَبَىٰ","منتخب کیا ہوا","Mujtaba"],
["طٰسٓ","قرآنی حروفِ مقطعات","Tasin"],
["مُرْتَضَىٰ","پسندیدہ","Murtada"],
["حٰمٓ","قرآنی حروفِ مقطعات","Ha-Mim"],
["مُصْطَفَىٰ","چنا ہوا","Mustafa"],
["يٰسٓ","قرآنِ عظیم کی سورت کا نام","Yasin"],
["أَوْلَىٰ","سب سے اعلیٰ","Aula"],
["مُزَّمِّلٌ","کملی اوڑھنے والا","Muzammil"],
["وَلِيٌّ","دوست","Wali"],
["مُدَّثِّرٌ","چادر اوڑھنے والا","Mudaththir"],
["مَتِينٌ","مضبوط","Matin"],
["مُصَدِّقٌ","سچ کی تصدیق کرنے والا","Musaddiq"],
["طَيِّبٌ","پاک","Tayyab"],
["نَاصِرٌ","مدد کرنے والا","Nasir"],
["مَنْصُورٌ","مدد دیا گیا","Mansoor"],
["مِصْبَاحٌ","روشن چراغ","Misbah"],
["آمِرٌ","حکم دینے والا","Amir"],
["حِجَازِيٌّ","حجاز والا","Hijazi"],
["نَزَارِيٌّ","مضر بن نزار کی اولاد سے","Nazaari"],
["قُرَشِيٌّ","قبیلہ قریش سے","Quraishi"],
["مُضَرِيٌّ","قبیلہ مضر سے","Mudari"],
["نَبِيُّ التَّوْبَةِ","توبہ قبول ہونے کا سبب بننے والے نبی","Nabi-at-Tauba"],
["حَافِظٌ","حفاظت کرنے والا","Hafiz"],
["كَامِلٌ","مکمل","Kamil"],
["صَادِقٌ","سچا","Sadiq"],
["أَمِينٌ","امانت دار","Amin"],
["عَبْدُ اللّٰهِ","اللہ کا بندہ","Abdullah"],
["كَلِيمُ اللّٰهِ","اللہ سے کلام کرنے والا","Kalim Allah"],
["حَبِيبُ اللّٰهِ","اللہ کا محبوب","Habib Allah"],
["نَجِيُّ اللّٰهِ","اللہ کا قریبی دوست","Naji Allah"],
["صَفِيُّ اللّٰهِ","اللہ کا برگزیدہ","Safi Allah"],
["خَاتَمُ الْأَنْبِيَاءِ","تمام نبیوں کے خاتم","Khatam-ul-Anbiya"],
["حَسِيبٌ","قابلِ احترام، کافی","Hasib"],
["مُجِيبٌ","جواب دینے والا","Mujib"],
["شَكُورٌ","کثرت سے شکر کرنے والا","Shakoor"],
["مُقْتَصِدٌ","میانہ رو، معتدل","Muqtasid"],
["رَسُولُ الرَّحْمَةِ","رحمت والے رسول","Rasul-ur-Rahmah"],
["قَوِيٌّ","طاقت والا","Qawi"],
["حَفِيٌّ","خبر رکھنے والا","Hafi"],
["مَأْمُونٌ","امن و اعتماد والا","Mamoon"],
["مَعْلُومٌ","معروف","Maloom"],
["حَقٌّ","سچا","Haqq"],
["مُبِينٌ","روشن، عیاں","Mubeen"],
["مُطِيعٌ","تابعدار","Mutee"],
["أَوَّلٌ","پہلا","Awwal"],
["آخِرٌ","آخری","Aakhir"],
["ظَاهِرٌ","ظاہر","Zahir"],
["بَاطِنٌ","پوشیدہ","Batin"],
["يَتِيمٌ","یتیم","Yateem"],
["كَرِيمٌ","کریم، معزز","Karim"],
["حَكِيمٌ","صاحبِ حکمت","Hakim"],
["سَيِّدٌ","پیشوا، سردار","Sayyid"],
["سِرَاجٌ","روشن چراغ","Siraj"],
["مُنِيرٌ","چمکنے والا","Munir"],
["مُحَرَّمٌ","قابلِ احترام","Muharram"],
["مُكَرَّمٌ","معزز","Mukarram"],
["مُبَشِّرٌ","خوشخبری دینے والا","Mubashshir"],
["مُذَكِّرٌ","سمجھانے والا، یاد دلانے والا","Muzakkir"],
["مُطَهَّرٌ","پاکیزہ","Mutahhar"],
["قَرِيبٌ","قریب","Qareeb"],
["خَلِيلٌ","دوست، ہمدرد","Khalil"],
["مَدْعُوٌّ","دعوت دیا گیا","Mad'u"],
["جَوَّادٌ","بخشش کرنے والا، سخی","Jawwad"],
["خَاتِمٌ","ختم کرنے والا","Khatim"],
["عَادِلٌ","منصف، عدل کرنے والا","Adil"],
["شَهِيرٌ","معروف، مشہور","Shaheer"],
["شَهِيدٌ","گواہ","Shaheed"],
["رَسُولُ الْمَلَاحِمِ","آخری زمانے کے معرکوں کے رسول","Rasul-ul-Malahim"]
];
const style = document.createElement("style");
style.textContent = `
#seerahNamesRoot{width:100%;direction:rtl}
#seerahNamesMainButton{display:block;width:100%;box-sizing:border-box;margin:0 auto 16px;padding:19px 18px;border:2px solid #e8bd55;border-radius:11px;background:linear-gradient(145deg,#164b9c,#061e50);color:#f4d98c;font-size:20px;font-weight:700;line-height:1.7;cursor:pointer;text-align:center}
#seerahNamesMainButton span{display:block;color:#fff;font-size:14px;font-weight:500;direction:ltr}
#seerahNamesGrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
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
 root.innerHTML='<div id="seerahNamesRoot"><button id="seerahNamesMainButton" type="button">حضور پاک ﷺ کے صفاتی نام مبارک<span>Blessed Attributes of Prophet Muhammad ﷺ</span></button><div id="seerahNamesGrid" hidden></div></div>';
 const btn=root.querySelector("#seerahNamesMainButton");
 const grid=root.querySelector("#seerahNamesGrid");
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
