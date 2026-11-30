{
'use strict';
/* ======================= utilities ======================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const AR_LET = ['أ', 'ب', 'ج', 'د', 'هـ', 'و', 'ز', 'ح'];
const EN_LET = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const today = () => new Date().toISOString().slice(0, 10);
const uidGen = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
function norm(s) {
  return String(s || '')
    .replace(/[ً-ٰٟۖ-ۭـ]/g, '')
    .replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
    .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/ء/g, '')
    .replace(/ﷺ/g, ' صلي الله عليه وسلم ')
    .replace(/[«»"'﴿﴾().,،؛:!?؟\-–—_]/g, ' ').replace(/\s+/g, ' ').trim().toLowerCase();
}
const stripAl = (w) => w.split(' ').map(x => x.replace(/^(وال|بال|فال|كال|ال)/, '')).join(' ');
const isArabic = (s) => (String(s).match(/[؀-ۿ]/g) || []).length > String(s).replace(/\s/g, '').length * 0.3;

/* ======================= icons ======================= */
const P = {
  home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  bank: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  exam: '<path d="M9 3h6v3H9z"/><rect x="5" y="5" width="14" height="16" rx="2"/><path d="M9 12l2 2 4-4"/>',
  chart: '<path d="M4 20V4M4 20h16"/><path d="M8 16l4-5 3 3 5-7"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-2.9 1.2V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-2.9-1.2l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 3 14H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 10 3V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 2.9 1.2l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1A1.7 1.7 0 0 0 21 10h.1a2 2 0 1 1 0 4z"/>',
  speaker: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
  play: '<path d="M7 4l13 8-13 8z"/>', pause: '<path d="M7 4h4v16H7zM13 4h4v16h-4z"/>', stop: '<rect x="6" y="6" width="12" height="12" rx="2"/>',
  replay: '<path d="M4 4v6h6"/><path d="M4.5 15a8 8 0 1 0 1.8-8.3L4 10"/>',
  check: '<path d="M4 12l5 5L20 6"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', flag: '<path d="M5 21V4h11l-2 4 2 4H5"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  arrowL: '<path d="M15 18l-6-6 6-6"/>', arrowR: '<path d="M9 18l6-6-6-6"/>', bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>',
  heart: '<path d="M12 20s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z"/>', scroll: '<path d="M7 3h11a2 2 0 0 1 2 2v2h-4"/><path d="M16 7v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-2h10"/><path d="M7 3a2 2 0 0 0-2 2v12M9 8h4M9 12h4"/>',
  seal: '<circle cx="12" cy="10" r="6"/><path d="M9 15l-2 6 5-3 5 3-2-6"/><path d="M10 10l1.5 1.5L14 9"/>', book: '<path d="M3 5c3-1 6-1 9 1 3-2 6-2 9-1v14c-3-1-6-1-9 1-3-2-6-2-9-1z"/><path d="M12 6v14"/>',
  dove: '<path d="M3 13c4 0 6-2 7-6 1 3 3 5 7 5l4-2-1 4c-1 3-4 5-8 5H5z"/><circle cx="16" cy="9" r=".8"/>', mosque: '<path d="M4 21V12h16v9M2 21h20"/><path d="M7 12a5 5 0 0 1 10 0"/><path d="M12 4v3M10 21v-4a2 2 0 0 1 4 0v4"/>',
  quote: '<path d="M7 7h4v5c0 3-2 5-4 5M14 7h4v5c0 3-2 5-4 5"/>', tree: '<circle cx="12" cy="5" r="2"/><circle cx="6" cy="17" r="2"/><circle cx="18" cy="17" r="2"/><path d="M12 7v4M6 15v-2h12v2M12 11v2"/>',
  crown: '<path d="M3 8l4 4 5-7 5 7 4-4-2 11H5z"/>', star: '<path d="M12 3l2.6 5.6 6 .7-4.5 4 1.3 6L12 16.3 6.6 19.3l1.3-6-4.5-4 6-.7z"/>',
  seed: '<path d="M12 21V11"/><path d="M12 11C12 6 8 4 4 4c0 5 3 7 8 7zM12 13c0-4 3-6 8-6 0 4-3 6-8 6z"/>', horse: '<path d="M6 20l2-7-3-2 3-6 4 2 6-1 1 4-4 3 1 7"/><circle cx="16" cy="8" r=".8"/>',
  gem: '<path d="M6 3h12l3 6-9 12L3 9z"/><path d="M3 9h18M9 3l3 6 3-6M12 9v12"/>', shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>', sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>', lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H4a3 3 0 0 0 4 4M16 6h4a3 3 0 0 1-4 4M12 13v4M8 21h8M9 17h6"/>', target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/>', reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'
};
const I = (n, c = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="${c}">${P[n] || P.info}</svg>`;

/* girih star pattern (original 8-point star tile) */
const girih = `<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'><g fill='none' stroke='#F5B81C' stroke-width='1.4'><path d='M60 18l12 30 30 12-30 12-12 30-12-30-30-12 30-12z'/><path d='M60 30l21 9 9 21-9 21-21 9-21-9-9-21 9-21z'/><path d='M0 0l18 18M120 0l-18 18M0 120l18-18M120 120l-18-18'/><circle cx='60' cy='60' r='7'/></g></svg>`;
document.documentElement.style.setProperty('--girih', `url("data:image/svg+xml,${encodeURIComponent(girih)}")`);

/* ======================= i18n (interface only; content stays in source Arabic) ======================= */
const DICT = {
  appName: ['مراجعة التربية الدينية', 'Religious Education Review'], appSub: ['الصف الثاني الإعدادي · الوحدة الثانية', 'Grade 8 · Unit 2'],
  home: ['الرئيسية', 'Home'], lessons: ['الدروس', 'Lessons'], bank: ['بنك الأسئلة', 'Question bank'], exam: ['اختبار مخصص', 'Custom exam'], progress: ['تقدمي', 'My progress'], admin: ['الإدارة', 'Admin'],
  hello: ['أهلًا', 'Welcome'],
  overall: ['إتقانك للوحدة', 'Unit mastery'], startLesson: ['ابدأ الدرس', 'Start lesson'], continue: ['تابع', 'Continue'], whatNext: ['ماذا أذاكر الآن؟', 'What should I study next?'],
  plan: ['خطة مذاكرة مقترحة', 'Suggested study plan'], selfcheck: ['اختبر نفسك قبل الامتحان', 'Self-check before the exam'], tips: ['نصائح للامتحان', 'Exam tips'],
  infographic: ['الإنفوجرافيك التفاعلي', 'Interactive infographic'], practice: ['تدرّب على الأسئلة', 'Practice questions'], objectives: ['أهداف الدرس', 'Learning objectives'], memorize: ['احفظ', 'Memorize'],
  readLesson: ['استمع للدرس', 'Listen to lesson'], tapHint: ['اضغط على أي مفهوم يحمل «المزيد» لتظهر تفاصيله من المصدر.', 'Tap any concept marked “more” to reveal details from the source.'],
  check: ['تحقق', 'Check'], retry: ['أعد المحاولة', 'Retry'], correct: ['إجابة صحيحة', 'Correct'], wrong: ['إجابة غير صحيحة', 'Incorrect'], partial: ['إجابة جزئية', 'Partly correct'],
  modelAns: ['نموذج الإجابة', 'Model answer'], source: ['المصدر', 'Source'], why: ['التوضيح', 'Explanation'], trueL: ['صح', 'True'], falseL: ['خطأ', 'False'],
  all: ['الكل', 'All'], wrongOnly: ['أخطائي فقط', 'My mistakes'], unanswered: ['لم أجب بعد', 'Not answered'], easy: ['سهل', 'Easy'], medium: ['متوسط', 'Medium'], hard: ['صعب', 'Hard'],
  tf: ['صح أم خطأ', 'True / False'], mcq: ['اختيار من متعدد', 'Multiple choice'], fill: ['أكمل', 'Fill in the blank'], match: ['صِل', 'Matching'], order: ['رتّب', 'Ordering'], short: ['أجب / علّل', 'Short answer'],
  next: ['التالي', 'Next'], prev: ['السابق', 'Previous'], submit: ['سلّم الاختبار', 'Submit exam'], flag: ['علّم للمراجعة', 'Flag'],
  build: ['أنشئ الاختبار', 'Generate exam'], questions: ['سؤال', 'questions'], score: ['الدرجة', 'Score'], review: ['راجع إجاباتك', 'Review answers'],
  save: ['حفظ', 'Save'], cancel: ['إلغاء', 'Cancel'], close: ['إغلاق', 'Close'], name: ['الاسم', 'Name'], cls: ['الفصل', 'Class'],
  cloud: ['محفوظ في حسابك', 'Saved to your account'], local: ['محفوظ على هذا الجهاز', 'Saved on this device'], saving: ['جارٍ الحفظ…', 'Saving…'], syncErr: ['تعذّر الحفظ السحابي', 'Cloud save failed'],
  typeHere: ['اكتب إجابتك هنا…', 'Type your answer…'], tapOrder: ['اضغط العناصر بالترتيب الصحيح', 'Tap the items in the right order'], clear: ['مسح', 'Clear'],
  footer: ['منصة مراجعة تفاعلية مبنية حصريًا على ملفي مراجعة الوحدة الثانية — International Education Egypt', 'Interactive review platform built only from the two Unit 2 review files — International Education Egypt']
};
let LANG = 'ar';
const T = (k) => (DICT[k] || [k, k])[LANG === 'ar' ? 0 : 1];

/* ======================= store ======================= */
const LS_PREFIX = 'iee-rel8-u2:';
const ls = {
  get(k) { try { return JSON.parse(localStorage.getItem(LS_PREFIX + k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(LS_PREFIX + k, JSON.stringify(v)); return true; } catch { return false; } }
};
const fresh = () => ({ v: 1, name: '', cls: '', lessons: {}, q: {}, exams: [], days: {}, plan: {}, checks: {}, updated: 0 });
let S = fresh();
let ME = { uid: null, db: null, user: null, owner: false, cloud: false, profileName: '' };
let REVIEW = { q: {}, notes: {}, lessons: {} };
let syncState = 'local';

function setSync(st) {
  syncState = st;
  const el = $('#sync'); if (!el) return;
  el.className = 'chip sync ' + (st === 'cloud' ? 'cloud' : st === 'saving' ? 'saving' : st === 'err' ? 'err' : '');
  const label = st === 'cloud' ? T('cloud') : st === 'saving' ? T('saving') : st === 'err' ? T('syncErr') : T('local');
  el.querySelector('b').textContent = label; el.title = label;
}
let saveTimer = null, writing = false, pendingWrite = false;
function save() {
  S.updated = Date.now();
  ls.set('state:' + (ME.uid || 'local'), S);
  if (!ME.db || !ME.uid || !ME.cloud) return;
  clearTimeout(saveTimer); setSync('saving');
  saveTimer = setTimeout(pushCloud, 1500);
}
async function pushCloud() {
  if (writing) { pendingWrite = true; return; }
  writing = true;
  try {
    await ME.db.collection('data/users/' + ME.uid).doc('progress').set(JSON.parse(JSON.stringify(S)));
    await ME.db.doc('students/' + ME.uid).set(summaryDoc());
    setSync('cloud');
  } catch (e) {
    if (e && e.code === 'invalid_argument') ME.cloud = false;
    setSync(ME.cloud ? 'err' : 'local');
  }
  writing = false;
  if (pendingWrite) { pendingWrite = false; pushCloud(); }
}
function summaryDoc() {
  const lessons = {};
  LESSONS.forEach(L => { const p = lessonProgress(L.id); lessons[L.id] = { pct: p.pct, acc: p.acc, answered: p.answered, total: p.total, seen: p.seenFrac }; });
  return { label: (S.name || '').slice(0, 60), cls: (S.cls || '').slice(0, 30), updated: Date.now(), lessons,
    exams: S.exams.slice(0, 12).map(e => ({ at: e.at, pct: e.pct, n: e.n, mode: e.mode, lessons: e.lessons })),
    answered: Object.keys(S.q).length, attempts: Object.values(S.q).reduce((a, x) => a + x.n, 0) };
}

/* ======================= question access ======================= */
const LMAP = Object.fromEntries(LESSONS.map(L => [L.id, L]));
const QMAP = Object.fromEntries(QUESTIONS.map(q => [q.id, q]));
const qStatus = (q) => REVIEW.q[q.id] || q.status || 'approved';
const liveQs = (lid) => QUESTIONS.filter(q => (!lid || q.l === lid) && qStatus(q) !== 'rejected');
const topicName = (lid, k) => (LMAP[lid].topics.find(t => t[0] === k) || [k, k])[1];
const dName = (d) => [T('easy'), T('medium'), T('hard')][d - 1];

function lessonProgress(lid) {
  const L = LMAP[lid], st = S.lessons[lid] || {};
  const seen = (st.seen || []).length, secs = L.sections.length;
  const seenFrac = secs ? clamp(seen / secs, 0, 1) : 0;
  const qs = liveQs(lid); let answered = 0, sc = 0;
  qs.forEach(q => { const r = S.q[q.id]; if (r) { answered++; sc += r.s; } });
  const ansFrac = qs.length ? answered / qs.length : 0;
  const pctV = Math.round(30 * seenFrac + 70 * ansFrac);
  return { pct: pctV, seenFrac: Math.round(seenFrac * 100), answered, total: qs.length, acc: answered ? Math.round(sc / answered * 100) : null, done: seenFrac >= 0.8 && ansFrac >= 0.8 };
}
function record(q, res) {
  const r = S.q[q.id] || { n: 0, c: 0, s: 0, last: false, t: 0 };
  r.n++; if (res.correct) r.c++; r.s = Math.round(res.score * 100) / 100; r.last = res.correct; r.t = Date.now();
  S.q[q.id] = r;
  const d = today(); const day = S.days[d] || { n: 0, s: 0 }; day.n++; day.s += res.score; S.days[d] = day;
  save();
}

/* ======================= grading ======================= */
function matchesAlt(input, alts) {
  const a = norm(input); if (!a) return false;
  return alts.some(x => { const b = norm(x); return a === b || stripAl(a) === stripAl(b); });
}
function grade(inst, resp) {
  const q = inst.q;
  if (resp == null) return { score: 0, correct: false, empty: true };
  switch (q.t) {
    case 'tf': return { score: resp === q.a ? 1 : 0, correct: resp === q.a };
    case 'mcq': return { score: resp === q.a ? 1 : 0, correct: resp === q.a };
    case 'fill': {
      const per = q.a.map((alts, i) => matchesAlt((resp || [])[i], alts));
      const s = per.filter(Boolean).length / q.a.length; return { score: s, correct: s === 1, per };
    }
    case 'match': {
      const per = q.a.map((ri, i) => (resp || [])[i] === ri);
      const s = per.filter(Boolean).length / q.a.length; return { score: s, correct: s === 1, per };
    }
    case 'order': {
      const arr = resp || []; const per = q.items.map((_, i) => arr[i] === i);
      const s = arr.length === q.items.length ? per.filter(Boolean).length / q.items.length : per.filter(Boolean).length / q.items.length;
      return { score: s, correct: s === 1, per };
    }
    case 'short': {
      const txt = norm(resp); if (!txt) return { score: 0, correct: false, empty: true, hits: [] };
      const hits = q.kw.map(g => g.some(k => txt.includes(norm(k))));
      const h = hits.filter(Boolean).length; const s = clamp(h / q.min, 0, 1);
      return { score: s, correct: h >= q.min, hits };
    }
  }
  return { score: 0, correct: false };
}
function hasAnswer(q, resp) {
  if (resp == null) return false;
  if (q.t === 'fill') return (resp || []).some(x => String(x || '').trim());
  if (q.t === 'match') return (resp || []).some(x => x != null);
  if (q.t === 'order') return (resp || []).length > 0;
  if (q.t === 'short') return String(resp).trim().length > 0;
  return true;
}

/* ======================= question rendering ======================= */
function mkInst(q, shuffleIt) {
  const inst = { q, key: q.id };
  if (q.t === 'mcq') inst.opt = shuffleIt && !/(كل|جميع) ما سبق/.test(q.opts.join('|')) ? shuffle(q.opts.map((_, i) => i)) : q.opts.map((_, i) => i);
  if (q.t === 'match') inst.right = shuffleIt ? shuffle(q.right.map((_, i) => i)) : q.right.map((_, i) => i);
  if (q.t === 'order') { let o = shuffle(q.items.map((_, i) => i)); if (o.every((v, i) => v === i) && o.length > 1) o = o.reverse(); inst.pool = o; }
  return inst;
}
const LET = () => LANG === 'ar' ? AR_LET : EN_LET;
function qHTML(inst, n, resp, opts = {}) {
  const q = inst.q, L = LMAP[q.l], locked = !!opts.locked;
  const res = opts.result;
  let body = '';
  if (q.t === 'tf') {
    body = `<div class="tfrow" role="radiogroup">${[true, false].map(v => {
      let c = resp === v ? 'sel' : ''; if (res) { if (v === q.a) c = 'right'; else if (resp === v) c = 'wrong'; }
      return `<button class="opt ${c}" data-act="tf" data-v="${v}" ${locked ? 'disabled' : ''} role="radio" aria-checked="${resp === v}">${I(v ? 'check' : 'x')} ${v ? T('trueL') : T('falseL')}</button>`;
    }).join('')}</div>`;
  } else if (q.t === 'mcq') {
    body = `<div class="opts" role="radiogroup">${inst.opt.map((oi, i) => {
      let c = resp === oi ? 'sel' : ''; if (res) { if (oi === q.a) c = 'right'; else if (resp === oi) c = 'wrong'; }
      return `<button class="opt ${c}" data-act="mcq" data-v="${oi}" data-seg="opt" ${locked ? 'disabled' : ''} role="radio" aria-checked="${resp === oi}"><span class="k">${LET()[i]}</span><span class="ot" lang="ar" dir="rtl">${esc(q.opts[oi])}</span></button>`;
    }).join('')}</div>`;
  } else if (q.t === 'fill') {
    const parts = q.q.split('___'); let h = '';
    parts.forEach((p, i) => {
      h += esc(p);
      if (i < parts.length - 1) {
        const v = (resp || [])[i] || ''; let c = ''; if (res && res.per) c = res.per[i] ? 'right' : 'wrong';
        h += `<input type="text" data-act="fill" data-i="${i}" value="${esc(v)}" ${locked ? 'disabled' : ''} class="${c}" aria-label="blank ${i + 1}" autocomplete="off">`;
      }
    });
    body = `<p class="fillq" lang="ar" dir="rtl" data-seg="stem">${h}</p>`;
  } else if (q.t === 'match') {
    const rl = inst.right;
    body = `<div class="mt"><div>${q.left.map((lt, i) => {
      const cur = (resp || [])[i];
      return `<div class="mrow"><b data-seg="left">${i + 1}) ${esc(lt)}</b><div class="lets">${rl.map((ri, j) => {
        let c = cur === ri ? 'sel' : ''; if (res) c = ri === q.a[i] ? 'right' : cur === ri ? 'wrong' : '';
        return `<button data-act="match" data-i="${i}" data-v="${ri}" class="${c}" ${locked ? 'disabled' : ''} aria-label="${esc(lt)} → ${LET()[j]}">${LET()[j]}</button>`;
      }).join('')}</div></div>`;
    }).join('')}</div><div class="mkey">${rl.map((ri, j) => `<p data-seg="right"><b>${LET()[j]}</b><span>${esc(q.right[ri])}</span></p>`).join('')}</div></div>`;
  } else if (q.t === 'order') {
    const chosen = resp || []; const qv = q.l === 'L4' && q.id === '4-o1' ? 'qv' : '';
    const picked = chosen.map((ii, pos) => { let c = ''; if (res && res.per) c = res.per[pos] ? 'right' : 'wrong'; return `<button class="oi ${qv} ${c}" data-act="unorder" data-v="${ii}" ${locked ? 'disabled' : ''}><span class="k">${pos + 1}</span><span>${esc(q.items[ii])}</span></button>`; }).join('');
    const left = inst.pool.filter(ii => !chosen.includes(ii)).map(ii => `<button class="oi ${qv}" data-act="order" data-v="${ii}" data-seg="item" ${locked ? 'disabled' : ''}><span class="k">+</span><span>${esc(q.items[ii])}</span></button>`).join('');
    body = `<div class="ordbox" data-empty="${esc(T('tapOrder'))}">${picked}</div><div class="ord">${left}</div>`;
  } else if (q.t === 'short') {
    body = `<textarea class="sa" data-act="short" placeholder="${esc(T('typeHere'))}" ${locked ? 'disabled' : ''} lang="ar" dir="rtl">${esc(resp || '')}</textarea>`;
  }
  const stem = q.t === 'fill' ? `<p class="stem sr">${esc(q.q.replace(/___/g, '…'))}</p>` : `<p class="stem" data-seg="stem" lang="ar" dir="rtl">${esc(q.q)}</p>`;
  const cls = res ? (res.correct ? 'ok' : 'no') : '';
  return `<article dir="rtl" lang="ar" class="qcard hue-${L.hue} ${cls}" data-key="${esc(inst.key)}" id="q-${esc(inst.key)}">
    <div class="qhead"><span class="qn">${n}</span><span class="tag">${T(q.t)}</span><span class="tag d${q.d}">${dName(q.d)}</span>${opts.showLesson ? `<span class="tag">${esc(L.short)}</span>` : ''}<span class="tag" title="${esc(srcLabel(q.src))}">${esc(q.src.split(' · ')[0].replace(/^R /, 'ملف ').replace(/^S /, 'شيت '))}</span><span class="grow"></span>${opts.flagBtn ? `<button class="rd ${opts.flagged ? 'on' : ''}" data-act="flagq" aria-label="${esc(T('flag'))}" title="${esc(T('flag'))}">${I('flag')}</button>` : ''}<button class="rd" data-act="readq" aria-label="Read aloud" title="Read aloud">${I('speaker')}</button></div>
    ${stem}${body}
    ${opts.actions || ''}
    ${res ? fbHTML(q, res, resp) : '<div class="fb"></div>'}
  </article>`;
}
function fbHTML(q, res, resp) {
  const kind = res.correct ? 'ok' : (res.score > 0 ? 'part' : 'no');
  const title = res.correct ? T('correct') : res.score > 0 ? T('partial') : T('wrong');
  let correctAns = '';
  if (q.t === 'tf') correctAns = q.a ? T('trueL') : T('falseL');
  if (q.t === 'mcq') correctAns = q.opts[q.a];
  if (q.t === 'fill') correctAns = q.a.map(a => a[0]).join(' ، ');
  if (q.t === 'match') correctAns = q.left.map((l, i) => `${l} ← ${q.right[q.a[i]]}`).join(' | ');
  if (q.t === 'order') correctAns = q.items.join(' ← ');
  let extra = '';
  if (q.t === 'short') {
    extra = `<div class="model"><b>${T('modelAns')}:</b> <span lang="ar">${esc(q.model)}</span></div>`;
    if (res.hits) extra += `<div class="kwl">${q.kw.map((g, i) => `<span class="${res.hits[i] ? 'y' : 'n'}">${res.hits[i] ? '✓' : '✗'} ${esc(g[0])}</span>`).join('')}</div>`;
  }
  return `<div class="fb show ${kind}" role="status"><h4>${I(res.correct ? 'check' : kind === 'part' ? 'info' : 'x')} ${title}${res.score > 0 && !res.correct ? ` (${Math.round(res.score * 100)}%)` : ''}</h4>
    ${correctAns && !res.correct ? `<div><b>${LANG === 'ar' ? 'الإجابة الصحيحة' : 'Correct answer'}:</b> <span lang="ar">${esc(correctAns)}</span></div>` : ''}
    ${q.ex ? `<div><b>${T('why')}:</b> <span lang="ar">${esc(q.ex)}</span></div>` : ''}${extra}
    <div class="src">${T('source')}: ${esc(srcLabel(q.src))}</div></div>`;
}
const srcLabel = (s) => s.replace(/\bR ص/g, 'ملف المراجعة ص').replace(/\bS ص/g, 'شيت المراجعة ص').replace(/نموذج ص/g, 'نموذج الإجابة ص');

/* shared response handling via delegation */
function handleQEvent(e, ctx) {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const card = b.closest('.qcard'); if (!card) return;
  const key = card.dataset.key, inst = ctx.inst(key); if (!inst) return;
  const act = b.dataset.act; const q = inst.q;
  if (act === 'readq') { readQuestion(card, inst); return; }
  if (act === 'flagq') { ctx.flag && ctx.flag(key); return; }
  if (ctx.locked(key)) return;
  let r = ctx.get(key);
  if (act === 'tf') r = b.dataset.v === 'true';
  else if (act === 'mcq') r = +b.dataset.v;
  else if (act === 'match') { r = (r || q.left.map(() => null)).slice(); r[+b.dataset.i] = +b.dataset.v; }
  else if (act === 'order') { r = (r || []).concat(+b.dataset.v); }
  else if (act === 'unorder') { r = (r || []).filter(x => x !== +b.dataset.v); }
  else return;
  ctx.set(key, r); ctx.rerender(key);
}
function handleQInput(e, ctx) {
  const el = e.target; const card = el.closest('.qcard'); if (!card) return;
  const key = card.dataset.key, inst = ctx.inst(key); if (!inst || ctx.locked(key)) return;
  if (el.dataset.act === 'fill') { const r = (ctx.get(key) || inst.q.a.map(() => '')).slice(); r[+el.dataset.i] = el.value; ctx.set(key, r, true); }
  if (el.dataset.act === 'short') ctx.set(key, el.value, true);
}

/* ======================= read aloud ======================= */
const Reader = {
  segs: [], i: 0, state: 'idle', rate: 1, ct: null, voices: [], engine: null, gen: 0,
  init() {
    const load = () => { try { this.voices = speechSynthesis.getVoices(); } catch { this.voices = []; } };
    if ('speechSynthesis' in window) { load(); speechSynthesis.onvoiceschanged = load; }
    window.claude?.use?.('tts').then(t => {
      this.ct = t || null;
      if (t) { t.onState(({ state }) => { if (this.engine !== 'claude') return; if (state === 'idle' && this.state !== 'paused') this.finish(); }); t.onLine(({ id }) => { if (this.engine === 'claude' && id != null) this.mark(+id); }); }
    }).catch(() => {});
    $('#rdPlay').onclick = () => this.state === 'paused' ? this.resume() : this.pause();
    $('#rdStop').onclick = () => this.stop();
    $('#rdReplay').onclick = () => this.start(0);
    $('#rdRate').onchange = (e) => { this.rate = +e.target.value; ls.set('rate', this.rate); if (this.engine === 'claude' && this.ct) { try { this.ct.setRate(clamp(this.rate, 0.7, 1.5)); } catch {} } else if (this.state === 'speaking') this.start(this.i); };
    const r = ls.get('rate'); if (r) { this.rate = r; $('#rdRate').value = String(r); }
    $('#rdReplay').innerHTML = I('replay'); $('#rdStop').innerHTML = I('stop');
  },
  prep(t) {
    return String(t).replace(/ﷺ/g, ' صلى الله عليه وسلم ').replace(/(\d)\s*هـ/g, '$1 هجرية').replace(/___/g, ' ... ').replace(/[﴿﴾«»✔✘]/g, ' ').replace(/←/g, '، ').replace(/\s+/g, ' ').trim();
  },
  voiceFor(lang) {
    const v = this.voices.filter(v => v.lang && v.lang.toLowerCase().startsWith(lang));
    if (lang === 'ar') return v.find(x => /SA|XA|AE|QA|KW/i.test(x.lang)) || v.find(x => !/EG/i.test(x.lang)) || v[0] || null;
    return v.find(x => /US|GB/i.test(x.lang)) || v[0] || null;
  },
  read(segs, label) {
    segs = segs.filter(s => s.text && s.text.trim());
    if (!segs.length) return;
    this.stop(true);
    this.segs = segs.map(s => ({ ...s, lang: s.lang || (isArabic(s.text) ? 'ar' : 'en') }));
    const lang = this.segs[0].lang;
    const pref = ls.get('engine') || 'auto';
    const bv = 'speechSynthesis' in window ? this.voiceFor(lang) : null;
    if (pref === 'device' && 'speechSynthesis' in window) this.engine = 'device';
    else if (pref === 'claude' && this.ct) this.engine = 'claude';
    else this.engine = bv ? 'device' : this.ct ? 'claude' : ('speechSynthesis' in window ? 'device' : null);
    if (!this.engine) { toast(LANG === 'ar' ? 'القراءة الصوتية غير متاحة على هذا المتصفح' : 'Read aloud is not available in this browser'); return; }
    $('#rdTxt').textContent = label || this.segs[0].text.slice(0, 90);
    $('#reader').classList.add('show');
    this.start(0);
  },
  start(i) {
    const g = ++this.gen; this.clearMarks(); this.i = i; this.state = 'speaking'; this.btn();
    if (this.engine === 'device') {
      try { speechSynthesis.cancel(); } catch {}
      const speakOne = (k) => {
        if (g !== this.gen) return;
        if (k >= this.segs.length) { this.finish(); return; }
        this.i = k; this.mark(k);
        const s = this.segs[k]; const u = new SpeechSynthesisUtterance(this.prep(s.text));
        const v = this.voiceFor(s.lang); if (v) u.voice = v; u.lang = v ? v.lang : (s.lang === 'ar' ? 'ar-SA' : 'en-US'); u.rate = this.rate;
        const same = this.prep(s.text) === (s.el ? s.el.textContent.replace(/\s+/g, ' ').trim() : '');
        u.onboundary = (ev) => { if (same && ev.name === 'word') this.word(s.el, ev.charIndex, ev.charLength); };
        u.onend = () => { if (g === this.gen && this.state === 'speaking') speakOne(k + 1); };
        u.onerror = (ev) => { if (g === this.gen && ev.error !== 'interrupted' && ev.error !== 'canceled') speakOne(k + 1); };
        speechSynthesis.speak(u);
      };
      speakOne(i);
    } else {
      try { this.ct.setRate?.(clamp(this.rate, 0.7, 1.5)); } catch {}
      const lines = this.segs.slice(i).map((s, j) => ({ text: this.prep(s.text).slice(0, 1900), id: String(i + j), language: s.lang === 'ar' ? 'ar' : 'en', rate: clamp(this.rate, 0.7, 1.5) }));
      this.mark(i);
      this.ct.speak(lines).catch(err => { if (g === this.gen && err && err.code !== 'viewer_stopped') { if (err.code === 'not_granted') { this.ct = null; } if ('speechSynthesis' in window && err.code !== 'viewer_stopped') { this.engine = 'device'; this.start(this.i); } else this.finish(); } });
    }
  },
  pause() {
    if (this.state !== 'speaking') return; this.state = 'paused'; this.btn();
    if (this.engine === 'device') { this.gen++; try { speechSynthesis.cancel(); } catch {} }
    else { try { this.ct.pause(); } catch {} }
  },
  resume() {
    if (this.state !== 'paused') return;
    if (this.engine === 'claude') { try { this.ct.resume(); this.state = 'speaking'; this.btn(); return; } catch {} }
    this.start(this.i);
  },
  stop(silent) {
    this.gen++; this.state = 'idle';
    try { speechSynthesis.cancel(); } catch {}
    try { this.ct && this.ct.stop(); } catch {}
    this.clearMarks(); if (!silent) $('#reader').classList.remove('show');
    $$('.rd.on').forEach(b => b.classList.remove('on'));
  },
  finish() { this.state = 'idle'; this.clearMarks(); this.btn(); setTimeout(() => { if (this.state === 'idle') { $('#reader').classList.remove('show'); $$('.rd.on').forEach(b => b.classList.remove('on')); } }, 1500); },
  mark(k) { this.clearMarks(); const s = this.segs[k]; if (s && s.el) { s.el.classList.add('reading'); if (s.el.getBoundingClientRect().top > innerHeight - 120 || s.el.getBoundingClientRect().top < 70) s.el.scrollIntoView({ block: 'center', behavior: 'smooth' }); } },
  clearMarks() { $$('.reading').forEach(e => e.classList.remove('reading')); try { CSS.highlights && CSS.highlights.delete('rw'); } catch {} },
  word(el, idx, len) {
    if (!el || !window.CSS || !CSS.highlights || typeof Highlight === 'undefined') return;
    try {
      const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let n, acc = 0, prevSpace = true; const map = [];
      // build normalized-whitespace index map
      while ((n = w.nextNode())) { for (let i = 0; i < n.data.length; i++) { const ch = n.data[i]; const sp = /\s/.test(ch); if (sp && prevSpace) continue; map.push([n, i]); prevSpace = sp; acc++; } }
      const lead = 0; const a = map[idx + lead], b = map[Math.min(idx + lead + (len || 1) - 1, map.length - 1)]; if (!a || !b) return;
      const r = new Range(); r.setStart(a[0], a[1]); r.setEnd(b[0], b[1] + 1); CSS.highlights.set('rw', new Highlight(r));
    } catch {}
  },
  btn() { $('#rdPlay').innerHTML = I(this.state === 'paused' ? 'play' : 'pause'); $('#rdPlay').setAttribute('aria-label', this.state === 'paused' ? 'resume' : 'pause'); }
};
function readQuestion(card, inst) {
  const q = inst.q, segs = [];
  $$('[data-seg]', card).forEach(el => {
    let t = el.textContent.trim();
    if (el.dataset.seg === 'opt') { const k = el.querySelector('.k'); t = (k ? k.textContent + '. ' : '') + el.querySelector('.ot').textContent; }
    if (el.dataset.seg === 'item') t = el.textContent.replace(/^\s*\+/, '').trim();
    if (el.dataset.seg === 'stem' && q.t === 'fill') t = q.q.replace(/___/g, ' ... ');
    segs.push({ text: t, el });
  });
  if (q.t === 'tf') segs.push({ text: 'صح أم خطأ؟', el: null });
  card.querySelector('[data-act=readq]').classList.add('on');
  Reader.read(segs, q.q.replace(/___/g, '…'));
}

/* ======================= UI helpers ======================= */
let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2600); }
function modal(html, onBind) {
  const m = $('#modal'); m.innerHTML = html; $('#scrim').classList.add('show');
  const f = m.querySelector('input,button,select,textarea'); f && setTimeout(() => f.focus(), 50);
  onBind && onBind(m);
}
function closeModal() { $('#scrim').classList.remove('show'); }
$('#scrim').addEventListener('click', e => { if (e.target.id === 'scrim') closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); } });
function confirmBox(title, text, yes, cb) {
  modal(`<h2>${esc(title)}</h2><p>${esc(text)}</p><div class="row" style="justify-content:flex-end;margin-top:16px"><button class="btn ghost" data-x>${T('cancel')}</button><button class="btn pri" data-y>${esc(yes)}</button></div>`, m => {
    m.querySelector('[data-x]').onclick = closeModal; m.querySelector('[data-y]').onclick = () => { closeModal(); cb(); };
  });
}
function profileModal(first) {
  modal(`<div class="row" style="gap:12px;margin-bottom:6px"><img src="logo.png" alt="International Education Egypt" width="64" height="64"><h2>${first ? (LANG === 'ar' ? 'مرحبًا بك في منصة المراجعة' : 'Welcome to the review platform') : (LANG === 'ar' ? 'ملفي' : 'My profile')}</h2></div>
    <p class="lead" style="font-size:15px">${LANG === 'ar' ? (ME.uid ? 'تقدّمك يُحفظ تلقائيًا في حسابك.' : 'تقدّمك يُحفظ تلقائيًا على هذا الجهاز.') : (ME.uid ? 'Your progress saves to your account automatically.' : 'Your progress saves on this device automatically.')}</p>
    <form id="pf"><div class="field"><label for="pfn">${T('name')}</label><input id="pfn" maxlength="60" value="${esc(S.name || ME.profileName || '')}" required autocomplete="name"></div>
    <div class="field"><label for="pfc">${T('cls')}</label><input id="pfc" maxlength="30" value="${esc(S.cls || '')}" placeholder="${LANG === 'ar' ? 'مثال: 2/3' : 'e.g. 2/3'}"></div>
    <div class="field"><label for="pfe">${LANG === 'ar' ? 'محرك القراءة الصوتية' : 'Read-aloud voice'}</label><select id="pfe"><option value="auto">${LANG === 'ar' ? 'تلقائي (يفضّل صوت الجهاز العربي)' : 'Automatic'}</option><option value="device">${LANG === 'ar' ? 'صوت الجهاز' : 'Device voice'}</option><option value="claude">${LANG === 'ar' ? 'صوت Claude' : 'Claude voice'}</option></select></div>
    <div class="row" style="justify-content:flex-end;margin-top:12px">${first ? '' : `<button type="button" class="btn ghost" data-x>${T('cancel')}</button>`}<button class="btn pri">${T('save')}</button></div></form>`, m => {
    m.querySelector('#pfe').value = ls.get('engine') || 'auto';
    const x = m.querySelector('[data-x]'); x && (x.onclick = closeModal);
    m.querySelector('#pf').onsubmit = (e) => { e.preventDefault(); const n = m.querySelector('#pfn').value.trim(); if (!n) { m.querySelector('#pfn').focus(); return; } S.name = n; S.cls = m.querySelector('#pfc').value.trim(); ls.set('engine', m.querySelector('#pfe').value); save(); closeModal(); paintMe(); route(); };
  });
}
function paintMe() { $('#me').textContent = (S.name || '؟').trim().charAt(0) || '؟'; $('#me').title = S.name || ''; }

