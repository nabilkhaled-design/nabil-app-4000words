'use strict';

/* ---------- text ---------- */
const STR = {
  ar: {
    app: 'أربع آلاف كلمة', tagline: 'كتاب 4000 كلمة أساسية', units: 'الوحدات',
    unit: 'الوحدة', comingSoon: 'قريباً', wordsCount: 'كلمة',
    reviewTitle: 'كلمات ما زلت أحتاجها', reviewEmpty: 'لا توجد كلمات للمراجعة. أحسنت.',
    reviewDesc: 'الأسئلة هنا تعيد فقط الكلمات التي أخطأت فيها.', reviewStart: 'راجع الآن',
    cards: 'البطاقات', cardsDesc: 'كلمة واحدة في كل شاشة، مع الصورة والنطق.',
    exercises: 'التمارين', exDesc: 'مطابقة، فراغ، صورة، سماع، وقصة قصيرة.',
    quiz: 'الاختبار', quizDesc: 'عشرة أسئلة، نقطة لكل جواب.',
    known: 'أعرفها', learning: 'أتعلمها', now: 'جديدة',
    next: 'التالي', correct: 'صحيح', wrong: 'خطأ', theAnswer: 'الجواب الصحيح',
    score: 'النتيجة', outOf: 'من', wrongList: 'ما أخطأت فيه', retry: 'أعد المحاولة',
    home: 'الرئيسية', streak: 'يوم متتابع', listen: 'اسمع الكلمة',
    chooseMeaning: 'اختر المعنى الصحيح', chooseWord: 'اختر الكلمة الصحيحة',
    choosePicture: 'اختر الصورة الصحيحة', completeStory: 'أكمل القصة بالكلمات',
    markKnown: 'أعرفها', markLearning: 'أتعلمها', markNew: 'أعِدها إلى جديدة',
    wordOf: 'كلمة', of: 'من', back: 'رجوع', best: 'أفضل نتيجة',
    sessionDone: 'انتهت التمارين', settings: 'الإعدادات', language: 'لغة التطبيق',
    reset: 'تصفير التقدم', resetAsk: 'هل تريد تصفير كل التقدم؟', resetYes: 'نعم، صفّر',
    cancel: 'إلغاء', done: 'تم', speak: 'انطق الكلمة والجملة',
    practiceDone: 'أكملت التمارين', reviewDone: 'أكملت المراجعة',
    storyHint: 'اختر الكلمة المناسبة لكل فراغ، بالترتيب.', tapToStart: 'ابدأ',
    progress: 'التقدم', quizBest: 'أفضل نتيجة في الاختبار', noQuiz: 'لم تجرّب الاختبار بعد',
    goPractice: 'ابدأ التمارين', goQuiz: 'ابدأ الاختبار', goCards: 'افتح البطاقات',
    wordsKnown: 'كلمة معروفة', yourScore: 'نتيجتك', finished: 'أحسنت، وصلت إلى النهاية.',
    startReview: 'مراجعة', streakToday: 'سجّل اليوم', streakNone: 'لا يوجد بعد',
    settingsDesc: 'لغة الواجهة فقط. المحتوى يبقى بالإنجليزية.',
    backHome: 'العودة إلى الرئيسية', nextWord: 'الكلمة التالية', prevWord: 'السابقة',
    marks: 'حالة الكلمة', unitWords: 'كلمات الوحدة', about: 'عن التطبيق',
    credit: 'قائمة الكلمات من كتاب \u20664000 Essential English Words 1\u2069. التعريفات والأمثلة والقصص والصور كُتبت لهذا التطبيق.'
  },
  fr: {
    app: '4000 mots', tagline: '4000 Essential English Words 1', units: 'Unités',
    unit: 'Unité', comingSoon: 'Bientôt', wordsCount: 'mots',
    reviewTitle: 'Mots à revoir', reviewEmpty: 'Rien à revoir. Bravo.',
    reviewDesc: 'Ces questions ne reprennent que les mots ratés.', reviewStart: 'Réviser',
    cards: 'Cartes', cardsDesc: 'Un mot par écran, avec image et prononciation.',
    exercises: 'Exercices', exDesc: 'Association, texte à trous, image, écoute, histoire.',
    quiz: 'Quiz', quizDesc: 'Dix questions, un point par réponse.',
    known: 'Su', learning: 'En cours', now: 'Nouveau',
    next: 'Suivant', correct: 'Correct', wrong: 'Faux', theAnswer: 'Bonne réponse',
    score: 'Score', outOf: 'sur', wrongList: 'Tes erreurs', retry: 'Recommencer',
    home: 'Accueil', streak: 'jours de suite', listen: 'Écouter le mot',
    chooseMeaning: 'Choisis le bon sens', chooseWord: 'Choisis le bon mot',
    choosePicture: 'Choisis la bonne image', completeStory: 'Complète l’histoire',
    markKnown: 'Je le sais', markLearning: 'J’apprends', markNew: 'Remettre à nouveau',
    wordOf: 'mot', of: 'sur', back: 'Retour', best: 'Meilleur score',
    sessionDone: 'Exercices terminés', settings: 'Réglages', language: 'Langue de l’app',
    reset: 'Effacer la progression', resetAsk: 'Effacer toute la progression ?', resetYes: 'Oui, effacer',
    cancel: 'Annuler', done: 'Fait', speak: 'Prononcer le mot et la phrase',
    practiceDone: 'Exercices terminés', reviewDone: 'Révision terminée',
    storyHint: 'Choisis le mot de chaque trou, dans l’ordre.', tapToStart: 'Commencer',
    progress: 'Progression', quizBest: 'Meilleur score au quiz', noQuiz: 'Pas encore de quiz',
    goPractice: 'Commencer les exercices', goQuiz: 'Commencer le quiz', goCards: 'Ouvrir les cartes',
    wordsKnown: 'mots connus', yourScore: 'Ton score', finished: 'Bravo, tu es au bout.',
    startReview: 'Réviser', streakToday: 'Aujourd’hui', streakNone: 'Pas encore',
    settingsDesc: 'Langue de l’interface seulement. Le contenu reste en anglais.',
    backHome: 'Retour à l’accueil', nextWord: 'Mot suivant', prevWord: 'Précédent',
    marks: 'État du mot', unitWords: 'Mots de l’unité', about: 'À propos',
    credit: 'La liste des mots vient du livre 4000 Essential English Words 1. Les définitions, les exemples, les histoires et les images ont été écrits pour cette application.'
  },
  en: {
    app: '4000 Words', tagline: '4000 Essential English Words 1', units: 'Units',
    unit: 'Unit', comingSoon: 'Coming soon', wordsCount: 'words',
    reviewTitle: 'Words I still need', reviewEmpty: 'Nothing to review. Well done.',
    reviewDesc: 'These questions only re-ask the words you got wrong.', reviewStart: 'Review now',
    cards: 'Word cards', cardsDesc: 'One word per screen, with picture and sound.',
    exercises: 'Exercises', exDesc: 'Matching, blanks, picture, listening, and a short story.',
    quiz: 'Quiz', quizDesc: 'Ten questions, one point each.',
    known: 'Known', learning: 'Learning', now: 'New',
    next: 'Next', correct: 'Correct', wrong: 'Wrong', theAnswer: 'The right answer',
    score: 'Score', outOf: 'out of', wrongList: 'What you got wrong', retry: 'Try again',
    home: 'Home', streak: 'day streak', listen: 'Hear the word',
    chooseMeaning: 'Choose the right meaning', chooseWord: 'Choose the right word',
    choosePicture: 'Choose the right picture', completeStory: 'Complete the story',
    markKnown: 'I know it', markLearning: 'I am learning it', markNew: 'Back to new',
    wordOf: 'word', of: 'of', back: 'Back', best: 'Best score',
    sessionDone: 'Exercises finished', settings: 'Settings', language: 'App language',
    reset: 'Reset progress', resetAsk: 'Reset all progress?', resetYes: 'Yes, reset',
    cancel: 'Cancel', done: 'Done', speak: 'Say the word and the sentence',
    practiceDone: 'Exercises finished', reviewDone: 'Review finished',
    storyHint: 'Pick the right word for each blank, in order.', tapToStart: 'Start',
    progress: 'Progress', quizBest: 'Best quiz score', noQuiz: 'No quiz yet',
    goPractice: 'Start exercises', goQuiz: 'Start quiz', goCards: 'Open word cards',
    wordsKnown: 'words known', yourScore: 'Your score', finished: 'Well done, that is the end.',
    startReview: 'Review', streakToday: 'Today', streakNone: 'Not yet',
    settingsDesc: 'Interface language only. The learning content stays English.',
    backHome: 'Back to home', nextWord: 'Next word', prevWord: 'Previous',
    marks: 'Word state', unitWords: 'Unit words', about: 'About',
    credit: 'The word list comes from the book 4000 Essential English Words 1. The definitions, examples, stories and pictures were written for this app.'
  }
};

