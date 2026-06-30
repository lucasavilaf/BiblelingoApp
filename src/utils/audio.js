// ── Speech Synthesis ────────────────────────────────────────────────────
export const LANG_VOICE = { en: "en-US", es: "es-ES", pt: "pt-BR" };

// High-quality voice names by platform (macOS built-in, Chrome, Windows)
const PREFERRED_VOICE_NAMES = {
  'en-US': ['Google US English', 'Samantha', 'Alex', 'Karen', 'Daniel'],
  'es-ES': ['Google español', 'Mónica', 'Monica', 'Jorge', 'Paulina'],
  'pt-BR': ['Google português do Brasil', 'Luciana', 'Felipe'],
};

const getBestVoice = (lang) => {
  const voices = window.speechSynthesis.getVoices();
  const preferred = PREFERRED_VOICE_NAMES[lang] || [];
  for (const name of preferred) {
    const v = voices.find(v => v.name.includes(name));
    if (v) return v;
  }
  const prefix = lang.split('-')[0];
  return (
    voices.find(v => v.lang === lang && !v.localService) ||
    voices.find(v => v.lang === lang) ||
    voices.find(v => v.lang.startsWith(prefix) && !v.localService) ||
    voices.find(v => v.lang.startsWith(prefix)) ||
    null
  );
};

export const speak = (text, lang = "en-US") => {
  if (!window.speechSynthesis) return;
  window.speechSynthesis.cancel();

  const doSpeak = () => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.rate = 0.78;
    u.pitch = 1;
    const voice = getBestVoice(lang);
    if (voice) u.voice = voice;
    window.speechSynthesis.speak(u);
  };

  // Chrome loads voices asynchronously; wait if not ready yet
  if (window.speechSynthesis.getVoices().length > 0) {
    doSpeak();
  } else {
    window.speechSynthesis.addEventListener('voiceschanged', doSpeak, { once: true });
  }
};

// ── Web Audio sound effects (no external files needed) ───────────────────
let _ctx = null;

const getCtx = () => {
  if (!_ctx) _ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (_ctx.state === 'suspended') _ctx.resume();
  return _ctx;
};

const tone = (freq, start, dur, type = 'sine', vol = 0.25) => {
  const ac = getCtx();
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  osc.connect(gain);
  gain.connect(ac.destination);
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(vol, start + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
  osc.start(start);
  osc.stop(start + dur + 0.02);
};

// Ascending C5-E5-G5 arpeggio
export const playCorrect = () => {
  try {
    const now = getCtx().currentTime;
    tone(523.25, now,       0.18);
    tone(659.25, now + 0.1, 0.18);
    tone(783.99, now + 0.2, 0.35);
  } catch {}
};

// Soft descending two-note "uh-oh"
export const playWrong = () => {
  try {
    const now = getCtx().currentTime;
    tone(320, now,        0.20, 'sawtooth', 0.12);
    tone(220, now + 0.22, 0.28, 'sawtooth', 0.09);
  } catch {}
};

// Short fanfare: rising arpeggio + held chord
export const playVictory = () => {
  try {
    const now = getCtx().currentTime;
    [
      [523.25, 0,    0.14],
      [659.25, 0.13, 0.14],
      [783.99, 0.26, 0.14],
      [1046.5, 0.39, 0.65],
      [783.99, 0.39, 0.65],
      [659.25, 0.39, 0.65],
    ].forEach(([f, t, d]) => tone(f, now + t, d, 'sine', 0.20));
  } catch {}
};
