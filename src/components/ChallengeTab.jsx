import { useState, useEffect } from "react";
import { S, C } from "../styles/theme";
import { speak, LANG_VOICE, playCorrect, playWrong, playVictory } from "../utils/audio";
import { fetchVerse } from "../utils/bibleApi";
import { shuffle, getWeekNumber } from "../utils/storage";
import { WEEKLY_THEMES, LANG_NAME } from "../data/lessons";

export default function ChallengeTab({ lang, onFinish }) {
  const weekNum = getWeekNumber();
  const theme = WEEKLY_THEMES[weekNum % WEEKLY_THEMES.length];
  const [verses, setVerses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const translation = lang === "en" ? "web" : "rv1909";

  const now = new Date();
  const daysLeft = 7 - now.getDay() || 7;

  useEffect(() => { if (done) playVictory(); }, [done]);

  useEffect(() => {
    if (!started) return;
    setLoading(true);
    Promise.all(theme.refs.map(ref => fetchVerse(ref, translation)))
      .then(results => { setVerses(results.filter(Boolean)); setLoading(false); })
      .catch(() => setLoading(false));
  }, [started, theme, translation]);

  if (!started) return (
    <div style={S.scroll}>
      <div style={S.challengeHero}>
        <div style={{ fontSize: 64 }}>{theme.icon}</div>
        <div style={S.challengeWeek}>SEMANA {weekNum}</div>
        <div style={S.challengeTitle}>{theme.title}</div>
        <div style={S.challengeSub}>Versículos bíblicos do tema desta semana</div>
        <div style={S.challengeTimer}>🗓️ Reinicia em {daysLeft} dia{daysLeft !== 1 ? "s" : ""}</div>
        <div style={S.challengeReward}>🏆 Recompensa: 50 XP + Badge ⚔️</div>
      </div>
      <div style={S.challengeInfo}>
        <div style={{ fontWeight: 800, fontSize: 14, marginBottom: 8, color: C.textPrimary }}>📖 Versículos desta semana</div>
        {theme.refs.map(r => (
          <div key={r} style={{ fontSize: 13, color: C.textSecondary, padding: "4px 0", borderBottom: `1px solid rgba(255,255,255,0.05)` }}>• {r}</div>
        ))}
        <div style={{ fontSize: 11, color: C.textSecondary, marginTop: 8 }}>Fonte: {lang === "en" ? "World English Bible (WEB)" : "Reina-Valera 1909"} — Domínio Público</div>
      </div>
      <button style={{ ...S.checkBtn, margin: "0 16px 16px", width: "calc(100% - 32px)" }} onClick={() => setStarted(true)}>
        ⚔️ INICIAR DESAFIO
      </button>
    </div>
  );

  if (loading) return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, padding: 40 }}>
      <div style={{ fontSize: 48 }}>📡</div>
      <div style={{ fontWeight: 800, fontSize: 16, color: C.textPrimary }}>Carregando versículos...</div>
      <div style={{ fontSize: 13, color: C.textSecondary }}>Buscando da Bible API (bible-api.com)</div>
    </div>
  );

  if (verses.length === 0) return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, padding: 40 }}>
      <div style={{ fontSize: 48 }}>📶</div>
      <div style={{ fontWeight: 800, fontSize: 16, color: C.textPrimary }}>Sem conexão</div>
      <div style={{ fontSize: 13, color: C.textSecondary, textAlign: "center" }}>Conecte à internet para carregar os versículos da semana.</div>
      <button style={{ ...S.checkBtn, width: 200 }} onClick={() => setStarted(false)}>Voltar</button>
    </div>
  );

  if (done) {
    const xp = Math.round(50 * score / verses.length);
    return (
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, padding: 32, textAlign: 'center' }}>
        <div style={{ fontSize: 72 }}>{score === verses.length ? "🏆" : "📖"}</div>
        <div style={{ fontSize: 22, fontWeight: 900, color: C.textPrimary }}>Desafio Completo!</div>
        <div style={{ fontSize: 15, color: C.textSecondary }}>{score}/{verses.length} corretos</div>
        <div style={{ background: C.bgCard, borderRadius: 16, padding: "12px 28px", fontSize: 22, fontWeight: 900, color: C.gold, border: `2px solid ${C.gold}` }}>⚡ +{xp} XP</div>
        <button style={{ ...S.checkBtn, width: 220, marginTop: 8 }}
          onClick={() => { onFinish(xp); setStarted(false); setDone(false); setStep(0); setScore(0); setFeedback(null); setSelectedOpt(null); }}>
          Continuar
        </button>
      </div>
    );
  }

  const verse = verses[step];
  const words = verse.text.split(" ").filter(w => w.length > 3);
  const blankWord = words[Math.floor(words.length / 2)];
  const sentence = verse.text.replace(blankWord, "___");
  const fakeOpts = ["grace","love","faith","hope","truth","light","peace","power","glory","mercy"].filter(w => w !== blankWord.toLowerCase()).slice(0, 3);
  const opts = shuffle([blankWord.replace(/[.,;:!?]/g, ""), ...fakeOpts]);

  const LETTERS = ['A', 'B', 'C', 'D'];

  const handleOpt = (opt) => {
    if (feedback) return;
    setSelectedOpt(opt);
    const correct = opt.toLowerCase() === blankWord.replace(/[.,;:!?]/g, "").toLowerCase();
    if (correct) { playCorrect(); setScore(s => s + 1); } else { playWrong(); }
    setFeedback(correct ? "correct" : "wrong");
  };

  const handleNext = () => {
    if (step + 1 >= verses.length) setDone(true);
    else { setStep(s => s + 1); setFeedback(null); setSelectedOpt(null); }
  };

  function optBorderColor(opt) {
    const isSelected = selectedOpt === opt;
    const isCorrect = opt.toLowerCase() === blankWord.replace(/[.,;:!?]/g, "").toLowerCase();
    if (!feedback) return isSelected ? C.primary : C.bgSurface;
    if (isCorrect) return C.success;
    if (isSelected) return C.error;
    return C.bgSurface;
  }

  function optBg(opt) {
    const isSelected = selectedOpt === opt;
    const isCorrect = opt.toLowerCase() === blankWord.replace(/[.,;:!?]/g, "").toLowerCase();
    if (!feedback) return isSelected ? 'rgba(79,195,247,0.10)' : C.bgCard;
    if (isCorrect) return 'rgba(102,187,106,0.10)';
    if (isSelected) return 'rgba(239,83,80,0.10)';
    return C.bgCard;
  }

  function letterBg(opt) {
    const isSelected = selectedOpt === opt;
    const isCorrect = opt.toLowerCase() === blankWord.replace(/[.,;:!?]/g, "").toLowerCase();
    if (!feedback) return isSelected ? C.primary : C.bgSurface;
    if (isCorrect) return C.success;
    if (isSelected) return C.error;
    return C.bgSurface;
  }

  function letterCol(opt) {
    const isSelected = selectedOpt === opt;
    const isCorrect = opt.toLowerCase() === blankWord.replace(/[.,;:!?]/g, "").toLowerCase();
    if (!feedback) return isSelected ? '#0D1117' : C.textSecondary;
    if (isCorrect) return '#fff';
    if (isSelected) return '#fff';
    return C.textSecondary;
  }

  return (
    <div style={{ ...S.app, background: C.bgBase }}>
      <div style={{ padding: "12px 16px 0", display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ ...S.progressBarWrap, flex: 1 }}>
          <div style={{ ...S.progressBarFill, width: `${(step / verses.length) * 100}%` }} />
        </div>
        <span style={{ fontSize: 12, color: C.textSecondary, fontWeight: 700 }}>{step + 1}/{verses.length}</span>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "12px 0 180px" }}>
        <div style={S.card}>
          <div style={{ ...S.langTag, color: C.gold, background: 'rgba(255,183,3,0.12)' }}>{theme.icon} {theme.title}</div>
          <div style={S.instruction}>Complete o versículo</div>
          <div style={S.verseBox}>
            <span style={S.verseRef}>{verse.ref}</span>
            <span style={{ fontSize: 13, color: C.textSecondary, lineHeight: 1.6 }}>{sentence}</span>
          </div>
          <button style={S.audioBtn} onClick={() => speak(verse.text, LANG_VOICE[lang])}>🔊 Ouvir versículo completo</button>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {opts.map((opt, i) => (
              <button key={opt} onClick={() => handleOpt(opt)}
                style={{ borderColor: optBorderColor(opt), background: optBg(opt), border: '2px solid', borderRadius: 20, padding: '14px 16px', fontSize: 14, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 12, width: '100%', textAlign: 'left', color: C.textPrimary, cursor: feedback ? 'default' : 'pointer', fontFamily: "'Nunito', sans-serif", transition: 'border-color 0.15s, background 0.15s' }}>
                <div style={{ width: 30, height: 30, borderRadius: '50%', background: letterBg(opt), color: letterCol(opt), display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, flexShrink: 0 }}>
                  {LETTERS[i]}
                </div>
                <span>{opt}</span>
              </button>
            ))}
          </div>

          <div style={{ fontSize: 10, color: C.textSecondary, textAlign: "right" }}>bible-api.com · {lang === "en" ? "WEB" : "RV1909"} · Public Domain</div>
        </div>
      </div>

      {feedback && (
        <div className="bl-feedback-bar" style={{
          position: 'fixed', bottom: 62, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 480,
          margin: 0,
          padding: '16px 20px',
          background: feedback === "correct" ? '#1f2e25' : '#2e2122',
          borderTop: `3px solid ${feedback === "correct" ? C.success : C.error}`,
          borderRadius: '16px 16px 0 0',
          boxShadow: '0 -6px 20px rgba(0,0,0,0.35)',
          display: "flex", alignItems: "center", gap: 12, zIndex: 30,
        }}>
          <div style={{ fontSize: 28 }}>{feedback === "correct" ? "✅" : "❌"}</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 800, fontSize: 15, color: feedback === "correct" ? C.success : C.error }}>
              {feedback === "correct" ? "Correto! 🎉" : `Resposta: ${blankWord.replace(/[.,;:!?]/g, "")}`}
            </div>
          </div>
          <button style={{ background: feedback === "correct" ? C.success : C.error, color: '#fff', border: 'none', borderRadius: 12, padding: '10px 18px', fontWeight: 800, fontSize: 12, textTransform: 'uppercase', letterSpacing: '0.1em', cursor: 'pointer', fontFamily: "'Nunito', sans-serif", whiteSpace: 'nowrap' }} onClick={handleNext}>
            {step + 1 >= verses.length ? "FINALIZAR" : "PRÓXIMO"}
          </button>
        </div>
      )}
    </div>
  );
}