const LANGS = [
  { code: 'ar', label: 'العربية', dir: 'rtl' },
  { code: 'fr', label: 'Français', dir: 'ltr' },
  { code: 'en', label: 'English', dir: 'ltr' }
];

/* ---------- storage ---------- */
const K_LANG = 'w4k.lang';
const K_PROG = 'w4k.progress';
const TOTAL_UNITS = 30;

const state = { lang: 'ar' };
let progress = { words: {}, missed: [], units: {}, streak: { last: null, count: 0 } };

function loadLang() {
  const l = localStorage.getItem(K_LANG);
  if (l && STR[l]) state.lang = l;
}
function loadProgress() {
  try {
    const raw = JSON.parse(localStorage.getItem(K_PROG) || '{}');
    progress = Object.assign({ words: {}, missed: [], units: {}, streak: { last: null, count: 0 } }, raw);
    if (!Array.isArray(progress.missed)) progress.missed = [];
    if (!progress.streak) progress.streak = { last: null, count: 0 };
  } catch (e) {
    progress = { words: {}, missed: [], units: {}, streak: { last: null, count: 0 } };
  }
}
function saveProgress() {
  try { localStorage.setItem(K_PROG, JSON.stringify(progress)); } catch (e) {}
}
function t(k) { return (STR[state.lang] && STR[state.lang][k]) || STR.en[k] || k; }

