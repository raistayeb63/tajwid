// قائمة السور الـ 114 مع رقم الصفحة الأولى لكل سورة
const SURAHS = [
  { n: 1, name: "الفاتحة", page: 1, ayahs: 7, type: "مكية" },
  { n: 2, name: "البقرة", page: 2, ayahs: 286, type: "مدنية" },
  { n: 3, name: "آل عمران", page: 50, ayahs: 200, type: "مدنية" },
  { n: 4, name: "النساء", page: 77, ayahs: 176, type: "مدنية" },
  { n: 5, name: "المائدة", page: 106, ayahs: 120, type: "مدنية" },
  { n: 6, name: "الأنعام", page: 128, ayahs: 165, type: "مكية" },
  { n: 7, name: "الأعراف", page: 151, ayahs: 206, type: "مكية" },
  { n: 8, name: "الأنفال", page: 177, ayahs: 75, type: "مدنية" },
  { n: 9, name: "التوبة", page: 187, ayahs: 129, type: "مدنية" },
  { n: 10, name: "يونس", page: 208, ayahs: 109, type: "مكية" },
  { n: 11, name: "هود", page: 221, ayahs: 123, type: "مكية" },
  { n: 12, name: "يوسف", page: 235, ayahs: 111, type: "مكية" },
  { n: 13, name: "الرعد", page: 249, ayahs: 43, type: "مدنية" },
  { n: 14, name: "إبراهيم", page: 255, ayahs: 52, type: "مكية" },
  { n: 15, name: "الحجر", page: 262, ayahs: 99, type: "مكية" },
  { n: 16, name: "النحل", page: 267, ayahs: 128, type: "مكية" },
  { n: 17, name: "الإسراء", page: 282, ayahs: 111, type: "مكية" },
  { n: 18, name: "الكهف", page: 293, ayahs: 110, type: "مكية" },
  { n: 19, name: "مريم", page: 305, ayahs: 98, type: "مكية" },
  { n: 20, name: "طه", page: 312, ayahs: 135, type: "مكية" },
  { n: 21, name: "الأنبياء", page: 322, ayahs: 112, type: "مكية" },
  { n: 22, name: "الحج", page: 332, ayahs: 78, type: "مدنية" },
  { n: 23, name: "المؤمنون", page: 342, ayahs: 118, type: "مكية" },
  { n: 24, name: "النور", page: 350, ayahs: 64, type: "مدنية" },
  { n: 25, name: "الفرقان", page: 359, ayahs: 77, type: "مكية" },
  { n: 26, name: "الشعراء", page: 367, ayahs: 227, type: "مكية" },
  { n: 27, name: "النمل", page: 377, ayahs: 93, type: "مكية" },
  { n: 28, name: "القصص", page: 385, ayahs: 88, type: "مكية" },
  { n: 29, name: "العنكبوت", page: 396, ayahs: 69, type: "مكية" },
  { n: 30, name: "الروم", page: 404, ayahs: 60, type: "مكية" },
  { n: 31, name: "لقمان", page: 411, ayahs: 34, type: "مكية" },
  { n: 32, name: "السجدة", page: 415, ayahs: 30, type: "مكية" },
  { n: 33, name: "الأحزاب", page: 418, ayahs: 73, type: "مدنية" },
  { n: 34, name: "سبأ", page: 428, ayahs: 54, type: "مكية" },
  { n: 35, name: "فاطر", page: 434, ayahs: 45, type: "مكية" },
  { n: 36, name: "يس", page: 440, ayahs: 83, type: "مكية" },
  { n: 37, name: "الصافات", page: 446, ayahs: 182, type: "مكية" },
  { n: 38, name: "ص", page: 453, ayahs: 88, type: "مكية" },
  { n: 39, name: "الزمر", page: 458, ayahs: 75, type: "مكية" },
  { n: 40, name: "غافر", page: 467, ayahs: 85, type: "مكية" },
  { n: 41, name: "فصلت", page: 477, ayahs: 54, type: "مكية" },
  { n: 42, name: "الشورى", page: 483, ayahs: 53, type: "مكية" },
  { n: 43, name: "الزخرف", page: 489, ayahs: 89, type: "مكية" },
  { n: 44, name: "الدخان", page: 496, ayahs: 59, type: "مكية" },
  { n: 45, name: "الجاثية", page: 499, ayahs: 37, type: "مكية" },
  { n: 46, name: "الأحقاف", page: 502, ayahs: 35, type: "مكية" },
  { n: 47, name: "محمد", page: 507, ayahs: 38, type: "مدنية" },
  { n: 48, name: "الفتح", page: 511, ayahs: 29, type: "مدنية" },
  { n: 49, name: "الحجرات", page: 515, ayahs: 18, type: "مدنية" },
  { n: 50, name: "ق", page: 518, ayahs: 45, type: "مكية" },
  { n: 51, name: "الذاريات", page: 520, ayahs: 60, type: "مكية" },
  { n: 52, name: "الطور", page: 523, ayahs: 49, type: "مكية" },
  { n: 53, name: "النجم", page: 526, ayahs: 62, type: "مكية" },
  { n: 54, name: "القمر", page: 528, ayahs: 55, type: "مكية" },
  { n: 55, name: "الرحمن", page: 531, ayahs: 78, type: "مدنية" },
  { n: 56, name: "الواقعة", page: 534, ayahs: 96, type: "مكية" },
  { n: 57, name: "الحديد", page: 537, ayahs: 29, type: "مدنية" },
  { n: 58, name: "المجادلة", page: 542, ayahs: 22, type: "مدنية" },
  { n: 59, name: "الحشر", page: 545, ayahs: 24, type: "مدنية" },
  { n: 60, name: "الممتحنة", page: 549, ayahs: 13, type: "مدنية" },
  { n: 61, name: "الصف", page: 551, ayahs: 14, type: "مدنية" },
  { n: 62, name: "الجمعة", page: 553, ayahs: 11, type: "مدنية" },
  { n: 63, name: "المنافقون", page: 554, ayahs: 11, type: "مدنية" },
  { n: 64, name: "التغابن", page: 556, ayahs: 18, type: "مدنية" },
  { n: 65, name: "الطلاق", page: 558, ayahs: 12, type: "مدنية" },
  { n: 66, name: "التحريم", page: 560, ayahs: 12, type: "مدنية" },
  { n: 67, name: "الملك", page: 562, ayahs: 30, type: "مكية" },
  { n: 68, name: "القلم", page: 564, ayahs: 52, type: "مكية" },
  { n: 69, name: "الحاقة", page: 566, ayahs: 52, type: "مكية" },
  { n: 70, name: "المعارج", page: 568, ayahs: 44, type: "مكية" },
  { n: 71, name: "نوح", page: 570, ayahs: 28, type: "مكية" },
  { n: 72, name: "الجن", page: 572, ayahs: 28, type: "مكية" },
  { n: 73, name: "المزمل", page: 574, ayahs: 20, type: "مكية" },
  { n: 74, name: "المدثر", page: 575, ayahs: 56, type: "مكية" },
  { n: 75, name: "القيامة", page: 577, ayahs: 40, type: "مكية" },
  { n: 76, name: "الإنسان", page: 578, ayahs: 31, type: "مدنية" },
  { n: 77, name: "المرسلات", page: 580, ayahs: 50, type: "مكية" },
  { n: 78, name: "النبأ", page: 582, ayahs: 40, type: "مكية" },
  { n: 79, name: "النازعات", page: 583, ayahs: 46, type: "مكية" },
  { n: 80, name: "عبس", page: 585, ayahs: 42, type: "مكية" },
  { n: 81, name: "التكوير", page: 586, ayahs: 29, type: "مكية" },
  { n: 82, name: "الانفطار", page: 587, ayahs: 19, type: "مكية" },
  { n: 83, name: "المطففين", page: 587, ayahs: 36, type: "مكية" },
  { n: 84, name: "الانشقاق", page: 589, ayahs: 25, type: "مكية" },
  { n: 85, name: "البروج", page: 590, ayahs: 22, type: "مكية" },
  { n: 86, name: "الطارق", page: 591, ayahs: 17, type: "مكية" },
  { n: 87, name: "الأعلى", page: 591, ayahs: 19, type: "مكية" },
  { n: 88, name: "الغاشية", page: 592, ayahs: 26, type: "مكية" },
  { n: 89, name: "الفجر", page: 593, ayahs: 30, type: "مكية" },
  { n: 90, name: "البلد", page: 594, ayahs: 20, type: "مكية" },
  { n: 91, name: "الشمس", page: 595, ayahs: 15, type: "مكية" },
  { n: 92, name: "الليل", page: 595, ayahs: 21, type: "مكية" },
  { n: 93, name: "الضحى", page: 596, ayahs: 11, type: "مكية" },
  { n: 94, name: "الشرح", page: 596, ayahs: 8, type: "مكية" },
  { n: 95, name: "التين", page: 597, ayahs: 8, type: "مكية" },
  { n: 96, name: "العلق", page: 597, ayahs: 19, type: "مكية" },
  { n: 97, name: "القدر", page: 598, ayahs: 5, type: "مكية" },
  { n: 98, name: "البينة", page: 598, ayahs: 8, type: "مدنية" },
  { n: 99, name: "الزلزلة", page: 599, ayahs: 8, type: "مدنية" },
  { n: 100, name: "العاديات", page: 599, ayahs: 11, type: "مكية" },
  { n: 101, name: "القارعة", page: 600, ayahs: 11, type: "مكية" },
  { n: 102, name: "التكاثر", page: 600, ayahs: 8, type: "مكية" },
  { n: 103, name: "العصر", page: 601, ayahs: 3, type: "مكية" },
  { n: 104, name: "الهمزة", page: 601, ayahs: 9, type: "مكية" },
  { n: 105, name: "الفيل", page: 601, ayahs: 5, type: "مكية" },
  { n: 106, name: "قريش", page: 602, ayahs: 4, type: "مكية" },
  { n: 107, name: "الماعون", page: 602, ayahs: 7, type: "مكية" },
  { n: 108, name: "الكوثر", page: 602, ayahs: 3, type: "مكية" },
  { n: 109, name: "الكافرون", page: 603, ayahs: 6, type: "مكية" },
  { n: 110, name: "النصر", page: 603, ayahs: 3, type: "مدنية" },
  { n: 111, name: "المسد", page: 603, ayahs: 5, type: "مكية" },
  { n: 112, name: "الإخلاص", page: 604, ayahs: 4, type: "مكية" },
  { n: 113, name: "الفلق", page: 604, ayahs: 5, type: "مكية" },
  { n: 114, name: "الناس", page: 604, ayahs: 6, type: "مكية" }
];