/* ======================= nav ======================= */
const NAV = [['home', 'home', 'home'], ['lessons', 'layers', 'lessons'], ['bank', 'bank', 'practice'], ['exam', 'exam', 'exam'], ['progress', 'chart', 'progress'], ['admin', 'gear', 'admin']];
function paintNav(cur) {
  const showAdmin = ME.owner || (!ME.user && cur === 'admin');
  const items = NAV.filter(n => n[0] !== 'admin' || showAdmin);
  $('#nav').innerHTML = items.map(([k, ic, h]) => `<a href="#${h}" class="${cur === k ? 'on' : ''}" ${cur === k ? 'aria-current="page"' : ''}>${I(ic)}<span>${T(k)}</span></a>`).join('');
  $('#tabbar').innerHTML = items.filter(n => n[0] !== 'admin').map(([k, ic, h]) => `<a href="#${h}" class="${cur === k ? 'on' : ''}">${I(ic)}<span>${T(k)}</span></a>`).join('');
  $('#footTxt').textContent = T('footer');
  $('[data-t=appName]').textContent = T('appName'); $('[data-t=appSub]').textContent = T('appSub');
  setSync(syncState);
}

/* ======================= illustrations ======================= */
function pic(kind, hue) {
  const base = `<ellipse cx="160" cy="196" rx="130" ry="10" fill="rgba(0,0,0,.18)"/>`;
  const G = '#F5B81C', W = '#F6F1E4';
  const pics = {
    city: `${base}<g><rect x="52" y="120" width="54" height="74" rx="4" fill="${hue}"/><rect x="214" y="110" width="58" height="84" rx="4" fill="${hue}" opacity=".85"/><rect x="104" y="98" width="112" height="96" rx="6" fill="${W}"/><path d="M120 98a40 40 0 0 1 80 0z" fill="${G}"/><rect x="157" y="40" width="6" height="22" fill="${G}"/><circle cx="160" cy="38" r="5" fill="${G}"/><rect x="226" y="58" width="16" height="136" rx="3" fill="${W}"/><path d="M226 58l8-14 8 14z" fill="${G}"/><rect x="226" y="86" width="16" height="5" fill="${G}"/><path d="M146 194v-30a14 14 0 0 1 28 0v30z" fill="${hue}"/><g fill="${W}" opacity=".85"><rect x="64" y="134" width="10" height="14" rx="5"/><rect x="84" y="134" width="10" height="14" rx="5"/><rect x="230" y="126" width="10" height="14" rx="5"/><rect x="250" y="126" width="10" height="14" rx="5"/></g><path d="M28 194c0-30 6-52 14-62M42 132c-12-4-22 0-26 8M42 132c10-8 22-8 28-2M42 132c-4-10-14-14-22-12M42 132c8 2 14 10 14 18" stroke="${G}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M290 194c0-26-4-44-10-54M280 140c-10-4-20 0-24 6M280 140c8-6 20-6 26 0M280 140c-2-8-10-12-18-10" stroke="${G}" stroke-width="4" fill="none" stroke-linecap="round"/></g><g transform="translate(112 150) rotate(-6)"><rect width="96" height="44" rx="6" fill="${W}" stroke="${G}" stroke-width="3"/><path d="M14 14h68M14 24h56M14 34h40" stroke="${hue}" stroke-width="3" stroke-linecap="round"/><circle cx="82" cy="32" r="7" fill="${G}"/></g>`,
    lamp: `${base}<path d="M40 176c40-16 80-16 120 0 40-16 80-16 120 0v12c-40-14-80-14-120 2-40-16-80-16-120-2z" fill="${hue}"/><path d="M48 170c36-14 72-14 108 2V92c-36-16-72-16-108-2z" fill="${W}"/><path d="M164 172c36-16 72-16 108-2V90c-36-14-72-14-108 2z" fill="${W}"/><g stroke="${hue}" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M64 110c24-8 48-8 76 0M64 124c24-8 48-8 76 0M64 138c24-8 48-8 76 0M180 110c26-8 52-8 76 0M180 124c26-8 52-8 76 0M180 138c26-8 52-8 76 0"/></g><circle cx="160" cy="50" r="40" fill="${G}" opacity=".25"/><path d="M146 74h28l-4 12h-20z" fill="${G}"/><path d="M160 30c10 12 12 22 0 34-12-12-10-22 0-34z" fill="${G}"/><text x="160" y="160" text-anchor="middle" font-family="Reem Kufi" font-size="22" font-weight="700" fill="${hue}">2210</text>`,
    speech: `${base}<path d="M40 60h150a18 18 0 0 1 18 18v52a18 18 0 0 1-18 18H96l-30 26 6-26H40a18 18 0 0 1-18-18V78a18 18 0 0 1 18-18z" fill="${W}"/><path d="M106 116s-28-16-28-34a14 14 0 0 1 28-6 14 14 0 0 1 28 6c0 18-28 34-28 34z" fill="${hue}"/><path d="M168 96h112a16 16 0 0 1 16 16v40a16 16 0 0 1-16 16h-10l4 22-26-22h-80a16 16 0 0 1-16-16v-40a16 16 0 0 1 16-16z" fill="${hue}"/><path d="M196 132l14 14 30-30" stroke="${W}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M268 40c-14 10-18 26-10 40 14-6 20-22 10-40z" fill="${G}"/><circle cx="54" cy="36" r="6" fill="${G}"/><circle cx="74" cy="26" r="4" fill="${G}"/>`,
    rahl: `${base}<path d="M160 40l12 24 26 4-19 18 5 26-24-12-24 12 5-26-19-18 26-4z" fill="${G}"/><path d="M80 196l80-60 80 60" stroke="${hue}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M80 136l80 60 80-60" stroke="${hue}" stroke-width="12" fill="none" stroke-linecap="round" opacity=".75"/><path d="M60 124c34-16 66-14 100 6 34-20 66-22 100-6v14c-34-14-66-12-100 8-34-20-66-22-100-8z" fill="${W}"/><path d="M60 124c34-16 66-14 100 6v-10c-34-20-66-22-100-6zM260 124c-34-16-66-14-100 6v-10c34-20 66-22 100-6z" fill="${G}" opacity=".9"/>`
  };
  return `<svg viewBox="0 0 320 210" role="img" aria-hidden="true">${pics[kind] || ''}</svg>`;
}

