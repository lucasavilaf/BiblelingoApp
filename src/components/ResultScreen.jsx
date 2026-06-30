import { useEffect } from "react";
import { C } from "../styles/theme";
import { playVictory } from "../utils/audio";

export default function ResultScreen({ result, onContinue, onRetry }) {
  const { lesson, passed, xpEarned, perfect, errors = 0, totalExercises = 1 } = result;
  const accuracy = perfect ? 100 : Math.max(0, Math.round(((totalExercises - errors) / totalExercises) * 100));

  useEffect(() => { if (passed) playVictory(); }, []);

  if (!passed) {
    return (
      <div style={{ fontFamily: "'Nunito', sans-serif", background: '#111318', minHeight: '100vh', display: 'flex', justifyContent: 'center' }}>
        <div style={{ width: '100%', maxWidth: 480, minHeight: '100vh', background: C.bgBase, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '48px 28px 40px', textAlign: 'center' }}>
          <div style={{ fontSize: 80, marginBottom: 20 }}>💔</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: C.textPrimary, marginBottom: 10, lineHeight: 1.2 }}>Sem vidas...</div>
          <div style={{ fontSize: 16, fontWeight: 600, color: C.textSecondary, marginBottom: 36, lineHeight: 1.5 }}>
            Não desanime! A Escritura nos fortalece.
          </div>
          <div style={{ display: 'flex', gap: 12, width: '100%', maxWidth: 360 }}>
            <button onClick={onRetry}
              style={{ flex: 1, background: C.bgSurface, color: C.textPrimary, border: `2px solid ${C.bgSurface}`, borderRadius: 16, padding: '14px 0', fontSize: 15, fontWeight: 700, cursor: 'pointer', fontFamily: "'Nunito', sans-serif" }}>
              Tentar novamente
            </button>
            <button onClick={onContinue}
              style={{ flex: 1, background: C.primary, color: '#0D1117', border: 'none', borderBottom: `4px solid ${C.primaryDark}`, borderRadius: 16, padding: '14px 0', fontSize: 15, fontWeight: 700, cursor: 'pointer', fontFamily: "'Nunito', sans-serif", boxShadow: C.shadowBtn }}>
              Sair
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "'Nunito', sans-serif", background: '#111318', minHeight: '100vh', display: 'flex', justifyContent: 'center' }}>
      <div style={{ width: '100%', maxWidth: 480, minHeight: '100vh', background: C.bgBase, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '48px 28px 40px', textAlign: 'center' }}>

        {/* Animated cross illustration */}
        <div className="bl-complete-icon" style={{ marginBottom: 28 }}>
          <svg width="148" height="148" viewBox="0 0 148 148" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="74" cy="74" r="70" fill="rgba(79,195,247,0.07)" stroke="rgba(79,195,247,0.18)" strokeWidth="1.5" />
            <circle cx="74" cy="74" r="54" fill="rgba(79,195,247,0.05)" stroke="rgba(79,195,247,0.10)" strokeWidth="1" />
            <rect x="67" y="32" width="14" height="84" rx="7" fill={C.primary} />
            <rect x="32" y="58" width="84" height="14" rx="7" fill={C.primary} />
            <circle className="bl-sparkle" cx="22" cy="24" r="4.5" fill={C.gold} />
            <circle className="bl-sparkle" cx="126" cy="28" r="3.5" fill={C.gold} />
            <circle className="bl-sparkle" cx="18" cy="100" r="3" fill={C.primary} />
            <circle cx="128" cy="105" r="4" fill={C.success} opacity="0.75" />
            <circle cx="104" cy="16" r="3" fill={C.primary} opacity="0.55" />
            <circle cx="38" cy="124" r="3.5" fill={C.gold} opacity="0.65" />
          </svg>
        </div>

        {/* Heading */}
        <div style={{ fontSize: 28, fontWeight: 800, color: C.textPrimary, marginBottom: 10, lineHeight: 1.2 }}>
          {perfect ? "Lição Perfeita! 🕊️" : "Lição Completa!"}
        </div>

        {/* Sub-text */}
        <div style={{ fontSize: 16, fontWeight: 600, color: C.textSecondary, marginBottom: 36, lineHeight: 1.5 }}>
          Você completou "{lesson.title}"
        </div>

        {/* Stat cards */}
        <div style={{ display: 'flex', gap: 14, width: '100%', marginBottom: 32 }}>
          <div className="bl-stat-card" style={{ flex: 1, background: C.bgCard, border: `2px solid ${C.gold}`, borderRadius: 20, padding: '20px 16px', boxShadow: C.shadow, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: C.textSecondary }}>XP Earned</div>
            <div style={{ fontSize: 26, fontWeight: 800, color: C.gold, lineHeight: 1 }}>⚡ {xpEarned} XP</div>
          </div>

          <div className="bl-stat-card" style={{ flex: 1, background: C.bgCard, border: `2px solid ${C.success}`, borderRadius: 20, padding: '20px 16px', boxShadow: C.shadow, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
            <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: C.textSecondary }}>Accuracy</div>
            <div style={{ fontSize: 26, fontWeight: 800, color: C.success, lineHeight: 1 }}>{accuracy}%</div>
          </div>
        </div>

        {/* Continue button */}
        <button onClick={onContinue}
          style={{ width: '100%', maxWidth: 360, background: C.primary, color: '#0D1117', border: 'none', borderBottom: `4px solid ${C.primaryDark}`, borderRadius: 16, padding: '16px 28px', fontSize: 16, fontWeight: 700, cursor: 'pointer', fontFamily: "'Nunito', sans-serif", boxShadow: C.shadowBtn }}>
          Continue Learning ✝
        </button>

        {perfect && (
          <div style={{ marginTop: 22, fontSize: 13, color: C.textSecondary, fontWeight: 600 }}>
            🕊️ <span style={{ color: C.primary }}>Lição perfeita</span> — Badge disponível!
          </div>
        )}

      </div>
    </div>
  );
}