/* ---------- dates ---------- */
function localDate(d) {
  const x = d || new Date();
  return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0');
}
function daysBetween(a, b) {
  const p = s => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d); };
  return Math.round((p(b) - p(a)) / 86400000);
}
function touchStreak() {
  const today = localDate();
  const s = progress.streak;
  if (s.last === today) return;
  if (s.last && daysBetween(s.last, today) === 1) s.count = (s.count || 0) + 1;
  else s.count = 1;
  s.last = today;
  saveProgress();
}

/* ---------- word state ---------- */
function wstate(n, id) {
  const u = progress.words[n] || {};
  return u[id] || 'new';
}
function setWState(n, id, st) {
  progress.words[n] = progress.words[n] || {};
  progress.words[n][id] = st;
  saveProgress();
}
function isMissed(n, id) { return progress.missed.some(m => m.u === n && m.w === id); }
function markMissed(n, id) {
  if (!isMissed(n, id)) { progress.missed.push({ u: n, w: id, ts: Date.now() }); saveProgress(); }
}
function clearMissed(n, id) {
  progress.missed = progress.missed.filter(m => !(m.u === n && m.w === id));
  saveProgress();
}
function recordAnswer(n, id, correct, clear) {
  if (correct) {
    const st = wstate(n, id);
    setWState(n, id, st === 'new' ? 'learning' : 'known');
    if (clear || wstate(n, id) === 'known') clearMissed(n, id);
  } else {
    setWState(n, id, 'learning');
    markMissed(n, id);
  }
  touchStreak();
}
function unitStats(n, words) {
  let known = 0, learning = 0;
  words.forEach(w => { const s = wstate(n, w.id); if (s === 'known') known++; else if (s === 'learning') learning++; });
  const total = words.length || 1;
  return { known, learning, total, pct: Math.round(((known + learning * 0.5) / total) * 100) };
}

/* ---------- data ---------- */
let manifest = null;
const unitData = {};
async function ensureManifest() {
  if (manifest) return manifest;
  const r = await fetch('units.json', { cache: 'no-cache' });
  manifest = await r.json();
  return manifest;
}
async function getUnit(n) {
  if (unitData[n]) return unitData[n];
  await ensureManifest();
  const entry = (manifest.units || []).find(u => u.n === n);
  if (!entry) return null;
  const r = await fetch(entry.file, { cache: 'no-cache' });
  const d = await r.json();
  unitData[n] = d;
  return d;
}
function unitAvailable(n) {
  return !!(manifest && (manifest.units || []).some(u => u.n === n));
}

/* ---------- speech ---------- */
let voice = null;
function pickVoice() {
  if (!('speechSynthesis' in window)) return null;
  const vs = window.speechSynthesis.getVoices() || [];
  if (!vs.length) return null;
  const en = vs.filter(v => /^en[-_]/i.test(v.lang));
  voice = en.find(v => /en-US/i.test(v.lang) && /female|samantha|zira|google us/i.test(v.name)) || en.find(v => /en-US/i.test(v.lang)) || en[0] || null;
  return voice;
}
if ('speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => { voice = pickVoice(); };
  pickVoice();
}
function speak(texts) {
  if (!('speechSynthesis' in window)) { toast(t('listen') + ' — speech is not available'); return; }
  const list = Array.isArray(texts) ? texts : [texts];
  window.speechSynthesis.cancel();
  list.forEach(txt => {
    const u = new SpeechSynthesisUtterance(txt);
    u.lang = 'en-US'; u.rate = 0.92; u.pitch = 1;
    if (voice) u.voice = voice;
    window.speechSynthesis.speak(u);
  });
}

/* ---------- tiny helpers ---------- */
function ltr(x) { return '\u2066' + x + '\u2069'; }
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
function shuffle(a, seed) {
  const arr = a.slice();
  let s = seed || 1;
  const rnd = () => { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; };
  for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; }
  return arr;
}
let toastTimer = null;
function toast(msg) {
  let el = document.querySelector('.toast');
  if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.appendChild(el); }
  el.textContent = msg; el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
}
function applyDir() {
  const L = LANGS.find(l => l.code === state.lang) || LANGS[0];
  document.documentElement.lang = state.lang;
  document.documentElement.dir = L.dir;
}

/* ---------- question builders ---------- */
function pick(arr, seed, k) { return shuffle(arr, seed).slice(0, k); }