/* ======================= views ======================= */
const view = () => $('#view');
function overall() {
  const ps = LESSONS.map(L => lessonProgress(L.id));
  return { pct: Math.round(ps.reduce((a, p) => a + p.pct, 0) / ps.length), ps };
}
function nextStep() {
  const ps = LESSONS.map(L => ({ L, p: lessonProgress(L.id) }));
  const notSeen = ps.find(x => x.p.seenFrac < 80);
  if (notSeen) return { L: notSeen.L, kind: 'lesson', text: LANG === 'ar' ? `ادرس إنفوجرافيك «${notSeen.L.title}» — شاهدت ${notSeen.p.seenFrac}% منه.` : `Study the infographic of lesson ${notSeen.L.n}.` };
  const notAns = ps.find(x => x.p.answered < x.p.total * 0.8);
  if (notAns) return { L: notAns.L, kind: 'practice', text: LANG === 'ar' ? `حل أسئلة «${notAns.L.title}» — أجبت ${notAns.p.answered} من ${notAns.p.total}.` : `Practise lesson ${notAns.L.n} questions.` };
  const weak = ps.filter(x => x.p.acc != null).sort((a, b) => a.p.acc - b.p.acc)[0];
  if (weak && weak.p.acc < 85) return { L: weak.L, kind: 'practice', text: LANG === 'ar' ? `ارفع دقتك في «${weak.L.title}» (حاليًا ${weak.p.acc}%) — جرّب «أخطائي فقط».` : `Raise your accuracy in lesson ${weak.L.n}.` };
  return { L: null, kind: 'exam', text: LANG === 'ar' ? 'أتقنت الدروس الأربعة! أنشئ اختبارًا موقوتًا شاملًا لتختبر جاهزيتك.' : 'All four lessons mastered — try a timed mixed exam.' };
}

