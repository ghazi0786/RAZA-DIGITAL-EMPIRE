/* Hadith.js — RAZA DIGITAL EMPIRE
   Source: Dawat-e-Islami, "40 Farameen-e-Mustafa" (2008).
   Urdu translations below are independently worded translations of the Arabic matn.
   References reproduce the source booklet's cited references.
*/
(function () {
  "use strict";

  const items = [
    {id:"hadith-1",ur:"قربِ مصطفیٰ ﷺ",en:"Nearness to the Prophet ﷺ",ar:"أَوْلَى النَّاسِ بِي يَوْمَ الْقِيَامَةِ أَكْثَرُهُمْ عَلَيَّ صَلَاةً",urdu:"قیامت کے دن مجھ سے سب سے زیادہ قریب وہ ہوگا جو مجھ پر سب سے زیادہ درود بھیجتا ہے۔",reference:"جامع الترمذي، أبواب الوتر، باب ما جاء في فضل الصلاة على النبي، حدیث 484، جلد 2، صفحہ 27۔"},
    {id:"hadith-2",ur:"رحمتوں کی برسات",en:"A Shower of Mercy",ar:"صَلُّوا عَلَيَّ صَلَّى اللّٰهُ عَلَيْكُمْ",urdu:"مجھ پر درود بھیجو، اللہ تم پر رحمت فرمائے گا۔",reference:"الكامل في ضعفاء الرجال، رقم الترجمة 1141، جلد 5، صفحہ 505۔"},
    {id:"hadith-3",ur:"دس رحمتیں",en:"Ten Mercies",ar:"مَنْ صَلَّى عَلَيَّ وَاحِدَةً صَلَّى اللّٰهُ عَلَيْهِ عَشْرَ صَلَوَاتٍ وَحُطَّتْ عَنْهُ عَشْرُ خَطِيئَاتٍ وَرُفِعَتْ لَهُ عَشْرُ دَرَجَاتٍ",urdu:"جو مجھ پر ایک بار درود بھیجتا ہے، اللہ اس پر دس رحمتیں نازل فرماتا ہے، اس کے دس گناہ مٹا دیتا ہے اور اس کے دس درجے بلند فرماتا ہے۔",reference:"مشكاة المصابيح، كتاب الصلاة، باب الصلاة على النبي، حدیث 922، جلد 1، صفحہ 189۔"},
    {id:"hadith-4",ur:"نیت کی اہمیت",en:"The Importance of Intention",ar:"إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ",urdu:"اعمال کا دارومدار نیتوں پر ہے۔",reference:"صحیح البخاری، کتاب بدء الوحی، باب کیف کان بدء الوحی، حدیث 1، صفحہ 1۔"},
    {id:"hadith-5",ur:"نیت عمل سے بہتر ہے",en:"Intention Is Better Than Action",ar:"نِيَّةُ الْمُؤْمِنِ خَيْرٌ مِنْ عَمَلِهِ",urdu:"مومن کی نیت اس کے عمل سے بہتر ہے۔",reference:"المعجم الكبير للطبراني، حدیث 5942، جلد 6، صفحہ 185۔"},
    {id:"hadith-6",ur:"حصولِ علم کی ترغیب",en:"Encouragement to Seek Knowledge",ar:"اطْلُبُوا الْعِلْمَ وَلَوْ بِالصِّينِ",urdu:"علم حاصل کرو، اگرچہ تمہیں چین جانا پڑے۔",reference:"شعب الإيمان، باب في طلب العلم، حدیث 1663، جلد 2، صفحہ 254۔"},
    {id:"hadith-7",ur:"بہترین شخص",en:"The Best Person",ar:"خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ",urdu:"تم میں بہترین وہ ہے جو قرآن سیکھے اور دوسروں کو سکھائے۔",reference:"صحیح البخاری، کتاب فضائل القرآن، باب خيركم من تعلم القرآن وعلمه، حدیث 5027، جلد 3، صفحہ 410۔"},
    {id:"hadith-8",ur:"علم حاصل کرنا فرض ہے",en:"Seeking Knowledge Is Obligatory",ar:"طَلَبُ الْعِلْمِ فَرِيضَةٌ عَلَى كُلِّ مُسْلِمٍ",urdu:"علم حاصل کرنا ہر مسلمان پر فرض ہے۔",reference:"شعب الإيمان، باب في طلب العلم، حدیث 1665، جلد 2، صفحہ 254۔"},
    {id:"hadith-9",ur:"رزق کا ضامن",en:"The Guarantor of Sustenance",ar:"مَنْ طَلَبَ الْعِلْمَ تَكَفَّلَ اللّٰهُ لَهُ بِرِزْقِهِ",urdu:"جو شخص علم حاصل کرنے میں لگا رہتا ہے، اللہ اس کے رزق کی ذمہ داری لیتا ہے۔",reference:"تاريخ بغداد، رقم 1535، جلد 3، صفحہ 398۔"},
    {id:"hadith-10",ur:"راہِ خدا کا مسافر",en:"A Traveller on the Path of Allah",ar:"مَنْ خَرَجَ فِي طَلَبِ الْعِلْمِ فَهُوَ فِي سَبِيلِ اللّٰهِ حَتَّى يَرْجِعَ",urdu:"جو علم حاصل کرنے کے لیے نکلتا ہے، وہ واپس آنے تک اللہ کی راہ میں ہوتا ہے۔",reference:"جامع الترمذي، أبواب العلم، باب فضل طلب العلم، حدیث 2656، جلد 4، صفحہ 295۔"},
    {id:"hadith-11",ur:"گناہوں کا کفارہ",en:"Atonement for Sins",ar:"مَنْ طَلَبَ الْعِلْمَ كَانَ كَفَّارَةً لِمَا مَضَى",urdu:"علم حاصل کرنا انسان کے گزشتہ گناہوں کا کفارہ بنتا ہے۔",reference:"جامع الترمذي، أبواب العلم، باب فضل طلب العلم، حدیث 2657، جلد 4، صفحہ 295۔"},
    {id:"hadith-12",ur:"دین کی سمجھ",en:"Understanding Religion",ar:"مَنْ يُرِدِ اللّٰهُ بِهِ خَيْرًا يُفَقِّهْهُ فِي الدِّينِ",urdu:"اللہ جس کے ساتھ بھلائی کا ارادہ فرماتا ہے، اسے دین کی سمجھ عطا فرماتا ہے۔",reference:"صحیح البخاری، کتاب العلم، باب من يرد الله به خيراً، حدیث 71، جلد 1، صفحہ 43۔"},
    {id:"hadith-13",ur:"نجات کا ذریعہ",en:"A Means of Salvation",ar:"مَنْ صَمَتَ نَجَا",urdu:"جو خاموش رہا، وہ نجات پا گیا۔",reference:"جامع الترمذي، أبواب صفة القيامة، حدیث 2509، جلد 4، صفحہ 225۔"},
    {id:"hadith-14",ur:"رہنمائی کی فضیلت",en:"The Virtue of Guiding Others",ar:"مَنْ دَلَّ عَلَى خَيْرٍ فَلَهُ مِثْلُ أَجْرِ فَاعِلِهِ",urdu:"جو کسی کو نیکی کا راستہ دکھائے، اسے بھی نیکی کرنے والے کے برابر اجر ملتا ہے۔",reference:"صحیح مسلم، کتاب الإمارة، باب فضل إعانة الغازي، حدیث 1893، صفحہ 1050۔"},
    {id:"hadith-15",ur:"نیکی کی دعوت",en:"Calling Others to Goodness",ar:"بَلِّغُوا عَنِّي وَلَوْ آيَةً",urdu:"میری طرف سے پہنچاؤ، چاہے ایک آیت ہی ہو۔",reference:"صحیح البخاری، کتاب أحاديث الأنبياء، باب ما ذكر عن بني إسرائيل، حدیث 3461، جلد 2، صفحہ 462۔"},
    {id:"hadith-16",ur:"دعا کی اہمیت",en:"The Importance of Supplication",ar:"الدُّعَاءُ مُخُّ الْعِبَادَةِ",urdu:"دعا عبادت کا مغز ہے۔",reference:"جامع الترمذي، کتاب الدعوات، حدیث 3382، جلد 5، صفحہ 243۔"},
    {id:"hadith-17",ur:"دعا بلا کو ٹال دیتی ہے",en:"Supplication Repels Calamity",ar:"الدُّعَاءُ يَرُدُّ الْبَلَاءَ",urdu:"دعا مصیبت کو دور کر دیتی ہے۔",reference:"الجامع الصغير للسيوطي، حدیث 4265، صفحہ 259۔"},
    {id:"hadith-18",ur:"دھوکہ دینے کا نقصان",en:"The Harm of Deception",ar:"مَنْ غَشَّ فَلَيْسَ مِنَّا",urdu:"جو دھوکہ دے، وہ ہم میں سے نہیں۔",reference:"جامع الترمذي، أبواب البيوع، باب ما جاء في كراهية الغش، حدیث 1319، جلد 3، صفحہ 57۔"},
    {id:"hadith-19",ur:"توبہ کی بنیاد",en:"The Foundation of Repentance",ar:"النَّدَمُ تَوْبَةٌ",urdu:"گناہ پر ندامت ہی توبہ ہے۔",reference:"سنن ابن ماجه، أبواب الزهد، باب ذكر التوبة، حدیث 4252، جلد 4، صفحہ 492۔"},
    {id:"hadith-20",ur:"تائب کی فضیلت",en:"The Virtue of Repentance",ar:"التَّائِبُ مِنَ الذَّنْبِ كَمَنْ لَا ذَنْبَ لَهُ",urdu:"گناہ سے توبہ کرنے والا ایسا ہے جیسے اس نے گناہ کیا ہی نہ ہو۔",reference:"سنن ابن ماجه، أبواب الزهد، باب ذكر التوبة، حدیث 4250، جلد 4، صفحہ 491۔"},
    {id:"hadith-21",ur:"نماز کی اہمیت",en:"The Importance of Prayer",ar:"الصَّلَاةُ عِمَادُ الدِّينِ",urdu:"نماز دین کا ستون ہے۔",reference:"شعب الإيمان، باب في الصلوات، حدیث 2807، جلد 3، صفحہ 39۔"},
    {id:"hadith-22",ur:"روضۂ اقدس کی حاضری",en:"Visiting the Prophet’s Sacred Tomb",ar:"مَنْ زَارَ قَبْرِي وَجَبَتْ لَهُ شَفَاعَتِي",urdu:"جس نے میری قبر کی زیارت کی، اس کے لیے میری شفاعت واجب ہو گئی۔",reference:"شعب الإيمان، باب في المناسك، فضل الحج والعمرة، حدیث 4159، جلد 3، صفحہ 490۔"},
    {id:"hadith-23",ur:"عذابِ قبر",en:"The Punishment of the Grave",ar:"عَذَابُ الْقَبْرِ حَقٌّ",urdu:"قبر کا عذاب برحق ہے۔",reference:"صحیح البخاری، کتاب الجنائز، باب ما جاء في عذاب القبر، حدیث 1372، جلد 1، صفحہ 463۔"},
    {id:"hadith-24",ur:"قید خانہ",en:"A Prison for the Believer",ar:"الدُّنْيَا سِجْنُ الْمُؤْمِنِ وَجَنَّةُ الْكَافِرِ",urdu:"دنیا مومن کے لیے قید خانہ اور کافر کے لیے جنت ہے۔",reference:"صحیح مسلم، کتاب الزهد والرقائق، باب الدنيا سجن المؤمن، حدیث 2956، صفحہ 1582۔"},
    {id:"hadith-25",ur:"مسکین کا حج",en:"The Hajj of the Needy",ar:"الْجُمُعَةُ حَجُّ الْمَسَاكِينِ",urdu:"جمعہ مسکینوں کا حج ہے۔",reference:"الفردوس بمأثور الخطاب، حدیث 2436، جلد 1، صفحہ 333۔"},
    {id:"hadith-26",ur:"خوشخبری سناؤ",en:"Give Glad Tidings",ar:"بَشِّرُوا وَلَا تُنَفِّرُوا",urdu:"خوشخبری دو اور لوگوں کو نفرت نہ دلاؤ۔",reference:"صحیح البخاری، کتاب العلم، باب ما كان النبي يتخولهم، حدیث 69، جلد 1، صفحہ 42۔"},
    {id:"hadith-27",ur:"سلام کی اہمیت",en:"The Importance of Salam",ar:"السَّلَامُ قَبْلَ الْكَلَامِ",urdu:"گفتگو سے پہلے سلام کرنا چاہیے۔",reference:"جامع الترمذي، أبواب الاستئذان، باب ما جاء في السلام قبل الكلام، حدیث 2708، جلد 4، صفحہ 321۔"},
    {id:"hadith-28",ur:"تکبر کا علاج",en:"The Cure for Arrogance",ar:"الْبَادِئُ بِالسَّلَامِ بَرِيءٌ مِنَ الْكِبْرِ",urdu:"سلام میں پہل کرنے والا تکبر سے بری ہے۔",reference:"شعب الإيمان، باب في مقاربة أهل الدين، حدیث 8786، جلد 6، صفحہ 433۔"},
    {id:"hadith-29",ur:"مسجد میں ہنسنے کا نقصان",en:"The Harm of Laughing in the Mosque",ar:"الضَّحِكُ فِي الْمَسْجِدِ ظُلْمَةٌ فِي الْقَبْرِ",urdu:"مسجد میں ہنسنا قبر میں اندھیرے کا سبب ہے۔",reference:"الفردوس بمأثور الخطاب، حدیث 3706، جلد 2، صفحہ 41۔"},
    {id:"hadith-30",ur:"قہقہے کی مذمت",en:"Condemnation of Loud Laughter",ar:"الْقَهْقَهَةُ مِنَ الشَّيْطَانِ وَالتَّبَسُّمُ مِنَ اللَّهِ",urdu:"قہقہہ شیطان کی طرف سے ہے اور مسکرانا اللہ کی طرف سے ہے۔",reference:"المعجم الصغير للطبراني، حدیث 1057، جلد 2، صفحہ 218۔"},
    {id:"hadith-31",ur:"مسواک کی فضیلت",en:"The Virtue of Miswak",ar:"السِّوَاكُ مَطْهَرَةٌ لِلْفَمِ مَرْضَاةٌ لِلرَّبِّ",urdu:"مسواک منہ کو پاک کرنے اور رب کی رضا حاصل کرنے کا ذریعہ ہے۔",reference:"سنن النسائي، أبواب الطهارة وسننها، باب السواك، جلد 1، صفحہ 10۔"},
    {id:"hadith-32",ur:"جماعت کی فضیلت",en:"The Virtue of Congregational Prayer",ar:"صَلَاةُ الْجَمَاعَةِ تَفْضُلُ صَلَاةَ الْفَذِّ بِسَبْعٍ وَعِشْرِينَ دَرَجَةً",urdu:"باجماعت نماز، اکیلے نماز پڑھنے سے ستائیس درجے زیادہ فضیلت رکھتی ہے۔",reference:"صحیح البخاری، کتاب الأذان، باب فضل صلاة الجماعة، حدیث 645، جلد 1، صفحہ 232۔"},
    {id:"hadith-33",ur:"چغل خور کی مذمت",en:"Condemnation of Tale-Bearing",ar:"لَا يَدْخُلُ الْجَنَّةَ قَتَّاتٌ",urdu:"چغل خور جنت میں داخل نہیں ہوگا۔",reference:"صحیح البخاری، کتاب الآداب، باب ما يكره من النميمة، حدیث 6056، جلد 4، صفحہ 115۔"},
    {id:"hadith-34",ur:"رزّاق کا کرم",en:"The Generosity of the Provider",ar:"إِنَّ الرِّزْقَ لَيَطْلُبُ الْعَبْدَ كَمَا يَطْلُبُهُ أَجَلُهُ",urdu:"رزق بندے کو اسی طرح تلاش کرتا ہے جیسے اس کی موت اسے تلاش کرتی ہے۔",reference:"حلية الأولياء، رقم 7908، جلد 6، صفحہ 89۔"},
    {id:"hadith-35",ur:"حیا ایمان سے ہے",en:"Modesty Is Part of Faith",ar:"الْحَيَاءُ مِنَ الْإِيمَانِ",urdu:"حیا ایمان کا حصہ ہے۔",reference:"صحیح مسلم، کتاب الإيمان، باب بيان عدد شعب الإيمان، حدیث 36، صفحہ 40۔"},
    {id:"hadith-36",ur:"ساقیِ کوثر ﷺ کا فرمان",en:"The Saying of the Cupbearer of Kawthar ﷺ",ar:"إِنَّ سَاقِيَ الْقَوْمِ آخِرُهُمْ شُرْبًا",urdu:"لوگوں کو پانی پلانے والا سب سے آخر میں پیتا ہے۔",reference:"صحیح مسلم، کتاب المساجد، باب قضاء الصلاة الفائتة، حدیث 681، صفحہ 344۔"},
    {id:"hadith-37",ur:"آقا ﷺ کا مہینہ",en:"The Prophet’s Month ﷺ",ar:"شَعْبَانُ شَهْرِي وَرَمَضَانُ شَهْرُ اللّٰهِ",urdu:"شعبان میرا مہینہ ہے اور رمضان اللہ کا مہینہ ہے۔",reference:"الجامع الصغير للسيوطي، حدیث 4889، صفحہ 301۔"},
    {id:"hadith-38",ur:"فتنہ باز کی مذمت",en:"Condemnation of Stirring Discord",ar:"الْفِتْنَةُ نَائِمَةٌ لَعَنَ اللّٰهُ مَنْ أَيْقَظَهَا",urdu:"فتنہ سویا ہوا ہے؛ اللہ اس شخص پر لعنت فرمائے جو اسے جگائے۔",reference:"الجامع الصغير، حدیث 5975، صفحہ 370۔"},
    {id:"hadith-39",ur:"اللہ کے لیے محبت کرنا",en:"Loving for the Sake of Allah",ar:"أَفْضَلُ الْأَعْمَالِ الْحُبُّ فِي اللّٰهِ وَالْبُغْضُ فِي اللّٰهِ",urdu:"بہترین اعمال میں اللہ کے لیے محبت کرنا اور اللہ کے لیے دشمنی رکھنا ہے۔",reference:"سنن أبي داود، کتاب السنة، باب مجانبة أهل الأهواء، حدیث 4599، جلد 4، صفحہ 264۔"},
    {id:"hadith-40",ur:"نماز قضا کرنے کا وبال",en:"The Consequence of Deliberately Missing Prayer",ar:"مَنْ تَرَكَ صَلَاةً مُتَعَمِّدًا كُتِبَ اسْمُهُ عَلَى بَابِ النَّارِ فِيمَنْ يَدْخُلُهَا",urdu:"جو شخص جان بوجھ کر ایک نماز چھوڑ دیتا ہے، اس کا نام جہنم کے اس دروازے پر لکھ دیا جاتا ہے جس سے وہ داخل ہوگا۔",reference:"حلية الأولياء، رقم 10590، جلد 7، صفحہ 299۔"}
  ];

  function make(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function render(container) {
    if (!container) return;
    container.replaceChildren();
    container.style.cssText += ";background:#08265f!important;color:#fff!important;padding:10px;box-sizing:border-box;text-align:center;";
    if (container.parentElement) container.parentElement.style.padding = "25px 9px";

    const style = document.createElement("style");
    style.textContent = `
      .rde-hadith-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:0 auto 16px;align-items:start}
      .rde-hadith-item{min-width:0}
      .rde-hadith-button{display:flex;position:relative;align-items:center;justify-content:center;gap:10px;width:100%;box-sizing:border-box;margin:0 auto;padding:14px 16px;border:2px solid #e8bd55;border-radius:11px;background:linear-gradient(145deg,#164b9c,#061e50);color:#f4d98c;font-family:inherit;font-size:18px;font-weight:700;line-height:1.7;cursor:pointer;text-align:center;box-shadow:0 3px 0 rgba(232,189,85,.22)}
      .rde-hadith-button:focus-visible{outline:3px solid #fff;outline-offset:3px}
      .rde-hadith-titles{display:flex;flex:1;flex-direction:column;align-items:center;gap:1px;min-width:0}
      .rde-hadith-title-ur{direction:rtl;text-align:center;font-size:19px}
      .rde-hadith-title-en{direction:ltr;text-align:center;font-size:13px;color:#fff;font-weight:500}
      .rde-hadith-arrow{position:absolute;right:16px;font-size:24px;line-height:1;color:#fff;flex:0 0 auto}
      .rde-hadith-detail{display:none;padding:10px 0 0}
      .rde-hadith-detail.is-open{display:block}
      .rde-hadith-panel{background:#fff!important;color:#000!important;text-align:center;padding:18px 12px;border-radius:8px;box-sizing:border-box}
      .rde-hadith-panel h3{color:#111;margin:0 0 18px;line-height:1.8}
      .rde-hadith-arabic{direction:rtl;unicode-bidi:plaintext;font-family:serif;font-size:clamp(23px,4vw,31px);line-height:2.1;color:#000;margin:16px 0 22px}
      .rde-hadith-translation{direction:rtl;unicode-bidi:plaintext;color:#000;font-size:17px;line-height:1.9;margin:12px 0;text-align:right}
      .rde-hadith-reference{direction:rtl;unicode-bidi:plaintext;color:#000;font-size:15px;line-height:1.8;margin:12px 0;text-align:right}
      @media(min-width:601px){#detail:has(.rde-hadith-list){padding:25px 5% !important}#contentArea:has(.rde-hadith-list){padding-left:4px!important;padding-right:4px!important}}\n      @media(max-width:520px){.rde-hadith-list{grid-template-columns:1fr}.rde-hadith-title-ur{font-size:18px}.rde-hadith-title-en{font-size:12px}}
    `;
    container.appendChild(style);

    const list = make("div", "rde-hadith-list");
    items.forEach((item) => {
      const itemBox = make("div", "rde-hadith-item");
      const button = make("button", "rde-hadith-button");
      button.type = "button";
      const titles = make("span", "rde-hadith-titles");
      titles.append(make("span", "rde-hadith-title-ur", item.ur));
      titles.append(make("span", "rde-hadith-title-en", item.en));
      button.append(titles, make("span", "rde-hadith-arrow", "‹"));
      button.setAttribute("aria-label", item.ur + " — " + item.en);
      button.setAttribute("aria-expanded", "false");

      const detail = make("section", "rde-hadith-detail");
      detail.setAttribute("aria-live", "polite");
      const panel = make("div", "rde-hadith-panel");
      const heading = make("h3");
      heading.append(make("div", "", item.ur), make("div", "", item.en));
      panel.appendChild(heading);
      panel.appendChild(make("p", "rde-hadith-arabic", item.ar));
      panel.appendChild(make("strong", "", "اردو ترجمہ"));
      panel.appendChild(make("p", "rde-hadith-translation", item.urdu));
      panel.appendChild(make("strong", "", "حوالہ"));
      panel.appendChild(make("p", "rde-hadith-reference", item.reference));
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
