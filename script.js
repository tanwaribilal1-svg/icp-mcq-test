/* =====================================================================
   MCQ PRACTICE TEST – APP & HTML BANK LOADER
   Reads Subjects, Topics, and MCQs directly from <section id="mcq-bank">
   in index.html. All quiz features, shuffling, timer & speed stats work
   automatically as you add MCQs to index.html.
   ===================================================================== */
'use strict';

const LETTERS = ['A', 'B', 'C', 'D'];
const SESSION_KEY = 'mcqApp.session.v3';
const PREFS_KEY = 'mcqApp.prefs.v2';

/* ---------- Helpers ---------- */
const $ = (id) => document.getElementById(id);

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function randomInt(max) {
  if (window.crypto && window.crypto.getRandomValues) {
    const buf = new Uint32Array(1);
    const limit = Math.floor(0x100000000 / max) * max;
    let x;
    do { window.crypto.getRandomValues(buf); x = buf[0]; } while (x >= limit);
    return x % max;
  }
  return Math.floor(Math.random() * max);
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function formatPercent(p) {
  return (Math.round(p * 100) / 100).toString() + '%';
}

function formatDuration(ms) {
  const totalSec = Math.max(0, Math.floor(ms / 1000));
  const hrs = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  const pad = (n) => String(n).padStart(2, '0');
  return hrs > 0 ? `${pad(hrs)}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
}

function letterIndex(letter) {
  return LETTERS.indexOf(String(letter || '').trim().toUpperCase());
}

/* ---------- Parse HTML Question Bank from index.html ---------- */
function parseHtmlBank() {
  const subjects = [];
  const topics = [];
  const questions = [];
  const root = $('mcq-bank');
  if (!root) return { subjects, topics, questions };

  const subjectEls = [...root.querySelectorAll('.mcq-subject')];
  subjectEls.forEach((subEl) => {
    const subName = (subEl.dataset.subject || subEl.getAttribute('data-subject') || 'General').trim();
    const subjectIdx = subjects.length;
    subjects.push(subName);

    const topicEls = [...subEl.querySelectorAll('.mcq-topic')];
    topicEls.forEach((topEl) => {
      const topName = (topEl.dataset.topic || topEl.getAttribute('data-topic') || 'General').trim();
      const topicIdx = topics.length;
      topics.push({ name: topName, subject: subjectIdx });

      const mcqEls = [...topEl.querySelectorAll('.mcq, [data-mcq]')];
      mcqEls.forEach((item) => {
        const qNode = item.querySelector('.q, .question, h3, h4, p:not(.exp):not(.explanation)');
        const qText = qNode ? qNode.textContent.trim() : '';

        const liNodes = [...item.querySelectorAll('ul > li, ol > li, .opt')];
        let options = new Array(4).fill(null);
        let hasExplicitLetters = liNodes.length === 4 && liNodes.every((li) => letterIndex(li.dataset.opt) !== -1);
        if (hasExplicitLetters) {
          liNodes.forEach((li) => {
            options[letterIndex(li.dataset.opt)] = li.textContent.trim();
          });
        } else {
          options = liNodes.slice(0, 4).map((li) => li.textContent.trim());
        }

        // Determine answer letter: data-answer, data-correct="true" / .correct, or single fully-bold <li>
        let ansLetter = (item.dataset.answer || '').trim().toUpperCase();
        if (letterIndex(ansLetter) === -1 && liNodes.length === 4) {
          const markedIdx = [];
          liNodes.forEach((li, idx) => {
            const targetIdx = hasExplicitLetters ? letterIndex(li.dataset.opt) : idx;
            const isMarked = li.dataset.correct === 'true' || li.classList.contains('correct');
            const boldEl = li.querySelector('strong, b');
            const isBoldOnly = !!(boldEl && boldEl.textContent.trim() === li.textContent.trim() && li.textContent.trim().length > 0);
            if (isMarked || isBoldOnly) markedIdx.push(targetIdx);
          });
          if (markedIdx.length === 1) ansLetter = LETTERS[markedIdx[0]];
        }

        const expNode = item.querySelector('.exp, .explanation');
        const explanation = expNode ? expNode.textContent.trim() : (item.dataset.explanation || '').trim();

        const valid = qText.length > 0 && options.length === 4 &&
          options.every((o) => typeof o === 'string' && o.length > 0) &&
          letterIndex(ansLetter) !== -1;

        if (!valid) {
          console.warn('Skipped incomplete MCQ in', subName, '/', topName, qText || item);
          return;
        }

        questions.push({
          id: questions.length + 1,
          subject: subjectIdx,
          topic: topicIdx,
          q: qText,
          options,
          answer: ansLetter,
          explanation
        });
      });
    });
  });

  return { subjects, topics, questions };
}

const BANK = parseHtmlBank();
const SUBJECTS = BANK.subjects;
const TOPICS = BANK.topics;
const QUESTION_BANK = BANK.questions;
const BANK_BY_ID = new Map(QUESTION_BANK.map((q) => [q.id, q]));

function isUsable(q) {
  return !!(q && !q.flag && q.answer && letterIndex(q.answer) !== -1 &&
    Array.isArray(q.options) && q.options.length === 4);
}

const USABLE = QUESTION_BANK.filter(isUsable);

function topicLabel(topicIdx) {
  const t = TOPICS[topicIdx];
  if (!t) return '';
  const sub = SUBJECTS[t.subject];
  return sub ? `${sub} · ${t.name}` : t.name;
}

function visibleTopicIndices(subjectVal) {
  if (subjectVal === 'all') return TOPICS.map((_, i) => i);
  const sIdx = parseInt(subjectVal, 10);
  return TOPICS.reduce((acc, t, i) => {
    if (t.subject === sIdx) acc.push(i);
    return acc;
  }, []);
}

function poolForSubject(subjectVal) {
  if (subjectVal === 'all') return USABLE;
  const sIdx = parseInt(subjectVal, 10);
  return USABLE.filter((q) => q.subject === sIdx);
}

function poolFor(topicIdx) {
  if (topicIdx === 'all') return USABLE;
  const tIdx = parseInt(topicIdx, 10);
  return USABLE.filter((q) => q.topic === tIdx);
}

function poolForTopics(topicIds) {
  const set = new Set(topicIds.map((t) => parseInt(t, 10)));
  return USABLE.filter((q) => set.has(q.topic));
}

/* Pick `count` random questions (or all, if fewer are available).
   When multiple topics are provided, distribute questions evenly across them
   via randomized round-robin, then shuffle the combined quiz. */
function pickQuestions(count, pool) {
  return shuffle(pool).slice(0, Math.min(count, pool.length)).map((q) => q.id);
}

function pickQuestionsFromTopics(count, topicIds) {
  const pools = shuffle(topicIds.map((t) => shuffle(poolFor(t))).filter((p) => p.length > 0));
  if (!pools.length) return [];
  const totalAvailable = pools.reduce((sum, p) => sum + p.length, 0);
  const target = Math.min(count, totalAvailable);
  const picked = [];
  const cursors = pools.map(() => 0);

  while (picked.length < target) {
    let progressed = false;
    for (let i = 0; i < pools.length && picked.length < target; i++) {
      if (cursors[i] < pools[i].length) {
        picked.push(pools[i][cursors[i]++].id);
        progressed = true;
      }
    }
    if (!progressed) break;
  }
  return shuffle(picked);
}

/* ---------- State ---------- */
let state = null;       // current test
let lastConfig = null;  // to support "Retake Test"
let lastWrongIds = [];  // to support "Practise My Mistakes"
let timerInterval = null;

function getElapsedMs(s) {
  if (!s) return 0;
  if (s.finished && typeof s.totalTimeMs === 'number') return s.totalTimeMs;
  const base = typeof s.elapsedMs === 'number' ? s.elapsedMs : 0;
  const live = s.resumedAt ? Math.max(0, Date.now() - s.resumedAt) : 0;
  return base + live;
}

function updateTimerDisplay() {
  if (!state) return;
  $('timerDisplay').textContent = formatDuration(getElapsedMs(state));
}

function startTimer() {
  stopTimer();
  if (!state || state.finished) return;
  if (!state.resumedAt) state.resumedAt = Date.now();
  updateTimerDisplay();
  timerInterval = setInterval(updateTimerDisplay, 250);
}

function stopTimer() {
  if (timerInterval !== null) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function buildBalancedTargets(n) {
  const arr = [];
  const full = Math.floor(n / 4);
  for (let i = 0; i < full; i++) arr.push(0, 1, 2, 3);
  const rem = shuffle([0, 1, 2, 3]).slice(0, n % 4);
  for (let i = 0; i < rem.length; i++) arr.push(rem[i]);
  const res = shuffle(arr);
  for (let pass = 0; pass < 3; pass++) {
    for (let i = 2; i < res.length; i++) {
      if (res[i] === res[i - 1] && res[i] === res[i - 2]) {
        const swapIdx = res.findIndex((v, k) => k !== i && v !== res[i] &&
          (k < 2 || !(res[k - 1] === res[i] && res[k - 2] === res[i])));
        if (swapIdx !== -1) [res[i], res[swapIdx]] = [res[swapIdx], res[i]];
      }
    }
  }
  return res;
}

function buildOptionOrders(ids) {
  const targets = buildBalancedTargets(ids.length);
  return ids.map((id, idx) => {
    const q = BANK_BY_ID.get(id);
    const origCorrect = letterIndex(q.answer);
    const targetSlot = targets[idx];
    const wrongs = shuffle([0, 1, 2, 3].filter((k) => k !== origCorrect));
    const order = new Array(4);
    order[targetSlot] = origCorrect;
    let wi = 0;
    for (let k = 0; k < 4; k++) {
      if (k !== targetSlot) order[k] = wrongs[wi++];
    }
    return order;
  });
}

function getPresented(s, pos) {
  const q = BANK_BY_ID.get(s.ids[pos]);
  const order = (s.orders && s.orders[pos]) ? s.orders[pos] : [0, 1, 2, 3];
  const options = order.map((origIdx) => q.options[origIdx]);
  const correctIdx = order.indexOf(letterIndex(q.answer));
  return { q, options, correctIdx, correctLetter: LETTERS[correctIdx] };
}

function newState(ids, config) {
  const now = Date.now();
  return {
    ids,
    orders: buildOptionOrders(ids),
    answers: new Array(ids.length).fill(null),
    index: 0,
    config,
    finished: false,
    startedAt: now,
    elapsedMs: 0,
    resumedAt: now,
    totalTimeMs: null
  };
}

function computeResult(s) {
  let correct = 0;
  let attempted = 0;
  s.ids.forEach((id, i) => {
    if (s.answers[i] !== null) {
      attempted++;
      const { correctIdx } = getPresented(s, i);
      if (s.answers[i] === correctIdx) correct++;
    }
  });
  const total = s.ids.length;
  const wrong = attempted - correct;
  const percent = total ? (correct / total) * 100 : 0;
  return { total, attempted, correct, wrong, percent };
}

/* ---------- Persistence ---------- */
function saveSession() {
  try {
    if (state && !state.finished) {
      const snapshot = Object.assign({}, state, {
        elapsedMs: getElapsedMs(state),
        resumedAt: null
      });
      localStorage.setItem(SESSION_KEY, JSON.stringify(snapshot));
    }
  } catch (e) { /* storage unavailable */ }
}
function clearSession() {
  try { localStorage.removeItem(SESSION_KEY); } catch (e) { /* ignore */ }
}
function loadSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const s = JSON.parse(raw);
    if (!s || !Array.isArray(s.ids) || !s.ids.length || s.finished) return null;
    if (!s.ids.every((id) => BANK_BY_ID.has(id) && isUsable(BANK_BY_ID.get(id)))) return null;
    if (!Array.isArray(s.answers) || s.answers.length !== s.ids.length) return null;
    if (!Array.isArray(s.orders) || s.orders.length !== s.ids.length ||
      !s.orders.every((o) => Array.isArray(o) && o.length === 4)) return null;
    return s;
  } catch (e) { return null; }
}
function savePrefs(prefs) {
  try { localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); } catch (e) { /* ignore */ }
}
function loadPrefs() {
  try { return JSON.parse(localStorage.getItem(PREFS_KEY)) || null; } catch (e) { return null; }
}

/* ---------- Screens ---------- */
function showScreen(id) {
  document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active'));
  $(id).classList.add('active');
  $('quitBtn').classList.toggle('hidden', id !== 'quizScreen');
  window.scrollTo({ top: 0, behavior: 'auto' });
  updateHeaderHeight();
}

function toast(msg, ms) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.add('hidden'), ms || 3200);
}

let confirmHandler = null;
function confirmDialog(title, text, yesLabel, onYes) {
  $('confirmTitle').textContent = title;
  $('confirmText').textContent = text;
  $('confirmYes').textContent = yesLabel;
  confirmHandler = onYes;
  $('confirmModal').classList.remove('hidden');
  $('confirmNo').focus();
}
function closeConfirm() {
  $('confirmModal').classList.add('hidden');
  confirmHandler = null;
}

/* ---------- Start screen ---------- */
function getSelectedCount() {
  const checked = document.querySelector('input[name="count"]:checked');
  return checked ? parseInt(checked.value, 10) : 20;
}

function getSelectedSubject() {
  const checked = document.querySelector('input[name="subject"]:checked');
  return checked ? checked.value : 'all';
}

function getTopicMode() {
  const checked = document.querySelector('input[name="topicMode"]:checked');
  return checked ? checked.value : 'all';
}

function getSelectedMultiTopics() {
  return [...document.querySelectorAll('#multiTopicList input[type="checkbox"]:checked')]
    .map((cb) => parseInt(cb.value, 10));
}

function buildSubjectModes() {
  const wrap = $('subjectModes');
  wrap.innerHTML = '';

  const makeCard = (val, title, subText, checked) => {
    const label = el('label', 'mode-option');
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'subject';
    input.value = String(val);
    if (checked) input.checked = true;
    input.addEventListener('change', () => {
      rebuildTopicSelectors();
      updateTopicModeUI();
    });
    const box = el('span', 'mode-box');
    box.appendChild(el('strong', null, title));
    box.appendChild(el('small', null, subText));
    label.appendChild(input);
    label.appendChild(box);
    return label;
  };

  wrap.appendChild(makeCard('all', 'Both Subjects', `${TOPICS.length} topics · ${USABLE.length} Qs`, true));
  SUBJECTS.forEach((sub, i) => {
    const tCount = TOPICS.filter((t) => t.subject === i).length;
    const qCount = poolForSubject(String(i)).length;
    wrap.appendChild(makeCard(i, sub, `${tCount} topics · ${qCount} Qs`, false));
  });
}

function rebuildTopicSelectors(preferredTopic, preferredMulti) {
  const subjectVal = getSelectedSubject();
  const prevSingle = preferredTopic !== undefined ? String(preferredTopic) : $('topicSelect').value;
  const prevMulti = preferredMulti !== undefined
    ? new Set(preferredMulti.map(String))
    : new Set(getSelectedMultiTopics().map(String));

  const indices = visibleTopicIndices(subjectVal);
  const sel = $('topicSelect');
  const multiList = $('multiTopicList');
  sel.innerHTML = '';
  multiList.innerHTML = '';

  const showSubjectPrefix = subjectVal === 'all' && SUBJECTS.length > 1;

  indices.forEach((topicIdx) => {
    const t = TOPICS[topicIdx];
    const n = poolFor(topicIdx).length;
    const displayName = showSubjectPrefix ? `${SUBJECTS[t.subject]} — ${t.name}` : t.name;

    const opt = el('option', null, `${displayName} (${n} Qs)`);
    opt.value = String(topicIdx);
    sel.appendChild(opt);

    const row = el('label', 'topic-check');
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.value = String(topicIdx);
    cb.checked = prevMulti.has(String(topicIdx));
    cb.addEventListener('change', () => {
      updateMultiSelectionUI();
      updateAvailableNote();
    });
    row.appendChild(cb);
    row.appendChild(el('span', 'topic-check-name', displayName));
    row.appendChild(el('span', 'topic-check-count', `${n} Qs`));
    multiList.appendChild(row);
  });

  if ([...sel.options].some((o) => o.value === prevSingle)) {
    sel.value = prevSingle;
  }
}

function updateTopicModeUI() {
  const mode = getTopicMode();
  $('singleTopicWrap').classList.toggle('hidden', mode !== 'single');
  $('multiTopicWrap').classList.toggle('hidden', mode !== 'multiple');
  updateMultiSelectionUI();
  updateAvailableNote();
}

function updateMultiSelectionUI() {
  const subjectVal = getSelectedSubject();
  const showSubjectPrefix = subjectVal === 'all' && SUBJECTS.length > 1;
  const selected = getSelectedMultiTopics();

  document.querySelectorAll('#multiTopicList .topic-check').forEach((row) => {
    const cb = row.querySelector('input[type="checkbox"]');
    row.classList.toggle('is-checked', cb.checked);
  });
  $('multiCountLabel').textContent =
    `${selected.length} topic${selected.length === 1 ? '' : 's'} selected`;

  const sumBox = $('selectedTopicsSummary');
  const chips = $('selectedTopicsChips');
  chips.innerHTML = '';
  if (selected.length > 0) {
    selected.forEach((idx) => {
      const t = TOPICS[idx];
      if (!t) return;
      const chipText = showSubjectPrefix ? `${SUBJECTS[t.subject]} — ${t.name}` : t.name;
      chips.appendChild(el('span', 'selected-chip', chipText));
    });
    sumBox.classList.remove('hidden');
  } else {
    sumBox.classList.add('hidden');
  }
}

function updateAvailableNote() {
  const subjectVal = getSelectedSubject();
  const mode = getTopicMode();
  const count = getSelectedCount();
  const note = $('availableNote');
  const startBtn = $('startBtn');

  if (mode === 'multiple') {
    const selected = getSelectedMultiTopics();
    if (!selected.length) {
      note.textContent = 'Select one or more topics above to start the quiz.';
      startBtn.disabled = true;
      return;
    }
    const available = poolForTopics(selected).length;
    if (available === 0) {
      note.textContent = '0 questions added to the selected topics yet. Add MCQs inside #mcq-bank in index.html.';
      startBtn.disabled = true;
      return;
    }
    startBtn.disabled = false;
    if (available < count) {
      note.textContent = `${available} questions available across ${selected.length} selected topic${selected.length === 1 ? '' : 's'} – all ${available} will be used.`;
    } else if (selected.length > 1) {
      note.textContent = `${available} questions available across ${selected.length} topics. ${count} will be picked evenly and mixed at random.`;
    } else {
      note.textContent = `${available} questions available. ${count} will be picked at random.`;
    }
    return;
  }

  const available = mode === 'all'
    ? poolForSubject(subjectVal).length
    : poolFor($('topicSelect').value).length;

  if (available === 0) {
    note.textContent = '0 questions available yet. Add MCQs inside <section id="mcq-bank"> in index.html.';
    startBtn.disabled = true;
    return;
  }

  startBtn.disabled = false;
  if (available < count) {
    note.textContent = `${available} questions available for this selection – all ${available} will be used.`;
  } else {
    note.textContent = `${available} questions available. ${count} will be picked at random.`;
  }
}

function initStartScreen() {
  $('bankCount').textContent = USABLE.length;
  $('subjectCount').textContent = SUBJECTS.length;
  $('topicCount').textContent = TOPICS.length;

  buildSubjectModes();

  const prefs = loadPrefs();
  let prefTopic;
  let prefTopics;
  if (prefs) {
    const r = document.querySelector(`input[name="count"][value="${prefs.count}"]`);
    if (r) r.checked = true;
    if (prefs.subject !== undefined) {
      const sr = document.querySelector(`input[name="subject"][value="${prefs.subject}"]`);
      if (sr) sr.checked = true;
    }
    if (prefs.mode) {
      const mr = document.querySelector(`input[name="topicMode"][value="${prefs.mode}"]`);
      if (mr) mr.checked = true;
    }
    prefTopic = prefs.topic;
    prefTopics = Array.isArray(prefs.topics) ? prefs.topics : undefined;
  }

  rebuildTopicSelectors(prefTopic, prefTopics);
  updateTopicModeUI();
  refreshResumeBox();
}

function refreshResumeBox() {
  const saved = loadSession();
  const box = $('resumeBox');
  if (saved) {
    const answered = saved.answers.filter((a) => a !== null).length;
    $('resumeText').textContent = `Question ${Math.min(saved.index + 1, saved.ids.length)} of ${saved.ids.length} · ${answered} answered.`;
    box.classList.remove('hidden');
  } else {
    box.classList.add('hidden');
  }
}

/* ---------- Test flow ---------- */
function startTest(config) {
  let ids;
  if (config.type === 'custom') {
    ids = shuffle(config.ids);
  } else if (config.mode === 'multiple') {
    ids = pickQuestionsFromTopics(config.count, config.topics || []);
  } else if (config.mode === 'single') {
    ids = pickQuestions(config.count, poolFor(config.topic));
  } else {
    ids = pickQuestions(config.count, poolForSubject(config.subject || 'all'));
  }

  if (!ids.length) {
    toast('No questions available yet for this selection.');
    return;
  }
  lastConfig = config;
  state = newState(ids, config);
  saveSession();
  showScreen('quizScreen');
  startTimer();
  renderQuestion();
}

function renderQuestion() {
  const total = state.ids.length;
  const pos = state.index;
  const { q, options } = getPresented(state, pos);

  $('qCounter').textContent = `Question ${pos + 1} of ${total}`;
  updateProgress();
  updateLiveScore();

  $('qTopic').textContent = topicLabel(q.topic);
  $('qText').textContent = q.q;

  const box = $('optionsBox');
  box.innerHTML = '';
  options.forEach((opt, i) => {
    const b = el('button', 'option');
    b.type = 'button';
    b.dataset.index = String(i);
    b.setAttribute('aria-label', `Option ${LETTERS[i]}: ${opt}`);
    b.appendChild(el('span', 'letter', LETTERS[i]));
    b.appendChild(el('span', 'opt-text', opt));
    b.appendChild(el('span', 'mark', ''));
    b.addEventListener('click', () => selectAnswer(i));
    box.appendChild(b);
  });

  $('feedback').classList.add('hidden');
  $('nextBtn').disabled = true;
  $('nextBtn').textContent = pos === total - 1 ? 'See Results ➜' : 'Next Question ➜';

  const card = $('questionCard');
  card.classList.remove('enter');
  void card.offsetWidth;
  card.classList.add('enter');

  if (state.answers[pos] !== null) showFeedback(state.answers[pos], false);
}

function selectAnswer(choice) {
  if (!state || state.finished) return;
  const pos = state.index;
  if (state.answers[pos] !== null) return;
  state.answers[pos] = choice;
  saveSession();
  showFeedback(choice, true);
  updateLiveScore();
  updateProgress();
}

function showFeedback(choice, animate) {
  const { q, options, correctIdx, correctLetter } = getPresented(state, state.index);
  const isCorrect = choice === correctIdx;

  $('optionsBox').querySelectorAll('.option').forEach((b) => {
    const i = parseInt(b.dataset.index, 10);
    b.disabled = true;
    b.setAttribute('aria-disabled', 'true');
    const mark = b.querySelector('.mark');
    if (i === correctIdx) {
      b.classList.add('correct');
      if (animate) b.classList.add('reveal');
      mark.textContent = '✔';
    } else if (i === choice) {
      b.classList.add('wrong');
      if (!animate) b.style.animation = 'none';
      mark.textContent = '✖';
    } else {
      b.classList.add('dim');
    }
  });

  const fb = $('feedback');
  fb.classList.remove('hidden', 'is-correct', 'is-wrong');
  fb.classList.add(isCorrect ? 'is-correct' : 'is-wrong');
  $('feedbackTitle').textContent = isCorrect ? '✔ CORRECT!' : '✖ WRONG!';
  $('feedbackAnswer').textContent = isCorrect
    ? `Well done. The correct answer is ${correctLetter}) ${options[correctIdx]}`
    : `You chose ${LETTERS[choice]}) ${options[choice]}. The correct answer is ${correctLetter}) ${options[correctIdx]}`;
  const ex = $('feedbackExplain');
  if (q.explanation && q.explanation.trim()) {
    ex.textContent = '💡 ' + q.explanation.trim();
    ex.classList.remove('hidden');
  } else {
    ex.classList.add('hidden');
  }

  $('nextBtn').disabled = false;
  if (animate) {
    setTimeout(() => fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 60);
  }
}

function nextQuestion() {
  if (!state) return;
  if (state.answers[state.index] === null) return;
  if (state.index < state.ids.length - 1) {
    state.index++;
    saveSession();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderQuestion();
  } else {
    finishTest();
  }
}

function updateProgress() {
  const total = state.ids.length;
  const answered = state.answers.filter((a) => a !== null).length;
  const pct = total ? (answered / total) * 100 : 0;
  $('progressBar').style.width = pct + '%';
  document.querySelector('.progress').setAttribute('aria-valuenow', String(Math.round(pct)));
}

function updateLiveScore() {
  const r = computeResult(state);
  $('liveCorrect').textContent = r.correct;
  $('liveWrong').textContent = r.wrong;
}

/* ---------- Results ---------- */
function performanceMessage(p) {
  if (p === 100) return '🏆 Perfect score! Outstanding – you have mastered this set.';
  if (p >= 90) return '🌟 Excellent! You are fully exam-ready.';
  if (p >= 75) return '👏 Very good! Just a few points to revise.';
  if (p >= 60) return '👍 Good effort! Review your mistakes to improve further.';
  if (p >= 50) return '🙂 Fair. You passed, but more practice is recommended.';
  if (p >= 33) return '📚 Needs improvement. Study the topics and try again.';
  return '💪 Keep practising! Go through the review below and retake the test.';
}

function finishTest() {
  const totalTimeMs = getElapsedMs(state);
  state.elapsedMs = totalTimeMs;
  state.totalTimeMs = totalTimeMs;
  state.resumedAt = null;
  state.finished = true;
  stopTimer();
  clearSession();
  const r = computeResult(state);

  const totalSeconds = totalTimeMs / 1000;
  const avgTimePerQ = r.attempted > 0 ? totalSeconds / r.attempted : 0;
  const avgSpeed = (r.attempted > 0 && totalSeconds > 0) ? r.attempted / totalSeconds : 0;

  $('resAttempted').textContent = r.attempted;
  $('resCorrect').textContent = r.correct;
  $('resWrong').textContent = r.wrong;
  $('resPercent').textContent = formatPercent(r.percent);
  $('resPercent2').textContent = formatPercent(r.percent);
  $('resScore').textContent = `${r.correct}/${r.total}`;
  $('resScore2').textContent = `${r.correct}/${r.total}`;
  $('resTotalTime').textContent = formatDuration(totalTimeMs);
  $('resAvgTime').textContent = avgTimePerQ.toFixed(2) + ' s';
  $('resAvgSpeed').textContent = avgSpeed.toFixed(2) + ' q/s';
  $('resMessage').textContent = performanceMessage(r.percent);

  const ring = $('ringFg');
  const circ = 2 * Math.PI * 52;
  ring.style.strokeDasharray = String(circ);
  ring.style.strokeDashoffset = String(circ);
  ring.style.stroke = r.percent >= 75 ? 'var(--correct)' : r.percent >= 50 ? 'var(--primary)' : 'var(--wrong)';

  lastWrongIds = state.ids.filter((id, i) => state.answers[i] !== null &&
    state.answers[i] !== getPresented(state, i).correctIdx);
  $('mistakesBtn').classList.toggle('hidden', lastWrongIds.length === 0);

  renderReview();
  showScreen('resultScreen');
  requestAnimationFrame(() => requestAnimationFrame(() => {
    ring.style.strokeDashoffset = String(circ * (1 - r.percent / 100));
  }));
}

function buildReviewItem(pos, chosen) {
  const { q, options, correctIdx, correctLetter } = getPresented(state, pos);
  const isCorrect = chosen === correctIdx;
  const item = el('div', 'review-item ' + (isCorrect ? 'r-correct' : 'r-wrong'));

  const head = el('div', 'review-head');
  head.appendChild(el('span', 'review-num', `Question ${pos + 1}`));
  head.appendChild(el('span', 'review-status', isCorrect ? '✔ Correct' : '✖ Wrong'));
  item.appendChild(head);
  item.appendChild(el('span', 'topic-badge', topicLabel(q.topic)));
  item.appendChild(el('div', 'review-q', q.q));

  const ul = el('ul', 'review-opts');
  options.forEach((opt, i) => {
    const li = el('li');
    li.appendChild(el('b', null, LETTERS[i] + ')'));
    li.appendChild(el('span', null, opt));
    if (i === correctIdx) {
      li.classList.add('ro-correct');
      li.appendChild(el('em', null, i === chosen ? '✔ Your answer' : '✔ Correct answer'));
    } else if (i === chosen) {
      li.classList.add('ro-wrong');
      li.appendChild(el('em', null, '✖ Your answer'));
    }
    ul.appendChild(li);
  });
  item.appendChild(ul);

  const sum = el('div', 'review-summary');
  if (!isCorrect) {
    sum.appendChild(el('div', 'ys', `Your answer: ${LETTERS[chosen]}) ${options[chosen]}`));
  }
  sum.appendChild(el('div', 'ca', `Correct answer: ${correctLetter}) ${options[correctIdx]}`));
  item.appendChild(sum);

  if (q.explanation && q.explanation.trim()) {
    item.appendChild(el('div', 'review-explain', '💡 Explanation: ' + q.explanation.trim()));
  }
  return item;
}

function renderReview() {
  const wrongBox = $('reviewWrong');
  const allBox = $('reviewAll');
  wrongBox.innerHTML = '';
  allBox.innerHTML = '';
  let wrongCount = 0;
  const fragWrong = document.createDocumentFragment();
  const fragAll = document.createDocumentFragment();

  state.ids.forEach((id, pos) => {
    const chosen = state.answers[pos];
    if (chosen === null) return;
    const { correctIdx } = getPresented(state, pos);
    fragAll.appendChild(buildReviewItem(pos, chosen));
    if (chosen !== correctIdx) {
      wrongCount++;
      fragWrong.appendChild(buildReviewItem(pos, chosen));
    }
  });

  if (!wrongCount) {
    const empty = el('div', 'empty-state');
    empty.appendChild(el('div', 'big', '🎉'));
    empty.appendChild(el('p', null, 'No wrong answers – excellent work!'));
    wrongBox.appendChild(empty);
  } else {
    wrongBox.appendChild(fragWrong);
  }
  allBox.appendChild(fragAll);
  $('wrongCountTab').textContent = wrongCount;
  $('allCountTab').textContent = state.ids.length;
  setTab('wrong');
}

function setTab(which) {
  const wrong = which === 'wrong';
  $('tabWrong').classList.toggle('active', wrong);
  $('tabAll').classList.toggle('active', !wrong);
  $('tabWrong').setAttribute('aria-selected', String(wrong));
  $('tabAll').setAttribute('aria-selected', String(!wrong));
  $('reviewWrong').classList.toggle('hidden', !wrong);
  $('reviewAll').classList.toggle('hidden', wrong);
}

function goHome() {
  stopTimer();
  state = null;
  clearSession();
  refreshResumeBox();
  updateAvailableNote();
  showScreen('startScreen');
}

/* ---------- Header / PWA ---------- */
function updateHeaderHeight() {
  const h = document.querySelector('.app-header');
  if (h) document.documentElement.style.setProperty('--header-h', h.offsetHeight + 'px');
}

let deferredInstallPrompt = null;
function isStandalone() {
  return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
}
function isIOS() {
  return /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

function initPWA() {
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('sw.js').catch(() => { /* ignore */ });
    });
  }
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    $('installBtn').classList.remove('hidden');
    updateHeaderHeight();
  });
  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    $('installBtn').classList.add('hidden');
    toast('App installed! Open it from your home screen.');
  });
  if (isIOS() && !isStandalone()) $('installBtn').classList.remove('hidden');
  $('installBtn').addEventListener('click', async () => {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      try { await deferredInstallPrompt.userChoice; } catch (e) { /* ignore */ }
      deferredInstallPrompt = null;
      $('installBtn').classList.add('hidden');
    } else if (isIOS()) {
      toast('On iPhone: tap the Share button ⬆ in Safari, then "Add to Home Screen".', 6000);
    } else {
      toast('Open the browser menu ⋮ and choose "Add to Home screen" / "Install app".', 6000);
    }
  });

  const updateOnline = () => $('offlineBadge').classList.toggle('hidden', navigator.onLine);
  window.addEventListener('online', updateOnline);
  window.addEventListener('offline', updateOnline);
  updateOnline();
}

/* ---------- Events ---------- */
function bindEvents() {
  $('setupForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const count = getSelectedCount();
    const subject = getSelectedSubject();
    const mode = getTopicMode();
    const topic = $('topicSelect').value;
    const topics = getSelectedMultiTopics();

    if (mode === 'multiple' && !topics.length) {
      toast('Please select at least one topic.');
      return;
    }

    savePrefs({ count, subject, mode, topic, topics });
    const config = mode === 'multiple'
      ? { type: 'random', count, subject, mode, topics }
      : { type: 'random', count, subject, mode, topic: mode === 'single' ? topic : 'all' };
    const begin = () => startTest(config);
    if (loadSession()) {
      confirmDialog('Start a new test?', 'Your unfinished test will be discarded.', 'Start new', begin);
    } else {
      begin();
    }
  });
  document.querySelectorAll('input[name="count"]').forEach((r) => r.addEventListener('change', updateAvailableNote));
  document.querySelectorAll('input[name="topicMode"]').forEach((r) => r.addEventListener('change', updateTopicModeUI));
  $('topicSelect').addEventListener('change', updateAvailableNote);
  $('selectAllTopicsBtn').addEventListener('click', () => {
    document.querySelectorAll('#multiTopicList input[type="checkbox"]').forEach((cb) => { cb.checked = true; });
    updateMultiSelectionUI();
    updateAvailableNote();
  });
  $('clearTopicsBtn').addEventListener('click', () => {
    document.querySelectorAll('#multiTopicList input[type="checkbox"]').forEach((cb) => { cb.checked = false; });
    updateMultiSelectionUI();
    updateAvailableNote();
  });

  $('resumeBtn').addEventListener('click', () => {
    const saved = loadSession();
    if (!saved) { refreshResumeBox(); return; }
    state = saved;
    if (typeof state.elapsedMs !== 'number') state.elapsedMs = 0;
    state.resumedAt = Date.now();
    lastConfig = saved.config || null;
    showScreen('quizScreen');
    startTimer();
    renderQuestion();
  });
  $('discardBtn').addEventListener('click', () => { clearSession(); refreshResumeBox(); });

  $('nextBtn').addEventListener('click', nextQuestion);

  $('quitBtn').addEventListener('click', () => {
    confirmDialog('Restart test?', 'Your current progress will be lost and you will return to the start screen.',
      'Yes, restart', goHome);
  });
  $('restartBtn').addEventListener('click', goHome);
  $('retakeBtn').addEventListener('click', () => {
    if (lastConfig) startTest(lastConfig); else goHome();
  });
  $('mistakesBtn').addEventListener('click', () => {
    if (lastWrongIds.length) startTest({ type: 'custom', ids: lastWrongIds.slice() });
  });

  $('tabWrong').addEventListener('click', () => setTab('wrong'));
  $('tabAll').addEventListener('click', () => setTab('all'));

  $('confirmNo').addEventListener('click', closeConfirm);
  $('confirmYes').addEventListener('click', () => {
    const fn = confirmHandler;
    closeConfirm();
    if (fn) fn();
  });
  $('confirmModal').addEventListener('click', (e) => { if (e.target === $('confirmModal')) closeConfirm(); });

  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (!$('confirmModal').classList.contains('hidden')) {
      if (e.key === 'Escape') closeConfirm();
      return;
    }
    if (!$('quizScreen').classList.contains('active') || !state) return;
    const k = e.key.toLowerCase();
    const map = { a: 0, b: 1, c: 2, d: 3, '1': 0, '2': 1, '3': 2, '4': 3 };
    if (k in map) {
      e.preventDefault();
      selectAnswer(map[k]);
    } else if ((k === 'enter' || k === 'arrowright') && !$('nextBtn').disabled) {
      e.preventDefault();
      nextQuestion();
    }
  });

  window.addEventListener('pagehide', () => { if (state && !state.finished) saveSession(); });
  window.addEventListener('resize', updateHeaderHeight);
  window.addEventListener('orientationchange', () => setTimeout(updateHeaderHeight, 250));
}

/* ---------- Boot ---------- */
initStartScreen();
bindEvents();
initPWA();
updateHeaderHeight();