function vHome() {
  const o = overall(); const nx = nextStep();
  view().innerHTML = `<section class="band lapis"><div class="wrap home-hero">
    <div><div class="eyebrow">${esc(COURSE.subject)} · ${esc(COURSE.grade)}</div>
      <h1>${T('hello')}${S.name ? '، ' + esc(S.name) : ''}</h1>
      <p class="lead" style="margin-top:10px">${esc(COURSE.unit.title)} — ${LANG === 'ar' ? 'أربعة دروس، إنفوجرافيك تفاعلي، و' + QUESTIONS.length + ' سؤالًا من ملفات المراجعة فقط.' : 'four lessons, interactive infographics and ' + QUESTIONS.length + ' questions taken only from the review files.'}</p>
      <div class="row" style="margin-top:18px"><a class="btn pri" href="${nx.kind === 'exam' ? '#exam' : nx.kind === 'lesson' ? '#lesson-' + nx.L.id.slice(1) : '#practice-' + nx.L.id.slice(1)}">${I('play')} ${T('continue')}</a><a class="btn ghost" href="#exam">${I('exam')} ${T('exam')}</a></div>
      <p style="margin-top:18px;color:#C9D3EE;font-size:14px">${T('overall')}: <b style="color:#fff;font-size:18px">${o.pct}%</b></p>
    </div>
    <div class="arches" aria-label="${esc(T('lessons'))}">${LESSONS.map((L, i) => `<a class="arch" href="#lesson-${i + 1}" style="--p:${o.ps[i].pct}%"><span class="fill"></span><span style="position:relative;width:34px;height:34px;color:var(--gold)">${I(['scroll','book','shield','sun'][i])}</span><span class="ring" style="--p:${o.ps[i].pct}"><span>${L.n}</span></span><b>${esc(L.short)}</b><small>${o.ps[i].pct}%${o.ps[i].done ? ' ✓' : ''}</small></a>`).join('')}</div>
  </div></section>
  <div class="wrap">
    <div class="sec-h"><div><h2>${T('whatNext')}</h2></div></div>
    <div class="card next"><div class="ico">${I('target')}</div><div><b style="font-size:17px">${esc(nx.text)}</b></div><a class="btn blue" href="${nx.kind === 'exam' ? '#exam' : nx.kind === 'lesson' ? '#lesson-' + nx.L.id.slice(1) : '#practice-' + nx.L.id.slice(1)}">${T('continue')} ${I(LANG === 'ar' ? 'arrowL' : 'arrowR')}</a></div>
    <div class="sec-h"><div><h2>${T('lessons')}</h2><p>${esc(COURSE.unit.title)}</p></div></div>
    ${lessonCards(o)}
    <div style="height:32px"></div>
  </div>`;
}
function lessonCards(o) {
  o = o || overall();
  return `<div class="grid g4">${LESSONS.map((L, i) => { const p = o.ps[i]; return `<div class="card lcard hue-${L.hue}">
    <div class="row"><span class="num">${L.n}</span><div class="grow"><h3 style="margin:0;font-size:18px">${esc(L.title)}</h3><small style="color:var(--muted)">${esc(srcLabel(L.src))}</small></div></div>
    <div class="bar" role="progressbar" aria-valuenow="${p.pct}" aria-valuemin="0" aria-valuemax="100"><i style="--w:${p.pct}%"></i></div>
    <div class="meta"><span><b>${p.pct}%</b> ${LANG === 'ar' ? 'تقدّم' : 'progress'}</span><span><b>${p.answered}/${p.total}</b> ${T('questions')}</span><span>${LANG === 'ar' ? 'الدقة' : 'accuracy'} <b>${p.acc == null ? '—' : p.acc + '%'}</b></span></div>
    <div class="row"><a class="btn sm blue grow" href="#lesson-${i + 1}">${I('layers')} ${LANG === 'ar' ? 'الإنفوجرافيك' : 'Infographic'}</a><a class="btn sm ghost grow" href="#practice-${i + 1}">${I('bank')} ${LANG === 'ar' ? 'الأسئلة' : 'Questions'}</a></div>
  </div>`; }).join('')}</div>`;
}
function vLessons() {
  view().innerHTML = `<section class="band lapis"><div class="wrap"><div class="crumbs"><a href="#home">${esc(COURSE.subject)}</a><span class="sep">›</span><span>${esc(COURSE.unit.title)}</span></div><h1>${T('lessons')}</h1><p class="lead">${esc(COURSE.grade)} — ${esc(COURSE.exam)}</p></div></section><div class="wrap" style="margin-top:24px">${lessonCards()}</div>`;
}

/* lesson infographic */
let secObserver = null;
function vLesson(n) {
  const L = LESSONS[n - 1]; if (!L) return vHome();
  const st = S.lessons[L.id] = S.lessons[L.id] || { seen: [] };
  st.opened = st.opened || Date.now(); save();
  const hidden = REVIEW.lessons[L.id] === 'hidden' && !ME.owner;
  const hue = getComputedStyle(document.documentElement).getPropertyValue('--' + L.hue).trim() || '#1F7A6C';
  const memo = (L.memorize || []).map(m => `<div class="card"><span class="lab">${esc(m.label)}</span><div class="${m.quran ? 'q' : ''}" lang="ar" data-read>${esc(m.text)}</div></div>`).join('');
  const verses = L.verses ? `<div class="quran" id="verses" lang="ar">${L.verses.map((v, i) => `<span class="v" data-read>${esc(v)}</span> <span class="ay">${'١٢٣'[i]}</span> `).join('')}<div style="position:absolute;inset-inline-end:12px;top:12px"><button class="rd" data-readblk="verses" aria-label="read verses">${I('speaker')}</button></div></div>` : '';
  const secHTML = L.sections.map((s, si) => {
    let b = '';
    if (s.lead) b += `<p style="margin:4px 0 10px;font-weight:600" data-read>${esc(s.lead)}</p>`;
    if (s.hadith) b += `<div class="hadith" data-read>${esc(s.hadith)}</div>`;
    if (s.vocab) b += `<div class="flip">${s.vocab.map(v => `<button class="fc" aria-label="${esc(v[0])}"><span class="in"><span class="f">${esc(v[0])}<small>${LANG === 'ar' ? 'اقلب البطاقة' : 'flip'}</small></span><span class="b" data-read>${esc(v[1])}</span></span></button>`).join('')}</div>`;
    if (s.grid) b += `<div class="tiles">${s.grid.map(g => `<button class="tile"><span data-read>${esc(g[0])}</span><span class="reveal" data-read>${esc(g[1])}</span></button>`).join('')}</div>`;
    if (s.chips) b += `<div class="chips">${s.chips.map((c, ci) => `<button data-chip="${si}-${ci}">${esc(c[0])}</button>`).join('')}</div><div class="chipinfo" id="ci-${si}" aria-live="polite"></div>`;
    if (s.points) b += s.points.map(p => p[1] ? `<button class="pt" aria-expanded="false"><span data-read>${esc(p[0])}</span><span class="more">${LANG === 'ar' ? 'المزيد' : 'more'}</span><span class="reveal" data-read>${esc(p[1])}</span></button>` : `<div class="pt" data-read>${esc(p[0])}</div>`).join('');
    return `<section class="panel hue-${L.hue}" data-sec="${si}" id="sec-${si}"><div class="panel-h"><span class="ic">${I(s.icon)}</span><div class="grow"><small>${esc(s.tag || '')}</small><h3 data-read>${esc(s.title)}</h3></div><button class="rd" data-readblk="sec-${si}" aria-label="read section">${I('speaker')}</button></div><div class="panel-b">${b}</div></section>`;
  }).join('');
  const cmp = L.compare ? `<section class="panel hue-${L.hue}" id="cmp"><div class="panel-h"><span class="ic">${I('layers')}</span><div class="grow"><small>${LANG === 'ar' ? 'جدول' : 'table'}</small><h3>${esc(L.compare.title)}</h3></div><button class="rd" data-readblk="cmp" aria-label="read table">${I('speaker')}</button></div><div class="panel-b"><table class="stack"><thead><tr>${L.compare.cols.map(c => `<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${L.compare.rows.map(r => `<tr data-read>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>` : '';
  view().innerHTML = `<section class="band lapis hue-${L.hue}"><div class="wrap lhero">
    <div><div class="crumbs"><a href="#home">${esc(COURSE.subject)}</a><span class="sep">›</span><a href="#lessons">${esc(COURSE.unit.title)}</a><span class="sep">›</span><span>${LANG === 'ar' ? 'الدرس' : 'Lesson'} ${L.n}</span></div>
      <span class="lnum">${L.n}</span><h1 id="ltitle">${esc(L.title)}</h1>
      <div class="idea" data-read id="lidea">${LANG === 'ar' ? 'تذكّر: ' : ''}${esc(L.idea)}</div>
      <div class="golden" aria-label="كلمات ذهبية">${L.golden.map(g => `<span>${esc(g)}</span>`).join('')}</div>
      ${L.stats ? `<div class="stats">${L.stats.map(s => `<div><b>${esc(s[0])}</b><small>${esc(s[1])}</small></div>`).join('')}</div>` : ''}
      <div class="row" style="margin-top:18px"><button class="btn pri" id="readAll">${I('speaker')} ${T('readLesson')}</button><a class="btn ghost" href="#practice-${n}">${I('bank')} ${T('practice')}</a></div>
    </div>
    <div class="pic">${pic(L.pic, hue)}</div>
  </div></section>
  <div class="wrap hue-${L.hue}" dir="rtl" lang="ar">
    ${hidden ? `<div class="card empty" style="margin-top:24px">${I('lock')}<p>${LANG === 'ar' ? 'هذا الدرس قيد مراجعة المعلم حاليًا.' : 'This lesson is under teacher review.'}</p></div>` : `
    <div style="margin-top:28px"><h3 style="margin-bottom:10px">${T('memorize')}</h3><div class="memo grid ${(L.memorize || []).length > 2 ? 'g3' : 'g2'} hue-${L.hue}" style="align-items:start">${memo}</div></div>
    ${verses ? `<div class="sec-h"><h2>${LANG === 'ar' ? 'الآيات الكريمة' : 'The verses'}</h2></div>${verses}` : ''}
    <div class="sec-h"><div><h2>${T('infographic')}</h2><p>${T('tapHint')}</p></div><span class="chip" id="seenChip"></span></div>
    <div class="folio">${secHTML}${cmp}</div>
    <div class="card" style="border-inline-start:6px solid var(--h);margin-top:6px"><b data-read>${esc(L.effect)}</b><p style="margin:8px 0 0" data-read><b>${LANG === 'ar' ? 'خلاصة' : 'Summary'}:</b> ${esc(L.summary)}</p></div>
    <div class="tip" style="margin-top:16px">${I('bulb')}<div><b>${LANG === 'ar' ? 'نصيحة للامتحان' : 'Exam tip'}</b><br>${esc(L.tip)}</div></div>
    <div class="row" style="margin:26px 0;justify-content:space-between">${n > 1 ? `<a class="btn ghost" href="#lesson-${n - 1}">${I(LANG === 'ar' ? 'arrowR' : 'arrowL')} ${LANG === 'ar' ? 'الدرس السابق' : 'Previous lesson'}</a>` : '<span></span>'}<a class="btn pri" href="#practice-${n}">${I('bank')} ${T('practice')}</a>${n < 4 ? `<a class="btn ghost" href="#lesson-${n + 1}">${LANG === 'ar' ? 'الدرس التالي' : 'Next lesson'} ${I(LANG === 'ar' ? 'arrowL' : 'arrowR')}</a>` : '<span></span>'}</div>`}
  </div>`;
  const markSeen = (si) => { si = +si; if (!st.seen.includes(si)) { st.seen.push(si); save(); paintSeen(); } };
  const paintSeen = () => { const c = $('#seenChip'); if (c) c.textContent = (LANG === 'ar' ? 'شاهدت ' : 'Viewed ') + `${st.seen.length}/${L.sections.length}`; };
  paintSeen();
  if (secObserver) secObserver.disconnect();
  secObserver = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { const t = e.target; t._tm = setTimeout(() => markSeen(t.dataset.sec), 1800); } else clearTimeout(e.target._tm); }), { threshold: 0.45 });
  $$('[data-sec]').forEach(s => secObserver.observe(s));
  view().onclick = (e) => {
    const pt = e.target.closest('button.pt,.tile'); if (pt) { pt.classList.toggle('open'); pt.setAttribute('aria-expanded', pt.classList.contains('open')); const sec = pt.closest('[data-sec]'); sec && markSeen(sec.dataset.sec); return; }
    const fc = e.target.closest('.fc'); if (fc) { fc.classList.toggle('on'); const sec = fc.closest('[data-sec]'); sec && markSeen(sec.dataset.sec); return; }
    const ch = e.target.closest('[data-chip]'); if (ch) { const [si, ci] = ch.dataset.chip.split('-').map(Number); const c = L.sections[si].chips[ci]; $$('[data-chip^="' + si + '-"]').forEach(b => b.classList.toggle('on', b === ch)); const box = $('#ci-' + si); box.innerHTML = `<div class="reveal" style="display:block" data-read><b>${esc(c[0])}:</b> ${esc(c[1])}</div>`; markSeen(si); return; }
    const rb = e.target.closest('[data-readblk]'); if (rb) { const blk = document.getElementById(rb.dataset.readblk); rb.classList.add('on'); readBlock(blk, blk.querySelector('h3')?.textContent); if (blk.dataset.sec) markSeen(blk.dataset.sec); return; }
    if (e.target.closest('#readAll')) { const segs = [{ text: L.title, el: $('#ltitle') }, { text: $('#lidea').textContent, el: $('#lidea') }]; $$('.memo [data-read], #verses [data-read], .folio [data-read]').forEach(el => segs.push({ text: el.textContent, el: el.closest('.pt,.tile,.fc,tr') || el })); Reader.read(segs, L.title); }
  };
}
function readBlock(blk, label) {
  const segs = $$('[data-read]', blk).map(el => ({ text: el.textContent, el: el.closest('.reveal') ? (el.closest('.pt,.tile,.fc,tr') || el) : el }));
  Reader.read(segs, label);
}