function meaningQ(unit, w, seed) {
  const others = unit.words.filter(x => x.id !== w.id).map(x => x.meaning);
  const opts = pick(others, seed + 11, 3).concat([w.meaning]);
  return { type: 'meaning', n: unit.n, word: w, prompt: w.word, options: shuffle(opts, seed + 7), answer: w.meaning };
}
function fillQ(unit, w, seed) {
  const others = unit.words.filter(x => x.id !== w.id).map(x => x.word);
  const opts = pick(others, seed + 13, 3).concat([w.word]);
  return { type: 'fill', n: unit.n, word: w, prompt: w.cloze, options: shuffle(opts, seed + 5), answer: w.word };
}
function pictureQ(unit, w, seed) {
  const others = unit.words.filter(x => x.id !== w.id).map(x => x.word);
  const opts = pick(others, seed + 17, 3).concat([w.word]);
  return { type: 'picture', n: unit.n, word: w, image: w.image, options: shuffle(opts, seed + 3), answer: w.word };
}
function earQ(unit, w, seed) {
  const others = unit.words.filter(x => x.id !== w.id).map(x => x.word);
  const opts = pick(others, seed + 19, 3).concat([w.word]);
  return { type: 'ear', n: unit.n, word: w, audio: w.word, options: shuffle(opts, seed + 2), answer: w.word };
}
function storyQ(unit) {
  const parts = unit.story.text.split(/(\{[^}]+\})/).filter(s => s.length);
  const blanks = parts.filter(p => /^\{.*\}$/.test(p)).map(p => p.slice(1, -1));
  const bank = shuffle(blanks.concat(unit.story.extra || []), unit.n * 31 + 5);
  return { type: 'story', n: unit.n, parts, blanks, bank, filled: {}, order: 0, errors: [] };
}
function buildPractice(unit) {
  const ws = shuffle(unit.words, unit.n * 97 + 3);
  const qs = [];
  for (let i = 0; i < 5; i++) qs.push(meaningQ(unit, ws[i], unit.n * 100 + i));
  for (let i = 5; i < 8; i++) qs.push(fillQ(unit, ws[i], unit.n * 100 + i));
  for (let i = 8; i < 10; i++) qs.push(pictureQ(unit, ws[i], unit.n * 100 + i));
  qs.push(earQ(unit, ws[10], unit.n * 100 + 10));
  qs.push(storyQ(unit));
  return qs;
}
function buildQuiz(unit, salt) {
  const ws = shuffle(unit.words, (unit.n * 131 + (salt || 0)) + 1);
  const qs = [];
  for (let i = 0; i < 5; i++) qs.push(meaningQ(unit, ws[i], unit.n * 7 + i + (salt || 0)));
  for (let i = 5; i < 8; i++) qs.push(fillQ(unit, ws[i], unit.n * 7 + i + (salt || 0)));
  for (let i = 8; i < 10; i++) qs.push(pictureQ(unit, ws[i], unit.n * 7 + i + (salt || 0)));
  return qs;
}
function buildReview(units, missed) {
  const qs = [];
  missed.slice(0, 10).forEach((m, i) => {
    const unit = units[m.u];
    if (!unit) return;
    const w = unit.words.find(x => x.id === m.w);
    if (!w) return;
    const kind = ['meaning', 'fill', 'picture', 'ear'][i % 4];
    const seed = 500 + i;
    if (kind === 'meaning') qs.push(meaningQ(unit, w, seed));
    else if (kind === 'fill') qs.push(fillQ(unit, w, seed));
    else if (kind === 'picture') qs.push(pictureQ(unit, w, seed));
    else qs.push(earQ(unit, w, seed));
  });
  return qs;
}

/* ---------- shared html ---------- */
const GEAR = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3.2"/><path d="M19.1 14.6a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5v.2a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H9a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V9a1.6 1.6 0 0 0 1.5 1h.2a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/></svg>';
function topbar(title, sub, backHash, subHtml) {
  const back = backHash ? '<button class="iconbtn" data-act="go" data-href="' + backHash + '" aria-label="' + esc(t('back')) + '">&#8592;</button>' : '';
  return '<div class="topbar">' + back +
    '<div><div class="title">' + esc(title) + '</div>' + (sub ? '<div class="sub">' + (subHtml ? sub : esc(sub)) + '</div>' : '') + '</div>' +
    '<div class="spacer"></div>' +
    '<button class="iconbtn" data-act="go" data-href="#/settings" aria-label="' + esc(t('settings')) + '">' + GEAR + '</button>' +
    '</div>';
}
function bar(pct) { return '<div class="bar"><i style="width:' + Math.max(0, Math.min(100, pct)) + '%"></i></div>'; }
function stateLabel(s) { return s === 'known' ? t('known') : s === 'learning' ? t('learning') : t('now'); }

