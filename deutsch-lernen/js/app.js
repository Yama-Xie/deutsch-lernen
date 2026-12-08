/* ============================================================
   Deutsch lernen – Anwendungslogik
   Reines Vanilla-JS-SPA: Hash-Router, Grammatik, Redewendungen,
   Hörverstehen, Karteikarten, Fortschritt.
   Sprache der Oberfläche: Deutsch.
   ============================================================ */

/* ---------------- Daten zusammenführen ---------------- */
const GRAMMAR = (typeof GRAMMAR_A !== 'undefined' ? GRAMMAR_A : [])
  .concat(typeof GRAMMAR_B !== 'undefined' ? GRAMMAR_B : []);

/* Zusatz- und Vertiefungsübungen anhängen (grammar-extra-*.js) */
(function mergeExtraExercises() {
  const blocks = []
    .concat(typeof GRAMMAR_EXTRA_A1 !== 'undefined' ? GRAMMAR_EXTRA_A1 : [])
    .concat(typeof GRAMMAR_EXTRA_A2 !== 'undefined' ? GRAMMAR_EXTRA_A2 : [])
    .concat(typeof GRAMMAR_EXTRA_B1 !== 'undefined' ? GRAMMAR_EXTRA_B1 : [])
    .concat(typeof GRAMMAR_EXTRA_B2 !== 'undefined' ? GRAMMAR_EXTRA_B2 : []);

  const byId = {};
  GRAMMAR.forEach(t => { byId[t.id] = t; });

  blocks.forEach(blk => {
    const t = byId[blk.topic];
    if (!t || !Array.isArray(blk.ex)) return;
    t.exercises = (t.exercises || []).concat(blk.ex);
    blk.ex.forEach(e => { if (e.type === 'order' && e.words) e.words = e.words.slice(); });
  });

  /* Stabile Nummern für die Fragen – auch für die Wiederholung falscher Antworten */
  GRAMMAR.forEach(t => {
    t.exercises.forEach((e, i) => { e._no = i + 1; e._tid = t.id; });
  });
})();

const LEVELS = ['A1', 'A2', 'B1', 'B2'];

/* Zusätzliche Beispielsätze zu jeder Redewendung (phrase-examples.js) */
(function mergePhraseExamples() {
  if (typeof PHRASE_EXAMPLES === 'undefined') return;
  (typeof PHRASES !== 'undefined' ? PHRASES : []).forEach(p => {
    const extra = PHRASE_EXAMPLES[p.id];
    if (!Array.isArray(extra) || !extra.length) return;
    p.examples = extra;
    /* Alles in einen Suchindex legen, damit die Suche auch Zusatzsätze findet */
    p.searchText = [p.de, p.deExpl, p.enExpl, p.example.de, p.example.en]
      .concat(extra.map(e => e.de + ' ' + e.en)).join(' ');
  });
})();

const ALL_PHRASES = typeof PHRASES !== 'undefined' ? PHRASES : [];
const CATS = typeof PHRASE_CATS !== 'undefined' ? PHRASE_CATS : [];
const DIALOGS = typeof LISTENING !== 'undefined' ? LISTENING : [];

const TAG_LABEL = {
  alltag: 'Alltag', umgang: 'umgangssprachlich', formell: 'formell',
  hoeflich: 'höflich', geschaeft: 'Beruf'
};

/* ---------------- Hilfsfunktionen ---------------- */
const $ = (sel, root) => (root || document).querySelector(sel);
const $$ = (sel, root) => Array.prototype.slice.call((root || document).querySelectorAll(sel));
const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const norm = (s) => String(s).toLowerCase()
  .replace(/[äöüß]/g, c => ({ 'ä': 'ae', 'ö': 'oe', 'ü': 'ue', 'ß': 'ss' }[c]))
  .replace(/[.,!?;:„“"'’()\-–—]/g, '')
  .replace(/\s+/g, ' ').trim();
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);

function toast(msg) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 2200);
}

function levelPill(lv) {
  return `<span class="pill ${lv.toLowerCase()}">${lv}</span>`;
}

/* ---------------- Navigation ---------------- */
const NAV = [
  { route: '#/', icon: 'home', label: 'Start', short: 'Start' },
  { route: '#/grammatik', icon: 'grammar', label: 'Grammatik', short: 'Gramm.' },
  { route: '#/wortschatz', icon: 'vocab', label: 'Wortschatz', short: 'Wörter' },
  { route: '#/phrasen', icon: 'phrase', label: 'Redewendungen', short: 'Wendungen' },
  { route: '#/hoeren', icon: 'headphones', label: 'Hören', short: 'Hören' },
  { route: '#/karten', icon: 'cards', label: 'Karteikarten', short: 'Karten' },
  { route: '#/fortschritt', icon: 'chart', label: 'Fortschritt', short: 'Stand' }
];

function renderSidebar(active) {
  const sb = $('#sidebar');
  const gDone = GRAMMAR.filter(t => Store.grammarDone(t.id)).length;
  const hDone = DIALOGS.filter(d => Store.listeningDone(d.id)).length;

  const items = NAV.map(n => {
    let badge = '';
    if (n.route === '#/grammatik') badge = `<span class="badge">${gDone}/${GRAMMAR.length}</span>`;
    if (n.route === '#/hoeren') badge = `<span class="badge">${hDone}/${DIALOGS.length}</span>`;
    const on = active === n.route ? ' active' : '';
    return `<a class="nav-item${on}" href="${n.route}">${icon(n.icon)}<span class="lb-full">${n.label}</span><span class="lb-short">${n.short}</span>${badge}</a>`;
  }).join('');

  const streak = Store.streak();
  sb.innerHTML = `
    <a class="brand" href="#/">
      <span class="brand-mark"><i></i><i></i><i></i></span>
      <span class="brand-text">
        <b>Deutsch lernen</b>
        <span>A1 – B2 · Grammatik, Wortschatz &amp; Hören</span>
      </span>
    </a>
    <div class="nav-label">Bereiche</div>
    ${items}
    <div class="sidebar-foot">
      <div>${icon('flame')} <b>${streak}</b> ${streak === 1 ? 'Tag' : 'Tage'} in Folge</div>
      <div style="margin-top:5px">Alle Fortschritte werden lokal im Browser gespeichert.</div>
    </div>`;
}

/* ---------------- Router ---------------- */
const App = {
  route: '',
  ex: null,          // laufende Übung
  listen: null,      // laufender Hörtext
  deck: null         // Karteikarten-Zustand
};

function go(route) {
  if (location.hash === route) render();
  else location.hash = route;
}