/* ======================= practice ======================= */
const P_STATE = { filterT: 'all', filterD: 'all', mode: 'all', resp: {}, done: {}, inst: {} };
function vPracticeIndex() {
  view().innerHTML = `<section class="band lapis"><div class="wrap"><div class="crumbs"><a href="#home">${esc(COURSE.subject)}</a><span class="sep">›</span><span>${T('bank')}</span></div><h1>${T('bank')}</h1><p class="lead">${LANG === 'ar' ? 'اختر درسًا لتتدرب على أسئلته مع تصحيح فوري وتوضيح من المصدر.' : 'Pick a lesson to practise with instant feedback.'}</p></div></section>
  <div class="wrap" style="margin-top:24px"><div class="grid g4">${LESSONS.map((L, i) => { const p = lessonProgress(L.id); const qs = liveQs(L.id); const types = [...new Set(qs.map(q => q.t))]; return `<a class="card lcard hue-${L.hue}" href="#practice-${i + 1}"><div class="row"><span class="num">${L.n}</span><h3 class="grow" style="margin:0;font-size:18px">${esc(L.title)}</h3></div><div class="bar"><i style="--w:${pct(p.answered, p.total)}%"></i></div><div class="meta"><span><b>${p.answered}/${p.total}</b> ${T('questions')}</span><span>${LANG === 'ar' ? 'الدقة' : 'acc.'} <b>${p.acc == null ? '—' : p.acc + '%'}</b></span></div><div class="meta">${types.map(t => `<span class="tag">${T(t)}</span>`).join('')}</div></a>`; }).join('')}</div></div>`;
}
function vPractice(n) {
  const L = LESSONS[n - 1]; if (!L) return vPracticeIndex();
  P_STATE.resp = {}; P_STATE.done = {}; P_STATE.inst = {};
  const all = liveQs(L.id);
  all.forEach(q => { P_STATE.inst[q.id] = mkInst(q, true); });
  const types = ['all', ...['tf', 'mcq', 'fill', 'match', 'order', 'short'].filter(t => all.some(q => q.t === t))];
  const render = () => {
    const list = all.filter(q => (P_STATE.filterT === 'all' || q.t === P_STATE.filterT) && (P_STATE.filterD === 'all' || q.d === +P_STATE.filterD) && (P_STATE.mode === 'all' || (P_STATE.mode === 'wrong' ? S.q[q.id] && !S.q[q.id].last : !S.q[q.id])));
    const p = lessonProgress(L.id);
    const sessionN = Object.keys(P_STATE.done).length, sessionOk = Object.values(P_STATE.done).filter(r => r.correct).length;
    $('#pstats').innerHTML = `<div><b>${p.answered}/${p.total}</b><small>${LANG === 'ar' ? 'أجبت' : 'answered'}</small></div><div><b>${p.acc == null ? '—' : p.acc + '%'}</b><small>${LANG === 'ar' ? 'دقتك في الدرس' : 'lesson accuracy'}</small></div><div><b>${sessionOk}/${sessionN}</b><small>${LANG === 'ar' ? 'هذه الجلسة' : 'this session'}</small></div>`;
    $('#plist').innerHTML = list.length ? list.map((q, i) => cardFor(q, i + 1)).join('') : `<div class="card empty">${I('check')}<p>${P_STATE.mode === 'wrong' ? (LANG === 'ar' ? 'لا توجد أخطاء مسجلة — أحسنت!' : 'No mistakes recorded — well done!') : (LANG === 'ar' ? 'لا توجد أسئلة بهذا التصفية.' : 'No questions match this filter.')}</p></div>`;
  };
  const cardFor = (q, i) => {
    const inst = P_STATE.inst[q.id], res = P_STATE.done[q.id];
    const act = `<div class="qact">${res ? `<button class="btn sm ghost" data-pa="retry" data-q="${q.id}">${I('replay')} ${T('retry')}</button>` : `<button class="btn sm blue" data-pa="check" data-q="${q.id}">${I('check')} ${T('check')}</button>`}${S.q[q.id] ? `<span class="tag">${LANG === 'ar' ? 'محاولات' : 'attempts'}: ${S.q[q.id].n}</span>` : ''}</div>`;
    return qHTML(inst, i, P_STATE.resp[q.id], { locked: !!res, result: res, actions: act });
  };
  const ctx = {
    inst: k => P_STATE.inst[k], get: k => P_STATE.resp[k], locked: k => !!P_STATE.done[k],
    set: (k, v) => { P_STATE.resp[k] = v; },
    rerender: (k) => { const el = document.getElementById('q-' + k); if (!el) return; const n = el.querySelector('.qn').textContent; el.outerHTML = cardFor(QMAP[k], n); }
  };
  view().innerHTML = `<section class="band lapis hue-${L.hue}"><div class="wrap"><div class="crumbs"><a href="#home">${esc(COURSE.subject)}</a><span class="sep">›</span><a href="#lesson-${n}">${LANG === 'ar' ? 'الدرس' : 'Lesson'} ${L.n}</a><span class="sep">›</span><span>${T('bank')}</span></div>
    <h1>${esc(L.title)}</h1><p class="lead">${LANG === 'ar' ? 'تصحيح فوري، توضيح من المصدر، وإعادة المحاولة متاحة دائمًا.' : 'Instant correction, source explanations, and unlimited retries.'}</p><div class="stats" id="pstats" style="max-width:560px"></div></div></section>
  <div class="wrap" style="margin-top:22px">
    <div class="filters" role="toolbar">${types.map(t => `<button class="pill ${P_STATE.filterT === t ? 'on' : ''}" data-ft="${t}">${t === 'all' ? T('all') : T(t)}</button>`).join('')}</div>
    <div class="filters"><select class="pill" id="fd" aria-label="difficulty"><option value="all">${LANG === 'ar' ? 'كل المستويات' : 'All levels'}</option><option value="1">${T('easy')}</option><option value="2">${T('medium')}</option><option value="3">${T('hard')}</option></select>
      <button class="pill ${P_STATE.mode === 'all' ? 'on' : ''}" data-fm="all">${T('all')}</button><button class="pill ${P_STATE.mode === 'un' ? 'on' : ''}" data-fm="un">${T('unanswered')}</button><button class="pill ${P_STATE.mode === 'wrong' ? 'on' : ''}" data-fm="wrong">${T('wrongOnly')}</button>
      <span class="grow"></span><a class="btn sm ghost" href="#lesson-${n}">${I('layers')} ${LANG === 'ar' ? 'راجع الإنفوجرافيك' : 'Infographic'}</a></div>
    <div id="plist"></div>
    <div class="row" style="justify-content:space-between;margin:20px 0">${n > 1 ? `<a class="btn ghost" href="#practice-${n - 1}">${LANG === 'ar' ? 'أسئلة الدرس السابق' : 'Previous lesson'}</a>` : '<span></span>'}${n < 4 ? `<a class="btn ghost" href="#practice-${n + 1}">${LANG === 'ar' ? 'أسئلة الدرس التالي' : 'Next lesson'}</a>` : `<a class="btn pri" href="#exam">${T('exam')}</a>`}</div>
  </div>`;
  $('#fd').value = P_STATE.filterD;
  render();
  view().onclick = (e) => {
    const ft = e.target.closest('[data-ft]'); if (ft) { P_STATE.filterT = ft.dataset.ft; $$('[data-ft]').forEach(b => b.classList.toggle('on', b === ft)); render(); return; }
    const fm = e.target.closest('[data-fm]'); if (fm) { P_STATE.mode = fm.dataset.fm; $$('[data-fm]').forEach(b => b.classList.toggle('on', b === fm)); render(); return; }
    const pa = e.target.closest('[data-pa]');
    if (pa) {
      const k = pa.dataset.q, q = QMAP[k];
      if (pa.dataset.pa === 'check') {
        if (!hasAnswer(q, P_STATE.resp[k])) { toast(LANG === 'ar' ? 'أجب أولًا ثم اضغط «تحقق»' : 'Answer first, then press Check'); return; }
        const res = grade(P_STATE.inst[k], P_STATE.resp[k]); P_STATE.done[k] = res; record(q, res); ctx.rerender(k);
        const p = lessonProgress(L.id); $('#pstats').firstElementChild.querySelector('b').textContent = `${p.answered}/${p.total}`; $('#pstats').children[1].querySelector('b').textContent = p.acc == null ? '—' : p.acc + '%';
        const sn = Object.keys(P_STATE.done).length, so = Object.values(P_STATE.done).filter(r => r.correct).length; $('#pstats').children[2].querySelector('b').textContent = `${so}/${sn}`;
      } else { delete P_STATE.done[k]; delete P_STATE.resp[k]; P_STATE.inst[k] = mkInst(q, true); ctx.rerender(k); }
      return;
    }
    handleQEvent(e, ctx);
  };
  view().onchange = (e) => { if (e.target.id === 'fd') { P_STATE.filterD = e.target.value; render(); } };
  view().oninput = (e) => handleQInput(e, ctx);
}