// صفحات مدمجة برواية ورش للعمل الفوري بدون إنترنت
const BUILTIN_PAGES = {
  1: [
    { surah: 1, num: 1, isStart: true, text: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ" },
    { surah: 1, num: 2, text: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ" },
    { surah: 1, num: 3, text: "الرَّحْمَٰنِ الرَّحِيمِ" },
    { surah: 1, num: 4, text: "مَلِكِ يَوْمِ الدِّينِ" },
    { surah: 1, num: 5, text: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ" },
    { surah: 1, num: 6, text: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ" },
    { surah: 1, num: 7, text: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ" }
  ],
  2: [
    { surah: 2, num: 1, isStart: true, text: "الٓمٓ" },
    { surah: 2, num: 2, text: "ذَٰلِكَ الْكِتَابُ لَا رَيْبَ فِيهِ هُدًى لِّلْمُتَّقِينَ" },
    { surah: 2, num: 3, text: "الَّذِينَ يُؤْمِنُونَ بِالْغَيْبِ وَيُقِيمُونَ الصَّلَاةَ وَمِمَّا رَزَقْنَاهُمْ يُنفِقُونَ" },
    { surah: 2, num: 4, text: "وَالَّذِينَ يُؤْمِنُونَ بِمَا أُنزِلَ إِلَيْكَ وَمَا أُنزِلَ مِن قَبْلِكَ وَبِالْآخِرَةِ هُمْ يُوقِنُونَ" },
    { surah: 2, num: 5, text: "أُولَٰئِكَ عَلَىٰ هُدًى مِّن رَّبِّهِمْ وَأُولَٰئِكَ هُمُ الْمُفْلِحُونَ" }
  ],
  4: [
    { surah: 2, num: 17, text: "مَثَلُهُمْ كَمَثَلِ الَّذِي اسْتَوْقَدَ نَارًا فَلَمَّا أَضَاءَتْ مَا حَوْلَهُ ذَهَبَ اللَّهُ بِنُورِهِمْ وَتَرَكَهُمْ فِي ظُلُمَاتٍ لَّا يُبْصِرُونَ" },
    { surah: 2, num: 18, text: "صُمٌّ بُكْمٌ عُمْيٌ فَهُمْ لَا يَرْجِعُونَ" },
    { surah: 2, num: 19, text: "أَوْ كَصَيِّبٍ مِّنَ السَّمَاءِ فِيهِ ظُلُمَاتٌ وَرَعْدٌ وَبَرْقٌ يَجْعَلُونَ أَصَابِعَهُمْ فِي آذَانِهِم مِّنَ الصَّوَاعِقِ حَذَرَ الْمَوْتِ وَاللَّهُ مُحِيطٌ بِالْكَافِرِينَ" },
    { surah: 2, num: 20, text: "يَكَادُ الْبَرْقُ يَخْطَفُ أَبْصَارَهُمْ كُلَّمَا أَضَاءَ لَهُم مَّشَوْا فِيهِ وَإِذَا أَظْلَمَ عَلَيْهِمْ قَامُوا وَلَوْ شَاءَ اللَّهُ لَذَهَبَ بِسَمْعِهِمْ وَأَبْصَارِهِمْ إِنَّ اللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ" }
  ],
  604: [
    { surah: 112, num: 1, isStart: true, text: "قُلْ هُوَ اللَّهُ أَحَدٌ" },
    { surah: 112, num: 2, text: "اللَّهُ الصَّمَدُ" },
    { surah: 112, num: 3, text: "لَمْ يَلِدْ وَلَمْ يُولَدْ" },
    { surah: 112, num: 4, text: "وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ" },
    { surah: 113, num: 1, isStart: true, text: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ" },
    { surah: 113, num: 2, text: "مِن شَرِّ مَا خَلَقَ" },
    { surah: 113, num: 3, text: "وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ" },
    { surah: 113, num: 4, text: "وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ" },
    { surah: 113, num: 5, text: "وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ" },
    { surah: 114, num: 1, isStart: true, text: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ" },
    { surah: 114, num: 2, text: "مَلِكِ النَّاسِ" },
    { surah: 114, num: 3, text: "إِلَٰهِ النَّاسِ" },
    { surah: 114, num: 4, text: "مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ" },
    { surah: 114, num: 5, text: "الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ" },
    { surah: 114, num: 6, text: "مِنَ الْجِنَّةِ وَالنَّاسِ" }
  ]
};

let currentPage = 1;
let badalCount = 6;
const pageCache = { ...BUILTIN_PAGES };

// الحروف التي لا تتصل بما بعدها
const NON_CONNECTORS = new Set(['ا', 'أ', 'إ', 'آ', 'ٱ', 'د', 'ذ', 'ر', 'ز', 'و', 'ؤ', 'ة', 'ى', 'ء']);

function needsJoinerBefore(prevStr) {
  if (!prevStr) return false;
  const stripped = prevStr.replace(/[ً-ٰٟۖ-ۭ]/g, '');
  if (!stripped) return false;
  const lastChar = stripped[stripped.length - 1];
  return !NON_CONNECTORS.has(lastChar);
}

// محرك تحليل وتلوين أحكام التجويد لرواية ورش عن نافع
function analyzeWordWarsh(word, nextWord, isLastWord) {
  const clean = word.replace(/[ً-ٰٟۖ-ۭ]/g, '');

  // الحروف المقطعة (مد لازم 6)
  if (clean === 'الم' || clean === 'الٓمٓ') {
    return [{ text: word, color: 'c-red', label: 'مد لازم', count: '6', desc: 'مد لازم حرفي مثقل/مخفف يُمد 6 حركات لزوماً عند جميع القراء.' }];
  }

  // مد البدل في ورش (ءامنوا / أوتوا / إيماناً / الآخرة / قرآن)
  if (/^(و?ب?الآخِر|آذَان|ءَامَن|أُوت|إِيمَان|قُرْآن)/.test(clean) || word.includes('آ')) {
    const idx = word.indexOf('آ');
    if (idx !== -1) {
      return [
        { text: word.slice(0, idx) },
        { text: word.slice(idx, idx + 1), color: 'c-amber', label: 'مد بدل', count: String(badalCount), desc: `مد البدل في رواية ورش عن نافع: يجوز فيه القصر (2) والتوسط (4) والإشباع (6).` },
        { text: word.slice(idx + 1) }
      ];
    }
  }

  // مد متصل (المد متبوع بهمزة في نفس الكلمة)
  if (/[اوي]ٓ?[ءأإؤئ]/.test(word) && !word.endsWith('ا') && !word.endsWith('ى')) {
    const m = word.match(/([اوي]ٓ?)/);
    if (m) {
      const idx = word.indexOf(m[0]);
      return [
        { text: word.slice(0, idx) },
        { text: m[0], color: 'c-red', label: 'مد متصل', count: '6', desc: 'مد واجب متصل: يمده الإمام ورش بالإشباع 6 حركات.' },
        { text: word.slice(idx + m[0].length) }
      ];
    }
  }

  // مد منفصل (حرف مد في آخر الكلمة وبعده همزة في الكلمة التالية)
  if (nextWord && /^[أإآٱء]/.test(nextWord) && /[اىو]ٓ?$/.test(word)) {
    const m = word.match(/([اىو]ٓ?)$/);
    const idx = word.lastIndexOf(m[0]);
    return [
      { text: word.slice(0, idx) },
      { text: m[0], color: 'c-red', label: 'مد منفصل', count: '6', desc: 'مد جائز منفصل: يمده الإمام ورش بالإشباع 6 حركات.' }
    ];
  }

  // النون والميم المشددتان (غنة 2)
  if (/[نم]ّ/.test(word)) {
    const m = word.match(/([نم]ّ[ً-ْ]*)/);
    if (m) {
      const idx = word.indexOf(m[0]);
      return [
        { text: word.slice(0, idx) },
        { text: m[0], color: 'c-green', label: 'غنة', count: '2', desc: 'غنة أكمل ما تكون بمقدار حركتين في النون أو الميم المشددتين.' },
        { text: word.slice(idx + m[0].length) }
      ];
    }
  }

  // القلقلة (قطب جد ساكنة)
  if (/[قطبجد]ْ/.test(word)) {
    const m = word.match(/([قطبجد]ْ)/);
    if (m) {
      const idx = word.indexOf(m[0]);
      return [
        { text: word.slice(0, idx) },
        { text: m[0], color: 'c-blue', label: 'قلقلة', count: '', desc: 'قلقلة الحرف الساكن من حروف (قطب جد).' },
        { text: word.slice(idx + m[0].length) }
      ];
    }
  }

  // الإقلاب (نون ساكنة أو تنوين بعدها باء)
  if (/نْ?ب/.test(clean) || (nextWord && /^ب/.test(nextWord) && /[ًٌٍن]$/.test(word))) {
    return [{ text: word, color: 'c-green', label: 'إقلاب', count: '2', desc: 'قلب النون الساكنة أو التنوين ميماً مخفاة بغنة حركتين عند الباء.' }];
  }

  // الإخفاء الحقيقي (نون ساكنة أو تنوين قبل حروف الإخفاء)
  if (/نْ?[تثجدذزسشصضطظفقك]/.test(word) || (nextWord && /^[تثجدذزسشصضطظفقك]/.test(nextWord) && /[ًٌٍ]$/.test(word))) {
    return [{ text: word, color: 'c-green', label: 'إخفاء بغنة', count: '2', desc: 'إخفاء النون الساكنة أو التنوين بغنة مقدارها حركتان.' }];
  }

  // تغليظ اللام المفتوحة في ورش (بعد ص، ط، ظ مفتوحة أو ساكنة)
  if (/[صطظ][َْ]?لَ/.test(word)) {
    return [{ text: word, color: 'c-amber', label: 'تغليظ اللام', count: '', desc: 'تغليظ اللام المفتوحة بعد الصاد أو الطاء أو الظاء في رواية ورش عن نافع.' }];
  }

  // التقليل في ذوات الياء عند ورش (مثل: هدى، موسى، الكافرين، أبصارهم)
  if (/(الْكَافِرِينَ|أَبْصَارِ|هُدًى|مُوسَى|عِيسَى|الدُّنْيَا)/.test(word)) {
    return [{ text: word, color: 'c-amber', label: 'تقليل', count: '', desc: 'التقليل (الإمالة الصغرى) في ذوات الياء أو الألفات الواقعة قبل راء متطرفة مكسورة عند ورش.' }];
  }

  // مد عارض للسكون في نهاية الآية
  if (isLastWord && /[اويى][ً-ْ]*[ب-ي][ً-ْ]*$/.test(word)) {
    const m = word.match(/([اويى][ً-ْ]*[ب-ي][ً-ْ]*)$/);
    if (m) {
      const idx = word.lastIndexOf(m[0]);
      return [
        { text: word.slice(0, idx) },
        { text: m[0], color: 'c-red', label: 'مد عارض للسكون', count: '6', desc: 'مد عارض للسكون عند الوقف على رأس الآية (2 أو 4 أو 6 حركات).' }
      ];
    }
  }

  return [{ text: word }];
}

function renderWordHTML(segments) {
  let html = '<span class="tajweed-word">';
  for (let i = 0; i < segments.length; i++) {
    const seg = segments[i];
    if (!seg.text) continue;
    const prevText = i > 0 ? segments[i - 1].text : '';
    const nextText = i < segments.length - 1 ? segments[i + 1].text : '';
    const joinLeft = i > 0 && needsJoinerBefore(prevText) ? '&zwj;' : '';
    const joinRight = i < segments.length - 1 && nextText && needsJoinerBefore(seg.text) ? '&zwj;' : '';

    if (seg.label) {
      const safeDesc = encodeURIComponent(seg.desc || '');
      const safeLabel = encodeURIComponent(seg.label);
      const safeCount = encodeURIComponent(seg.count || '');
      html += `<span class="tj-seg ${seg.color || ''}" data-label="${safeLabel}" data-count="${safeCount}" data-desc="${safeDesc}">` +
              `<span class="tj-label">${seg.label}${seg.count ? `<span class="cnt">${seg.count}</span>` : ''}</span>` +
              `${joinLeft}${seg.text}${joinRight}</span>`;
    } else {
      html += `${joinLeft}${seg.text}${joinRight}`;
    }
  }
  html += '</span>';
  return html;
}

function toArabicDigits(num) {
  return String(num).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
}

async function fetchPageData(pageNum) {
  if (pageCache[pageNum]) return pageCache[pageNum];
  try {
    const res = await fetch(`https://api.alquran.cloud/v1/page/${pageNum}/quran-warsh`);
    const data = await res.json();
    if (data && data.code === 200 && data.data && Array.isArray(data.data.ayahs)) {
      const ayahs = data.data.ayahs.map(a => ({
        surah: a.surah.number,
        num: a.numberInSurah,
        isStart: a.numberInSurah === 1,
        text: a.text
      }));
      pageCache[pageNum] = ayahs;
      return ayahs;
    }
  } catch (e) {
    console.warn('تعذر الاتصال بالخادم، سيتم عرض الصفحة المتوفرة محلياً:', e);
  }
  return null;
}

async function renderPage(pageNum) {
  currentPage = Math.max(1, Math.min(604, Number(pageNum) || 1));
  document.getElementById('pageInput').value = currentPage;
  document.getElementById('pageNumberFooter').textContent = toArabicDigits(currentPage);

  const container = document.getElementById('versesContainer');
  container.innerHTML = '<div style="text-align:center;padding:40px;font-family:Tajawal;">جاري تحميل الصفحة...</div>';

  const ayahs = await fetchPageData(currentPage);
  if (!ayahs) {
    container.innerHTML = `<div style="text-align:center;padding:40px;font-family:Tajawal;">
      يرجى الاتصال بالإنترنت لتحميل الصفحة ${currentPage}، أو تصفح الصفحات المدمجة (1، 2، 4، 604).
    </div>`;
    return;
  }

  let html = '';
  for (const ayah of ayahs) {
    const surahInfo = SURAHS.find(s => s.n === ayah.surah);
    if (ayah.isStart && surahInfo) {
      document.getElementById('surahSelect').value = surahInfo.n;
      html += `<div class="surah-banner">
        <span class="surah-meta-pill">${surahInfo.type}</span>
        <span class="surah-banner-title">سُورَةُ ${surahInfo.name}</span>
        <span class="surah-meta-pill">آياتها ${toArabicDigits(surahInfo.ayahs)}</span>
      </div>`;
      if (ayah.surah !== 1 && ayah.surah !== 9) {
        html += `<div class="basmalah">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>`;
      }
    }

    const words = ayah.text.trim().split(/\s+/);
    words.forEach((w, idx) => {
      const nextW = idx < words.length - 1 ? words[idx + 1] : '';
      const isLast = idx === words.length - 1;
      const segs = analyzeWordWarsh(w, nextW, isLast);
      html += renderWordHTML(segs) + ' ';
    });

    html += `<span class="ayah-end">${toArabicDigits(ayah.num)}</span> `;
  }

  container.innerHTML = html;
}

// تهيئة القوائم والأحداث
function init() {
  const select = document.getElementById('surahSelect');
  SURAHS.forEach(s => {
    const opt = document.createElement('option');
    opt.value = s.n;
    opt.textContent = `${s.n}. سورة ${s.name}`;
    select.appendChild(opt);
  });

  select.addEventListener('change', () => {
    const s = SURAHS.find(item => item.n === Number(select.value));
    if (s) renderPage(s.page);
  });

  document.getElementById('prevPageBtn').addEventListener('click', () => renderPage(currentPage - 1));
  document.getElementById('nextPageBtn').addEventListener('click', () => renderPage(currentPage + 1));
  document.getElementById('pageInput').addEventListener('change', (e) => renderPage(e.target.value));

  document.querySelectorAll('.badal-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.badal-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      badalCount = Number(btn.dataset.val);
      renderPage(currentPage);
    });
  });

  document.getElementById('toggleLabelsBtn').addEventListener('click', (e) => {
    e.target.classList.toggle('active');
    document.body.classList.toggle('hide-labels');
  });

  document.getElementById('toggleColorsBtn').addEventListener('click', (e) => {
    e.target.classList.toggle('active');
    document.body.classList.toggle('hide-colors');
  });

  document.getElementById('legendBtn').addEventListener('click', () => {
    document.getElementById('legendModal').classList.remove('hidden');
  });

  document.getElementById('closeLegendBtn').addEventListener('click', () => {
    document.getElementById('legendModal').classList.add('hidden');
  });

  document.getElementById('closeModalBtn').addEventListener('click', () => {
    document.getElementById('ruleModal').classList.add('hidden');
  });

  document.getElementById('versesContainer').addEventListener('click', (e) => {
    const seg = e.target.closest('.tj-seg');
    if (!seg) return;
    const label = decodeURIComponent(seg.dataset.label || '');
    const count = decodeURIComponent(seg.dataset.count || '');
    const desc = decodeURIComponent(seg.dataset.desc || '');
    document.getElementById('modalTitle').textContent = label;
    document.getElementById('modalDesc').textContent = desc;
    const badge = document.getElementById('modalCount');
    if (count) {
      badge.textContent = `مقدار المد / الغنة: ${count} حركات`;
      badge.style.display = 'inline-block';
    } else {
      badge.style.display = 'none';
    }
    document.getElementById('ruleModal').classList.remove('hidden');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') renderPage(currentPage + 1);
    if (e.key === 'ArrowRight') renderPage(currentPage - 1);
  });

  renderPage(1);
}

init();
