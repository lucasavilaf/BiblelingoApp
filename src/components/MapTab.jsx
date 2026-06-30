import { S, C } from "../styles/theme";
import { speak, LANG_VOICE } from "../utils/audio";
import { LANG_NAME } from "../data/lessons";

export default function MapTab({ lessons, completedLessons, selectedLang, reminderSet, onReminder, onStart }) {
  const phases = [...new Set(lessons.map(l => l.phase))];
  return (
    <div style={S.scroll}>
      <div style={S.verseOfDay}>
        <div style={{ fontSize: 10, fontWeight: 700, color: C.primary, letterSpacing: 1, marginBottom: 4, textTransform: 'uppercase' }}>Versículo do Dia</div>
        <div style={{ fontSize: 13, fontStyle: "italic", color: C.textPrimary, lineHeight: 1.6 }}>
          "A tua palavra é lâmpada para os meus pés e luz para o meu caminho."
        </div>
        <div style={{ fontSize: 11, color: C.textSecondary, marginTop: 4 }}>Salmos 119:105</div>
        <button style={S.speakBtn} onClick={() => speak("Your word is a lamp to my feet, and a light to my path.", LANG_VOICE[selectedLang])}>
          🔊 Ouvir em {LANG_NAME[selectedLang]}
        </button>
      </div>

      {!reminderSet && (
        <div style={S.reminderBanner}>
          <span style={{ fontSize: 22 }}>⏰</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 800, fontSize: 13, color: C.textPrimary }}>Ativar lembretes diários</div>
            <div style={{ fontSize: 11, color: C.textSecondary }}>Mantenha sua sequência de estudo</div>
          </div>
          <button style={S.reminderBtn} onClick={onReminder}>Ativar</button>
        </div>
      )}

      {phases.map(phase => (
        <div key={phase} style={{ marginBottom: 8 }}>
          <div style={S.phaseLabel}>📜 FASE {phase}</div>
          {lessons.filter(l => l.phase === phase).map((lesson, idx) => {
            const phaseArr = lessons.filter(l => l.phase === phase);
            const prevDone = idx === 0 || completedLessons.includes(phaseArr[idx - 1]?.id);
            const locked = !prevDone && idx > 0;
            const done = completedLessons.includes(lesson.id);
            const exCount = lesson.exercises.filter(e => e.lang === selectedLang).length;
            return (
              <div key={lesson.id} style={S.nodeWrap}>
                <button style={{
                  ...S.lessonNode,
                  background: locked ? C.bgSurface : done ? `linear-gradient(135deg, ${C.success}, #4caf50)` : `linear-gradient(135deg, ${C.primary}, ${C.primaryDark})`,
                  border: locked ? `3px solid ${C.bgSurface}` : done ? `3px solid #4caf50` : `3px solid ${C.primaryDark}`,
                  boxShadow: locked ? 'none' : done ? '0 6px 20px rgba(102,187,106,0.3)' : '0 6px 20px rgba(79,195,247,0.3)',
                  cursor: locked ? "not-allowed" : "pointer",
                }} onClick={() => !locked && onStart(lesson)}>
                  <span style={{ fontSize: 36 }}>{locked ? "🔒" : lesson.icon}</span>
                </button>
                <div style={S.nodeLabel}>
                  <span style={{ fontWeight: 800, fontSize: 14, color: locked ? C.textSecondary : C.textPrimary }}>{lesson.title}</span>
                  {done && <span style={{ fontSize: 11, color: C.success, fontWeight: 700 }}>✓ Completo</span>}
                  <span style={{ fontSize: 11, color: C.textSecondary }}>{exCount} exercícios · {lesson.xpReward} XP</span>
                </div>
              </div>
            );
          })}
        </div>
      ))}

      <div style={S.comingSoon}>
        <span style={{ fontSize: 32 }}>🔒</span>
        <span style={{ color: C.textSecondary, fontSize: 13 }}>Mais fases em breve...</span>
      </div>
      <div style={{ height: 20 }} />
    </div>
  );
}