/* ======================= exam builder ======================= */
const CFG = { lessons: new Set(['L1', 'L2', 'L3', 'L4']), topics: new Set(LESSONS.flatMap(L => L.topics.map(t => L.id + ':' + t[0]))), types: new Set(['tf', 'mcq', 'fill', 'match', 'order', 'short']), diffs: new Set([1, 2, 3]), count: 20, mode: 'practice', minutes: 30, autoMin: true };
function examPool() { return liveQs().filter(q => CFG.lessons.has(q.l) && CFG.topics.has(q.l + ':' + q.k) && CFG.types.has(q.t) && CFG.diffs.has(q.d)); }
function vExam() {
  const savedCfg = ls.get('cfg'); if (savedCfg && !vExam._loaded) { try { Object.assign(CFG, { ...savedCfg, lessons: new Set(savedCfg.lessons), topics: new Set(savedCfg.topics), types: new Set(savedCfg.types), diffs: new Set(savedCfg.diffs) }); } catch {} vExam._loaded = true; }
  const active = S.active && !S.active.submitted ? S.active : null;
  view().innerHTML = `<section class="band lapis"><div class="wrap"><div class="crumbs"><a href="#home">${esc(COURSE.subject)}</a><span class="sep">›</span><span>${T('exam')}</span></div><h1>${LANG === 'ar' ? 'صمّم اختبارك' : 'Build your exam'}</h1><p class="lead">${LANG === 'ar' ? 'الأسئلة تُسحب فقط من الدروس والموضوعات التي تختارها، دون تكرار، مع خلط ترتيب الأسئلة والاختيارات.' : 'Questions come only from the lessons and topics you select — no repeats, shuffled order and options.'}</p>
    ${active ? `<div class="row" style="margin-top:14px"><a class="btn pri" href="#run">${I('play')} ${LANG === 'ar' ? 'استكمل الاختبار الجاري' : 'Resume current exam'} (${active.items.length} ${T('questions')})</a></div>` : ''}</div></section>
  <div class="wrap" style="margin-top:24px"><div class="builder">
    <div class="grid" style="gap:16px">
      <div class="card step"><h3>${LANG === 'ar' ? 'المادة والوحدة' : 'Subject & unit'}</h3><div class="opt-grid"><label class="cb"><input type="checkbox" checked disabled><span>${esc(COURSE.subject)}<small>${esc(COURSE.grade)}</small></span></label><label class="cb"><input type="checkbox" checked disabled><span>${esc(COURSE.unit.title)}<small>${LANG === 'ar' ? 'الوحدة المتاحة في الملفات المرفوعة' : 'The unit in the uploaded files'}</small></span></label></div></div>
      <div class="card step"><h3>${LANG === 'ar' ? 'الدروس والموضوعات' : 'Lessons & topics'}</h3><div class="grid g2" id="lsel"></div></div>
      <div class="card step"><h3>${LANG === 'ar' ? 'أنواع الأسئلة' : 'Question types'}</h3><div class="opt-grid">${['tf', 'mcq', 'fill', 'match', 'order', 'short'].map(t => `<label class="cb"><input type="checkbox" data-ty="${t}" ${CFG.types.has(t) ? 'checked' : ''}><span>${T(t)}</span></label>`).join('')}</div></div>
      <div class="card step"><h3>${LANG === 'ar' ? 'مستوى الصعوبة' : 'Difficulty'}</h3><div class="opt-grid">${[1, 2, 3].map(d => `<label class="cb"><input type="checkbox" data-df="${d}" ${CFG.diffs.has(d) ? 'checked' : ''}><span>${dName(d)}</span></label>`).join('')}</div></div>
      <div class="card step"><h3>${LANG === 'ar' ? 'النوع والمدة' : 'Mode & time'}</h3><div class="seg"><label class="cb"><input type="radio" name="md" value="practice" ${CFG.mode === 'practice' ? 'checked' : ''}><span>${LANG === 'ar' ? 'تدريبي' : 'Practice'}<small>${LANG === 'ar' ? 'تصحيح فوري بعد كل سؤال، بلا وقت' : 'Instant feedback, untimed'}</small></span></label><label class="cb"><input type="radio" name="md" value="timed" ${CFG.mode === 'timed' ? 'checked' : ''}><span>${LANG === 'ar' ? 'امتحان موقوت' : 'Timed exam'}<small>${LANG === 'ar' ? 'النتيجة بعد التسليم' : 'Results after submitting'}</small></span></label></div>
        <div class="field" id="minBox" style="${CFG.mode === 'timed' ? '' : 'display:none'}"><label for="mins">${LANG === 'ar' ? 'المدة بالدقائق' : 'Minutes'}: <b id="minv"></b></label><input type="range" id="mins" min="5" max="90" step="5"></div></div>
    </div>
    <aside class="card summary"><h3>${LANG === 'ar' ? 'ملخص الاختبار' : 'Exam summary'}</h3>
      <p style="margin:0;color:var(--muted)">${LANG === 'ar' ? 'الأسئلة المتاحة حسب اختيارك' : 'Questions available'}</p><div class="big" id="avail">0</div>
      <div class="field"><label for="cnt">${LANG === 'ar' ? 'عدد الأسئلة' : 'Number of questions'}: <b id="cntv"></b></label><input type="range" id="cnt" min="1" max="10"></div>
      <div id="dist" class="meta" style="margin-bottom:14px"></div>
      <button class="btn pri" id="go" style="width:100%">${I('play')} ${T('build')}</button>
      <p id="warn" style="color:var(--bad);font-weight:600;min-height:1.5em"></p>
    </aside>
  </div></div>`;
  const lsel = () => $('#lsel').innerHTML = LESSONS.map(L => `<div class="hue-${L.hue}"><label class="cb"><input type="checkbox" data-ls="${L.id}" ${CFG.lessons.has(L.id) ? 'checked' : ''}><span>${L.n} — ${esc(L.title)}<small>${liveQs(L.id).length} ${T('questions')}</small></span></label>${CFG.lessons.has(L.id) ? `<div class="topics">${L.topics.map(t => `<label class="cb"><input type="checkbox" data-tp="${L.id}:${t[0]}" ${CFG.topics.has(L.id + ':' + t[0]) ? 'checked' : ''}><span>${esc(t[1])}</span></label>`).join('')}</div>` : ''}</div>`).join('');
  const upd = () => {
    const pool = examPool(); const max = pool.length;
    $('#avail').textContent = max;
    const c = $('#cnt'); c.max = Math.max(1, max); CFG.count = clamp(CFG.count, 1, Math.max(1, max)); c.value = CFG.count; $('#cntv').textContent = max ? CFG.count : 0;
    if (CFG.autoMin) CFG.minutes = clamp(Math.ceil(CFG.count * 1.5 / 5) * 5, 5, 90);
    $('#mins').value = CFG.minutes; $('#minv').textContent = CFG.minutes;
    const by = {}; pool.forEach(q => by[q.l] = (by[q.l] || 0) + 1);
    $('#dist').innerHTML = LESSONS.filter(L => by[L.id]).map(L => `<span class="tag">${esc(L.short)}: ${by[L.id]}</span>`).join('');
    $('#go').disabled = !max; $('#warn').textContent = max ? '' : (LANG === 'ar' ? 'لا توجد أسئلة مطابقة — وسّع اختيارك.' : 'No matching questions — widen your selection.');
    ls.set('cfg', { ...CFG, lessons: [...CFG.lessons], topics: [...CFG.topics], types: [...CFG.types], diffs: [...CFG.diffs] });
  };
  lsel(); upd();
  view().onchange = (e) => {
    const t = e.target;
    if (t.dataset.ls) { const L = LMAP[t.dataset.ls]; if (t.checked) { CFG.lessons.add(L.id); L.topics.forEach(tp => CFG.topics.add(L.id + ':' + tp[0])); } else { CFG.lessons.delete(L.id); } lsel(); }
    if (t.dataset.tp) { t.checked ? CFG.topics.add(t.dataset.tp) : CFG.topics.delete(t.dataset.tp); }
    if (t.dataset.ty) { t.checked ? CFG.types.add(t.dataset.ty) : CFG.types.delete(t.dataset.ty); }
    if (t.dataset.df) { t.checked ? CFG.diffs.add(+t.dataset.df) : CFG.diffs.delete(+t.dataset.df); }
    if (t.name === 'md') { CFG.mode = t.value; $('#minBox').style.display = CFG.mode === 'timed' ? '' : 'none'; }
    upd();
  };
  view().oninput = (e) => { if (e.target.id === 'cnt') { CFG.count = +e.target.value; upd(); } if (e.target.id === 'mins') { CFG.minutes = +e.target.value; CFG.autoMin = false; $('#minv').textContent = CFG.minutes; } };
  view().onclick = (e) => { if (e.target.closest('#go')) { const start = () => { generateExam(); location.hash = 'run'; }; if (active) confirmBox(LANG === 'ar' ? 'اختبار جارٍ' : 'Exam in progress', LANG === 'ar' ? 'سيُستبدل الاختبار الجاري باختبار جديد. هل تريد المتابعة؟' : 'Your current exam will be replaced. Continue?', LANG === 'ar' ? 'نعم، اختبار جديد' : 'Yes, new exam', start); else start(); } };
}
function generateExam(fromIds) {
  let picked;
  if (fromIds) picked = shuffle(fromIds.map(id => QMAP[id]).filter(Boolean));
  else {
    const pool = examPool(); const by = {};
    shuffle(pool).forEach(q => (by[q.l] = by[q.l] || []).push(q));
    const keys = shuffle(Object.keys(by)); picked = []; const used = new Set();
    while (picked.length < CFG.count && keys.some(k => by[k].length)) for (const k of keys) { if (picked.length >= CFG.count) break; const q = by[k].shift(); if (q && !used.has(q.id)) { used.add(q.id); picked.push(q); } }
    picked = shuffle(picked);
  }
  const items = picked.map(q => { const inst = mkInst(q, true); return { id: q.id, opt: inst.opt, right: inst.right, pool: inst.pool }; });
  S.active = { id: uidGen(), at: Date.now(), mode: fromIds ? 'practice' : CFG.mode, minutes: CFG.minutes, items, resp: {}, checked: {}, flags: {}, cur: 0, lessons: [...new Set(picked.map(q => q.l))], ends: (!fromIds && CFG.mode === 'timed') ? Date.now() + CFG.minutes * 60000 : null };
  save();
}
const instOf = (it) => ({ q: QMAP[it.id], key: it.id, opt: it.opt, right: it.right, pool: it.pool });
let tick = null;
function vRun() {
  const A = S.active; if (!A || A.submitted) { location.hash = 'exam'; return; }
  const items = A.items.filter(it => QMAP[it.id]);
  const ctx = {
    inst: k => { const it = items.find(x => x.id === k); return it && instOf(it); }, get: k => A.resp[k], locked: k => !!A.checked[k],
    set: (k, v, quiet) => { A.resp[k] = v; save(); if (quiet) paintNav2(); }, rerender: () => draw(), flag: k => { A.flags[k] = !A.flags[k]; save(); draw(); }
  };
  const paintNav2 = () => { const nv = $('#navq'); if (!nv) return; nv.innerHTML = items.map((it, i) => { const q = QMAP[it.id]; const ch = A.checked[it.id]; return `<button data-go="${i}" class="${i === A.cur ? 'cur' : ''} ${hasAnswer(q, A.resp[it.id]) ? 'ans' : ''} ${A.flags[it.id] ? 'flag' : ''} ${ch ? (ch.correct ? 'ok' : 'no') : ''}" aria-label="${i + 1}">${i + 1}</button>`; }).join(''); const answered = items.filter(it => hasAnswer(QMAP[it.id], A.resp[it.id])).length; $('#ansN').textContent = `${answered}/${items.length}`; };
  const draw = () => {
    const it = items[A.cur], inst = instOf(it), q = inst.q;
    const ch = A.checked[it.id];
    const act = A.mode === 'practice' ? `<div class="qact">${ch ? '' : `<button class="btn sm blue" data-ra="check">${I('check')} ${T('check')}</button>`}</div>` : '';
    $('#qhost').innerHTML = qHTML(inst, A.cur + 1, A.resp[it.id], { locked: !!ch, result: ch, actions: act, showLesson: true, flagBtn: true, flagged: !!A.flags[it.id] });
    $('#prev').disabled = A.cur === 0; $('#next').textContent = A.cur === items.length - 1 ? T('submit') : T('next');
    paintNav2();
  };
  view().innerHTML = `<div class="wrap"><div class="runbar"><b style="font-family:var(--fk);font-size:17px">${A.mode === 'timed' ? (LANG === 'ar' ? 'امتحان موقوت' : 'Timed exam') : (LANG === 'ar' ? 'اختبار تدريبي' : 'Practice exam')}</b><span class="tag" style="background:transparent;color:#fff">${A.lessons.map(l => LMAP[l].short).join(' · ')}</span><span class="grow"></span><span>${LANG === 'ar' ? 'أجبت' : 'Answered'} <b id="ansN"></b></span>${A.ends ? `<span class="timer" id="timer">${I('clock')}<span></span></span>` : ''}<button class="btn sm pri" id="sub">${T('submit')}</button></div>
    <div class="navq" id="navq" aria-label="questions"></div>
    <div id="qhost" style="max-width:880px"></div>
    <div class="row" style="max-width:880px;justify-content:space-between;margin-bottom:30px"><button class="btn ghost" id="prev">${I(LANG === 'ar' ? 'arrowR' : 'arrowL')} ${T('prev')}</button><button class="btn blue" id="next"></button></div></div>`;
  draw();
  const submit = (force) => {
    const un = items.filter(it => !hasAnswer(QMAP[it.id], A.resp[it.id])).length;
    const go = () => { finishExam(); location.hash = 'results'; };
    if (force) return go();
    confirmBox(LANG === 'ar' ? 'تسليم الاختبار' : 'Submit exam', un ? (LANG === 'ar' ? `لديك ${un} سؤالًا بلا إجابة. هل تريد التسليم؟` : `${un} unanswered. Submit anyway?`) : (LANG === 'ar' ? 'هل أنت متأكد من التسليم؟' : 'Submit now?'), T('submit'), go);
  };
  view().onclick = (e) => {
    const g = e.target.closest('[data-go]'); if (g) { A.cur = +g.dataset.go; save(); draw(); return; }
    if (e.target.closest('#prev')) { A.cur = Math.max(0, A.cur - 1); save(); draw(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    if (e.target.closest('#next')) { if (A.cur === items.length - 1) submit(); else { A.cur++; save(); draw(); window.scrollTo({ top: 0, behavior: 'smooth' }); } return; }
    if (e.target.closest('#sub')) { submit(); return; }
    if (e.target.closest('[data-ra=check]')) { const it = items[A.cur], q = QMAP[it.id]; if (!hasAnswer(q, A.resp[it.id])) { toast(LANG === 'ar' ? 'أجب أولًا' : 'Answer first'); return; } A.checked[it.id] = grade(instOf(it), A.resp[it.id]); save(); draw(); return; }
    handleQEvent(e, ctx);
  };
  view().oninput = (e) => handleQInput(e, ctx);
  clearInterval(tick);
  if (A.ends) {
    const t = () => { const left = Math.max(0, A.ends - Date.now()); const m = Math.floor(left / 60000), s = Math.floor(left % 60000 / 1000); const el = $('#timer'); if (!el) { clearInterval(tick); return; } el.querySelector('span').textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`; el.classList.toggle('low', left < 60000); if (left <= 0) { clearInterval(tick); toast(LANG === 'ar' ? 'انتهى الوقت — تم تسليم الاختبار' : 'Time is up — submitted'); submit(true); } };
    t(); tick = setInterval(t, 1000);
  }
}
function finishExam() {
  const A = S.active; clearInterval(tick);
  const items = A.items.filter(it => QMAP[it.id]);
  let score = 0; const per = {}; const res = [];
  items.forEach(it => {
    const q = QMAP[it.id]; const r = grade(instOf(it), A.resp[it.id]);
    score += r.score; per[q.l] = per[q.l] || { s: 0, m: 0 }; per[q.l].s += r.score; per[q.l].m += 1;
    res.push({ id: it.id, s: Math.round(r.score * 100) / 100, c: r.correct });
    if (hasAnswer(q, A.resp[it.id])) record(q, r);
  });
  const ex = { id: A.id, at: Date.now(), started: A.at, mode: A.mode, n: items.length, score: Math.round(score * 10) / 10, pct: pct(score, items.length), per, lessons: A.lessons, res, items, resp: A.resp, dur: Math.round((Date.now() - A.at) / 1000) };
  S.exams.unshift(ex);
  S.exams.forEach((e, i) => { if (i >= 5) { delete e.resp; delete e.items; } });
  S.exams = S.exams.slice(0, 50);
  A.submitted = true; S.lastExam = ex.id; S.active = null; save();
}
function vResults() {
  const id = S.viewExam || S.lastExam; S.viewExam = null;
  const ex = S.exams.find(e => e.id === id) || S.exams[0];
  if (!ex) { view().innerHTML = `<div class="wrap"><div class="card empty" style="margin-top:30px">${I('exam')}<p>${LANG === 'ar' ? 'لا توجد نتائج بعد.' : 'No results yet.'}</p><a class="btn pri" href="#exam">${T('exam')}</a></div></div>`; return; }
  const wrong = ex.res.filter(r => !r.c);
  const weakL = Object.entries(ex.per).map(([l, v]) => ({ l, p: pct(v.s, v.m) })).filter(x => x.p < 70).sort((a, b) => a.p - b.p);
  const correct = ex.res.filter(r => r.c).length;
  const mm = Math.floor(ex.dur / 60), ss = ex.dur % 60;
  view().innerHTML = `<section class="band lapis"><div class="wrap"><div class="crumbs"><a href="#home">${esc(COURSE.subject)}</a><span class="sep">›</span><a href="#exam">${T('exam')}</a><span class="sep">›</span><span>${LANG === 'ar' ? 'النتيجة' : 'Results'}</span></div>
    <div class="rhero"><div class="row" style="gap:16px"><img src="logo.png" alt="International Education Egypt" width="76" height="76" style="background:#fff;border-radius:50%"><div class="donut" style="--p:${ex.pct}"><b>${ex.pct}%<small>${ex.score} / ${ex.n}</small></b></div></div>
    <div class="grow"><h1 style="font-size:clamp(26px,4vw,40px)">${ex.pct >= 90 ? (LANG === 'ar' ? 'ممتاز! ما شاء الله' : 'Excellent!') : ex.pct >= 70 ? (LANG === 'ar' ? 'أداء جيد — راجع أخطاءك' : 'Good work — review your mistakes') : (LANG === 'ar' ? 'تحتاج مراجعة — لا بأس، حاول مجددًا' : 'Needs review — try again')}</h1>
      <div class="kpis" style="margin-top:16px"><div><b>${correct}</b><small>${LANG === 'ar' ? 'صحيحة' : 'correct'}</small></div><div><b>${ex.n - correct}</b><small>${LANG === 'ar' ? 'خطأ / جزئية' : 'wrong / partial'}</small></div><div><b>${ex.score}</b><small>${T('score')}</small></div><div><b>${mm}:${String(ss).padStart(2, '0')}</b><small>${LANG === 'ar' ? 'المدة' : 'time'}</small></div></div></div></div></div></section>
  <div class="wrap"><div class="grid g2" style="margin-top:24px;align-items:start">
    <div class="card"><h3>${LANG === 'ar' ? 'الأداء حسب الدرس' : 'Performance by lesson'}</h3>${Object.entries(ex.per).map(([l, v]) => `<div class="lrow hue-${LMAP[l].hue}"><b>${esc(LMAP[l].short)}</b><div class="bar"><i style="--w:${pct(v.s, v.m)}%"></i></div><span>${pct(v.s, v.m)}%</span></div>`).join('')}</div>
    <div class="card"><h3>${LANG === 'ar' ? 'دروس مقترحة للمراجعة' : 'Suggested lessons to review'}</h3>${weakL.length ? weakL.map(x => `<div class="row" style="padding:8px 0;border-bottom:1px dashed var(--line)"><b class="grow">${esc(LMAP[x.l].title)} — ${x.p}%</b><a class="btn sm ghost" href="#lesson-${x.l.slice(1)}">${LANG === 'ar' ? 'الإنفوجرافيك' : 'Infographic'}</a><a class="btn sm blue" href="#practice-${x.l.slice(1)}">${LANG === 'ar' ? 'تدرّب' : 'Practise'}</a></div>`).join('') : `<p>${LANG === 'ar' ? 'لا يوجد درس أقل من 70% — أحسنت.' : 'No lesson below 70% — well done.'}</p>`}
      <div class="row" style="margin-top:14px">${wrong.length ? `<button class="btn pri" id="redo">${I('replay')} ${LANG === 'ar' ? 'أعد الأسئلة التي أخطأت فيها' : 'Retry my mistakes'} (${wrong.length})</button>` : ''}<a class="btn ghost" href="#exam">${LANG === 'ar' ? 'اختبار جديد' : 'New exam'}</a></div></div>
  </div>
  <div class="sec-h"><div><h2>${T('review')}</h2><p>${LANG === 'ar' ? 'أسئلة تحتاج مراجعة مظللة بالأحمر.' : 'Questions to revise are outlined in red.'}</p></div><div class="row"><button class="pill on" data-rf="all">${T('all')}</button><button class="pill" data-rf="wrong">${LANG === 'ar' ? 'تحتاج مراجعة' : 'Needs revision'} (${wrong.length})</button></div></div>
  <div id="rlist" style="max-width:900px"></div></div>`;
  const items = ex.items;
  const draw = (f) => {
    if (!items) { $('#rlist').innerHTML = `<div class="card empty"><p>${LANG === 'ar' ? 'تفاصيل الإجابات محفوظة لآخر 5 اختبارات فقط.' : 'Answer details are kept for the last 5 exams.'}</p></div>`; return; }
    $('#rlist').innerHTML = items.filter(it => QMAP[it.id]).map((it, i) => ({ it, i, r: ex.res.find(r => r.id === it.id) })).filter(x => f === 'all' || !x.r.c).map(x => { const inst = instOf(x.it); return qHTML(inst, x.i + 1, ex.resp[x.it.id], { locked: true, result: grade(inst, ex.resp[x.it.id]), showLesson: true }); }).join('');
  };
  draw('all');
  view().onclick = (e) => {
    const rf = e.target.closest('[data-rf]'); if (rf) { $$('[data-rf]').forEach(b => b.classList.toggle('on', b === rf)); draw(rf.dataset.rf); return; }
    if (e.target.closest('#redo')) { generateExam(wrong.map(r => r.id)); location.hash = 'run'; return; }
    const rq = e.target.closest('[data-act=readq]'); if (rq) { const card = rq.closest('.qcard'); const it = items.find(x => x.id === card.dataset.key); readQuestion(card, instOf(it)); }
  };
}

/* ======================= progress ======================= */
function topicStats() {
  const m = {};
  QUESTIONS.forEach(q => { const r = S.q[q.id]; if (!r) return; const k = q.l + ':' + q.k; m[k] = m[k] || { n: 0, s: 0, l: q.l, k: q.k }; m[k].n++; m[k].s += r.s; });
  return Object.values(m).map(x => ({ ...x, acc: Math.round(x.s / x.n * 100) }));
}
function vProgress() {
  const o = overall(); const ts = topicStats();
  const strong = ts.filter(t => t.acc >= 85 && t.n >= 2).sort((a, b) => b.acc - a.acc).slice(0, 6);
  const weak = ts.filter(t => t.acc < 60 && t.n >= 1).sort((a, b) => a.acc - b.acc).slice(0, 6);
  const answered = Object.keys(S.q).length, attempts = Object.values(S.q).reduce((a, x) => a + x.n, 0);
  const done = o.ps.filter(p => p.done).length; const infoViewed = LESSONS.filter(L => (S.lessons[L.id] || {}).opened).length;
  const notStudied = LESSONS.filter(L => !(S.lessons[L.id] || {}).opened);
  view().innerHTML = `<section class="band lapis"><div class="wrap"><div class="crumbs"><a href="#home">${esc(COURSE.subject)}</a><span class="sep">›</span><span>${T('progress')}</span></div>
    <div class="rhero"><div class="donut" style="--p:${o.pct}"><b>${o.pct}%<small>${T('overall')}</small></b></div><div class="grow"><h1 style="font-size:clamp(26px,4vw,40px)">${esc(S.name || '')}${S.cls ? ` <small style="font-size:.5em;color:#C9D3EE">${esc(S.cls)}</small>` : ''}</h1>
    <div class="kpis" style="margin-top:14px"><div><b>${done}/4</b><small>${LANG === 'ar' ? 'دروس مكتملة' : 'lessons done'}</small></div><div><b>${infoViewed}/4</b><small>${LANG === 'ar' ? 'إنفوجرافيك تمت زيارته' : 'infographics opened'}</small></div><div><b>${answered}/${QUESTIONS.length}</b><small>${LANG === 'ar' ? 'سؤال أُجيب' : 'questions answered'}</small></div><div><b>${attempts}</b><small>${LANG === 'ar' ? 'محاولة' : 'attempts'}</small></div></div></div></div></div></section>
  <div class="wrap">
    <div class="sec-h"><h2>${LANG === 'ar' ? 'تقدّم كل درس' : 'Progress per lesson'}</h2></div>
    <div class="card">${LESSONS.map((L, i) => { const p = o.ps[i]; return `<div class="hue-${L.hue}" style="padding:10px 0;border-bottom:1px dashed var(--line)"><div class="row"><b class="grow">${L.n} — ${esc(L.title)} ${p.done ? '✓' : ''}</b><span class="meta"><span>${LANG === 'ar' ? 'الإنفوجرافيك' : 'infographic'} <b>${p.seenFrac}%</b></span><span>${T('questions')} <b>${p.answered}/${p.total}</b></span><span>${LANG === 'ar' ? 'الدقة' : 'accuracy'} <b>${p.acc == null ? '—' : p.acc + '%'}</b></span></span></div><div class="bar" style="margin-top:8px"><i style="--w:${p.pct}%"></i></div></div>`; }).join('')}</div>
    ${notStudied.length ? `<div class="tip" style="margin-top:14px">${I('info')}<span>${LANG === 'ar' ? 'دروس لم تدرسها بعد: ' : 'Not studied yet: '}${notStudied.map(L => `<a href="#lesson-${L.id.slice(1)}"><b>${esc(L.short)}</b></a>`).join('، ')}</span></div>` : ''}
    <div class="grid g2" style="margin-top:22px;align-items:start">
      <div class="card"><h3>${LANG === 'ar' ? 'نقاط القوة' : 'Strong topics'}</h3>${strong.length ? strong.map(t => topicRow(t)).join('') : `<p class="lead" style="font-size:15px">${LANG === 'ar' ? 'أجب عن مزيد من الأسئلة لتظهر نقاط قوتك.' : 'Answer more questions to see strengths.'}</p>`}</div>
      <div class="card"><h3>${LANG === 'ar' ? 'تحتاج تدريبًا' : 'Needs practice'}</h3>${weak.length ? weak.map(t => topicRow(t, true)).join('') : `<p class="lead" style="font-size:15px">${LANG === 'ar' ? 'لا توجد موضوعات ضعيفة حتى الآن.' : 'No weak topics yet.'}</p>`}</div>
    </div>
    <div class="sec-h"><div><h2>${LANG === 'ar' ? 'التحسن عبر الوقت' : 'Improvement over time'}</h2><p>${LANG === 'ar' ? 'نسبة الدقة اليومية في التدريب، ونتائج الاختبارات.' : 'Daily practice accuracy and exam results.'}</p></div></div>
    <div class="card"><div class="fig" id="trend"><svg id="trendSvg" role="img" aria-label="trend"></svg></div><div class="meta" style="margin-top:8px"><span><i style="display:inline-block;width:14px;height:3px;background:var(--lapis);vertical-align:middle"></i> ${LANG === 'ar' ? 'دقة التدريب اليومية' : 'daily practice'}</span><span><i style="display:inline-block;width:10px;height:10px;border-radius:50%;background:var(--goldD);vertical-align:middle"></i> ${LANG === 'ar' ? 'الاختبارات' : 'exams'}</span></div></div>
    <div class="sec-h"><h2>${LANG === 'ar' ? 'سجل الاختبارات' : 'Exam history'}</h2></div>
    <div class="card scroll">${S.exams.length ? `<table class="stack"><thead><tr><th>${LANG === 'ar' ? 'التاريخ' : 'Date'}</th><th>${LANG === 'ar' ? 'النوع' : 'Mode'}</th><th>${T('lessons')}</th><th>${T('questions')}</th><th>${T('score')}</th><th></th></tr></thead><tbody>${S.exams.map(e => `<tr><td>${new Date(e.at).toLocaleString(LANG === 'ar' ? 'ar-EG' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short' })}</td><td>${e.mode === 'timed' ? (LANG === 'ar' ? 'موقوت' : 'timed') : (LANG === 'ar' ? 'تدريبي' : 'practice')}</td><td>${e.lessons.map(l => LMAP[l].n).join('، ')}</td><td>${e.n}</td><td><b>${e.pct}%</b> (${e.score})</td><td><button class="btn sm ghost" data-ex="${esc(e.id)}">${LANG === 'ar' ? 'عرض' : 'View'}</button></td></tr>`).join('')}</tbody></table>` : `<div class="empty">${I('exam')}<p>${LANG === 'ar' ? 'لم تؤدِّ أي اختبار بعد.' : 'No exams yet.'}</p><a class="btn pri" href="#exam">${T('exam')}</a></div>`}</div>
    <div class="row" style="margin:24px 0;justify-content:flex-end"><button class="btn ghost" id="reset">${I('reset')} ${LANG === 'ar' ? 'إعادة ضبط التقدم' : 'Reset progress'}</button></div>
  </div>`;
  drawTrend();
  view().onclick = (e) => {
    const b = e.target.closest('[data-ex]'); if (b) { S.viewExam = b.dataset.ex; location.hash = 'results'; return; }
    if (e.target.closest('#reset')) confirmBox(LANG === 'ar' ? 'إعادة ضبط التقدم' : 'Reset progress', LANG === 'ar' ? 'سيُحذف كل تقدمك وإجاباتك وسجل اختباراتك نهائيًا.' : 'All progress, answers and exam history will be erased.', LANG === 'ar' ? 'احذف' : 'Erase', () => { const n = S.name, c = S.cls; S = fresh(); S.name = n; S.cls = c; save(); route(); toast(LANG === 'ar' ? 'تمت إعادة الضبط' : 'Progress reset'); });
  };
}
function topicRow(t, weak) { const L = LMAP[t.l]; return `<div class="lrow hue-${L.hue}"><b>${esc(topicName(t.l, t.k))}<br><small style="color:var(--muted)">${esc(L.short)} · ${t.n} ${T('questions')}</small></b><div class="bar"><i style="--w:${t.acc}%"></i></div><span>${weak ? `<a href="#practice-${t.l.slice(1)}">${t.acc}%</a>` : t.acc + '%'}</span></div>`; }
let trendRO = null;
function drawTrend() {
  const s = $('#trendSvg'); if (!s) return;
  const days = Object.entries(S.days).sort((a, b) => a[0] < b[0] ? -1 : 1).slice(-21).map(([d, v]) => ({ d, y: Math.round(v.s / v.n * 100) }));
  const exams = S.exams.slice().reverse().slice(-21).map(e => ({ d: new Date(e.at).toISOString().slice(0, 10), y: e.pct }));
  const dates = [...new Set([...days.map(x => x.d), ...exams.map(x => x.d)])].sort();
  const draw = () => {
    const W = s.clientWidth, H = s.clientHeight; if (!W) return;
    if (!dates.length) { s.innerHTML = `<text x="${W / 2}" y="${H / 2}" text-anchor="middle" fill="currentColor" opacity=".55" font-size="15">${LANG === 'ar' ? 'ستظهر هنا منحنيات تقدّمك بعد أول تدريب' : 'Your trend appears after your first practice'}</text>`; return; }
    const pl = 36, pr = 16, pt = 14, pb = 28; const rtl = document.dir === 'rtl';
    const xi = (i) => { const f = dates.length === 1 ? 0.5 : i / (dates.length - 1); const x = pl + f * (W - pl - pr); return rtl ? W - x + pl - pr : x; };
    const y = (v) => pt + (1 - v / 100) * (H - pt - pb);
    let g = '';
    [0, 50, 100].forEach(v => { g += `<line x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}" stroke="currentColor" opacity=".12"/><text x="4" y="${y(v) + 4}" font-size="12" fill="currentColor" opacity=".6" text-anchor="start">${v}%</text>`; });
    const dp = days.map(p => [xi(dates.indexOf(p.d)), y(p.y)]);
    if (dp.length > 1) g += `<polyline points="${dp.map(p => p.join(',')).join(' ')}" fill="none" stroke="var(--lapis)" stroke-width="3" stroke-linejoin="round"/>`;
    dp.forEach(p => g += `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="var(--lapis)"/>`);
    exams.forEach(p => { const x = xi(dates.indexOf(p.d)); g += `<rect x="${x - 6}" y="${y(p.y) - 6}" width="12" height="12" rx="6" fill="var(--goldD)" stroke="var(--card)" stroke-width="2"><title>${p.y}%</title></rect>`; });
    if (W > 520) { const step = Math.ceil(dates.length / 6); dates.forEach((d, i) => { if (i % step === 0) g += `<text x="${xi(i)}" y="${H - 6}" font-size="11.5" text-anchor="middle" fill="currentColor" opacity=".6">${d.slice(5)}</text>`; }); }
    s.innerHTML = g;
  };
  if (trendRO) trendRO.disconnect(); trendRO = new ResizeObserver(draw); trendRO.observe(s); draw();
}

/* ======================= admin ======================= */
let ADM = { tab: 'q', fl: 'all', ft: 'all', fs: 'all', students: [], unsub: null, pinOk: false };
async function saveReview() {
  REVIEW.updated = Date.now(); ls.set('review', REVIEW);
  if (ME.db && ME.owner) { try { await ME.db.doc('admin/review').set(JSON.parse(JSON.stringify(REVIEW))); toast(LANG === 'ar' ? 'حُفظت المراجعة لجميع الطلاب' : 'Review saved for all students'); } catch { toast(LANG === 'ar' ? 'تعذر الحفظ السحابي — حُفظ محليًا' : 'Saved locally only'); } }
}
function vAdmin() {
  if (!ME.owner) {
    if (ME.user) { view().innerHTML = `<div class="wrap"><div class="card empty" style="margin-top:30px">${I('lock')}<p>${LANG === 'ar' ? 'لوحة الإدارة متاحة لمالك المنصة (المعلم) فقط.' : 'The admin panel is for the platform owner only.'}</p></div></div>`; return; }
    if (!ADM.pinOk) {
      const pin = ls.get('pin');
      view().innerHTML = `<div class="wrap"><div class="card" style="max-width:460px;margin:40px auto"><h2>${I('lock')} ${LANG === 'ar' ? 'دخول المعلم' : 'Teacher sign-in'}</h2><p class="lead" style="font-size:15px">${LANG === 'ar' ? (pin ? 'أدخل رمز المعلم.' : 'وضع محلي: أنشئ رمزًا للمعلم على هذا الجهاز.') : (pin ? 'Enter teacher PIN.' : 'Local mode: create a teacher PIN on this device.')}</p><form id="pinf"><div class="field"><input id="pinv" type="password" inputmode="numeric" minlength="4" required aria-label="PIN"></div><button class="btn pri">${LANG === 'ar' ? 'دخول' : 'Enter'}</button></form></div></div>`;
      $('#pinf').onsubmit = (e) => { e.preventDefault(); const v = $('#pinv').value; if (!pin) { ls.set('pin', v); ADM.pinOk = true; route(); } else if (v === pin) { ADM.pinOk = true; route(); } else toast(LANG === 'ar' ? 'رمز غير صحيح' : 'Wrong PIN'); };
      return;
    }
  }
  const counts = { approved: 0, flagged: 0, rejected: 0 }; QUESTIONS.forEach(q => counts[qStatus(q)]++);
  view().innerHTML = `<section class="band lapis"><div class="wrap"><div class="crumbs"><a href="#home">${esc(COURSE.subject)}</a><span class="sep">›</span><span>${T('admin')}</span></div><h1>${LANG === 'ar' ? 'لوحة الإدارة' : 'Admin dashboard'}</h1>
    <div class="kpis" style="margin-top:16px;max-width:760px"><div><b>${QUESTIONS.length}</b><small>${LANG === 'ar' ? 'سؤالًا مستخرجًا' : 'questions'}</small></div><div><b>${counts.approved}</b><small>${LANG === 'ar' ? 'معتمد' : 'approved'}</small></div><div><b>${counts.flagged}</b><small>${LANG === 'ar' ? 'للمراجعة' : 'flagged'}</small></div><div><b>${counts.rejected}</b><small>${LANG === 'ar' ? 'مرفوض' : 'rejected'}</small></div></div>
    ${!ME.db ? `<p style="color:#FFE7A8;margin-top:12px">${LANG === 'ar' ? 'وضع محلي: قرارات المراجعة تُحفظ على هذا الجهاز فقط، وبيانات الطلاب غير متاحة.' : 'Local mode: decisions are saved on this device only.'}</p>` : ''}</div></section>
  <div class="wrap" style="margin-top:20px"><div class="tabs">${[['q', LANG === 'ar' ? 'بنك الأسئلة' : 'Question bank'], ['l', LANG === 'ar' ? 'الدروس والإنفوجرافيك' : 'Lessons'], ['s', LANG === 'ar' ? 'الطلاب والنتائج' : 'Students & results'], ['f', LANG === 'ar' ? 'الملفات والملاحظات' : 'Files & notes']].map(t => `<button class="pill ${ADM.tab === t[0] ? 'on' : ''}" data-tab="${t[0]}">${t[1]}</button>`).join('')}</div><div id="apane"></div></div>`;
  const pane = $('#apane');
  const drawQ = () => {
    const list = QUESTIONS.filter(q => (ADM.fl === 'all' || q.l === ADM.fl) && (ADM.ft === 'all' || q.t === ADM.ft) && (ADM.fs === 'all' || qStatus(q) === ADM.fs));
    pane.innerHTML = `<div class="filters"><select class="pill" id="afl"><option value="all">${LANG === 'ar' ? 'كل الدروس' : 'All lessons'}</option>${LESSONS.map(L => `<option value="${L.id}">${esc(L.short)}</option>`).join('')}</select><select class="pill" id="aft"><option value="all">${LANG === 'ar' ? 'كل الأنواع' : 'All types'}</option>${['tf', 'mcq', 'fill', 'match', 'order', 'short'].map(t => `<option value="${t}">${T(t)}</option>`).join('')}</select><select class="pill" id="afs"><option value="all">${LANG === 'ar' ? 'كل الحالات' : 'All statuses'}</option><option value="approved">${LANG === 'ar' ? 'معتمد' : 'approved'}</option><option value="flagged">${LANG === 'ar' ? 'للمراجعة' : 'flagged'}</option><option value="rejected">${LANG === 'ar' ? 'مرفوض' : 'rejected'}</option></select><span class="tag">${list.length}</span></div>
    <div class="card scroll"><table class="stack"><thead><tr><th>#</th><th>${LANG === 'ar' ? 'السؤال' : 'Question'}</th><th>${LANG === 'ar' ? 'الإجابة' : 'Answer'}</th><th>${T('source')}</th><th>${LANG === 'ar' ? 'الحالة' : 'Status'}</th><th></th></tr></thead><tbody>${list.map(q => { const st = qStatus(q); const ans = q.t === 'tf' ? (q.a ? T('trueL') : T('falseL')) : q.t === 'mcq' ? q.opts[q.a] : q.t === 'fill' ? q.a.map(a => a.join('/')).join(' ، ') : q.t === 'match' ? q.left.map((l, i) => l + '←' + q.right[q.a[i]]).join(' | ') : q.t === 'order' ? q.items.join(' ← ') : q.model; return `<tr><td>${esc(q.id)}<br><span class="tag">${T(q.t)}</span> <span class="tag d${q.d}">${dName(q.d)}</span>${q.derived ? `<br><span class="tag" title="${LANG === 'ar' ? 'البدائل مبنية من عبارات خاطئة في المصدر' : 'distractors built from false statements in the source'}">${LANG === 'ar' ? 'بدائل مشتقة' : 'derived options'}</span>` : ''}</td><td lang="ar">${esc(q.q)}${q.t === 'mcq' ? `<br><small style="color:var(--muted)">${q.opts.map(esc).join(' / ')}</small>` : ''}</td><td lang="ar" style="max-width:320px">${esc(ans)}</td><td>${esc(srcLabel(q.src))}</td><td><span class="status st-${st}">${st === 'approved' ? (LANG === 'ar' ? 'معتمد' : 'approved') : st === 'flagged' ? (LANG === 'ar' ? 'للمراجعة' : 'flagged') : (LANG === 'ar' ? 'مرفوض' : 'rejected')}</span>${REVIEW.notes[q.id] ? `<br><small>${esc(REVIEW.notes[q.id])}</small>` : ''}</td><td><div class="row" style="gap:4px"><button class="btn sm ghost" data-st="approved" data-q="${q.id}" title="approve">${I('check')}</button><button class="btn sm ghost" data-st="flagged" data-q="${q.id}" title="flag">${I('flag')}</button><button class="btn sm ghost" data-st="rejected" data-q="${q.id}" title="reject">${I('x')}</button><button class="btn sm ghost" data-note="${q.id}" title="note">✎</button></div></td></tr>`; }).join('')}</tbody></table></div>`;
    $('#afl').value = ADM.fl; $('#aft').value = ADM.ft; $('#afs').value = ADM.fs;
  };
  const drawL = () => {
    pane.innerHTML = `<div class="grid g2">${LESSONS.map(L => { const hidden = REVIEW.lessons[L.id] === 'hidden'; return `<div class="card hue-${L.hue}"><div class="row"><span class="lnum" style="width:44px;height:44px;font-size:22px;margin:0">${L.n}</span><h3 class="grow" style="margin:0">${esc(L.title)}</h3><span class="status ${hidden ? 'st-rejected' : 'st-approved'}">${hidden ? (LANG === 'ar' ? 'مخفي' : 'hidden') : (LANG === 'ar' ? 'منشور' : 'published')}</span></div><div class="meta" style="margin:10px 0"><span>${L.sections.length} ${LANG === 'ar' ? 'أقسام' : 'sections'}</span><span>${L.topics.length} ${LANG === 'ar' ? 'موضوعات' : 'topics'}</span><span>${liveQs(L.id).length} ${T('questions')}</span><span>${esc(srcLabel(L.src))}</span></div><div class="row"><a class="btn sm ghost" href="#lesson-${L.id.slice(1)}">${LANG === 'ar' ? 'معاينة' : 'Preview'}</a><button class="btn sm ${hidden ? 'pri' : 'ghost'}" data-lv="${L.id}">${hidden ? (LANG === 'ar' ? 'اعتماد ونشر' : 'Approve & publish') : (LANG === 'ar' ? 'إخفاء للمراجعة' : 'Hide for review')}</button></div></div>`; }).join('')}</div>`;
  };
  const drawS = () => {
    const st = ADM.students;
    if (!ME.db) { pane.innerHTML = `<div class="card empty">${I('user')}<p>${LANG === 'ar' ? 'متابعة الطلاب تتطلب فتح المنصة من رابطها على Claude مع تسجيل الدخول.' : 'Student monitoring needs the platform opened from its Claude link while signed in.'}</p></div>`; return; }
    const agg = {}; st.forEach(s => Object.entries(s.lessons || {}).forEach(([l, v]) => { if (v.acc != null) { agg[l] = agg[l] || { s: 0, n: 0 }; agg[l].s += v.acc; agg[l].n++; } }));
    const hard = LESSONS.map(L => ({ L, a: agg[L.id] ? Math.round(agg[L.id].s / agg[L.id].n) : null })).filter(x => x.a != null).sort((a, b) => a.a - b.a);
    const exams = st.flatMap(s => (s.exams || []).map(e => ({ ...e, who: s._name }))).sort((a, b) => b.at - a.at).slice(0, 40);
    pane.innerHTML = `<div class="grid g2" style="align-items:start"><div class="card"><h3>${LANG === 'ar' ? 'أصعب الدروس (متوسط دقة الطلاب)' : 'Hardest lessons'}</h3>${hard.length ? hard.map(x => `<div class="lrow hue-${x.L.hue}"><b>${esc(x.L.short)}</b><div class="bar"><i style="--w:${x.a}%"></i></div><span>${x.a}%</span></div>`).join('') : `<p>${LANG === 'ar' ? 'لا توجد بيانات بعد.' : 'No data yet.'}</p>`}</div>
      <div class="card"><h3>${LANG === 'ar' ? 'ملخص' : 'Summary'}</h3><div class="meta"><span><b>${st.length}</b> ${LANG === 'ar' ? 'طالبًا' : 'students'}</span><span><b>${exams.length}</b> ${LANG === 'ar' ? 'اختبارًا حديثًا' : 'recent exams'}</span></div><p class="lead" style="font-size:14px;margin-top:10px">${LANG === 'ar' ? 'لكي تُحفظ بيانات الطلاب هنا، شارك المنصة معهم بصلاحية «Contributor».' : 'Share the platform with students as Contributors so their data reaches you.'}</p></div></div>
      <div class="sec-h"><h2>${LANG === 'ar' ? 'تقدم الطلاب' : 'Student progress'}</h2></div>
      <div class="card scroll">${st.length ? `<table class="stack"><thead><tr><th>${T('name')}</th><th>${T('cls')}</th>${LESSONS.map(L => `<th>${esc(L.short)}</th>`).join('')}<th>${LANG === 'ar' ? 'أجاب' : 'Answered'}</th><th>${LANG === 'ar' ? 'آخر نشاط' : 'Last active'}</th></tr></thead><tbody>${st.map(s => `<tr><td><b>${esc(s._name)}</b></td><td>${esc(s.cls || '')}</td>${LESSONS.map(L => { const v = (s.lessons || {})[L.id] || {}; return `<td>${v.pct ?? 0}%<br><small style="color:var(--muted)">${LANG === 'ar' ? 'دقة' : 'acc'} ${v.acc == null ? '—' : v.acc + '%'}</small></td>`; }).join('')}<td>${s.answered || 0}</td><td>${s.updated ? new Date(s.updated).toLocaleString(LANG === 'ar' ? 'ar-EG' : 'en-GB', { dateStyle: 'short', timeStyle: 'short' }) : ''}</td></tr>`).join('')}</tbody></table>` : `<div class="empty">${I('user')}<p>${LANG === 'ar' ? 'لم يسجّل أي طالب نشاطًا بعد.' : 'No student activity yet.'}</p></div>`}</div>
      <div class="sec-h"><h2>${LANG === 'ar' ? 'نتائج الاختبارات' : 'Exam results'}</h2></div>
      <div class="card scroll">${exams.length ? `<table class="stack"><thead><tr><th>${T('name')}</th><th>${LANG === 'ar' ? 'التاريخ' : 'Date'}</th><th>${T('lessons')}</th><th>${T('questions')}</th><th>${T('score')}</th></tr></thead><tbody>${exams.map(e => `<tr><td>${esc(e.who)}</td><td>${new Date(e.at).toLocaleString(LANG === 'ar' ? 'ar-EG' : 'en-GB', { dateStyle: 'short', timeStyle: 'short' })}</td><td>${(e.lessons || []).map(l => LMAP[l] ? LMAP[l].n : '').join('، ')}</td><td>${esc(e.n)}</td><td><b>${esc(e.pct)}%</b></td></tr>`).join('')}</tbody></table>` : `<div class="empty"><p>${LANG === 'ar' ? 'لا توجد نتائج بعد.' : 'No results yet.'}</p></div>`}</div>`;
  };
  const drawF = () => {
    pane.innerHTML = `<div class="grid g2" style="align-items:start">${Object.entries(SOURCES).map(([k, s]) => `<div class="card"><div class="row">${I('file', '')}<h3 class="grow" style="margin:0">${esc(s.title)}</h3><span class="status st-approved">${LANG === 'ar' ? 'تمت المعالجة' : 'processed'}</span></div><div class="meta" style="margin-top:8px"><span>${s.pages} ${LANG === 'ar' ? 'صفحة' : 'pages'}</span><span>${esc(s.kind)}</span><span>${LANG === 'ar' ? 'الرمز' : 'code'}: ${k === 'R' ? 'ملف المراجعة' : 'شيت المراجعة'}</span></div></div>`).join('')}</div>
      <div class="card" style="margin-top:16px"><h3>${LANG === 'ar' ? 'إضافة ملفات جديدة' : 'Adding new files'}</h3><p>${LANG === 'ar' ? 'المنصة لا تستخرج المحتوى داخل المتصفح. لإضافة وحدة أو درس جديد: ارفع الملف إلى Claude في هذا المشروع، فيُستخرج المحتوى والأسئلة ويُضاف إلى المنصة، ثم تراجعه وتعتمده من هنا قبل ظهوره للطلاب.' : 'Content is not extracted in the browser. Upload new files to Claude in this project; extracted content is added here for your review before students see it.'}</p></div>
      <div class="card" style="margin-top:16px"><h3>${LANG === 'ar' ? 'ملاحظات ضبط الجودة' : 'Quality-control notes'}</h3><ul class="obj">${COURSE.notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul></div>`;
  };
  const draw = () => { if (ADM.tab === 'q') drawQ(); else if (ADM.tab === 'l') drawL(); else if (ADM.tab === 's') drawS(); else drawF(); };
  draw();
  if (ME.db && ME.owner && !ADM.unsub) {
    try {
      ADM.unsub = ME.db.collection('students').onSnapshot(async snap => {
        const rows = snap.docs.map(d => ({ id: d.id, ...d.data() }));
        let names = {}; try { names = ME.user ? await ME.user.profiles(rows.map(r => r.id)) : {}; } catch {}
        ADM.students = rows.map(r => ({ ...r, _name: (names[r.id] && names[r.id].name) || r.label || (LANG === 'ar' ? 'طالب' : 'Student') }));
        if (ADM.tab === 's' && location.hash === '#admin') drawS();
      }, () => {});
    } catch {}
  }
  view().onclick = (e) => {
    const tb = e.target.closest('[data-tab]'); if (tb) { ADM.tab = tb.dataset.tab; $$('[data-tab]').forEach(b => b.classList.toggle('on', b === tb)); draw(); return; }
    const sb = e.target.closest('[data-st]'); if (sb) { REVIEW.q[sb.dataset.q] = sb.dataset.st; saveReview(); drawQ(); return; }
    const nb = e.target.closest('[data-note]'); if (nb) { const id = nb.dataset.note; modal(`<h2>${LANG === 'ar' ? 'ملاحظة على السؤال' : 'Note'} ${esc(id)}</h2><div class="field"><textarea id="nt" rows="4">${esc(REVIEW.notes[id] || '')}</textarea></div><div class="row" style="justify-content:flex-end"><button class="btn ghost" data-x>${T('cancel')}</button><button class="btn pri" data-y>${T('save')}</button></div>`, m => { m.querySelector('[data-x]').onclick = closeModal; m.querySelector('[data-y]').onclick = () => { const v = m.querySelector('#nt').value.trim(); if (v) REVIEW.notes[id] = v.slice(0, 300); else delete REVIEW.notes[id]; saveReview(); closeModal(); drawQ(); }; }); return; }
    const lv = e.target.closest('[data-lv]'); if (lv) { const id = lv.dataset.lv; REVIEW.lessons[id] = REVIEW.lessons[id] === 'hidden' ? 'approved' : 'hidden'; saveReview(); drawL(); return; }
  };
  view().onchange = (e) => { if (e.target.id === 'afl') ADM.fl = e.target.value; if (e.target.id === 'aft') ADM.ft = e.target.value; if (e.target.id === 'afs') ADM.fs = e.target.value; if (['afl', 'aft', 'afs'].includes(e.target.id)) drawQ(); };
}

/* ======================= router ======================= */
function route() {
  const h = (location.hash || '#home').slice(1);
  Reader.stop(); view().onclick = null; view().onchange = null; view().oninput = null; clearInterval(tick);
  if (secObserver) { secObserver.disconnect(); secObserver = null; }
  let cur = 'home';
  if (h === 'home' || !h) vHome();
  else if (h === 'lessons') { cur = 'lessons'; vLessons(); }
  else if (/^lesson-[1-4]$/.test(h)) { cur = 'lessons'; vLesson(+h.slice(7)); }
  else if (h === 'practice') { cur = 'bank'; vPracticeIndex(); }
  else if (/^practice-[1-4]$/.test(h)) { cur = 'bank'; vPractice(+h.slice(9)); }
  else if (h === 'exam') { cur = 'exam'; vExam(); }
  else if (h === 'run') { cur = 'exam'; vRun(); }
  else if (h === 'results') { cur = 'exam'; vResults(); }
  else if (h === 'progress') { cur = 'progress'; vProgress(); }
  else if (h === 'admin') { cur = 'admin'; vAdmin(); }
  else vHome();
  view().classList.remove('view'); void view().offsetWidth; view().classList.add('view');
  paintNav(cur);
  if (!['run'].includes(h)) window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
$('#me').onclick = () => profileModal(false);
$('#lang').onclick = () => { LANG = LANG === 'ar' ? 'en' : 'ar'; ls.set('lang', LANG); applyLang(); route(); };
function applyLang() { document.documentElement.lang = LANG; document.documentElement.dir = LANG === 'ar' ? 'rtl' : 'ltr'; $('#lang').innerHTML = `<b style="font-size:13px">${LANG === 'ar' ? 'EN' : 'ع'}</b>`; }

/* ======================= boot ======================= */
async function boot() {
  LANG = ls.get('lang') || 'ar'; applyLang();
  const local = ls.get('state:local'); if (local) S = Object.assign(fresh(), local);
  const rv = ls.get('review'); if (rv) REVIEW = Object.assign({ q: {}, notes: {}, lessons: {} }, rv);
  Reader.init(); paintMe(); route();
  if (!S.name) setTimeout(() => { if (!S.name && !$('#scrim').classList.contains('show')) profileModal(true); }, ME.uid ? 0 : 1200);
  // capabilities (light up when available)
  if (!window.claude || !window.claude.use) { setSync('local'); return; }
  try {
    const [user, db] = await Promise.all([claude.use('user').catch(() => null), claude.use('db').catch(() => null)]);
    ME.user = user; ME.db = db;
    if (user) {
      try { ME.owner = !!(await user.isOwner()); } catch {}
      try { ME.uid = await user.id(); } catch {}
      try { const me = await user.me(); ME.profileName = (me && me.name) || ''; } catch {}
    }
    if (ME.uid) {
      const mine = ls.get('state:' + ME.uid); if (mine && (mine.updated || 0) >= (S.updated || 0)) S = Object.assign(fresh(), mine);
    }
    if (db && ME.uid) {
      ME.cloud = true;
      try {
        const doc = await db.collection('data/users/' + ME.uid).doc('progress').get();
        if (doc.exists) { const d = doc.data(); if ((d.updated || 0) > (S.updated || 0)) S = Object.assign(fresh(), JSON.parse(JSON.stringify(d))); }
        setSync('cloud');
      } catch { setSync('local'); }
      try { const r = await db.doc('admin/review').get(); if (r.exists) { REVIEW = Object.assign({ q: {}, notes: {}, lessons: {} }, JSON.parse(JSON.stringify(r.data()))); ls.set('review', REVIEW); } } catch {}
      try { db.doc('admin/review').onSnapshot(r => { if (r.exists) { REVIEW = Object.assign({ q: {}, notes: {}, lessons: {} }, JSON.parse(JSON.stringify(r.data()))); ls.set('review', REVIEW); } }, () => {}); } catch {}
      if (!S.name && ME.profileName) S.name = ME.profileName;
      save();
    } else setSync('local');
    paintMe();
    const h = location.hash.slice(1);
    if (!['run'].includes(h)) route(); else paintNav('exam');
    if (!S.name && !$('#scrim').classList.contains('show')) profileModal(true);
  } catch { setSync('local'); }
}

boot();
}