/* ---------- screens ---------- */
async function screenHome() {
  await ensureManifest();
  const missed = progress.missed.length;
  const st = progress.streak || { count: 0, last: null };
  const active = st.last === localDate();
  let html = topbar(t('app'), t('tagline'));

  html += '<div class="streak"><div class="num">' + (st.count || 0) + '</div><div>' +
    '<div class="lbl">' + esc(t('streak')) + '</div>' +
    '<div class="sub">' + esc(active ? t('streakToday') : t('streakNone')) + '</div></div></div>';

  html += '<div class="card" style="margin-top:14px">' +
    '<h2>' + esc(t('reviewTitle')) + '</h2>' +
    '<p>' + esc(missed ? t('reviewDesc') : t('reviewEmpty')) + '</p>' +
    (missed ? '<button class="btn primary" data-act="go" data-href="#/review"><span>' + esc(t('reviewStart')) +
      '</span><span class="k">' + missed + '</span></button>' : '') +
    '</div>';

  html += '<h2 style="font-size:1.2rem;font-weight:800;margin:22px 0 4px">' + esc(t('units')) + '</h2>';
  html += '<div class="units">';
  for (let n = 1; n <= TOTAL_UNITS; n++) {
    if (unitAvailable(n)) {
      const u = await getUnit(n);
      const s = unitStats(n, u.words);
      const best = (progress.units[n] || {}).best;
      html += '<button class="unit" data-act="go" data-href="#/unit/' + n + '">' +
        '<div class="n">' + esc(t('unit')) + ' ' + n + '</div>' +
        '<div class="name">' + esc(u.words.length + ' ' + t('wordsCount')) + '</div>' +
        '<div class="meta">' + (best != null ? esc(t('best') + ': ') + ltr(best + '/10') : esc(t('noQuiz'))) + '</div>' +
        bar(s.pct) + '</button>';
    } else {
      html += '<div class="unit soon"><div class="n">' + esc(t('unit')) + ' ' + n + '</div>' +
        '<div class="name">' + esc(t('comingSoon')) + '</div><div class="meta">20 ' + esc(t('wordsCount')) + '</div></div>';
    }
  }
  html += '</div>';
  html += '<div class="footer" dir="ltr">4000 Essential English Words 1</div>';
  return html;
}

async function screenUnit(n) {
  const u = await getUnit(n);
  if (!u) return '<div class="card"><p>—</p></div>';
  const s = unitStats(n, u.words);
  const rec = progress.units[n] || {};
  let html = topbar(t('unit') + ' ' + n, s.known + ' ' + t('wordsKnown'));
  html += '<div class="card"><div class="sub">' + esc(t('progress')) + '</div>' +
    bar(s.pct) +
    '<div class="row" style="margin-top:12px"><div class="sub">' + s.known + ' / ' + s.total + ' ' + esc(t('wordsKnown')) + '</div>' +
    '<div class="sub" style="text-align:end">' + esc(t('quizBest')) + ': ' + (rec.best != null ? ltr(rec.best + '/10') : '—') + '</div></div></div>';
  html += '<button class="btn" data-act="go" data-href="#/cards/' + n + '"><span>' + esc(t('cards')) + '</span><span class="k">20</span></button>';
  html += '<button class="btn" data-act="go" data-href="#/practice/' + n + '"><span>' + esc(t('exercises')) + '</span><span class="k">12</span></button>';
  html += '<button class="btn primary" data-act="go" data-href="#/quiz/' + n + '"><span>' + esc(t('quiz')) + '</span><span class="k">10</span></button>';
  html += '<h2 style="font-size:1.1rem;font-weight:800;margin:20px 0 2px">' + esc(t('unitWords')) + '</h2><div class="words">';
  u.words.forEach(w => {
    const st = wstate(n, w.id);
    html += '<button class="chip" data-act="go" data-href="#/cards/' + n + '/' + u.words.indexOf(w) + '">' +
      '<i class="dot ' + st + '"></i>' + esc(w.word) + '</button>';
  });
  html += '</div>';
  return html;
}

async function screenCards(n, idx) {
  const u = await getUnit(n);
  if (!u) return '';
  const i = Math.max(0, Math.min(u.words.length - 1, idx || 0));
  const w = u.words[i];
  const st = wstate(n, w.id);
  let html = topbar(w.word, ltr((i + 1) + ' / ' + u.words.length), '#/unit/' + n, true);
  html += '<div class="card wordcard">' +
    '<img src="' + esc(w.image) + '" alt="' + esc(w.word) + '">' +
    '<div class="body">' +
    '<div class="word">' + esc(w.word) + '</div>' +
    '<div class="pos">' + esc(w.pos) + '</div>' +
    '<div class="meaning">' + esc(w.meaning) + '</div>' +
    '<div class="example">' + esc(w.example) + '</div>' +
    '<button class="speak" data-act="speak" data-word="' + esc(w.word) + '" data-example="' + esc(w.example) + '">' +
    '<span aria-hidden="true">&#9654;</span> ' + esc(t('speak')) + '</button>' +
    '</div></div>';
  html += '<div class="sub" style="margin-top:14px">' + esc(t('marks')) + '</div><div class="row" style="margin-top:8px">' +
    markBtn(n, w.id, 'new', st) + markBtn(n, w.id, 'learning', st) + markBtn(n, w.id, 'known', st) + '</div>';
  html += '<div class="row" style="margin-top:14px">' +
    '<button class="btn ghost" data-act="card-prev"' + (i === 0 ? ' disabled' : '') + '><span>&#8592; ' + esc(t('prevWord')) + '</span></button>' +
    '<button class="btn ghost" data-act="card-next"' + (i === u.words.length - 1 ? ' disabled' : '') + '><span>' + esc(t('nextWord')) + ' &#8594;</span></button>' +
    '</div>';
  return html;
}
function markBtn(n, id, val, cur) {
  const label = val === 'known' ? t('markKnown') : val === 'learning' ? t('markLearning') : t('now');
  const cls = 'btn ghost' + (cur === val ? ' amber' : '');
  return '<button class="' + cls + '" style="min-height:60px;font-size:.95rem;justify-content:center" data-act="mark" data-n="' + n + '" data-id="' + id + '" data-val="' + val + '"><span>' + esc(label) + '</span></button>';
}

