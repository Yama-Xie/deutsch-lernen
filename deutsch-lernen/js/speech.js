/* ============================================================
   Sprachausgabe (TTS) über die Web Speech API
   – deutsche Stimme automatisch wählen
   – Geschwindigkeit (rate) frei einstellen
   – Sequenzielles Abspielen mehrerer Zeilen mit Sprecherwechsel
   ============================================================ */

const Speech = (function () {
  const synth = window.speechSynthesis;
  let voices = [];
  let deVoice = null;
  let current = null;          // { cancel: fn }
  let rate = 0.95;
  let unlocked = false;

  function pickVoice() {
    voices = synth ? synth.getVoices() : [];
    const de = voices.filter(v => /^de([-_]|$)/i.test(v.lang));
    if (!de.length) { deVoice = null; return; }
    // Bevorzugt hochwertige lokale Stimmen
    const score = (v) => {
      let s = 0;
      if (/de[-_]DE/i.test(v.lang)) s += 6;
      else if (/de[-_]AT/i.test(v.lang)) s += 4;
      else if (/de[-_]CH/i.test(v.lang)) s += 3;
      if (v.localService) s += 3;
      if (/anna|petra|katja|markus|conrad|stefan|vicki|google/i.test(v.name)) s += 2;
      if (/natural|neural|premium|enhanced/i.test(v.name)) s += 4;
      return s;
    };
    de.sort((a, b) => score(b) - score(a));
    deVoice = de[0];
  }

  if (synth) {
    pickVoice();
    synth.onvoiceschanged = pickVoice;
  }

  function available() { return !!synth; }
  function hasGermanVoice() { return !!deVoice; }
  function voiceName() { return deVoice ? deVoice.name : ''; }

  /** Einmalige Freischaltung im Browser (manche Browser blocken bis zur Nutzeraktion) */
  function unlock() {
    if (!synth || unlocked) return;
    try {
      const u = new SpeechSynthesisUtterance(' ');
      u.volume = 0;
      u.lang = 'de-DE';
      synth.speak(u);
      unlocked = true;
    } catch (e) { /* ignore */ }
  }

  function stop() {
    if (current && current.cancel) current.cancel();
    current = null;
    if (synth) { try { synth.cancel(); } catch (e) {} }
  }

  /**
   * Spricht einen Text.
   * opts: { rate, pitch, onEnd, onStart, hold }
   */
  function speak(text, opts) {
    opts = opts || {};
    if (!synth) { if (opts.onEnd) opts.onEnd(); return null; }
    stop();
    const u = new SpeechSynthesisUtterance(stripHtml(text));
    u.lang = deVoice ? deVoice.lang : 'de-DE';
    if (deVoice) u.voice = deVoice;
    u.rate = clamp(opts.rate != null ? opts.rate : rate, 0.4, 1.8);
    u.pitch = opts.pitch != null ? opts.pitch : 1;
    u.volume = 1;
    if (opts.onStart) u.onstart = opts.onStart;
    u.onend = () => { if (opts.onEnd) opts.onEnd(); };
    u.onerror = () => { if (opts.onEnd) opts.onEnd(); };
    let cancelled = false;
    current = { cancel: () => { cancelled = true; } };
    synth.speak(u);
    return { cancel: () => { cancelled = true; synth.cancel(); } };
  }

  /**
   * Spielt eine Sequenz von Zeilen ab.
   * lines: [{ de, spk }], opts: { rate, onLine(i), onEnd(), onStop() }
   * Gibt ein Handle zurück: { stop() }
   */
  function playSequence(lines, opts) {
    opts = opts || {};
    if (!synth) { if (opts.onEnd) opts.onEnd(); return { stop() {} }; }
    stop();
    let idx = 0;
    let cancelled = false;

    function next() {
      if (cancelled) return;
      if (idx >= lines.length) {
        current = null;
        if (opts.onEnd) opts.onEnd();
        return;
      }
      const line = lines[idx];
      const myIdx = idx;
      idx++;
      if (opts.onLine) opts.onLine(myIdx);
      // Sprecherwechsel leicht unterschiedliche Tonhöhe, damit Dialoge lebendiger klingen
      const pitch = line.spk ? (line.spk.charCodeAt(0) % 2 === 0 ? 1.05 : 0.95) : 1;
      speak(line.de, {
        rate: opts.rate != null ? opts.rate : rate,
        pitch: pitch,
        onEnd: () => {
          if (cancelled) return;
          // kurze Pause zwischen den Zeilen
          setTimeout(next, 260);
        }
      });
    }

    current = {
      cancel: () => { cancelled = true; if (synth) synth.cancel(); }
    };
    next();
    return {
      stop: () => { cancelled = true; stop(); if (opts.onStop) opts.onStop(); }
    };
  }

  function setRate(r) { rate = clamp(r, 0.4, 1.8); }
  function getRate() { return rate; }
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function stripHtml(s) { return String(s).replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' '); }

  return {
    available, hasGermanVoice, voiceName, speak, playSequence, stop,
    setRate, getRate, unlock,
    isSpeaking: () => !!(synth && synth.speaking)
  };
})();
