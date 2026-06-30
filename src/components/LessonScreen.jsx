import { useState, useEffect } from "react";
import { C } from "../styles/theme";
import { speak, LANG_VOICE, playCorrect, playWrong } from "../utils/audio";
import { shuffle } from "../utils/storage";

export default function LessonScreen({ lesson, lang, onFinish, onExit }) {
  const exercises = lesson.exercises.filter(e => e.lang === lang);
  const [idx, setIdx] = useState(0);
  const [lives, setLives] = useState(3);
  const [lessonXP, setLessonXP] = useState(0);
  const [errors, setErrors] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [selectedWords, setSelectedWords] = useState([]);
  const [availableWords, setAvailableWords] = useState([]);
  const [matchSel, setMatchSel] = useState({ pt: null, target: null });
  const [matchedPairs, setMatchedPairs] = useState([]);
  const [wrongPairs, setWrongPairs] = useState([]);
  const [shuffledTargets, setShuffledTargets] = useState([]);
  const [shuffledOptions, setShuffledOptions] = useState([]);
  const [shuffledPtPairs, setShuffledPtPairs] = useState([]);
  const [showXpBadge, setShowXpBadge] = useState(false);

  const ex = exercises[idx];
  const total = exercises.length;
  const step = idx + 1;
  const pct = Math.round((step / total) * 100);
  const xpPerEx = Math.floor(lesson.xpReward / total);

  useEffect(() => {
    if (!ex) return;
    if (ex.type === "translate_to_target") {
      setAvailableWords(shuffle(ex.wordBank));
      setSelectedWords([]);
    }
    if (ex.type === "match_pairs") {
      setShuffledTargets(shuffle(ex.pairs.map(p => p.target)));
      setShuffledPtPairs(shuffle(ex.pairs.map(p => p.pt)));
    }
    if (ex.type === "fill_blank" || ex.type === "multiple_choice") {
      setShuffledOptions(shuffle(ex.options));
    }
    setSelectedOpt(null);
    setMatchSel({ pt: null, target: null });
    setMatchedPairs([]);
    setWrongPairs([]);
    setFeedback(null);
    setShowXpBadge(false);
  }, [idx]);

  useEffect(() => {
    if (!ex) return;
    if (ex.type === "translate_to_target" && ex.target) speak(ex.target, LANG_VOICE[lang]);
    else if (ex.type === "fill_blank" && ex.sentence) speak(ex.sentence.replace("___", ex.answer), LANG_VOICE[lang]);
  }, [idx]);

  function handleCheck() {
    let correct = false;
    if (ex.type === "translate_to_target") {
      correct = selectedWords.join(" ").replace(/[.,!?]/g, "").toLowerCase()
             === ex.target.replace(/[.,!?]/g, "").toLowerCase();
    } else if (ex.type === "fill_blank" || ex.type === "multiple_choice") {
      correct = selectedOpt === ex.answer;
    }
    if (correct) {
      playCorrect();
      setFeedback("correct");
      setLessonXP(p => p + xpPerEx);
      setTimeout(() => setShowXpBadge(true), 320);
    } else {
      playWrong();
      setFeedback("wrong");
      setErrors(e => e + 1);
      setLives(l => Math.max(0, l - 1));
    }
  }

  function handleNext() {
    setShowXpBadge(false);
    const nextIdx = idx + 1;
    if (nextIdx >= total || lives === 0) {
      onFinish(lesson, lives > 0, lessonXP, errors === 0 && lives > 0, errors, total);
    } else {
      setIdx(nextIdx);
      setFeedback(null);
    }
  }

  function handleMatchSelect(type, val) {
    if (matchedPairs.find(p => p[type] === val)) return;
    const next = { ...matchSel, [type]: val };
    setMatchSel(next);
    if (next.pt && next.target) {
      const pair = ex.pairs.find(p => p.pt === next.pt && p.target === next.target);
      if (pair) {
        const nm = [...matchedPairs, { pt: next.pt, target: next.target }];
        setMatchedPairs(nm);
        setMatchSel({ pt: null, target: null });
        if (nm.length === ex.pairs.length) {
          playCorrect();
          setFeedback("correct");
          setLessonXP(p => p + xpPerEx);
          setTimeout(() => setShowXpBadge(true), 320);
        }
      } else {
        playWrong();
        setWrongPairs([next.pt, next.target]);
        setTimeout(() => { setWrongPairs([]); setMatchSel({ pt: null, target: null }); }, 700);
      }
    }
  }

  const checkDisabled = () => {
    if (!ex) return true;
    if (ex.type === "translate_to_target") return selectedWords.length === 0;
    if (ex.type === "fill_blank" || ex.type === "multiple_choice") return !selectedOpt;
    if (ex.type === "match_pairs") return matchedPairs.length < ex.pairs.length;
    return true;
  };

  function optBorderColor(opt) {
    const isSelected = selectedOpt === opt;
    const isCorrect = opt === ex.answer;
    if (!feedback) return isSelected ? C.primary : C.bgSurface;
    if (isCorrect) return C.success;
    if (isSelected) return C.error;
    return C.bgSurface;
  }

  function optBackground(opt) {
    const isSelected = selectedOpt === opt;
    const isCorrect = opt === ex.answer;
    if (!feedback) return isSelected ? 'rgba(79,195,247,0.10)' : C.bgCard;
    if (isCorrect) return 'rgba(102,187,106,0.10)';
    if (isSelected) return 'rgba(239,83,80,0.10)';
    return C.bgCard;
  }

  function letterBackground(opt) {
    const isSelected = selectedOpt === opt;
    const isCorrect = opt === ex.answer;
    if (!feedback) return isSelected ? C.primary : C.bgSurface;
    if (isCorrect) return C.success;
    if (isSelected) return C.error;
    return C.bgSurface;
  }

  function letterColor(opt) {
    const isSelected = selectedOpt === opt;
    const isCorrect = opt === ex.answer;
    if (!feedback) return isSelected ? '#0D1117' : C.textSecondary;
    if (isCorrect) return '#fff';
    if (isSelected) return '#fff';
    return C.textSecondary;
  }

  if (!ex) return null;

  const LETTERS = ['A', 'B', 'C', 'D'];
  const isChoice = ex.type === "multiple_choice" || ex.type === "fill_blank";
  const isWordOrder = ex.type === "translate_to_target";
  const isMatchPairs = ex.type === "match_pairs";

  const isFinishStep = idx + 1 >= total || lives === 0;

  return (
    <div style={{ fontFamily: "'Nunito', sans-serif", background: '#111318', minHeight: '100vh', display: 'flex', justifyContent: 'center' }}>
      <div style={{ width: '100%', maxWidth: 480, minHeight: '100vh', background: C.bgBase, display: 'flex', flexDirection: 'column', position: 'relative' }}>

        {/* Top bar */}
        <div style={{ padding: '20px 20px 0', flexShrink: 0 }}>
          {/* Logo row */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <button onClick={onExit} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}>
                <div style={{ width: 36, height: 36, background: C.primary, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, lineHeight: 1, flexShrink: 0 }}>✝</div>
              </button>
              <span style={{ fontSize: 17, fontWeight: 800, color: C.textPrimary, letterSpacing: '-0.01em' }}>BibleLingo</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                {[...Array(3)].map((_, i) => (
                  <span key={i} style={{ fontSize: 20, lineHeight: 1, opacity: i < lives ? 1 : 0.2, filter: i < lives ? 'none' : 'grayscale(1)' }}>❤️</span>
                ))}
              </div>
            </div>
          </div>

          {/* Progress bar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ flex: 1, background: C.bgSurface, height: 12, borderRadius: 99, overflow: 'hidden' }}>
              <div style={{ height: '100%', borderRadius: 99, background: C.primary, width: `${pct}%`, transition: 'width 0.5s cubic-bezier(0.4,0,0.2,1)' }} />
            </div>
            <span style={{ fontSize: 12, fontWeight: 700, color: C.textSecondary, whiteSpace: 'nowrap' }}>{step} / {total}</span>
          </div>
        </div>

        {/* Main content */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div style={{ flex: 1, padding: 20, display: 'flex', flexDirection: 'column', gap: 16, overflowY: 'auto', paddingBottom: 100 }}>

            {/* Verse card */}
            {ex.verse && (
              <div style={{ background: 'linear-gradient(135deg, #1e2a3a 0%, #1A1D23 100%)', borderLeft: `4px solid ${C.primary}`, borderRadius: '0 20px 20px 0', padding: '18px 20px', boxShadow: C.shadow }}>
                {ex.verse.ptBR && (
                  <div style={{ fontStyle: 'italic', fontSize: 15, color: C.textPrimary, lineHeight: 1.65, fontWeight: 400 }}>
                    {ex.verse.ptBR}
                  </div>
                )}
                <div style={{ fontSize: 12, color: C.textSecondary, marginTop: ex.verse.ptBR ? 10 : 0, fontWeight: 600 }}>
                  {ex.verse.ref}
                  {ex.source && ` · ${ex.source}`}
                </div>
              </div>
            )}

            {/* Instruction heading */}
            <div style={{ fontSize: 24, fontWeight: 800, color: C.textPrimary, lineHeight: 1.2 }}>
              {isWordOrder && "Organize as palavras:"}
              {ex.type === "fill_blank" && "Complete o versículo:"}
              {ex.type === "multiple_choice" && (ex.question || "O que vem a seguir?")}
              {isMatchPairs && "Relacione os pares:"}
            </div>

            {/* Sentence to complete (fill_blank) */}
            {ex.type === "fill_blank" && ex.sentence && (
              <div style={{ background: 'linear-gradient(135deg, #1e2a3a 0%, #1A1D23 100%)', borderLeft: `4px solid ${C.primary}`, borderRadius: '0 14px 14px 0', padding: '14px 16px', fontSize: 16, color: C.textPrimary, lineHeight: 1.7, fontWeight: 500 }}>
                {ex.sentence.split("___").map((part, i, arr) => (
                  <span key={i}>
                    {part}
                    {i < arr.length - 1 && (
                      <span style={{ display: 'inline-block', minWidth: 56, borderBottom: `3px solid ${C.primary}`, margin: '0 4px', verticalAlign: 'middle', height: 18 }} />
                    )}
                  </span>
                ))}
              </div>
            )}

            {/* Audio button (word order, fill_blank, multiple choice) */}
            {((isWordOrder && ex.target) || (ex.type === "fill_blank" && ex.sentence) || (ex.type === "multiple_choice" && ex.answer)) && (
              <button onClick={() => {
                if (isWordOrder) speak(ex.target, LANG_VOICE[lang]);
                else if (ex.type === "fill_blank") speak(ex.sentence.replace("___", ex.answer), LANG_VOICE[lang]);
                else speak(ex.answer, LANG_VOICE[lang]);
              }}
                style={{ background: C.bgSurface, border: 'none', borderRadius: 10, padding: '6px 14px', fontSize: 13, fontWeight: 700, color: C.primary, cursor: 'pointer', alignSelf: 'flex-start' }}>
                🔊 Ouvir
              </button>
            )}

            {/* MULTIPLE CHOICE / FILL BLANK: A-D answer cards */}
            {isChoice && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {shuffledOptions.map((opt, i) => (
                  <button key={opt}
                    onClick={() => { if (!feedback) { speak(opt, LANG_VOICE[lang]); setSelectedOpt(opt); } }}
                    style={{
                      borderColor: optBorderColor(opt),
                      background: optBackground(opt),
                      border: '2px solid',
                      borderRadius: 20,
                      padding: '14px 16px',
                      fontSize: 14,
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 12,
                      width: '100%',
                      textAlign: 'left',
                      color: C.textPrimary,
                      cursor: feedback ? 'default' : 'pointer',
                      transition: 'border-color 0.15s, background 0.15s',
                      fontFamily: "'Nunito', sans-serif",
                    }}>
                    <div style={{
                      width: 30, height: 30, borderRadius: '50%',
                      background: letterBackground(opt),
                      color: letterColor(opt),
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 12, fontWeight: 700, flexShrink: 0,
                      transition: 'background 0.15s, color 0.15s',
                    }}>
                      {LETTERS[i] || String.fromCharCode(65 + i)}
                    </div>
                    <span>{opt}</span>
                  </button>
                ))}
              </div>
            )}

            {/* WORD ORDER: drop zone + word bank */}
            {isWordOrder && (
              <>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: C.textSecondary }}>
                  Sua resposta
                </div>

                <div style={{ background: C.bgCard, border: '2px dashed rgba(79,195,247,0.3)', borderRadius: 20, padding: 16, minHeight: 88, display: 'flex', flexWrap: 'wrap', gap: 8, alignContent: 'flex-start' }}>
                  {selectedWords.length === 0 && (
                    <div style={{ width: '100%', textAlign: 'center', color: C.textSecondary, fontSize: 13, padding: '10px 0' }}>
                      Toque nas palavras abaixo para colocá-las aqui
                    </div>
                  )}
                  {selectedWords.map((w, i) => (
                    <button key={i}
                      onClick={() => {
                        if (feedback) return;
                        setSelectedWords(selectedWords.filter((_, j) => j !== i));
                        setAvailableWords(a => [...a, w]);
                      }}
                      style={{ background: 'rgba(79,195,247,0.15)', border: `1px solid ${C.primary}`, borderRadius: 12, padding: '8px 16px', fontSize: 13, fontWeight: 600, cursor: 'pointer', color: C.primary, fontFamily: "'Nunito', sans-serif", transition: 'transform 0.1s' }}>
                      {w}
                    </button>
                  ))}
                </div>

                <div style={{ height: 1, background: 'rgba(255,255,255,0.07)' }} />
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: C.textSecondary }}>
                  Banco de palavras
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, minHeight: 40 }}>
                  {availableWords.map((w, i) => (
                    <button key={i}
                      onClick={() => {
                        if (feedback) return;
                        setSelectedWords(s => [...s, w]);
                        setAvailableWords(a => a.filter((_, j) => j !== i));
                      }}
                      style={{ background: C.bgSurface, border: '1px solid rgba(255,255,255,0.10)', borderRadius: 12, padding: '8px 16px', fontSize: 13, fontWeight: 600, cursor: 'pointer', color: C.textPrimary, fontFamily: "'Nunito', sans-serif", transition: 'border-color 0.15s, transform 0.1s' }}>
                      {w}
                    </button>
                  ))}
                </div>
              </>
            )}

            {/* MATCH PAIRS */}
            {isMatchPairs && (
              <div style={{ display: 'flex', gap: 10 }}>
                {["pt", "target"].map(side => (
                  <div key={side} style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {(side === "pt" ? shuffledPtPairs : shuffledTargets).map(val => {
                      const matched = matchedPairs.find(m => m[side] === val);
                      const selected = matchSel[side] === val;
                      const wrong = wrongPairs.includes(val);
                      const borderColor = matched ? C.success : wrong ? C.error : selected ? C.primary : C.bgSurface;
                      const bg = matched ? 'rgba(102,187,106,0.15)' : wrong ? 'rgba(239,83,80,0.15)' : selected ? 'rgba(79,195,247,0.1)' : C.bgCard;
                      const textColor = matched ? C.success : wrong ? C.error : selected ? C.primary : C.textPrimary;
                      return (
                        <button key={val}
                          onClick={() => { if (!matched) { speak(val, side === "pt" ? LANG_VOICE.pt : LANG_VOICE[lang]); handleMatchSelect(side, val); } }}
                          style={{ padding: '11px 8px', borderRadius: 14, border: `2px solid ${borderColor}`, fontSize: 14, fontWeight: 700, cursor: matched ? 'default' : 'pointer', background: bg, color: textColor, transition: 'all 0.15s', fontFamily: "'Nunito', sans-serif" }}>
                          {val}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            )}

          </div>

          {/* Bottom action zone */}
          <div style={{ flexShrink: 0, position: 'relative' }}>

            {/* XP badge */}
            {showXpBadge && (
              <div className="bl-xp-badge" style={{ position: 'absolute', bottom: 'calc(100% + 14px)', left: '50%', background: C.gold, color: '#fff', fontWeight: 700, fontSize: 14, borderRadius: 12, padding: '8px 18px', display: 'flex', alignItems: 'center', gap: 7, whiteSpace: 'nowrap', zIndex: 20, boxShadow: '0 4px 16px rgba(255,183,3,0.35)', fontFamily: "'Nunito', sans-serif" }}>
                ⚡ +{xpPerEx} XP
              </div>
            )}

            {/* Pre-submit: Skip + Check (not match_pairs which auto-checks) */}
            {!feedback && !isMatchPairs && (
              <div style={{ padding: '12px 20px 24px', display: 'flex', gap: 12, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <button onClick={onExit}
                  style={{ flex: 1, background: 'transparent', color: C.textSecondary, fontWeight: 700, fontSize: 15, border: `2px solid ${C.bgSurface}`, borderRadius: 16, padding: '13px 0', cursor: 'pointer', fontFamily: "'Nunito', sans-serif" }}>
                  Pular
                </button>
                <button onClick={handleCheck} disabled={checkDisabled()}
                  style={{ flex: 2, background: checkDisabled() ? C.bgSurface : C.primary, color: checkDisabled() ? C.textSecondary : '#0D1117', fontWeight: 700, fontSize: 15, border: 'none', borderBottom: checkDisabled() ? '4px solid transparent' : `4px solid ${C.primaryDark}`, borderRadius: 16, padding: '13px 0', cursor: checkDisabled() ? 'not-allowed' : 'pointer', boxShadow: checkDisabled() ? 'none' : C.shadowBtn, fontFamily: "'Nunito', sans-serif", transition: 'background 0.15s, color 0.15s' }}>
                  Verificar
                </button>
              </div>
            )}

            {/* Correct feedback */}
            {feedback === 'correct' && (
              <div className="bl-feedback-bar" style={{ margin: '6px 14px 18px', padding: '16px 20px', background: 'rgba(102,187,106,0.15)', borderTop: `3px solid ${C.success}`, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                  <span style={{ fontSize: 22, flexShrink: 0 }}>✅</span>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: C.success, fontFamily: "'Nunito', sans-serif" }}>Correto!</div>
                    <div style={{ fontSize: 12, color: C.textSecondary, marginTop: 2, fontFamily: "'Nunito', sans-serif" }}>Continue assim! 🙏</div>
                  </div>
                </div>
                <button onClick={handleNext}
                  style={{ background: C.primary, color: '#0D1117', fontFamily: "'Nunito', sans-serif", fontWeight: 800, fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', border: 'none', borderRadius: 12, padding: '10px 18px', cursor: 'pointer', whiteSpace: 'nowrap' }}>
                  {isFinishStep ? "Finalizar" : "Continuar"}
                </button>
              </div>
            )}

            {/* Wrong feedback */}
            {feedback === 'wrong' && (
              <div className="bl-feedback-bar" style={{ margin: '6px 14px 18px', padding: '16px 20px', background: 'rgba(239,83,80,0.15)', borderTop: `3px solid ${C.error}`, borderRadius: 16 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: 22, flexShrink: 0 }}>❌</span>
                    <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: C.error, fontFamily: "'Nunito', sans-serif" }}>Incorreto</div>
                  </div>
                  <button onClick={handleNext}
                    style={{ background: C.error, color: '#fff', fontFamily: "'Nunito', sans-serif", fontWeight: 800, fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', border: 'none', borderRadius: 12, padding: '10px 18px', cursor: 'pointer', whiteSpace: 'nowrap' }}>
                    {isFinishStep ? "Finalizar" : "Continuar"}
                  </button>
                </div>
                {(ex.target || ex.answer) && (
                  <div style={{ marginTop: 10, padding: '8px 12px', background: 'rgba(102,187,106,0.15)', border: `1px solid ${C.success}`, borderRadius: 10 }}>
                    <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: C.success, fontFamily: "'Nunito', sans-serif", marginBottom: 3 }}>Resposta correta</div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: C.success, fontFamily: "'Nunito', sans-serif" }}>
                      {ex.answer || ex.target}
                    </div>
                  </div>
                )}
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