/* ---------- sessions ---------- */
let sess = { practice: null, quiz: null, review: null, lastResult: null };

function qHeader(i, total) { return '<div class="qcount">' + ltr((i + 1) + ' / ' + total) + '</div>'; }

function questionHTML(q, s) {
  const answered = s.answered;
  const chosen = s.chosen;
  let h = '';
  if (q.type === 'meaning') {
    h += '<div class="qtext">' + esc(q.prompt) + '</div><div class="qhint">' + esc(t('chooseMeaning')) + '</div>';
  } else if (q.type === 'fill') {
    h += '<div class="qhint">' + esc(t('chooseWord')) + '</div><div class="qtext" style="font-size:1.3rem">' + esc(q.prompt) + '</div>';
  } else if (q.type === 'picture') {
    h += '<div class="qhint">' + esc(t('choosePicture')) + '</div>' +
      '<img class="qimg" src="' + esc(q.image) + '" alt="">';
  } else if (q.type === 'ear') {
    h += '<div class="qhint">' + esc(t('listen')) + '</div>' +
      '<button class="speak" data-act="play-q"><span aria-hidden="true">&#9654;</span> ' + esc(t('listen')) + '</button>' +
      '<div class="qhint" style="margin-top:10px">' + esc(t('chooseWord')) + '</div>';
  }
  if (q.type !== 'story') {
    q.options.forEach((o, k) => {
      let cls = 'opt';
      if (answered) {
        if (o === q.answer) cls += ' correct';
        else if (k === chosen) cls += ' wrong';
      }
      h += '<button class="' + cls + '" data-act="answer" data-opt="' + k + '"' + (answered ? ' disabled' : '') + '>' + esc(o) + '</button>';
    });
  }
  return h;
}

function feedbackHTML(ok, q) {
  if (ok) return '<div class="feedback good">' + esc(t('correct')) + '</div>';
  return '<div class="feedback bad">' + esc(t('wrong')) + '<span>' + esc(t('theAnswer')) + '</span><span class="ans">' + esc(q.answer) + '</span></div>';
}

function storyHTML(q, s) {
  let h = '<div class="qhint">' + esc(t('completeStory')) + '</div>';
  h += '<div class="story" dir="ltr">';
  let bi = 0;
  q.parts.forEach(p => {
    if (/^\{.*\}$/.test(p)) {
      const idx = bi++;
      const val = q.filled[idx];
      h += '<span class="blank' + (val ? ' filled' : '') + '">' + (val ? esc(val) : '&nbsp;&nbsp;&nbsp;') + '</span>';
    } else h += esc(p);
  });
  h += '</div>';
  h += '<div class="bank">';
  q.bank.forEach(w => {
    const used = Object.values(q.filled).indexOf(w) >= 0;
    h += '<button class="' + (used ? 'used' : '') + '" data-act="story-word" data-w="' + esc(w) + '"' + (used ? ' disabled' : '') + '>' + esc(w) + '</button>';
  });
  h += '</div>';
  if (s.answered) h += '<div class="feedback good">' + esc(t('correct')) + '</div>';
  return h;
}

/* ---------- practice ---------- */
async function screenPractice(n) {
  const u = await getUnit(n);
  if (!sess.practice || sess.practice.n !== n) {
    sess.practice = { n: n, qs: buildPractice(u), i: 0, answered: false, chosen: null, wrong: 0, unit: u };
  }
  const s = sess.practice;
  if (s.i >= s.qs.length) return doneHTML(n, t('practiceDone'));
  const q = s.qs[s.i];
  let html = topbar(t('exercises') + ' · ' + t('unit') + ' ' + n, null, '#/unit/' + n);
  html += qHeader(s.i, s.qs.length);
  html += q.type === 'story' ? storyHTML(q, s) : questionHTML(q, s);
  if (s.answered) html += feedbackHTML(s.lastOk, q) + nextBtn();
  return html;
}

function nextBtn() {
  return '<button class="btn primary" data-act="next-q" style="margin-top:16px"><span>' + esc(t('next')) + '</span><span class="k">&#8594;</span></button>';
}

function doneHTML(n, title) {
  let html = topbar(title, null, '#/unit/' + n);
  html += '<div class="card" style="text-align:center;padding:32px 20px">' +
    '<div style="font-size:1.4rem;font-weight:900">' + esc(title) + '</div>' +
    '<p style="margin-top:8px">' + esc(t('finished')) + '</p></div>';
  html += '<button class="btn primary" data-act="go" data-href="#/quiz/' + n + '"><span>' + esc(t('goQuiz')) + '</span><span class="k">10</span></button>';
  html += '<button class="btn" data-act="go" data-href="#/practice/' + n + '"><span>' + esc(t('retry')) + '</span></button>';
  html += '<button class="btn ghost" data-act="go" data-href="#/"><span>' + esc(t('home')) + '</span></button>';
  return html;
}

