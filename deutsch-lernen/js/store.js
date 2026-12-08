/* ============================================================
   Speicher (localStorage) – Lernfortschritt
   Struktur:
   {
     v: 1,
     grammar: { [topicId]: { best: 0-100, tries: n, last: 0-100, ts } },
     listening: { [dialoId]: { best: 0-100, tries: n, answers: [..], ts } },
     phrases: { [phraseId]: { seen: 1, starred: 1 } },
     cards: { known: [id], unknown: [id], pos: n },
     vocab: { [entryId]: { best: 0-100, tries: n, last: 0-100, ts } },
     stats: { days: { 'YYYY-MM-DD': count }, speechRate: 0.95, lastRoute: '' }
   }
   ============================================================ */

const Store = (function () {
  const KEY = 'deutsch-lernen.v1';

  const blank = () => ({
    v: 1,
    grammar: {},
    listening: {},
    phrases: {},
    cards: { known: [], unknown: [], pos: 0 },
    vocab: {},
    stats: { days: {}, speechRate: 0.95, lastRoute: '' }
  });

  let data;
  try {
    const raw = localStorage.getItem(KEY);
    data = raw ? JSON.parse(raw) : blank();
  } catch (e) {
    data = blank();
  }
  // Migration / Reparatur
  const b = blank();
  for (const k in b) if (data[k] === undefined) data[k] = b[k];
  for (const k in b.stats) if (data.stats[k] === undefined) data.stats[k] = b.stats[k];

  let writeTimer = null;
  function save() {
    clearTimeout(writeTimer);
    writeTimer = setTimeout(() => {
      try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* Speicher voll / privat */ }
    }, 120);
  }

  function todayKey() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  /** Zählt eine Aktivität für die Tagesstatistik */
  function touchDay(n) {
    const k = todayKey();
    data.stats.days[k] = (data.stats.days[k] || 0) + (n || 1);
    save();
  }

  /* ---------------- Grammatik ---------------- */
  function grammarResult(topicId, percent) {
    const t = data.grammar[topicId] || { best: 0, tries: 0, last: 0, ts: 0 };
    t.tries += 1;
    t.last = percent;
    if (percent > t.best) t.best = percent;
    t.ts = Date.now();
    data.grammar[topicId] = t;
    save();
    return t;
  }
  function grammarOf(topicId) {
    return data.grammar[topicId] || { best: 0, tries: 0, last: 0, ts: 0 };
  }
  function grammarDone(topicId) { return grammarOf(topicId).best >= 70; }

  /** Merkt sich die Nummern der zuletzt falsch beantworteten Fragen */
  function grammarWrong(topicId, nos) {
    if (Array.isArray(nos)) {
      const t = data.grammar[topicId] || { best: 0, tries: 0, last: 0, ts: 0 };
      t.wrong = nos.slice();
      data.grammar[topicId] = t;
      save();
      return t.wrong;
    }
    return grammarOf(topicId).wrong || [];
  }

  /* ---------------- Hören ---------------- */
  function listeningResult(dialogId, percent, answers) {
    const t = data.listening[dialogId] || { best: 0, tries: 0, answers: null, ts: 0 };
    t.tries += 1;
    if (percent > t.best) t.best = percent;
    if (percent >= 70) t.answers = answers;
    t.ts = Date.now();
    data.listening[dialogId] = t;
    save();
    return t;
  }
  function listeningOf(id) { return data.listening[id] || { best: 0, tries: 0, answers: null, ts: 0 }; }
  function listeningDone(id) { return listeningOf(id).best >= 70; }

  /* ---------------- Redewendungen ---------------- */
  function phraseSeen(id) {
    if (!data.phrases[id]) data.phrases[id] = { seen: 1, starred: 0 };
    save();
  }
  function phraseStarred(id) { return !!(data.phrases[id] && data.phrases[id].starred); }
  function toggleStar(id) {
    if (!data.phrases[id]) data.phrases[id] = { seen: 1, starred: 0 };
    data.phrases[id].starred = data.phrases[id].starred ? 0 : 1;
    save();
    return !!data.phrases[id].starred;
  }
  function starredPhrases() {
    return Object.keys(data.phrases).filter(id => data.phrases[id].starred);
  }

  /* ---------------- Karteikarten ---------------- */
  function cardMark(id, known) {
    const knownArr = data.cards.known, unkArr = data.cards.unknown;
    const rm = (a) => { const i = a.indexOf(id); if (i > -1) a.splice(i, 1); };
    rm(knownArr); rm(unkArr);
    (known ? knownArr : unkArr).push(id);
    save();
  }
  function cardState(id) {
    if (data.cards.known.indexOf(id) > -1) return 'known';
    if (data.cards.unknown.indexOf(id) > -1) return 'unknown';
    return '';
  }
  function cardsGet() { return data.cards; }
  function cardReset() { data.cards = { known: [], unknown: [], pos: 0 }; save(); }

  /* ---------------- Wortschatz (Synonyme / Antonyme / Wortfamilien) ---------------- */
  function vocabResult(entryId, percent) {
    const t = data.vocab[entryId] || { best: 0, tries: 0, last: 0, ts: 0 };
    t.tries += 1;
    t.last = percent;
    if (percent > t.best) t.best = percent;
    t.ts = Date.now();
    data.vocab[entryId] = t;
    save();
    return t;
  }
  function vocabOf(entryId) {
    return data.vocab[entryId] || { best: 0, tries: 0, last: 0, ts: 0 };
  }
  function vocabDone(entryId) { return vocabOf(entryId).best >= 70; }
  function vocabAll() { return data.vocab; }

  /** Wie viele Einträge einer Liste sind geschafft? */
  function vocabCountDone(list) {
    return list.filter(e => vocabDone(e.id)).length;
  }

  /* ---------------- Statistiken ---------------- */
  function stats() { return data.stats; }
  function setRate(r) { data.stats.speechRate = r; save(); }
  function setLastRoute(r) { data.stats.lastRoute = r; save(); }
  function daysActive() {
    const k = Object.keys(data.stats.days);
    if (!k.length) return 0;
    return k.length;
  }
  function streak() {
    // aufeinanderfolgende Tage bis heute
    let s = 0;
    const d = new Date();
    for (let i = 0; i < 400; i++) {
      const key = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      if (data.stats.days[key]) { s++; d.setDate(d.getDate() - 1); }
      else break;
    }
    return s;
  }
  function totalActivities() {
    let n = 0;
    for (const k in data.stats.days) n += data.stats.days[k];
    return n;
  }

  function resetAll() {
    data = blank();
    try { localStorage.removeItem(KEY); } catch (e) {}
    save();
  }

  function exportAll() { return JSON.stringify(data); }

  return {
    grammarResult, grammarOf, grammarDone, grammarWrong,
    listeningResult, listeningOf, listeningDone,
    phraseSeen, phraseStarred, toggleStar, starredPhrases,
    cardMark, cardState, cardsGet, cardReset,
    vocabResult, vocabOf, vocabDone, vocabAll, vocabCountDone,
    stats, setRate, setLastRoute, daysActive, streak, totalActivities,
    touchDay, resetAll, exportAll
  };
})();