function parseRoute() {
  const h = location.hash.replace(/^#\/?/, '');
  const parts = h.split('/').filter(Boolean);
  return { name: parts[0] || 'home', arg: parts[1] || '', arg2: parts[2] || '' };
}

function render() {
  const r = parseRoute();
  App.route = r.name;
  if (typeof Speech !== 'undefined') Speech.stop();
  App.listen = null;

  let activeNav = '#/' + r.name;
  if (r.name === 'home') activeNav = '#/';
  if (r.name === 'lektion') activeNav = '#/grammatik';
  if (r.name === 'wortschatz') activeNav = '#/wortschatz';
  if (r.name === 'hoeren') activeNav = '#/hoeren';
  renderSidebar(activeNav);

  const main = $('#main');
  window.scrollTo(0, 0);

  switch (r.name) {
    case 'home': return viewHome(main);
    case 'grammatik': return viewGrammar(main);
    case 'lektion': return viewLesson(main, r.arg);
    case 'wortschatz':
      return r.arg === 'eintrag' ? viewWortEintrag(main, r.arg2) : viewWortschatz(main);
    case 'phrasen': return viewPhrases(main);
    case 'hoeren':
      return r.arg === 'text' ? viewListenText(main, r.arg2) : viewListening(main);
    case 'karten': return viewCards(main);
    case 'fortschritt': return viewProgress(main);
    default: return viewHome(main);
  }
}

window.addEventListener('hashchange', render);

/* ============================================================
   1. Startseite
   ============================================================ */
function viewHome(main) {
  const gDone = GRAMMAR.filter(t => Store.grammarDone(t.id)).length;
  const hDone = DIALOGS.filter(d => Store.listeningDone(d.id)).length;
  const wDone = VOCAB_ALL.filter(e => Store.vocabDone(e.id)).length;
  const totalEx = GRAMMAR.reduce((s, t) => s + t.exercises.length, 0);
  const streak = Store.streak();

  const byLevel = LEVELS.map(lv => ({
    lv,
    n: GRAMMAR.filter(t => t.level === lv).length,
    done: GRAMMAR.filter(t => t.level === lv && Store.grammarDone(t.id)).length
  }));

  // Nächste empfohlene Lektion: erste nicht geschaffte
  const next = GRAMMAR.find(t => !Store.grammarDone(t.id)) || GRAMMAR[0];
  const nextH = DIALOGS.find(d => !Store.listeningDone(d.id)) || DIALOGS[0];

  main.innerHTML = `
    <section class="hero">
      <h1>Deutsch lernen, <em>Schritt für Schritt</em></h1>
      <p>Grammatik von A1 bis B2 mit Übungen, {N} Redewendungen, {V} Wortschatz-Einträge zu Synonymen, Antonymen und Wortfamilien – und Hörtexte in jeder Geschwindigkeit, die du brauchst.</p>
      <div class="hero-actions">
        <a class="btn solid" href="#/lektion/${next.id}">${icon('play')} Weiter lernen: ${esc(next.title)}</a>
        <a class="btn" href="#/hoeren/text/${nextH.id}">${icon('headphones')} Hörtext öffnen</a>
      </div>
      <div class="stat-row">
        <div class="stat"><b>${GRAMMAR.length}</b><span>Grammatikthemen</span></div>
        <div class="stat"><b>${VOCAB_TOTAL}</b><span>Wortschatz-Einträge</span></div>
        <div class="stat"><b>${totalEx}</b><span>Übungen</span></div>
        <div class="stat"><b>${ALL_PHRASES.length}</b><span>Redewendungen</span></div>
        <div class="stat"><b>${DIALOGS.length}</b><span>Hörtexte</span></div>
      </div>
    </section>

    <div class="grid c2" style="margin-top:22px">
      <a class="mod-card" href="#/grammatik">
        <div class="ico-wrap">${icon('grammar')}</div>
        <h3>Grammatik &amp; Übungen</h3>
        <p>Regeln, Tabellen, Beispiele und typische Fehler – danach zwölf Übungen in vier Formaten.</p>
        <div class="meta"><span class="bar gruen" style="flex:1"><i style="width:${pct(gDone, GRAMMAR.length)}%"></i></span> ${gDone}/${GRAMMAR.length}</div>
      </a>
      <a class="mod-card" href="#/phrasen">
        <div class="ico-wrap">${icon('phrase')}</div>
        <h3>Redewendungen</h3>
        <p>Erst die Erklärung auf Deutsch, auf Klick zusätzlich auf Englisch. Mit Beispiel und Aussprache.</p>
        <div class="meta"><span>${CATS.length - 1} Kategorien · ${ALL_PHRASES.length} Wendungen</span></div>
      </a>
      <a class="mod-card" href="#/wortschatz">
        <div class="ico-wrap">${icon('vocab')}</div>
        <h3>Wortschatz</h3>
        <p>Synonyme, Antonyme und Wortfamilien: was ein Wort vom anderen unterscheidet – und wie Präfixe die Bedeutung drehen.</p>
        <div class="meta"><span class="bar" style="flex:1"><i style="width:${pct(wDone, VOCAB_TOTAL)}%"></i></span> ${wDone}/${VOCAB_TOTAL}</div>
      </a>
      <a class="mod-card" href="#/hoeren">
        <div class="ico-wrap">${icon('headphones')}</div>
        <h3>Hörverstehen</h3>
        <p>Dialoge von A1 bis B2 mit einstellbarer Geschwindigkeit, Transkript und Fragen.</p>
        <div class="meta"><span class="bar" style="flex:1"><i style="width:${pct(hDone, DIALOGS.length)}%"></i></span> ${hDone}/${DIALOGS.length}</div>
      </a>
    </div>

    <div class="section-title" style="margin-top:34px">
      <h2>Dein Stand nach Niveau</h2>
      <span>${streak > 0 ? `${streak} ${streak === 1 ? 'Tag' : 'Tage'} in Folge aktiv` : 'Fang heute an'}</span>
    </div>
    <div class="grid c4">
      ${byLevel.map(b => `
        <a class="card" href="#/grammatik/${b.lv}" style="display:block">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
            ${levelPill(b.lv)}
            <span style="font-size:12.5px;color:var(--muted);font-variant-numeric:tabular-nums">${b.done}/${b.n}</span>
          </div>
          <div class="bar gruen"><i style="width:${pct(b.done, b.n)}%"></i></div>
          <div style="font-size:12.5px;color:var(--muted);margin-top:9px">${pct(b.done, b.n)} % abgeschlossen</div>
        </a>`).join('')}
    </div>

    <div class="section-title" style="margin-top:34px">
      <h2>Wie diese App funktioniert</h2>
      <span>Drei Schritte</span>
    </div>
    <div class="grid c3">
      <div class="card"><div class="ico-wrap" style="width:34px;height:34px;border-radius:9px;background:var(--paper-2);display:grid;place-items:center;margin-bottom:12px">${icon('book')}</div>
        <h3 style="font-size:15px;margin-bottom:6px">1 · Lesen</h3>
        <p style="font-size:13.5px;color:var(--muted);margin:0">Jedes Thema erklärt die Regel auf Deutsch, mit Tabellen und Beispielsätzen zum Anhören.</p></div>
      <div class="card"><div class="ico-wrap" style="width:34px;height:34px;border-radius:9px;background:var(--paper-2);display:grid;place-items:center;margin-bottom:12px">${icon('target')}</div>
        <h3 style="font-size:15px;margin-bottom:6px">2 · Üben</h3>
        <p style="font-size:13.5px;color:var(--muted);margin:0">Lücken, Multiple Choice, Satzbau und Richtig/Falsch – mit Erklärung zu jeder Antwort.</p></div>
      <div class="card"><div class="ico-wrap" style="width:34px;height:34px;border-radius:9px;background:var(--paper-2);display:grid;place-items:center;margin-bottom:12px">${icon('sound')}</div>
        <h3 style="font-size:15px;margin-bottom:6px">3 · Hören</h3>
        <p style="font-size:13.5px;color:var(--muted);margin:0">Dialoge langsam oder schnell hören, Transkript einblenden und Fragen beantworten.</p></div>
    </div>
  `.replace('{N}', ALL_PHRASES.length).replace('{V}', VOCAB_TOTAL);
}

/* ============================================================
   2. Grammatik – Übersicht
   ============================================================ */
function viewGrammar(main, level) {
  const r = parseRoute();
  const active = LEVELS.indexOf((r.arg || '').toUpperCase()) > -1 ? r.arg.toUpperCase() : 'alle';

  const tabs = ['alle'].concat(LEVELS).map(lv => {
    const n = lv === 'alle' ? GRAMMAR.length : GRAMMAR.filter(t => t.level === lv).length;
    const link = lv === 'alle' ? '#/grammatik' : '#/grammatik/' + lv;
    return `<a class="level-tab${active === lv ? ' active' : ''}" href="${link}">${lv === 'alle' ? 'Alle' : lv}<span class="n">${n}</span></a>`;
  }).join('');

  const all = GRAMMAR.filter(t => active === 'alle' || t.level === active);
  const list = all.filter(t => grammarFilter === 'alle' ? true : (grammarFilter === 'offen' ? !Store.grammarDone(t.id) : Store.grammarDone(t.id)));

  const rows = list.map((t, i) => {
    const g = Store.grammarOf(t.id);
    const done = g.best >= 70;
    return `
      <a class="topic-row" href="#/lektion/${t.id}">
        <span class="num">${String(i + 1).padStart(2, '0')}</span>
        <span class="body">
          <h3>${esc(t.title)} ${levelPill(t.level)} ${done ? '<span class="pill done">geschafft</span>' : ''}</h3>
          <div class="de">${esc(t.deTitle)}</div>
        </span>
        <span class="progress-mini">
          <span class="bar ${done ? 'gruen' : ''}"><i style="width:${g.best}%"></i></span>
          <span>${g.tries ? 'Best: ' + g.best + ' %' : 'noch nicht geübt'}</span>
        </span>
        ${icon('arrowRight')}
      </a>`;
  }).join('');

  const doneCount = GRAMMAR.filter(t => Store.grammarDone(t.id)).length;

  main.innerHTML = `
    <div class="page-head">
      <div class="eyebrow">Grammatik · A1 bis B2</div>
      <h1>Grammatik lernen und üben</h1>
      <div class="sub">${GRAMMAR.length} Themen, ${GRAMMAR.reduce((s, t) => s + t.exercises.length, 0)} Übungen. Jedes Thema hat zwölf Fragen in vier Formaten – ab 70 % gilt es als geschafft. Bisher: ${doneCount} von ${GRAMMAR.length}.</div>
    </div>
    <div class="level-tabs" style="margin-bottom:12px">${tabs}</div>
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:18px;flex-wrap:wrap">
      <span style="font-size:11.5px;color:var(--muted);letter-spacing:.04em">Status</span>
      ${[['alle', 'Alle'], ['offen', 'Noch offen'], ['fertig', 'Geschafft']].map(f => `<button class="cat-tab${grammarFilter === f[0] ? ' active' : ''}" data-filter="${f[0]}">${f[1]}</button>`).join('')}
    </div>
    <div class="topic-list">${rows || '<div class="empty"><h3>Keine Themen in dieser Auswahl</h3><p>Wähle einen anderen Filter.</p></div>'}</div>
  `;

  $$('[data-filter]', main).forEach(b => b.addEventListener('click', () => {
    grammarFilter = b.dataset.filter;
    viewGrammar(main);
  }));
}

let grammarFilter = 'alle';

/* ============================================================
   3. Lektion (Lesen + Übungen)
   ============================================================ */
function viewLesson(main, id) {
  const t = GRAMMAR.find(x => x.id === id);
  if (!t) {
    main.innerHTML = `<div class="empty"><h3>Dieses Thema gibt es nicht.</h3><p><a class="btn" href="#/grammatik">Zur Übersicht</a></p></div>`;
    return;
  }
  const g = Store.grammarOf(t.id);
  const idx = GRAMMAR.indexOf(t);
  const wrongNos = Store.grammarWrong(t.id);

  main.innerHTML = `
    <div class="lesson-head">
      <div class="crumb"><a href="#/grammatik">Grammatik</a> ${icon('arrowRight')} <a href="#/grammatik/${t.level}">${t.level}</a></div>
      <h1>${esc(t.title)}</h1>
      <div class="de-title">${esc(t.deTitle)}</div>
      <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:14px">
        ${levelPill(t.level)}
        <span class="pill plain">${t.exercises.length} Übungen</span>
        ${g.tries ? `<span class="pill ${g.best >= 70 ? 'done' : 'plain'}">Bestes Ergebnis: ${g.best} %</span>` : ''}
      </div>
      <p style="color:var(--ink-2);font-size:15.5px;margin-top:16px;max-width:70ch">${esc(t.tagline)}</p>
    </div>

    ${t.sections.map(s => `
      <div class="block prose">
        <h3>${esc(s.h)}</h3>
        <p>${s.p}</p>
      </div>`).join('')}

    ${(t.tables || []).map(tb => `
      <div class="card block" style="padding:0;overflow:hidden">
        <div style="padding:13px 18px;border-bottom:1px solid var(--line);font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)">${esc(tb.caption)}</div>
        <div style="overflow-x:auto">
          <table class="rule-table">
            <thead><tr>${tb.head.map((h, i) => `<th class="${i === 0 ? 'de' : ''}">${esc(h)}</th>`).join('')}</tr></thead>
            <tbody>${tb.rows.map(row => `<tr>${row.map((c, i) => `<td class="${i === 0 ? 'de' : ''}">${c}</td>`).join('')}</tr>`).join('')}</tbody>
          </table>
        </div>
      </div>`).join('')}

    ${(t.examples || []).length ? `
      <div class="block">
        <h3 style="font-size:15px;margin-bottom:12px">Beispiele – zum Anhören</h3>
        <ul class="example-list">
          ${t.examples.map((e, i) => `
            <li class="example">
              <button class="play" data-say="${esc(e.de)}" aria-label="Satz anhören">${icon('play')}</button>
              <span class="txt"><div class="de-s">${esc(e.de)}</div><div class="tr">${esc(e.en)}</div></span>
            </li>`).join('')}
        </ul>
        <p style="font-size:12px;color:var(--muted);margin-top:10px">Geschwindigkeit der Sprachausgabe: <a href="#/hoeren" style="text-decoration:underline">im Hörbereich einstellbar</a>.</p>
      </div>` : ''}

    ${(t.mistakes || []).length ? `
      <div class="block">
        <h3 style="font-size:15px;margin-bottom:12px">Typische Fehler</h3>
        <ul class="warn-list">
          ${t.mistakes.map(m => `
            <li>
              <b>✗ ${m.wrong}</b>
              <span class="right">${m.right}</span>
              <div style="font-size:13.5px;color:var(--ink-2);margin-top:5px">${m.why}</div>
            </li>`).join('')}
        </ul>
      </div>` : ''}

    <div class="card" style="margin-top:26px;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap">
      <div>
        <h3 style="font-size:16px">Jetzt üben</h3>
        <p style="font-size:13.5px;color:var(--muted);margin:4px 0 0">${t.exercises.length} Fragen zu diesem Thema: Multiple Choice, Lücken, Satzbau und Richtig/Falsch. Du kannst die Übung jederzeit wiederholen.</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        ${wrongNos.length ? `<button class="btn ghost" id="repeatEx">${icon('target')} ${wrongNos.length} falsche wiederholen</button>` : ''}
        <button class="btn accent" id="startEx">${icon('target')} Übung starten</button>
      </div>
    </div>

    <div id="exHost"></div>

    <div class="ex-foot" style="margin-top:30px;border-top:1px solid var(--line);padding-top:16px">
      ${idx > 0 ? `<a class="btn ghost small" href="#/lektion/${GRAMMAR[idx - 1].id}">${icon('arrowLeft')} ${esc(GRAMMAR[idx - 1].title)}</a>` : '<span></span>'}
      ${idx < GRAMMAR.length - 1 ? `<a class="btn ghost small" href="#/lektion/${GRAMMAR[idx + 1].id}">${esc(GRAMMAR[idx + 1].title)} ${icon('arrowRight')}</a>` : '<span></span>'}
    </div>
  `;

  $$('.play[data-say]', main).forEach(b => {
    b.addEventListener('click', () => {
      Speech.unlock();
      Speech.speak(b.dataset.say, { rate: Store.stats().speechRate || 0.95 });
      b.classList.add('playing');
      setTimeout(() => b.classList.remove('playing'), 800);
    });
  });

  $('#startEx').addEventListener('click', (e) => {
    const btn = e.currentTarget;
    startExercise(t, $('#exHost'));
    btn.disabled = true;
    btn.innerHTML = icon('target') + ' Übung läuft …';
    const r = $('#repeatEx');
    if (r) r.disabled = true;
    setTimeout(() => $('#exHost').scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  });

  const repBtn = $('#repeatEx');
  if (repBtn) repBtn.addEventListener('click', () => {
    startExercise(t, $('#exHost'), 'repeat');
    $('#startEx').disabled = true;
    repBtn.disabled = true;
    repBtn.innerHTML = icon('target') + ' Wiederholung läuft …';
    setTimeout(() => $('#exHost').scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  });
}

/* ============================================================
   4. Übungs-Engine
   ============================================================ */
function typeLabel(type) {
  return { choice: 'Multiple Choice', fill: 'Lücke', order: 'Satzbau', tf: 'Richtig oder falsch' }[type] || 'Übung';
}

function startExercise(topic, host, mode) {
  const all = topic.exercises;
  /* 'tipp' = nur nachschlagen, 'repeat' = nur die zuletzt falschen Fragen */
  const wrongNos = mode === 'repeat' ? Store.grammarWrong(topic.id) : [];
  let items = all;
  if (wrongNos && wrongNos.length) {
    const picked = all.filter(e => wrongNos.indexOf(e._no) > -1);
    if (picked.length) items = picked;
  }
  App.ex = {
    topic,
    mode: mode || 'all',
    items: items.slice(),
    i: 0,
    answers: [],
    answered: false
  };
  host.innerHTML = '<div id="exCard"></div>';
  renderQuestion();
}

/* Fortschritt nach Typ innerhalb der laufenden Übung */
function typeStats() {
  const done = {};
  App.ex.items.forEach((q, i) => {
    if (i > App.ex.i) return;
    done[q.type] = done[q.type] || { n: 0, ok: 0 };
    done[q.type].n++;
    const a = App.ex.answers.find(x => x.q === q);
    if (a && a.right) done[q.type].ok++;
  });
  return done;
}

function renderQuestion() {
  const st = App.ex;
  const host = $('#exCard');
  if (!host) return;
  const q = st.items[st.i];
  const n = st.items.length;

  const prompt = esc(q.q).replace(/___/g, '<span class="gap">___</span>');
  let inputHTML = '';

  if (q.type === 'choice') {
    inputHTML = `<div class="opt-list">${q.options.map((o, i) =>
      `<button class="opt" data-i="${i}"><span class="key">${String.fromCharCode(65 + i)}</span><span>${esc(o)}</span></button>`).join('')}</div>`;
  } else if (q.type === 'tf') {
    inputHTML = `<div class="tf-row">
      <button class="opt" data-b="1"><span class="key">✓</span><span>Richtig</span></button>
      <button class="opt" data-b="0"><span class="key">✗</span><span>Falsch</span></button>
    </div>`;
  } else if (q.type === 'fill') {
    inputHTML = `<div class="text-answer">
      <input type="text" id="fillIn" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Antwort eingeben …">
      <button class="btn" id="fillOk">Prüfen</button>
    </div>`;
  } else if (q.type === 'order') {
    inputHTML = `<div class="order-slot" id="slot"></div>
      <div class="order-bank" id="bank">${shuffleWords(q.words).map((w, i) =>
        `<button class="chip" data-w="${esc(w)}">${esc(w)}</button>`).join('')}</div>
      <button class="btn" id="orderOk">Prüfen</button>`;
  }

  host.innerHTML = `
    <div class="ex-wrap" style="margin-top:26px">
      <div class="ex-top">
        <span class="ex-count">Frage ${st.i + 1} / ${n}</span>
        <span class="bar"><i style="width:${pct(st.i, n)}%"></i></span>
        <span class="pill plain" style="font-size:11px">${typeLabel(q.type)}</span>
      </div>
      ${st.mode === 'repeat' ? `<div class="ex-mode-note">${icon('target')} Wiederholung: nur die Fragen, die du zuletzt nicht richtig hattest.</div>` : ''}
      <div class="q-card">
        <div class="q-type">${esc(st.topic.title)}${q._no ? ` · Aufgabe ${q._no}` : ''}</div>
        <div class="q-prompt">${prompt}</div>
        ${inputHTML}
        <div id="fb"></div>
      </div>
    </div>`;

  const card = $('.q-card', host);

  if (q.type === 'choice') {
    $$('.opt', card).forEach(btn => btn.addEventListener('click', () => {
      if (st.answered) return;
      const pick = +btn.dataset.i;
      const right = pick === q.answer;
      lockOptions(card, q.answer, pick);
      finishQuestion(right, q.options[pick], q.options[q.answer], q);
    }));
  }

  if (q.type === 'tf') {
    $$('.opt', card).forEach(btn => btn.addEventListener('click', () => {
      if (st.answered) return;
      const pick = btn.dataset.b === '1';
      const right = pick === q.answer;
      $$('.opt', card).forEach(b => {
        b.classList.add('locked');
        const bv = b.dataset.b === '1';
        if (bv === q.answer) b.classList.add('correct');
        else if (b === btn) b.classList.add('wrong');
      });
      finishQuestion(right, pick ? 'Richtig' : 'Falsch', q.answer ? 'Richtig' : 'Falsch', q);
    }));
  }

  if (q.type === 'fill') {
    const inp = $('#fillIn', card);
    const check = () => {
      if (st.answered) return;
      const val = inp.value.trim();
      if (!val) { inp.focus(); return; }
      const accepted = q.answer.map(norm);
      const right = accepted.indexOf(norm(val)) > -1;
      inp.classList.add(right ? 'ok' : 'bad');
      inp.readOnly = true;
      $('#fillOk', card).disabled = true;
      finishQuestion(right, val, q.answer[0], q);
    };
    $('#fillOk', card).addEventListener('click', check);
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
    setTimeout(() => inp.focus(), 80);
  }

  if (q.type === 'order') {
    const slot = $('#slot', card), bank = $('#bank', card);
    const picked = [];
    $$('.chip', bank).forEach(ch => ch.addEventListener('click', () => {
      if (st.answered || ch.classList.contains('ghost')) return;
      ch.classList.add('ghost');
      const c = document.createElement('button');
      c.className = 'chip';
      c.textContent = ch.dataset.w;
      c.dataset.w = ch.dataset.w;
      c.dataset.src = Array.prototype.indexOf.call($$('.chip', bank), ch);
      c.addEventListener('click', () => {
        if (st.answered) return;
        const src = $$('.chip', bank)[+c.dataset.src];
        if (src) src.classList.remove('ghost');
        c.remove();
      });
      slot.appendChild(c);
    }));
    $('#orderOk', card).addEventListener('click', () => {
      if (st.answered) return;
      const chips = $$('.chip', slot);
      const sentence = chips.map(c => c.textContent).join(' ');
      if (!sentence) { toast('Baue zuerst einen Satz.'); return; }
      const right = q.answer.map(norm).indexOf(norm(sentence)) > -1;
      if (right) {
        chips.forEach(c => { c.style.borderColor = 'var(--gruen)'; c.style.background = 'var(--gruen-soft)'; });
      }
      finishQuestion(right, sentence, q.answer[0], q);
    });
  }
}

function shuffleWords(words) {
  const a = words.slice();
  // deterministisch genug gemischt, aber nie identisch mit der Lösung
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

function lockOptions(card, correctIdx, pickIdx) {
  $$('.opt', card).forEach(b => {
    b.classList.add('locked');
    const i = +b.dataset.i;
    if (i === correctIdx) b.classList.add('correct');
    else if (i === pickIdx) b.classList.add('wrong');
    else b.classList.add('dim');
  });
}

function finishQuestion(right, mine, correct, q) {
  const st = App.ex;
  st.answered = true;
  st.answers.push({ q, right, mine, correct });

  const fb = $('#fb');
  fb.innerHTML = `
    <div class="feedback ${right ? 'ok' : 'no'}">
      <b>${right ? 'Richtig!' : 'Nicht ganz'}</b>
      ${right ? '' : `Deine Antwort: <span class="ans">${esc(mine)}</span> · Richtig wäre: <span class="ans">${esc(correct)}</span><br>`}
      ${q.why || ''}
    </div>
    <div class="ex-foot">
      <span style="font-size:12.5px;color:var(--muted)">${st.i + 1 < st.items.length ? 'Weiter zur nächsten Frage' : 'Das war die letzte Frage'}</span>
      <button class="btn" id="nextQ">${st.i + 1 < st.items.length ? 'Weiter' : 'Ergebnis ansehen'} ${icon('arrowRight')}</button>
    </div>`;

  $('#nextQ').addEventListener('click', () => {
    st.i++;
    st.answered = false;
    if (st.i < st.items.length) renderQuestion();
    else showResult();
  });
}

function showResult() {
  const st = App.ex;
  const host = $('#exCard');
  const n = st.items.length;
  const right = st.answers.filter(a => a.right).length;
  const score = pct(right, n);
  const prev = Store.grammarOf(st.topic.id);
  /* Nur ein vollständiger Durchgang zählt für die Themenwertung */
  if (st.mode !== 'repeat') Store.grammarResult(st.topic.id, score);
  Store.grammarWrong(st.topic.id, st.answers.filter(a => !a.right).map(a => a.q._no).filter(Boolean));
  Store.touchDay(1);
  renderSidebar('#/grammatik');

  let msg = 'Weiter dranbleiben – lies die Regeln noch einmal und versuch es erneut.';
  if (score === 100) msg = 'Perfekt! Dieses Thema sitzt.';
  else if (score >= 80) msg = 'Sehr gut – nur noch Kleinigkeiten.';
  else if (score >= 70) msg = 'Bestanden. Ein zweiter Durchgang festigt es.';
  else if (score >= 40) msg = 'Gute Basis. Schau dir die typischen Fehler noch einmal an.';

  const wrong = st.answers.filter(a => !a.right);

  /* Auswertung nach Aufgabentyp */
  const byType = {};
  st.answers.forEach(a => {
    const k = a.q.type;
    byType[k] = byType[k] || { n: 0, ok: 0 };
    byType[k].n++;
    if (a.right) byType[k].ok++;
  });
  const typeRows = Object.keys(byType).map(k => {
    const v = byType[k];
    const p = pct(v.ok, v.n);
    return `<div class="type-row">
      <span class="type-name">${typeLabel(k)}</span>
      <span class="bar small"><i style="width:${p}%;background:${p >= 70 ? 'var(--gruen)' : p >= 40 ? 'var(--gold)' : 'var(--rot)'}"></i></span>
      <span class="type-val">${v.ok}/${v.n}</span>
    </div>`;
  }).join('');

  host.innerHTML = `
    <div class="card result-card" style="margin-top:26px">
      <div class="score">${score}<small> %</small></div>
      <h2>${right} von ${n} richtig</h2>
      <p class="msg">${msg}${prev.best > score ? `<br><span style="font-size:12.5px">Dein bisheriges Bestes: ${prev.best} %</span>` : ''}</p>
      <div class="result-actions">
        <button class="btn" id="again">${icon('refresh')} Noch einmal</button>
        ${wrong.length ? `<button class="btn ghost" id="repeatWrong">${icon('target')} Nur die ${wrong.length} falschen</button>` : ''}
        <a class="btn ghost" href="#/lektion/${st.topic.id}">${icon('book')} Lektion lesen</a>
        <a class="btn ghost" href="#/grammatik">Zur Übersicht</a>
      </div>
      <div class="type-breakdown">${typeRows}</div>
      ${wrong.length ? `
        <div class="wrong-list">
          <h3 style="font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);margin-bottom:6px">Das solltest du wiederholen</h3>
          ${wrong.map(w => `
            <div class="wrong-item">
              <div class="q">${w.q._no ? `<span class="w-no">${w.q._no}</span>` : ''}${esc(w.q.q)}</div>
              <div style="margin-top:4px"><span class="yours">${esc(w.mine)}</span> → <span class="ans">${esc(w.correct)}</span></div>
              <div style="margin-top:3px;font-size:13px;color:var(--ink-2)">${w.q.why || ''}</div>
            </div>`).join('')}
        </div>` : ''}
    </div>`;

  $('#again').addEventListener('click', () => startExercise(st.topic, $('#exHost')));
  const rep = $('#repeatWrong');
  if (rep) rep.addEventListener('click', () => startExercise(st.topic, $('#exHost'), 'repeat'));
}

/* ============================================================
   4b. Wortschatz – Synonyme, Antonyme, Wortfamilien
   ============================================================ */
const VOCAB_KINDS = {
  syn: {
    key: 'syn',
    label: 'Synonyme',
    icon: 'vocab',
    lead: 'Wörter mit gleicher oder sehr ähnlicher Bedeutung',
    long: 'Synonyme bedeuten fast dasselbe. Der Unterschied liegt im Ton, im Kontext und in der Kombination mit anderen Wörtern – genau das entscheidet, ob ein Satz natürlich klingt.'
  },
  ant: {
    key: 'ant',
    label: 'Antonyme',
    icon: 'swap',
    lead: 'Wörter mit entgegengesetzter Bedeutung',
    long: 'Antonyme bilden ein Paar aus zwei Gegenpolen. Wer beide Pole kennt, kann genauer beschreiben und muss nicht mit „nicht + Adjektiv“ arbeiten.'
  },
  wf: {
    key: 'wf',
    label: 'Wortfamilien',
    icon: 'tree',
    lead: 'Gleicher Wortstamm, anderes Präfix',
    long: 'Ein Stamm, viele Präfixe: be-, ent-, ver-, auf-, aus- verändern die Bedeutung systematisch. Wer das Muster einmal erkennt, kann neue Wörter oft erraten, statt sie zu lernen.'
  }
};

const VOCAB_BY_KIND = {
  syn: typeof SYNONYMS !== 'undefined' ? SYNONYMS : [],
  ant: typeof ANTONYMS !== 'undefined' ? ANTONYMS : [],
  wf: typeof WORDFAMILIES !== 'undefined' ? WORDFAMILIES : []
};
const VOCAB_KIND_ORDER = ['syn', 'ant', 'wf'];
const VOCAB_ALL = VOCAB_KIND_ORDER.reduce((a, k) => a.concat(VOCAB_BY_KIND[k]), []);
const VOCAB_TOTAL = VOCAB_ALL.length;

function vocabKindOf(id) {
  const p = String(id).slice(0, 2);
  return p === 'sy' ? 'syn' : p === 'an' ? 'ant' : 'wf';
}
function vocabFind(id) {
  return VOCAB_ALL.find(e => e.id === id);
}

/* Suchindex für alle drei Arten – Präfixe, Wortformen, Erklärungen */
VOCAB_ALL.forEach(e => {
  if (e._hay) return;
  const parts = [e.title, e.core, e.gloss, e.contrast]
    .concat((e.words || []).map(w => [w.de, w.gloss, w.note, (w.split || []).join('')].join(' ')))
    .concat((e.examples || []).map(x => x.de + ' ' + x.en));
  e._hay = norm(parts.join(' '));
});

/* Eintrag mit Präfix-Zerlegung: [ ['', 'gehen'], ['auf', 'gehen'] ] */
function priorFixChips(entry) {
  return (entry.words || []).map(w => {
    if (Array.isArray(w.split) && w.split.length === 2) {
      return `<span class="pfx-chip"><em>${esc(w.split[0])}</em>${esc(w.split[1])}</span>`;
    }
    return `<span class="pfx-chip">${esc(w.de)}</span>`;
  }).join('');
}

/* Anzeige eines Wortes mit farbigem Präfix */
function splitWord(split) {
  if (!Array.isArray(split) || split.length !== 2) return '';
  const pre = split[0] ? `<b class="pre">${esc(split[0])}</b>` : '<b class="pre">·</b>';
  return pre + `<span class="stem">${esc(split[1])}</span>`;
}

/* ---------- Übersicht ---------- */
const vocabState = { kind: 'syn', level: 'alle', q: '', nurOffen: false };

function viewWortschatz(main) {
  const tabs = VOCAB_KIND_ORDER.map(k => {
    const K = VOCAB_KINDS[k];
    const n = VOCAB_BY_KIND[k].length;
    return `<button class="vocab-tab${vocabState.kind === k ? ' active' : ''}" data-kind="${k}">
      ${icon(K.icon)}<span class="vt-lb">${K.label}</span><span class="vt-n">${n}</span></button>`;
  }).join('');

  const lvTabs = ['alle'].concat(LEVELS).map(lv => {
    const n = lv === 'alle'
      ? VOCAB_BY_KIND[vocabState.kind].length
      : VOCAB_BY_KIND[vocabState.kind].filter(e => e.level === lv).length;
    return `<button class="level-tab${vocabState.level === lv ? ' active' : ''}" data-lv="${lv}">${lv === 'alle' ? 'Alle' : lv}<span class="n">${n}</span></button>`;
  }).join('');

  const doneTotal = VOCAB_ALL.filter(e => Store.vocabDone(e.id)).length;

  main.innerHTML = `
    <div class="page-head">
      <div class="eyebrow">Wortschatz · ${VOCAB_TOTAL} Einträge</div>
      <h1>Wörter, die zusammengehören</h1>
      <div class="sub">Synonyme, Antonyme und Wortfamilien – jeweils mit einer Erklärung auf Deutsch und einer Übung dazu. Ab 70 % gilt ein Eintrag als geschafft. Bisher: ${doneTotal} von ${VOCAB_TOTAL}.</div>
    </div>

    <div class="vocab-tabs">${tabs}</div>
    <div class="vocab-lead" id="vocabLead">${esc(VOCAB_KINDS[vocabState.kind].long)}</div>

    <div class="search-wrap" style="margin-top:16px">
      <span class="mag">${icon('search')}</span>
      <input type="search" id="vSearch" placeholder="Suchen – z. B. „gehen“, „ver-“, „groß“, „steigen“ …" value="${esc(vocabState.q)}">
    </div>

    <div style="display:flex;align-items:center;gap:8px;margin-bottom:18px;flex-wrap:wrap">
      ${lvTabs}
      <span class="vsep" style="width:1px;height:20px;background:var(--line);margin:0 4px"></span>
      <button class="cat-tab${vocabState.nurOffen ? ' active' : ''}" data-open="1">Nur offene</button>
    </div>

    <div id="vocabList" class="vocab-grid"></div>
    <div class="empty" id="vEmpty" style="display:none"><h3>Nichts gefunden</h3><p>Versuch ein anderes Stichwort oder setz den Filter zurück.</p></div>
  `;

  renderVocabList();

  $$('[data-kind]', main).forEach(b => b.addEventListener('click', () => {
    vocabState.kind = b.dataset.kind;
    vocabState.level = 'alle';
    viewWortschatz(main);
  }));

  $$('[data-lv]', main).forEach(b => b.addEventListener('click', () => {
    vocabState.level = b.dataset.lv;
    $$('[data-lv]', main).forEach(x => x.classList.toggle('active', x === b));
    renderVocabList();
  }));

  const openBtn = $('[data-open]', main);
  openBtn.addEventListener('click', () => {
    vocabState.nurOffen = !vocabState.nurOffen;
    openBtn.classList.toggle('active', vocabState.nurOffen);
    renderVocabList();
  });

  const inp = $('#vSearch', main);
  inp.addEventListener('input', e => {
    vocabState.q = e.target.value;
    renderVocabList();
  });
}

function renderVocabList() {
  const host = $('#vocabList');
  if (!host) return;
  const q = norm(vocabState.q);

  const list = VOCAB_BY_KIND[vocabState.kind].filter(e => {
    if (vocabState.level !== 'alle' && e.level !== vocabState.level) return false;
    if (vocabState.nurOffen && Store.vocabDone(e.id)) return false;
    if (!q) return true;
    return (e._hay || '').indexOf(q) > -1;
  });

  /* Treffer im Titel oder in einem der Wörter zuerst – dort sucht man meistens. */
  if (q) {
    const rank = e => {
      const head = norm([e.title, e.core].concat((e.words || []).map(w => w.de)).join(' '));
      return head.indexOf(q) > -1 ? 0 : 1;
    };
    list.sort((a, b) => rank(a) - rank(b));
  }

  const empty = $('#vEmpty');
  if (empty) empty.style.display = list.length ? 'none' : 'block';

  host.innerHTML = list.map(e => {
    const v = Store.vocabOf(e.id);
    const done = v.best >= 70;
    const kind = VOCAB_KINDS[vocabState.kind];
    const words = (e.words || []).slice(0, 4).map(w =>
      `<span class="vw">${esc(w.de)}</span>`).join('');
    return `
      <a class="vocab-card${done ? ' done' : ''}" href="#/wortschatz/eintrag/${e.id}">
        <div class="vc-top">
          <span class="vc-ico">${icon(kind.icon)}</span>
          <div class="vc-head">
            <h3>${esc(e.title)}</h3>
            <div class="vc-core">${esc(e.core || '')}</div>
          </div>
          ${levelPill(e.level)}
        </div>
        <div class="vc-words">${words}${(e.words || []).length > 4 ? `<span class="vw more">+${e.words.length - 4}</span>` : ''}</div>
        <div class="vc-foot">
          <span class="bar ${done ? 'gruen' : ''}"><i style="width:${v.best}%"></i></span>
          <span class="vc-score">${v.tries ? v.best + ' %' : 'neu'}</span>
          ${done ? '<span class="pill done">geschafft</span>' : ''}
        </div>
      </a>`;
  }).join('');
}

/* ---------- Detailseite ---------- */
function viewWortEintrag(main, id) {
  const e = vocabFind(id);
  if (!e) {
    main.innerHTML = `<div class="empty"><h3>Diesen Eintrag gibt es nicht.</h3><p><a class="btn" href="#/wortschatz">Zur Übersicht</a></p></div>`;
    return;
  }
  const kind = vocabKindOf(e.id);
  const K = VOCAB_KINDS[kind];
  const v = Store.vocabOf(e.id);
  const list = VOCAB_BY_KIND[kind];
  const idx = list.indexOf(e);
  const prev = idx > 0 ? list[idx - 1] : null;
  const next = idx < list.length - 1 ? list[idx + 1] : null;

  const wordRows = (e.words || []).map(w => `
    <li class="wd-row">
      <div class="wd-main">
        ${Array.isArray(w.split) ? `<span class="wd-de split">${splitWord(w.split)}</span>` : `<span class="wd-de">${esc(w.de)}</span>`}
        ${w.level ? levelPill(w.level) : ''}
        <button class="ico-btn" data-say="${esc(w.de.replace(/^(der|die|das)\s+/i, ''))}" title="Anhören" aria-label="Anhören">${icon('play')}</button>
      </div>
      ${w.gloss ? `<div class="wd-note">${esc(w.gloss)}</div>` : ''}
      ${w.note ? `<div class="wd-note">${esc(w.note)}</div>` : ''}
      ${w.example ? `<div class="wd-eg">„${esc(w.example)}“</div>` : ''}
    </li>`).join('');

  main.innerHTML = `
    <div class="crumb" style="margin-bottom:14px">
      <a href="#/wortschatz">Wortschatz</a> ${icon('arrowRight')}
      <a href="#/wortschatz">${K.label}</a> ${icon('arrowRight')}
      <span>${esc(e.title)}</span>
    </div>

    <div class="page-head" style="margin-bottom:20px">
      <div class="eyebrow">${icon(K.icon)} ${K.label}</div>
      <h1>${esc(e.title)}</h1>
      <div class="sub">${esc(e.core || '')}</div>
      <div style="display:flex;gap:9px;align-items:center;flex-wrap:wrap;margin-top:14px">
        ${levelPill(e.level)}
        <span class="pill plain">${(e.words || []).length} Wörter</span>
        ${v.tries ? `<span class="pill ${v.best >= 70 ? 'done' : 'plain'}">Bestes Ergebnis: ${v.best} %</span>` : '<span class="pill plain">noch nicht geübt</span>'}
        <button class="btn ghost small" id="sayAll">${icon('sound')} Alle anhören</button>
      </div>
    </div>

    ${kind === 'wf' ? `
    <div class="card block wf-card">
      <h3 style="font-size:15px;margin-bottom:4px">Der Stamm und seine Präfixe</h3>
      <p style="font-size:13px;color:var(--muted);margin:0 0 16px">Das Präfix steht farbig vor dem Stamm. Klick auf ein Wort, um es zu hören.</p>
      <div class="pfx-row">${priorFixChips(e)}</div>
      <div class="wf-map">
        ${(e.words || []).map(w => `
          <div class="wf-node" data-say="${esc(w.de.replace(/^(der|die|das)\s+/i, ''))}">
            <div class="wf-w">${Array.isArray(w.split) ? splitWord(w.split) : esc(w.de)}</div>
            <div class="wf-g">${esc(w.gloss || '')}</div>
            ${w.level ? `<div class="wf-l">${w.level}</div>` : ''}
          </div>`).join('')}
      </div>
    </div>` : ''}

    <div class="card block">
      <h3 style="font-size:15px;margin-bottom:12px">Die Wörter im Einzelnen</h3>
      <ul class="wd-list">${wordRows}</ul>
    </div>

    <div class="card block prose">
      <h3>Erklärung</h3>
      <p>${e.gloss || ''}</p>
    </div>

    ${e.contrast ? `
    <div class="card block contrast-card">
      <div class="cc-label">${icon('spark')} Worauf du achten solltest</div>
      <p>${e.contrast}</p>
    </div>` : ''}

    <div class="block">
      <h3 style="font-size:15px;margin-bottom:12px">Beispiele – zum Anhören</h3>
      <ul class="example-list">
        ${(e.examples || []).map(x => `
          <li class="example">
            <button class="play" data-say="${esc(x.de)}" aria-label="Satz anhören">${icon('play')}</button>
            <span class="txt"><div class="de-s">${esc(x.de)}</div><div class="tr">${esc(x.en)}</div></span>
          </li>`).join('')}
      </ul>
    </div>

    <div class="card" style="margin-top:26px;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap">
      <div>
        <h3 style="font-size:16px">Jetzt üben</h3>
        <p style="font-size:13.5px;color:var(--muted);margin:4px 0 0">Sechs bis acht Fragen zu diesem Eintrag: Bedeutung, Gegenteil, Präfix und Satzbau. Ab 70 % gilt er als geschafft.</p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="btn accent" id="startWEx">${icon('target')} Übung starten</button>
      </div>
    </div>
    <div id="wexHost"></div>

    <div class="ex-foot" style="margin-top:30px;border-top:1px solid var(--line);padding-top:16px">
      ${prev ? `<a class="btn ghost small" href="#/wortschatz/eintrag/${prev.id}">${icon('arrowLeft')} ${esc(prev.title)}</a>` : '<span></span>'}
      ${next ? `<a class="btn ghost small" href="#/wortschatz/eintrag/${next.id}">${esc(next.title)} ${icon('arrowRight')}</a>` : '<span></span>'}
    </div>
  `;

  const speak = (txt) => {
    Speech.unlock();
    Speech.speak(txt, { rate: Store.stats().speechRate || 0.95 });
  };

  $$('[data-say]', main).forEach(b => b.addEventListener('click', (ev) => {
    ev.stopPropagation();
    speak(b.dataset.say);
    b.classList.add('playing');
    setTimeout(() => b.classList.remove('playing'), 900);
  }));

  $('#sayAll').addEventListener('click', () => {
    const seq = (e.words || []).map(w => w.de.replace(/^(der|die|das)\s+/i, ''));
    speak(seq.join(', '));
    toast('Alle Wörter werden vorgelesen');
  });

  $('#startWEx').addEventListener('click', (ev) => {
    const btn = ev.currentTarget;
    startVocabExercise(e, $('#wexHost'));
    btn.disabled = true;
    btn.innerHTML = icon('target') + ' Übung läuft …';
    setTimeout(() => $('#wexHost').scrollIntoView({ behavior: 'smooth', block: 'start' }), 60);
  });
}

/* ---------- Übungsgenerator ---------- */
/* Baut aus einem Eintrag sechs bis acht Fragen. Reine Ableitung aus den Daten,
   damit jeder neue Eintrag automatisch eine Übung bekommt. */
function shuffleArr(a) {
  const x = a.slice();
  for (let i = x.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = x[i]; x[i] = x[j]; x[j] = t;
  }
  return x;
}

function bareWord(w) {
  return String(w).replace(/^(der|die|das)\s+/i, '').trim();
}

function buildVocabQuestions(e) {
  const kind = vocabKindOf(e.id);
  const qs = [];
  const words = e.words || [];
  const pick = (arr, n) => shuffleArr(arr).slice(0, n);

  if (kind === 'syn') {
    /* 1. Welches Wort gehört NICHT zur Gruppe?
       Störwörter nur aus Gruppen, die kein Wort mit dieser Gruppe teilen –
       sonst wäre die Aufgabe mehrdeutig. */
    const mineSet = words.map(w => norm(bareWord(w.de)));
    const outside = VOCAB_BY_KIND.syn
      .filter(o => o.id !== e.id && !(o.words || []).some(w => mineSet.indexOf(norm(bareWord(w.de))) > -1))
      .map(o => (o.words[0] || {}).de)
      .filter(Boolean)
      .filter(d => mineSet.indexOf(norm(bareWord(d))) < 0);
    if (words.length >= 2 && outside.length >= 3) {
      const intruder = pick(outside, 1)[0];
      const inside = pick(words.map(w => w.de), 2);
      const opts = shuffleArr(inside.concat([intruder]));
      const bare = opts.map(bareWord);
      if (new Set(bare).size === bare.length) {
        qs.push({
          type: 'choice',
          q: `Welches Wort passt <b>nicht</b> in die Gruppe „${esc(e.core || e.title)}“?`,
          options: bare,
          answer: bare.indexOf(bareWord(intruder)),
          why: `„${esc(bareWord(intruder))}“ gehört zu einer anderen Wortgruppe. Die anderen passen zu „${esc(e.core || '')}“.`
        });
      }
    }
    /* 2. Bedeutung des Grundworts zuordnen */
    if (e.core) {
      const others = Array.from(new Set(
        VOCAB_BY_KIND.syn.filter(o => o.id !== e.id && o.core && o.core !== e.core).map(o => o.core)
      ));
      if (others.length >= 2) {
        const opts = shuffleArr(pick(others, 2).concat([e.core]));
        qs.push({
          type: 'choice',
          q: `Was bedeuten <b>${esc(words.map(w => bareWord(w.de)).slice(0, 3).join(' · '))}</b>?`,
          options: opts,
          answer: opts.indexOf(e.core),
          why: `Alle Wörter dieser Gruppe drücken aus: <b>${esc(e.core)}</b>.`
        });
      }
    }
    /* 3. Feine Unterschiede per Lücken-Text – zwei Varianten, damit jede Gruppe
       mindestens zwei Lückenaufgaben hat. */
    const withNote = words.filter(w => w.note);
    const notePicks = shuffleArr(withNote).slice(0, 2);
    notePicks.forEach(w0 => {
      qs.push({
        type: 'fill',
        q: `Welches Wort der Gruppe ist gemeint? <b>${esc(w0.note)}</b> ___`,
        answer: [bareWord(w0.de)],
        why: `„${esc(bareWord(w0.de))}“ – ${esc(w0.note)}.`
      });
    });
    /* 4. Beispielsatz mit Lücke: das passende Wort einsetzen */
    const exFill = (e.examples || []).find(x => {
      const found = words.find(w => new RegExp('(^|\\s)' + bareWord(w.de).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i').test(x.de));
      return !!found;
    });
    if (exFill) {
      const hit = words.find(w => new RegExp('(^|\\s)' + bareWord(w.de).replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i').test(exFill.de));
      const masked = exFill.de.replace(new RegExp(bareWord(hit.de).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), '___');
      qs.push({
        type: 'fill',
        q: `Setze das passende Wort ein: ${esc(masked)}`,
        answer: [bareWord(hit.de)],
        why: `„${esc(exFill.de)}“ – ${esc(exFill.en)}`
      });
    }
  }

  if (kind === 'ant') {
    /* 1. Gegenteil erkennen */
    const a = words[0], b = words[1];
    if (a && b) {
      const others = VOCAB_BY_KIND.ant.filter(o => o.id !== e.id).map(o => (o.words[1] || {}).de).filter(Boolean);
      if (others.length >= 2) {
        const opts = shuffleArr(pick(others, 2).concat([bareWord(b.de)]));
        qs.push({
          type: 'choice',
          q: `Was ist das Gegenteil von <b>${esc(bareWord(a.de))}</b>?`,
          options: opts,
          answer: opts.indexOf(bareWord(b.de)),
          why: `${esc(bareWord(a.de))} ⇄ ${esc(bareWord(b.de))}. ${esc(e.gloss || '')}`
        });
      }
      /* 2. Rückrichtung */
      qs.push({
        type: 'fill',
        q: `Gegenteil von <b>${esc(bareWord(b.de))}</b>: ___`,
        answer: [bareWord(a.de)],
        why: `Das Paar lautet ${esc(bareWord(a.de))} ⇄ ${esc(bareWord(b.de))}.`
      });
      /* 3. Welches Paar bildet überhaupt ein Gegensatzpaar? */
      const otherPairs = VOCAB_BY_KIND.ant.filter(o => o.id !== e.id && o.words[1]);
      if (otherPairs.length >= 3) {
        const decoys = otherPairs.map(o => bareWord(o.words[0].de) + ' ⇄ ' + bareWord(o.words[1].de));
        const mine = bareWord(a.de) + ' ⇄ ' + bareWord(b.de);
        const opts = shuffleArr(pick(decoys, 2).concat([mine]));
        qs.push({
          type: 'choice',
          q: `Welches Paar gehört zum Bereich <b>${esc(e.core || e.title)}</b>?`,
          options: opts,
          answer: opts.indexOf(mine),
          why: `Richtig ist ${esc(mine)} – beide Pole beschreiben ${esc(e.core || 'denselben Bereich')}.`
        });
      }
    }
    /* 4. Richtig/Falsch zu einem Beispielsatz */
    const ex = (e.examples || [])[0];
    if (ex) {
      qs.push({
        type: 'tf',
        q: `Der Satz „${esc(ex.de)}“ zeigt im Kern den Gegensatz <b>${esc(e.title)}</b>.`,
        answer: true,
        why: 'Der Satz stammt direkt aus diesem Eintrag.'
      });
    }
    /* 5. Beispielsatz mit Lücke: einen der beiden Pole einsetzen */
    const exFill = (e.examples || []).find(x => {
      const hs = words.slice(0, 2).map(w => bareWord(w.de));
      return hs.some(h => new RegExp('(^|\\s)' + h.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i').test(x.de));
    });
    if (exFill) {
      const hs = words.slice(0, 2).map(w => bareWord(w.de));
      const hit = hs.find(h => new RegExp('(^|\\s)' + h.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'i').test(exFill.de));
      if (hit) {
        const masked = exFill.de.replace(new RegExp(hit.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), '___');
        qs.push({
          type: 'fill',
          q: `Setze den passenden Pol ein: ${esc(masked)}`,
          answer: [hit],
          why: `„${esc(exFill.de)}“ – ${esc(exFill.en)}`
        });
      }
    }
  }

  if (kind === 'wf') {
    /* 1. Präfix zuordnen */
    const withSplit = words.filter(w => Array.isArray(w.split) && w.gloss);
    if (withSplit.length >= 3) {
      const target = pick(withSplit, 3);
      target.forEach((w, k) => {
        const correct = w.split[0] || '—';
        const prePool = words
          .filter(x => Array.isArray(x.split) && (x.split[0] || '—') !== correct)
          .map(x => x.split[0] || '—');
        const opts = pick(Array.from(new Set(prePool)), 2).concat([correct]).filter(Boolean);
        if (opts.length < 2) return;
        const finalOpts = shuffleArr(opts);
        qs.push({
          type: 'choice',
          q: `${esc(w.gloss)} — welches Präfix fehlt? ___${esc(w.split[1])}`,
          options: finalOpts.map(p => p === '—' ? 'ohne Präfix' : p + '-'),
          answer: finalOpts.indexOf(correct),
          why: `<b>${esc(w.de)}</b> = ${esc((w.split[0] || 'ohne Präfix'))} + ${esc(w.split[1])}. ${esc(w.gloss)}.`
        });
        /* 2. Bedeutung in eigener Lücke */
        if (k === 0) {
          qs.push({
            type: 'fill',
            q: `Welches Verb der Familie bedeutet: <b>${esc(w.gloss)}</b>? ___`,
            answer: [bareWord(w.de)],
            why: `Gesucht war ${esc(bareWord(w.de))}. ${w.example ? '„' + esc(w.example) + '“' : ''}`
          });
        }
      });
    }
    /* 3. Stamm erkennen */
    qs.push({
      type: 'fill',
      q: `Alle Wörter dieser Familie teilen den Stamm <b>___</b>.`,
      answer: [e.title.replace(/^(der|die|das)\s+/i, '')],
      why: `Der gemeinsame Stamm ist „${esc(e.title)}“ – die Präfixe verändern jeweils die Bedeutung.`
    });
  }

  /* Immer: ein Beispielsatz als Satzbau-Aufgabe */
  const ex = (e.examples || []).find(x => x.de.split(/\s+/).length >= 4 && x.de.split(/\s+/).length <= 9);
  if (ex) {
    const parts = ex.de.replace(/[.,!?„“]/g, '').split(/\s+/).filter(Boolean);
    qs.push({
      type: 'order',
      q: 'Baue den Satz aus diesem Eintrag.',
      words: shuffleArr(parts),
      answer: [ex.de.replace(/[„“]/g, '').trim()],
      why: `„${esc(ex.de)}“ – ${esc(ex.en)}`
    });
  }

  /* Immer: Richtig/Falsch zur Kernaussage */
  if (e.gloss) {
    qs.push({
      type: 'tf',
      q: `Diese Gruppe ist dem Oberbegriff <b>${esc(e.core || e.title)}</b> zuzuordnen.`,
      answer: true,
      why: `${esc(e.gloss.replace(/<[^>]+>/g, '').slice(0, 140))}${e.gloss.length > 140 ? ' …' : ''}`
    });
  }

  const final = qs.slice(0, 8);
  final.forEach((q, i) => { q._no = i + 1; });
  return final;
}

/* ---------- Übungs-Engine (eigene Instanz, unabhängig von der Grammatik) ---------- */
const VEx = { entry: null, items: [], i: 0, answers: [], answered: false };

function startVocabExercise(entry, host) {
  VEx.entry = entry;
  VEx.items = buildVocabQuestions(entry);
  VEx.i = 0;
  VEx.answers = [];
  VEx.answered = false;
  host.innerHTML = '<div id="vqCard"></div>';
  renderVocabQuestion();
}

function typeLabelV(t) {
  return { choice: 'Multiple Choice', fill: 'Lücke', order: 'Satzbau', tf: 'Richtig oder falsch' }[t] || 'Übung';
}

function renderVocabQuestion() {
  const host = $('#vqCard');
  if (!host) return;
  const q = VEx.items[VEx.i];
  const n = VEx.items.length;
  if (!q) return;

  let inputHTML = '';
  if (q.type === 'choice') {
    inputHTML = `<div class="opt-list">${q.options.map((o, i) =>
      `<button class="opt" data-i="${i}"><span class="key">${String.fromCharCode(65 + i)}</span><span>${esc(o)}</span></button>`).join('')}</div>`;
  } else if (q.type === 'tf') {
    inputHTML = `<div class="tf-row">
      <button class="opt" data-b="1"><span class="key">✓</span><span>Richtig</span></button>
      <button class="opt" data-b="0"><span class="key">✗</span><span>Falsch</span></button>
    </div>`;
  } else if (q.type === 'fill') {
    inputHTML = `<div class="text-answer">
      <input type="text" id="vfillIn" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Antwort eingeben …">
      <button class="btn" id="vfillOk">Prüfen</button>
    </div>`;
  } else if (q.type === 'order') {
    inputHTML = `<div class="order-slot" id="vslot"></div>
      <div class="order-bank" id="vbank">${(q.words || []).map(w =>
        `<button class="chip" data-w="${esc(w)}">${esc(w)}</button>`).join('')}</div>
      <button class="btn" id="vorderOk">Prüfen</button>`;
  }

  host.innerHTML = `
    <div class="ex-wrap" style="margin-top:22px">
      <div class="ex-top">
        <span class="ex-count">Frage ${VEx.i + 1} / ${n}</span>
        <span class="bar"><i style="width:${pct(VEx.i, n)}%"></i></span>
        <span class="pill plain" style="font-size:11px">${typeLabelV(q.type)}</span>
      </div>
      <div class="q-card">
        <div class="q-type">${esc(VEx.entry.title)}${q._no ? ` · Aufgabe ${q._no}` : ''}</div>
        <div class="q-prompt">${q.q}</div>
        ${inputHTML}
        <div id="vfb"></div>
      </div>
    </div>`;

  const card = $('.q-card', host);

  if (q.type === 'choice') {
    $$('.opt', card).forEach(btn => btn.addEventListener('click', () => {
      if (VEx.answered) return;
      const idx = +btn.dataset.i;
      const right = idx === q.answer;
      $$('.opt', card).forEach(b => {
        b.classList.add('locked');
        const i = +b.dataset.i;
        if (i === q.answer) b.classList.add('correct');
        else if (i === idx) b.classList.add('wrong');
        else b.classList.add('dim');
      });
      finishVocabQuestion(right, q.options[idx], q.options[q.answer], q);
    }));
  }

  if (q.type === 'tf') {
    $$('.opt', card).forEach(btn => btn.addEventListener('click', () => {
      if (VEx.answered) return;
      const pick = btn.dataset.b === '1';
      const right = pick === q.answer;
      $$('.opt', card).forEach(b => {
        b.classList.add('locked');
        const bv = b.dataset.b === '1';
        if (bv === q.answer) b.classList.add('correct');
        else if (b === btn) b.classList.add('wrong');
      });
      finishVocabQuestion(right, pick ? 'Richtig' : 'Falsch', q.answer ? 'Richtig' : 'Falsch', q);
    }));
  }

  if (q.type === 'fill') {
    const inp = $('#vfillIn', card);
    const check = () => {
      if (VEx.answered) return;
      const val = inp.value.trim();
      if (!val) { inp.focus(); return; }
      const accepted = (Array.isArray(q.answer) ? q.answer : [q.answer]).map(norm);
      const right = accepted.indexOf(norm(val)) > -1;
      inp.classList.add(right ? 'ok' : 'bad');
      inp.readOnly = true;
      $('#vfillOk', card).disabled = true;
      finishVocabQuestion(right, val, q.answer[0], q);
    };
    $('#vfillOk', card).addEventListener('click', check);
    inp.addEventListener('keydown', ev => { if (ev.key === 'Enter') check(); });
    setTimeout(() => inp.focus(), 80);
  }

  if (q.type === 'order') {
    const slot = $('#vslot', card), bank = $('#vbank', card);
    $$('.chip', bank).forEach(ch => ch.addEventListener('click', () => {
      if (VEx.answered || ch.classList.contains('ghost')) return;
      ch.classList.add('ghost');
      const c = document.createElement('button');
      c.className = 'chip';
      c.textContent = ch.dataset.w;
      c.dataset.src = Array.prototype.indexOf.call($$('.chip', bank), ch);
      c.addEventListener('click', () => {
        if (VEx.answered) return;
        const src = $$('.chip', bank)[+c.dataset.src];
        if (src) src.classList.remove('ghost');
        c.remove();
      });
      slot.appendChild(c);
    }));
    $('#vorderOk', card).addEventListener('click', () => {
      if (VEx.answered) return;
      const chips = $$('.chip', slot);
      const sentence = chips.map(c => c.textContent).join(' ');
      if (!sentence) { toast('Baue zuerst einen Satz.'); return; }
      const right = q.answer.map(norm).indexOf(norm(sentence)) > -1;
      if (right) chips.forEach(c => { c.style.borderColor = 'var(--gruen)'; c.style.background = 'var(--gruen-soft)'; });
      finishVocabQuestion(right, sentence, q.answer[0], q);
    });
  }
}

function finishVocabQuestion(right, mine, correct, q) {
  VEx.answered = true;
  VEx.answers.push({ q, right, mine, correct });

  const fb = $('#vfb');
  fb.innerHTML = `
    <div class="feedback ${right ? 'ok' : 'no'}">
      <b>${right ? 'Richtig!' : 'Nicht ganz'}</b>
      ${right ? '' : `Deine Antwort: <span class="ans">${esc(mine)}</span> · Richtig wäre: <span class="ans">${esc(correct)}</span><br>`}
      ${q.why || ''}
    </div>
    <div class="ex-foot">
      <span style="font-size:12.5px;color:var(--muted)">${VEx.i + 1 < VEx.items.length ? 'Weiter zur nächsten Frage' : 'Das war die letzte Frage'}</span>
      <button class="btn" id="vNext">${VEx.i + 1 < VEx.items.length ? 'Weiter' : 'Ergebnis ansehen'} ${icon('arrowRight')}</button>
    </div>`;

  $('#vNext').addEventListener('click', () => {
    VEx.i++;
    VEx.answered = false;
    if (VEx.i < VEx.items.length) renderVocabQuestion();
    else showVocabResult();
  });
}

function showVocabResult() {
  const host = $('#vqCard');
  const n = VEx.answers.length;
  const right = VEx.answers.filter(a => a.right).length;
  const score = pct(right, n);
  const prev = Store.vocabOf(VEx.entry.id);
  Store.vocabResult(VEx.entry.id, score);
  Store.touchDay(1);

  let msg = 'Lies die Erklärung noch einmal – dann sitzt es beim zweiten Versuch.';
  if (score === 100) msg = 'Perfekt! Dieser Eintrag sitzt.';
  else if (score >= 80) msg = 'Sehr gut – nur noch Kleinigkeiten.';
  else if (score >= 70) msg = 'Bestanden. Ein zweiter Durchgang festigt es.';
  else if (score >= 40) msg = 'Gute Basis. Schau dir die Beispiele noch einmal an.';

  const wrong = VEx.answers.filter(a => !a.right);

  host.innerHTML = `
    <div class="card result-card" style="margin-top:22px">
      <div class="score">${score}<small> %</small></div>
      <h2>${right} von ${n} richtig</h2>
      <p class="msg">${msg}${prev.best > score ? `<br><span style="font-size:12.5px">Dein bisheriges Bestes: ${prev.best} %</span>` : ''}</p>
      <div class="result-actions">
        <button class="btn" id="vAgain">${icon('refresh')} Noch einmal</button>
        <a class="btn ghost" href="#/wortschatz/eintrag/${VEx.entry.id}">${icon('book')} Erklärung lesen</a>
        <a class="btn ghost" href="#/wortschatz">Zur Übersicht</a>
      </div>
      ${wrong.length ? `
        <div class="wrong-list" style="text-align:left">
          <h3 style="font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);margin-bottom:6px">Das solltest du wiederholen</h3>
          ${wrong.map(w => `
            <div class="wrong-item">
              <div class="q">${w.q._no ? `<span class="w-no">${w.q._no}</span>` : ''}${w.q.q}</div>
              <div style="margin-top:4px"><span class="yours">${esc(w.mine)}</span> → <span class="ans">${esc(w.correct)}</span></div>
              ${w.q.why ? `<div style="margin-top:3px;font-size:13px;color:var(--ink-2)">${w.q.why}</div>` : ''}
            </div>`).join('')}
        </div>` : ''}
    </div>`;

  $('#vAgain').addEventListener('click', () => startVocabExercise(VEx.entry, $('#wexHost')));
}

/* ============================================================
   5. Redewendungen
   ============================================================ */
const phraseState = { q: '', cat: 'alle', onlyStar: false };

function viewPhrases(main) {
  main.innerHTML = `
    <div class="page-head">
      <div class="eyebrow">Redewendungen · ${ALL_PHRASES.length} Wendungen</div>
      <h1>So sagt man das wirklich</h1>
      <div class="sub">Die Erklärung steht zuerst auf Deutsch – auf Klick bekommst du zusätzlich die englische Erklärung.</div>
    </div>
    <div class="search-wrap">
      <span class="mag">${icon('search')}</span>
      <input type="search" id="pSearch" placeholder="Wendung suchen – z. B. „Bescheid“, „auf dem Schlauch“, „Termin“ …" value="${esc(phraseState.q)}">
    </div>
    <div class="cat-tabs" id="cats"></div>
    <div id="phraseGrid" class="phrase-grid"></div>
    <div class="empty" id="pEmpty" style="display:none"><h3>Nichts gefunden</h3><p>Versuch es mit einem anderen Wort.</p></div>
  `;

  renderCats();
  renderPhraseGrid();

  $('#pSearch').addEventListener('input', e => {
    phraseState.q = e.target.value;
    renderPhraseGrid();
  });
}

function renderCats() {
  const host = $('#cats');
  if (!host) return;
  host.innerHTML = CATS.map(c => {
    const n = c.id === 'alle' ? ALL_PHRASES.length : ALL_PHRASES.filter(p => p.cat === c.id).length;
    return `<button class="cat-tab${phraseState.cat === c.id ? ' active' : ''}" data-cat="${c.id}">${esc(c.label)} <span style="opacity:.5">${n}</span></button>`;
  }).join('') + `<button class="cat-tab${phraseState.onlyStar ? ' active' : ''}" data-star="1">★ Gemerkt</button>`;

  $$('.cat-tab', host).forEach(b => b.addEventListener('click', () => {
    if (b.dataset.star) phraseState.onlyStar = !phraseState.onlyStar;
    else { phraseState.cat = b.dataset.cat; phraseState.onlyStar = false; }
    renderCats();
    renderPhraseGrid();
  }));
}

function renderPhraseGrid() {
  const grid = $('#phraseGrid');
  if (!grid) return;
  const q = norm(phraseState.q);
  const starred = Store.starredPhrases();

  const list = ALL_PHRASES.filter(p => {
    if (phraseState.cat !== 'alle' && p.cat !== phraseState.cat) return false;
    if (phraseState.onlyStar && starred.indexOf(p.id) < 0) return false;
    if (!q) return true;
    const hay = norm(p.searchText || [p.de, p.deExpl, p.enExpl, p.example.de, p.example.en].join(' '));
    return hay.indexOf(q) > -1;
  });

  $('#pEmpty').style.display = list.length ? 'none' : 'block';

  grid.innerHTML = list.map(p => `
    <article class="phrase-card" data-id="${p.id}">
      <div class="pc-top">
        <div>
          <div class="phrase-de">${esc(p.de)}</div>
          <div class="tag-row">
            <span class="tag ${p.tag === 'umgang' ? 'casual' : ''}${p.tag === 'formell' ? 'formal' : ''}">${TAG_LABEL[p.tag] || p.tag}</span>
            <span class="tag">${esc((CATS.find(c => c.id === p.cat) || {}).label || '')}</span>
          </div>
        </div>
        <div style="display:flex;gap:6px">
          <button class="ico-btn" data-play="${esc(p.de)}" title="Wendung anhören" aria-label="Anhören">${icon('play')}</button>
          <button class="ico-btn ${starred.indexOf(p.id) > -1 ? 'playing' : ''}" data-star-id="${p.id}" title="Merken" aria-label="Merken">${icon('spark')}</button>
        </div>
      </div>

      <div class="explan de-expl">
        <div class="ex-label">
          <span>Erklärung · Deutsch</span>
          <span class="lang-toggle">
            <button class="on" data-lang="de">DE</button>
            <button data-lang="en">EN</button>
          </span>
        </div>
        <div class="text">${p.deExpl}</div>
      </div>

      <div class="explan en-expl" style="display:none">
        <div class="ex-label"><span>Explanation · English</span></div>
        <div class="text">${p.enExpl}</div>
      </div>

      <div class="phrase-eg">
        <div class="eg-de">„${esc(p.example.de)}“</div>
        <div class="eg-en">${esc(p.example.en)}</div>
      </div>

      ${(p.examples || []).length ? `
      <div class="eg-more">
        <div class="eg-more-head">
          <span>Weitere Beispiele</span>
          <span class="eg-count">+${p.examples.length}</span>
        </div>
        <ul class="eg-list">
          ${p.examples.map((e, i) => `
            <li class="eg-item" data-eg="${i}">
              <div class="eg-row">
                <span class="eg-num">${i + 1}</span>
                <div class="eg-body">
                  <div class="eg-de">${esc(e.de)}</div>
                  <div class="eg-en">${esc(e.en)}</div>
                  ${e.note ? `<div class="eg-note">${esc(e.note)}</div>` : ''}
                </div>
                <button class="ico-btn eg-play" data-eg-play="${esc(e.de)}" title="Beispielsatz anhören" aria-label="Anhören">${icon('play')}</button>
              </div>
            </li>`).join('')}
        </ul>
      </div>` : ''}
    </article>`).join('');

  $$('.phrase-card', grid).forEach(card => {
    const id = card.dataset.id;
    const p = ALL_PHRASES.find(x => x.id === id);
    Store.phraseSeen(id);

    $$('[data-lang]', card).forEach(b => b.addEventListener('click', () => {
      const toEn = b.dataset.lang === 'en';
      $$('[data-lang]', card).forEach(x => x.classList.toggle('on', x === b));
      $('.explan.de-expl', card).style.display = toEn ? 'none' : '';
      $('.explan.en-expl', card).style.display = toEn ? '' : 'none';
    }));

    const playBtn = $('[data-play]', card);
    playBtn.addEventListener('click', () => {
      Speech.unlock();
      Speech.speak(p.de, { rate: Store.stats().speechRate || 0.95 });
      playBtn.classList.add('playing');
      setTimeout(() => playBtn.classList.remove('playing'), 1200);
    });

    $('[data-star-id]', card).addEventListener('click', (e) => {
      const on = Store.toggleStar(id);
      e.currentTarget.classList.toggle('playing', on);
      toast(on ? 'Gemerkt' : 'Aus der Merkliste entfernt');
    });

    $$('[data-eg-play]', card).forEach(b => b.addEventListener('click', () => {
      Speech.unlock();
      Speech.speak(b.dataset.egPlay, { rate: Store.stats().speechRate || 0.95 });
      b.classList.add('playing');
      setTimeout(() => b.classList.remove('playing'), 1200);
    }));
  });
}

/* ============================================================
   6. Hörverstehen – Übersicht
   ============================================================ */
function viewListening(main) {
  const r = parseRoute();
  const lv = LEVELS.indexOf((r.arg || '').toUpperCase()) > -1 ? r.arg.toUpperCase() : 'alle';

  const tabs = ['alle'].concat(LEVELS).map(l => {
    const n = l === 'alle' ? DIALOGS.length : DIALOGS.filter(d => d.level === l).length;
    return `<a class="level-tab${lv === l ? ' active' : ''}" href="${l === 'alle' ? '#/hoeren' : '#/hoeren/' + l}">${l === 'alle' ? 'Alle' : l}<span class="n">${n}</span></a>`;
  }).join('');

  const list = DIALOGS.filter(d => lv === 'alle' || d.level === lv);

  main.innerHTML = `
    <div class="page-head">
      <div class="eyebrow">Hörverstehen · ${DIALOGS.length} Dialoge</div>
      <h1>Hören, in deinem Tempo</h1>
      <div class="sub">Die Geschwindigkeit lässt sich jederzeit ändern – von 0,6× zum Mitlesen bis 1,4× für echte Gespräche.</div>
    </div>
    <div class="level-tabs">${tabs}</div>
    <div class="grid c2">
      ${list.map(d => {
        const h = Store.listeningOf(d.id);
        const done = h.best >= 70;
        return `<a class="card" href="#/hoeren/text/${d.id}" style="display:block">
          <div style="display:flex;align-items:center;gap:9px;margin-bottom:9px">
            ${levelPill(d.level)}
            <span style="font-size:11.5px;color:var(--muted);letter-spacing:.02em">${esc(d.topic)}</span>
            ${done ? '<span class="pill done">verstanden</span>' : ''}
          </div>
          <h3 style="font-family:var(--serif);font-size:19px;margin-bottom:6px">${esc(d.title)}</h3>
          <p style="font-size:13.5px;color:var(--muted);margin:0">${esc(d.intro)}</p>
          <div style="display:flex;align-items:center;gap:10px;margin-top:14px;font-size:12px;color:var(--muted)">
            ${icon('headphones')} ${d.lines.length} Zeilen · ${d.questions.length} Fragen
            ${h.tries ? `<span style="margin-left:auto;font-variant-numeric:tabular-nums">Best: ${h.best} %</span>` : ''}
          </div>
        </a>`;
      }).join('')}
    </div>
  `;
}

/* ============================================================
   7. Hörtext mit Player
   ============================================================ */
function viewListenText(main, id) {
  const d = DIALOGS.find(x => x.id === id);
  if (!d) {
    main.innerHTML = `<div class="empty"><h3>Diesen Hörtext gibt es nicht.</h3><p><a class="btn" href="#/hoeren">Zur Übersicht</a></p></div>`;
    return;
  }

  const rec = Store.listeningOf(d.id);
  const rate = Store.stats().speechRate || 0.95;
  const hasVoice = Speech.available() ? Speech.hasGermanVoice() : false;
  const noApi = !Speech.available();

  App.listen = {
    dialog: d,
    playing: false,
    handle: null,
    rate,
    showText: false,
    showEn: false,
    answers: {},
    checked: false
  };

  main.innerHTML = `
    <div class="lesson-head">
      <div class="crumb"><a href="#/hoeren">Hören</a> ${icon('arrowRight')} <a href="#/hoeren/${d.level}">${d.level}</a></div>
    </div>

    ${noApi ? `<div class="audio-warn">${icon('sound')}<div><b>Dein Browser unterstützt keine Sprachausgabe.</b><br>Der Text und die Fragen funktionieren trotzdem – lies das Transkript und beantworte die Fragen.</div></div>` :
      !hasVoice ? `<div class="audio-warn">${icon('sound')}<div><b>Keine deutsche Stimme gefunden.</b><br>Installiere in den Systemeinstellungen eine deutsche Stimme (z. B. „Anna“), damit der Text vorgelesen wird. Das Transkript funktioniert auch ohne Ton.</div></div>` : ''}

    <div class="listen-card">
      <div class="listen-hero">
        <div class="meta-row">${levelPill(d.level)}<span style="font-size:12px;color:rgba(242,235,222,.6);letter-spacing:.04em">${esc(d.topic)}</span></div>
        <h2>${esc(d.title)}</h2>
        <div class="sub">${esc(d.intro)}</div>
      </div>

      <div class="player">
        <div class="player-main">
          <button class="big-play" id="bigPlay" aria-label="Abspielen">${icon('play')}</button>
          <div class="track">
            <div class="title" id="trkTitle">Ganzen Dialog abspielen</div>
            <div class="sub2" id="trkSub">${hasVoice ? 'Stimme: ' + esc(Speech.voiceName() || 'deutsch') : 'Sprachausgabe nicht verfügbar'}</div>
          </div>
          <button class="ico-btn" id="stopBtn" aria-label="Stopp">${icon('stop')}</button>
        </div>

        <div class="player-controls">
          <div class="speed-box">
            <label for="rate">Tempo</label>
            <input type="range" id="rate" min="0.5" max="1.5" step="0.05" value="${rate}">
            <span class="speed-val" id="rateVal">${rate.toFixed(2)}×</span>
          </div>
          <div class="speed-presets" id="presets">
            ${[0.6, 0.75, 0.9, 1.0, 1.2, 1.4].map(v => `<button data-r="${v}" class="${Math.abs(v - rate) < 0.03 ? 'on' : ''}">${v.toFixed(2).replace(/0$/, '')}×</button>`).join('')}
          </div>
        </div>
      </div>

      <div class="listen-body">
        <div class="listen-tabs">
          <button class="listen-tab active" data-tab="text">Transkript</button>
          <button class="listen-tab" data-tab="q">Fragen (${d.questions.length})</button>
        </div>

        <div id="tabText">
          <div style="display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap">
            <button class="btn ghost small" id="toggleHide">${icon('eyeOff')} Text verbergen</button>
            <button class="btn ghost small" id="toggleEn">${icon('eye')} Übersetzung zeigen</button>
          </div>
          <div class="transcript" id="transcript">
            ${d.lines.map((l, i) => `
              <div class="tline" data-i="${i}">
                <span class="spk">${esc(l.spk)}</span>
                <span class="body">
                  <div class="de">${esc(l.de)}</div>
                  <div class="en">${esc(l.en)}</div>
                </span>
              </div>`).join('')}
          </div>
        </div>

        <div id="tabQ" style="display:none">
          <p style="font-size:13.5px;color:var(--muted)">Hör zu und wähle die passende Antwort. Nach dem Prüfen siehst du die Erklärung.</p>
          ${d.questions.map((q, qi) => `
            <div class="listen-q" data-q="${qi}">
              <div class="q-text"><span class="q-num">${qi + 1}.</span> ${esc(q.q)}</div>
              <div class="opt-list">
                ${q.options.map((o, oi) => `<button class="opt" data-q="${qi}" data-o="${oi}"><span class="key">${String.fromCharCode(65 + oi)}</span><span>${esc(o)}</span></button>`).join('')}
              </div>
              <div class="fb-slot"></div>
            </div>`).join('')}
          <div class="ex-foot">
            <span style="font-size:12.5px;color:var(--muted)" id="qProg">0 von ${d.questions.length} beantwortet</span>
            <button class="btn accent" id="checkQ" disabled>Auswerten</button>
          </div>
        </div>
      </div>
    </div>
  `;

  bindPlayer();
  bindTranscript();
  bindQuestions(d, rec);
}

function bindPlayer() {
  const st = App.listen;
  const big = $('#bigPlay');
  const trkTitle = $('#trkTitle');
  const trkSub = $('#trkSub');

  function reset() {
    st.playing = false;
    big.classList.remove('playing');
    big.innerHTML = icon('play');
    trkTitle.textContent = 'Ganzen Dialog abspielen';
    $$('.tline').forEach(x => x.classList.remove('active'));
  }

  function play() {
    Speech.unlock();
    st.playing = true;
    big.classList.add('playing');
    big.innerHTML = icon('pause');
    trkTitle.textContent = 'Wird abgespielt …';
    const lines = st.dialog.lines;
    st.handle = Speech.playSequence(lines, {
      rate: st.rate,
      onLine: (i) => {
        $$('.tline').forEach((x, j) => x.classList.toggle('active', j === i));
        const el = $$('.tline')[i];
        if (el) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        trkSub.textContent = `Zeile ${i + 1} von ${lines.length}`;
      },
      onEnd: () => { reset(); trkSub.textContent = 'Fertig – jetzt die Fragen beantworten.'; }
    });
  }

  big.addEventListener('click', () => {
    if (st.playing) { Speech.stop(); reset(); return; }
    play();
  });

  $('#stopBtn').addEventListener('click', () => { Speech.stop(); reset(); });

  const slider = $('#rate'), val = $('#rateVal');
  slider.addEventListener('input', () => {
    st.rate = +slider.value;
    val.textContent = st.rate.toFixed(2) + '×';
    Speech.setRate(st.rate);
    Store.setRate(st.rate);
    $$('#presets button').forEach(b => b.classList.toggle('on', Math.abs(+b.dataset.r - st.rate) < 0.03));
    // Läuft gerade etwas? Dann neu starten, damit das Tempo greift.
    if (st.playing) { Speech.stop(); reset(); }
  });

  $$('#presets button').forEach(b => b.addEventListener('click', () => {
    st.rate = +b.dataset.r;
    slider.value = st.rate;
    slider.dispatchEvent(new Event('input'));
  }));
}

function bindTranscript() {
  const st = App.listen;
  $$('.tline').forEach(el => {
    el.addEventListener('click', () => {
      Speech.unlock();
      Speech.stop();
      $$('.tline').forEach(x => x.classList.remove('active'));
      el.classList.add('active');
      const i = +el.dataset.i;
      const line = st.dialog.lines[i];
      const pitch = line.spk ? (line.spk.charCodeAt(0) % 2 === 0 ? 1.05 : 0.95) : 1;
      Speech.speak(line.de, { rate: st.rate, pitch });
      $('#trkTitle').textContent = 'Einzelne Zeile';
      $('#trkSub').textContent = `Zeile ${i + 1} von ${st.dialog.lines.length}`;
    });
  });

  $('#toggleHide').addEventListener('click', (e) => {
    st.showText = !st.showText;
    $$('.tline').forEach(el => el.classList.toggle('hidden-mode', st.showText));
    e.currentTarget.innerHTML = st.showText ? icon('eye') + ' Text zeigen' : icon('eyeOff') + ' Text verbergen';
  });

  $('#toggleEn').addEventListener('click', (e) => {
    st.showEn = !st.showEn;
    $$('.tline .en').forEach(el => el.classList.toggle('show', st.showEn));
    e.currentTarget.innerHTML = st.showEn ? icon('eyeOff') + ' Übersetzung ausblenden' : icon('eye') + ' Übersetzung zeigen';
  });
}

function bindQuestions(d, rec) {
  const st = App.listen;

  // Tabs
  $$('.listen-tab').forEach(tab => tab.addEventListener('click', () => {
    $$('.listen-tab').forEach(t => t.classList.toggle('active', t === tab));
    $('#tabText').style.display = tab.dataset.tab === 'text' ? '' : 'none';
    $('#tabQ').style.display = tab.dataset.tab === 'q' ? '' : 'none';
  }));

  $$('.opt[data-q]').forEach(btn => btn.addEventListener('click', () => {
    if (st.checked) return;
    const qi = +btn.dataset.q;
    st.answers[qi] = +btn.dataset.o;
    // Nur markieren, noch nicht bewerten
    $$(`.opt[data-q="${qi}"]`).forEach(b => b.classList.toggle('selected', b === btn));
    const answered = Object.keys(st.answers).length;
    $('#qProg').textContent = `${answered} von ${d.questions.length} beantwortet`;
    $('#checkQ').disabled = answered < d.questions.length;
  }));

  $('#checkQ').addEventListener('click', () => evaluateQuestions(d));
}

function evaluateQuestions(d) {
  const st = App.listen;
  st.checked = true;
  let right = 0;

  d.questions.forEach((q, qi) => {
    const pick = st.answers[qi];
    const ok = pick === q.answer;
    if (ok) right++;
    $$(`.opt[data-q="${qi}"]`).forEach(b => {
      b.classList.add('locked');
      b.classList.remove('selected');
      const oi = +b.dataset.o;
      if (oi === q.answer) b.classList.add('correct');
      else if (oi === pick) b.classList.add('wrong');
    });
    const slot = $(`.listen-q[data-q="${qi}"] .fb-slot`);
    slot.innerHTML = `<div class="feedback ${ok ? 'ok' : 'no'}"><b>${ok ? 'Richtig' : 'Nicht richtig'}</b>${q.why}</div>`;
  });

  const score = pct(right, d.questions.length);
  Store.listeningResult(d.id, score, st.answers);
  Store.touchDay(1);
  renderSidebar('#/hoeren');

  const btn = $('#checkQ');
  btn.outerHTML = `<div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
      <span style="font-family:var(--serif);font-size:22px;font-weight:700">${score} %</span>
      <span style="font-size:13.5px;color:var(--muted)">${right} von ${d.questions.length} richtig</span>
      <button class="btn ghost small" id="againQ">${icon('refresh')} Noch einmal</button>
      <a class="btn ghost small" href="#/hoeren">Andere Dialoge</a>
    </div>`;

  $('#againQ').addEventListener('click', () => {
    App.listen.answers = {};
    App.listen.checked = false;
    viewListenText($('#main'), d.id);
  });

  toast(score === 100 ? 'Alles verstanden – super!' : `${score} % richtig`);
}

/* ============================================================
   8. Karteikarten (Redewendungen wiederholen)
   ============================================================ */
function viewCards(main) {
  const st = App.deck;
  if (!st || st.mode !== 'phrases') {
    App.deck = { mode: 'phrases', order: shuffle(ALL_PHRASES.map(p => p.id)), i: 0, flipped: false, done: 0, knownNow: 0 };
  }
  drawCard(main);
}

function shuffle(a) {
  const x = a.slice();
  for (let i = x.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = x[i]; x[i] = x[j]; x[j] = t;
  }
  return x;
}

function drawCard(main) {
  const st = App.deck;
  const total = st.order.length;
  const id = st.order[st.i];
  const p = ALL_PHRASES.find(x => x.id === id);
  const known = Store.cardsGet().known.length;

  if (!p) {
    main.innerHTML = `<div class="empty"><h3>Alle Karten durch.</h3><p><button class="btn" id="restart">Neu mischen</button></p></div>`;
    $('#restart').addEventListener('click', () => { App.deck = null; drawCard(main); });
    return;
  }

  main.innerHTML = `
    <div class="page-head">
      <div class="eyebrow">Karteikarten</div>
      <h1>Wiederholen, was hängen bleibt</h1>
      <div class="sub">Klick auf die Karte, um die Bedeutung zu sehen. Danach entscheidest du: gewusst oder noch einmal.</div>
    </div>
    <div class="deck-wrap">
      <div class="deck-progress">Karte ${st.i + 1} von ${total} · ${known} als gewusst markiert</div>
      <div class="bar" style="max-width:520px;width:100%"><i style="width:${pct(st.i, total)}%"></i></div>

      <div class="flash${st.flipped ? ' flipped' : ''}" id="flash">
        ${st.flipped ? `
          <div class="back-word">${esc(p.de)}</div>
          <div class="meaning">${p.deExpl}</div>
          <div class="eg">${esc(p.example.de)}<br><span style="font-style:italic">${esc(p.example.en)}</span></div>
        ` : `
          <div class="word">${esc(p.de)}</div>
          <div class="pos">${TAG_LABEL[p.tag] || p.tag} · ${esc((CATS.find(c => c.id === p.cat) || {}).label || '')}</div>
          <div class="flip-hint">Klick zum Umdrehen</div>
        `}
      </div>

      <div class="deck-actions">
        ${st.flipped ? `
          <button class="btn ghost" id="againCard">${icon('refresh')} Noch einmal</button>
          <button class="btn" id="knownCard">${icon('check')} Gewusst</button>
        ` : `
          <button class="btn ghost" id="playCard">${icon('play')} Anhören</button>
          <button class="btn" id="flipCard">${icon('eye')} Umdrehen</button>
        `}
      </div>
    </div>`;

  const flash = $('#flash');
  flash.addEventListener('click', () => {
    st.flipped = !st.flipped;
    drawCard(main);
  });

  if (!st.flipped) {
    $('#flipCard').addEventListener('click', (e) => { e.stopPropagation(); st.flipped = true; drawCard(main); });
    $('#playCard').addEventListener('click', (e) => {
      e.stopPropagation();
      Speech.unlock();
      Speech.speak(p.de, { rate: Store.stats().speechRate || 0.95 });
    });
  } else {
    $('#knownCard').addEventListener('click', () => {
      Store.cardMark(id, true);
      st.knownNow++;
      nextCard();
    });
    $('#againCard').addEventListener('click', () => {
      Store.cardMark(id, false);
      // Karte später noch einmal zeigen
      st.order.push(id);
      nextCard();
    });
  }

  function nextCard() {
    st.i++;
    st.flipped = false;
    if (st.i >= st.order.length) {
      Store.touchDay(1);
      drawDone(main);
    } else drawCard(main);
  }
}

function drawDone(main) {
  const st = App.deck;
  const c = Store.cardsGet();
  main.innerHTML = `
    <div class="card result-card" style="max-width:560px;margin:40px auto">
      <div class="score">${st.knownNow}</div>
      <h2>Karten geschafft</h2>
      <p class="msg">Du hast ${st.order.length} Karten durchgesehen und ${st.knownNow} als gewusst markiert.</p>
      <div class="result-actions">
        <button class="btn" id="again">${icon('refresh')} Neue Runde</button>
        <a class="btn ghost" href="#/phrasen">Zu den Redewendungen</a>
      </div>
      <p style="font-size:12.5px;color:var(--muted);margin-top:20px">Insgesamt gewusst: ${c.known.length} · zum Wiederholen: ${c.unknown.length}</p>
    </div>`;
  $('#again').addEventListener('click', () => { App.deck = null; drawCard(main); });
}

/* ============================================================
   9. Fortschritt
   ============================================================ */
function viewProgress(main) {
  const gDone = GRAMMAR.filter(t => Store.grammarDone(t.id)).length;
  const hDone = DIALOGS.filter(d => Store.listeningDone(d.id)).length;
  const wDone = VOCAB_ALL.filter(e => Store.vocabDone(e.id)).length;
  const totalEx = GRAMMAR.reduce((s, t) => s + t.exercises.length, 0);

  const vocabRows = VOCAB_KIND_ORDER.map(k => {
    const list = VOCAB_BY_KIND[k];
    const done = list.filter(e => Store.vocabDone(e.id)).length;
    return `<div class="ach-row">
      <span class="dot ${done === list.length && list.length ? 'on' : ''}"></span>
      <span class="nm">${VOCAB_KINDS[k].label}</span>
      <span class="pct">${done}/${list.length}</span>
    </div>`;
  }).join('');

  const rows = GRAMMAR.map(t => {
    const g = Store.grammarOf(t.id);
    return `<div class="ach-row">
      <span class="dot ${g.best >= 70 ? 'on' : ''}"></span>
      <span class="nm">${esc(t.title)} <span style="color:var(--muted);font-size:12px">· ${t.level}</span></span>
      <span class="pct">${g.tries ? g.best + ' %' : '–'}</span>
    </div>`;
  }).join('');

  const hrows = DIALOGS.map(d => {
    const h = Store.listeningOf(d.id);
    return `<div class="ach-row">
      <span class="dot ${h.best >= 70 ? 'on' : ''}"></span>
      <span class="nm">${esc(d.title)} <span style="color:var(--muted);font-size:12px">· ${d.level}</span></span>
      <span class="pct">${h.tries ? h.best + ' %' : '–'}</span>
    </div>`;
  }).join('');

  const days = Store.stats().days || {};
  const last7 = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    last7.push({ k, d, n: days[k] || 0 });
  }
  const maxN = Math.max(1, ...last7.map(x => x.n));

  main.innerHTML = `
    <div class="page-head">
      <div class="eyebrow">Fortschritt</div>
      <h1>Dein Lernstand</h1>
      <div class="sub">Alles wird lokal in deinem Browser gespeichert – kein Konto nötig.</div>
    </div>

    <div class="grid c4">
      <div class="card stat-big"><div class="n">${gDone}<span style="font-size:16px;color:var(--muted)">/${GRAMMAR.length}</span></div><div class="l">Grammatikthemen geschafft</div><div class="sub">${totalEx} Übungen insgesamt</div></div>
      <div class="card stat-big"><div class="n">${hDone}<span style="font-size:16px;color:var(--muted)">/${DIALOGS.length}</span></div><div class="l">Hörtexte verstanden</div><div class="sub">mind. 70 % der Fragen</div></div>
      <div class="card stat-big"><div class="n">${wDone}<span style="font-size:16px;color:var(--muted)">/${VOCAB_TOTAL}</span></div><div class="l">Wortschatz-Einträge geschafft</div><div class="sub">Synonyme, Antonyme, Wortfamilien</div></div>
      <div class="card stat-big"><div class="n">${Store.streak()}</div><div class="l">Tage in Folge</div><div class="sub">${Store.daysActive()} aktive Tage gesamt</div></div>
    </div>

    <div class="card" style="margin-top:18px">
      <div class="section-title" style="margin-bottom:14px"><h2 style="font-size:17px">Die letzten sieben Tage</h2><span>Aktivitäten</span></div>
      <div style="display:flex;align-items:flex-end;gap:10px;height:120px">
        ${last7.map((x, i) => `
          <div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:7px;height:100%">
            <span style="font-size:10.5px;color:${x.n ? 'var(--ink-2)' : 'var(--muted)'};font-variant-numeric:tabular-nums">${x.n || ''}</span>
            <div style="width:100%;max-width:44px;background:${x.n ? 'var(--rot)' : 'var(--paper-2)'};height:${Math.max(5, (x.n / maxN) * 68)}px;border-radius:5px 5px 3px 3px" title="${x.n} Aktivitäten"></div>
            <span style="font-size:10.5px;color:var(--muted);font-weight:${i === 6 ? '700' : '400'}">${['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'][x.d.getDay()]}</span>
          </div>`).join('')}
      </div>
    </div>

    <div class="grid c2" style="margin-top:18px">
      <div class="card">
        <div class="section-title" style="margin-bottom:8px"><h2 style="font-size:17px">Grammatik</h2><span>${gDone}/${GRAMMAR.length}</span></div>
        <div class="ach-list">${rows}</div>
      </div>
      <div class="card">
        <div class="section-title" style="margin-bottom:8px"><h2 style="font-size:17px">Hörverstehen</h2><span>${hDone}/${DIALOGS.length}</span></div>
        <div class="ach-list">${hrows}</div>
      </div>
    </div>

    <div class="card" style="margin-top:18px">
      <div class="section-title" style="margin-bottom:8px"><h2 style="font-size:17px">Wortschatz</h2><span>${wDone}/${VOCAB_TOTAL}</span></div>
      <div class="ach-list">${vocabRows}</div>
      <div style="margin-top:12px"><a class="btn ghost small" href="#/wortschatz">${icon('vocab')} Zum Wortschatz</a></div>
    </div>

    <div class="card" style="margin-top:18px;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap">
      <div>
        <h3 style="font-size:15px">Fortschritt zurücksetzen</h3>
        <p style="font-size:13px;color:var(--muted);margin:4px 0 0">Alle Ergebnisse, Merklisten und Statistiken werden gelöscht.</p>
      </div>
      <button class="btn ghost" id="resetAll">Zurücksetzen</button>
    </div>
  `;

  $('#resetAll').addEventListener('click', (e) => {
    const b = e.currentTarget;
    if (b.dataset.confirm) {
      Store.resetAll();
      toast('Fortschritt gelöscht');
      render();
    } else {
      b.dataset.confirm = '1';
      b.textContent = 'Wirklich löschen? Klick noch einmal.';
      b.style.borderColor = 'var(--rot)';
      b.style.color = 'var(--rot)';
    }
  });
}

/* ============================================================
   Start
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  if (!location.hash) location.hash = '#/';
  Speech.setRate(Store.stats().speechRate || 0.95);
  render();
  // Erste Nutzeraktion schaltet die Sprachausgabe frei
  const unlock = () => { Speech.unlock(); document.removeEventListener('pointerdown', unlock); };
  document.addEventListener('pointerdown', unlock);
});