/* ---------- quiz ---------- */
async function screenQuiz(n) {
  const u = await getUnit(n);
  if (!sess.quiz || sess.quiz.n !== n) {
    sess.quiz = { n: n, qs: buildQuiz(u, Date.now() % 1000), i: 0, answered: false, chosen: null, answers: [], unit: u };
  }
  const s = sess.quiz;
  if (s.i >= s.qs.length) return screenResult(n);
  const q = s.qs[s.i];
  let html = topbar(t('quiz') + ' · ' + t('unit') + ' ' + n, null, '#/unit/' + n);
  html += qHeader(s.i, s.qs.length);
  html += questionHTML(q, s);
  if (s.answered) html += feedbackHTML(s.lastOk, q) + nextBtn();
  return html;
}

function screenResult(n) {
  const s = sess.quiz;
  let score = 0, wrong = [], total = 10;
  if (s && s.n === n && s.i >= s.qs.length && !s.saved) {
    s.saved = true;
    score = s.answers.filter(a => a.correct).length;
    total = s.qs.length;
    s.answers.forEach(a => { if (!a.correct) wrong.push(a.q.word); });
    const rec = progress.units[n] || {};
    progress.units[n] = { best: Math.max(rec.best != null ? rec.best : 0, score), attempts: (rec.attempts || 0) + 1, last: score };
    saveProgress();
    sess.lastResult = { n: n, score: score, total: total, wrong: wrong };
  } else if (sess.lastResult && sess.lastResult.n === n) {
    score = sess.lastResult.score; total = sess.lastResult.total; wrong = sess.lastResult.wrong;
  } else {
    const rec = progress.units[n] || {};
    score = rec.last != null ? rec.last : 0; total = 10; wrong = [];
  }
  let html = topbar(t('score'), t('unit') + ' ' + n, '#/unit/' + n);
  html += '<div class="card" style="text-align:center"><div class="sub">' + esc(t('yourScore')) + '</div>' +
    '<div class="score" dir="ltr">' + score + '<small> / ' + total + '</small></div></div>';
  if (wrong.length) {
    html += '<div class="card"><h2>' + esc(t('wrongList')) + ' (' + wrong.length + ')</h2><ul class="wronglist">';
    const seen = {};
    wrong.forEach(w => {
      if (seen[w.id]) return; seen[w.id] = 1;
      html += '<li><span class="w">' + esc(w.word) + '</span><span class="m">' + esc(w.meaning) + '</span></li>';
    });
    html += '</ul></div>';
  }
  html += '<button class="btn primary" data-act="quiz-again" data-n="' + n + '"><span>' + esc(t('retry')) + '</span></button>';
  html += '<button class="btn" data-act="go" data-href="#/review"><span>' + esc(t('reviewTitle')) + '</span><span class="k">' + progress.missed.length + '</span></button>';
  html += '<button class="btn ghost" data-act="go" data-href="#/unit/' + n + '"><span>' + esc(t('unit')) + ' ' + n + '</span></button>';
  return html;
}

/* ---------- review ---------- */
async function screenReview() {
  if (!progress.missed.length) {
    let html = topbar(t('reviewTitle'), null, '#/');
    html += '<div class="card"><p>' + esc(t('reviewEmpty')) + '</p></div>';
    html += '<button class="btn ghost" data-act="go" data-href="#/"><span>' + esc(t('home')) + '</span></button>';
    return html;
  }
  if (!sess.review || sess.review.dirty) {
    const units = {};
    for (const m of progress.missed) { if (!units[m.u]) units[m.u] = await getUnit(m.u); }
    sess.review = { qs: buildReview(units, progress.missed), i: 0, answered: false, chosen: null, right: 0, dirty: false };
  }
  const s = sess.review;
  if (s.i >= s.qs.length) {
    let html = topbar(t('reviewDone'), null, '#/');
    html += '<div class="card" style="text-align:center;padding:30px 20px"><div class="score" dir="ltr">' + s.right + '<small> / ' + s.qs.length + '</small></div>' +
      '<p style="margin-top:10px">' + esc(t('reviewEmpty')) + '</p></div>';
    html += '<button class="btn ghost" data-act="go" data-href="#/"><span>' + esc(t('backHome')) + '</span></button>';
    return html;
  }
  const q = s.qs[s.i];
  let html = topbar(t('reviewTitle'), ltr((s.i + 1) + ' / ' + s.qs.length), '#/', true);
  html += questionHTML(q, s);
  if (s.answered) html += feedbackHTML(s.lastOk, q) + nextBtn();
  return html;
}

/* ---------- settings ---------- */
function screenSettings() {
  let html = topbar(t('settings'), null, '#/');
  html += '<div class="card"><h2>' + esc(t('language')) + '</h2><p>' + esc(t('settingsDesc')) + '</p><div class="lang">';
  LANGS.forEach(l => {
    html += '<button class="' + (state.lang === l.code ? 'on' : '') + '" data-act="lang" data-code="' + l.code + '">' + esc(l.label) + '</button>';
  });
  html += '</div></div>';
  html += '<div class="card"><h2>' + esc(t('reset')) + '</h2><p>' + esc(t('resetAsk')) + '</p>' +
    '<button class="btn" data-act="reset"><span>' + esc(t('resetYes')) + '</span></button></div>';
  html += '<div class="footer" dir="ltr">4000 Essential English Words 1</div>';
  html += '<p class="credit">' + esc(t('credit')) + '</p>';
  return html;
}

/* ---------- router ---------- */
const app = document.getElementById('app');

function routeParts() {
  return (location.hash || '#/').replace(/^#\/?/, '').split('/').filter(Boolean);
}

async function render() {
  const p = routeParts();
  const route = p[0] || 'home';
  let html = '';
  try {
    if (route === 'unit') html = await screenUnit(Number(p[1]));
    else if (route === 'cards') html = await screenCards(Number(p[1]), p[2] != null ? Number(p[2]) : 0);
    else if (route === 'practice') html = await screenPractice(Number(p[1]));
    else if (route === 'quiz') html = await screenQuiz(Number(p[1]));
    else if (route === 'result') html = screenResult(Number(p[1]));
    else if (route === 'review') html = await screenReview();
    else if (route === 'settings') html = screenSettings();
    else html = await screenHome();
  } catch (err) {
    html = '<div class="card"><p>Error: ' + esc(err && err.message ? err.message : String(err)) + '</p></div>';
  }
  app.innerHTML = html;
  window.scrollTo(0, 0);
}

function activeSession() {
  const r = routeParts()[0];
  if (r === 'practice') return sess.practice;
  if (r === 'quiz') return sess.quiz;
  if (r === 'review') return sess.review;
  return null;
}

function wordById(n, w) {
  const u = unitData[n];
  if (!u) return null;
  return u.words.find(x => x.word.toLowerCase() === String(w).toLowerCase()) || null;
}

/* ---------- events ---------- */
app.addEventListener('click', async (e) => {
  const el = e.target.closest('[data-act]');
  if (!el || el.disabled) return;
  const act = el.dataset.act;

  if (act === 'go') {
    const href = el.dataset.href;
    if (href === '#/review') sess.review = null;
    if (href.indexOf('#/practice') === 0) sess.practice = null;
    if (href.indexOf('#/quiz') === 0) { sess.quiz = null; sess.lastResult = null; }
    location.hash = href;
    return;
  }

  if (act === 'speak') { speak([el.dataset.word, el.dataset.example]); return; }

  if (act === 'play-q') {
    const s = activeSession();
    if (s) speak(s.qs[s.i].word.word);
    return;
  }

  if (act === 'mark') {
    setWState(Number(el.dataset.n), el.dataset.id, el.dataset.val);
    if (el.dataset.val === 'known') clearMissed(Number(el.dataset.n), el.dataset.id);
    touchStreak();
    render();
    return;
  }

  if (act === 'card-next' || act === 'card-prev') {
    const p = routeParts();
    const n = Number(p[1]);
    const i = Number(p[2] || 0) + (act === 'card-next' ? 1 : -1);
    location.hash = '#/cards/' + n + '/' + i;
    return;
  }

  if (act === 'answer') {
    const s = activeSession();
    if (!s || s.answered) return;
    const q = s.qs[s.i];
    const k = Number(el.dataset.opt);
    const ok = q.options[k] === q.answer;
    s.answered = true; s.chosen = k; s.lastOk = ok;
    if (routeParts()[0] === 'quiz') s.answers.push({ q: q, chosen: k, correct: ok });
    recordAnswer(q.n, q.word.id, ok, routeParts()[0] === 'review');
    if (routeParts()[0] === 'review' && ok) s.right = (s.right || 0) + 1;
    render();
    return;
  }

  if (act === 'story-word') {
    const s = activeSession();
    if (!s || s.answered) return;
    const q = s.qs[s.i];
    if (q.type !== 'story') return;
    const w = el.dataset.w;
    const expected = q.blanks[q.order];
    const obj = wordById(q.n, w);
    if (w === expected) {
      q.filled[q.order] = w;
      q.order++;
      if (obj) recordAnswer(q.n, obj.id, true, false);
      if (q.order >= q.blanks.length) { s.answered = true; s.lastOk = true; }
    } else {
      if (obj) recordAnswer(q.n, obj.id, false, false);
      toast(t('wrong'));
    }
    render();
    return;
  }

  if (act === 'next-q') {
    const s = activeSession();
    if (!s) return;
    s.i++; s.answered = false; s.chosen = null; s.lastOk = null;
    if (routeParts()[0] === 'review') sess.review.dirty = false;
    render();
    return;
  }

  if (act === 'quiz-again') { sess.quiz = null; sess.lastResult = null; render(); return; }

  if (act === 'lang') {
    state.lang = el.dataset.code;
    localStorage.setItem(K_LANG, state.lang);
    applyDir();
    render();
    return;
  }

  if (act === 'reset') {
    localStorage.removeItem(K_PROG);
    progress = { words: {}, missed: [], units: {}, streak: { last: null, count: 0 } };
    sess = { practice: null, quiz: null, review: null, lastResult: null };
    render();
    return;
  }
});

/* ---------- boot ---------- */
loadLang();
loadProgress();
applyDir();
window.addEventListener('hashchange', render);
render();

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}
