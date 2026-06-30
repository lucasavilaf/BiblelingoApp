import { S, C } from "../styles/theme";
import { speak, LANG_VOICE } from "../utils/audio";
import { LANG_NAME, STAGES } from "../data/lessons";

// Deslocamento horizontal dos nós para formar a trilha em ziguezague
const OFFSETS = [0, 56, 84, 56, 0, -56, -84, -56];

export default function MapTab({ lessons, completedLessons, selectedLang, reminderSet, onReminder, onStart }) {
  // primeira lição ainda não concluída e desbloqueada = nó "atual"
  let currentId = null;
  for (const stage of STAGES) {
    const arr = lessons.filter(l => l.stage === stage.id);
    for (let i = 0; i < arr.length; i++) {
      const prevDone = i === 0 || completedLessons.includes(arr[i - 1]?.id);
      if (!completedLessons.includes(arr[i].id) && prevDone) { currentId = arr[i].id; break; }
    }
    if (currentId) break;
  }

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

      {STAGES.map(stage => {
        const stageLessons = lessons.filter(l => l.stage === stage.id);
        if (stageLessons.length === 0) return null;
        const doneCount = stageLessons.filter(l => completedLessons.includes(l.id)).length;
        const stageDone = doneCount === stageLessons.length;
        const pct = Math.round((doneCount / stageLessons.length) * 100);

        return (
          <div key={stage.id} style={{ marginBottom: 8 }}>
            {/* Banner da etapa */}
            <div style={{ ...S.stageBanner, background: `linear-gradient(135deg, ${stage.color}26, #1A1D23)`, borderLeft: `4px solid ${stage.color}` }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: 34 }}>{stage.icon}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontWeight: 900, fontSize: 16, color: C.textPrimary }}>{stage.title}</span>
                    {stageDone && <span style={{ fontSize: 13, color: C.success, fontWeight: 800 }}>✓</span>}
                  </div>
                  <div style={{ fontSize: 12, color: C.textSecondary }}>{stage.subtitle}</div>
                </div>
                <div style={{ fontSize: 11, fontWeight: 800, color: stage.color, whiteSpace: 'nowrap' }}>{doneCount}/{stageLessons.length}</div>
              </div>
              <div style={{ marginTop: 10, height: 8, background: 'rgba(255,255,255,0.08)', borderRadius: 99, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${pct}%`, background: stage.color, borderRadius: 99, transition: 'width 0.5s' }} />
              </div>
            </div>

            {/* Trilha em ziguezague */}
            <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '14px 0 6px' }}>
              <div style={{ position: 'absolute', top: 8, bottom: 30, width: 0, borderLeft: '3px dashed rgba(255,255,255,0.10)' }} />
              {stageLessons.map((lesson, idx) => {
                const prevDone = idx === 0 || completedLessons.includes(stageLessons[idx - 1]?.id);
                const locked = !prevDone && idx > 0;
                const done = completedLessons.includes(lesson.id);
                const isCurrent = lesson.id === currentId;
                const exCount = lesson.exercises.filter(e => e.lang === selectedLang).length;
                const offset = OFFSETS[idx % OFFSETS.length];

                return (
                  <div key={lesson.id} style={{ transform: `translateX(${offset}px)`, zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 20 }}>
                    {isCurrent && (
                      <div style={{ background: stage.color, color: '#0D1117', fontWeight: 900, fontSize: 10, letterSpacing: '0.08em', padding: '3px 10px', borderRadius: 99, marginBottom: 6, textTransform: 'uppercase' }}>
                        Começar
                      </div>
                    )}
                    <button style={{
                      ...S.lessonNode,
                      background: locked ? C.bgSurface : done ? `linear-gradient(135deg, ${C.success}, #4caf50)` : `linear-gradient(135deg, ${stage.color}, ${C.primaryDark})`,
                      border: locked ? `3px solid ${C.bgSurface}` : done ? `3px solid #4caf50` : `3px solid ${stage.color}`,
                      boxShadow: locked ? 'none' : isCurrent ? `0 0 0 6px ${stage.color}33, 0 6px 20px ${stage.color}55` : done ? '0 6px 20px rgba(102,187,106,0.3)' : `0 6px 20px ${stage.color}40`,
                      cursor: locked ? "not-allowed" : "pointer",
                    }} onClick={() => !locked && onStart(lesson)}>
                      <span style={{ fontSize: 34 }}>{locked ? "🔒" : done ? "✓" : lesson.icon}</span>
                    </button>
                    <div style={S.nodeLabel}>
                      <span style={{ fontWeight: 800, fontSize: 14, color: locked ? C.textSecondary : C.textPrimary }}>{lesson.title}</span>
                      <span style={{ fontSize: 11, color: C.textSecondary }}>{exCount} exercícios · {lesson.xpReward} XP</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      <div style={S.comingSoon}>
        <span style={{ fontSize: 32 }}>🔒</span>
        <span style={{ color: C.textSecondary, fontSize: 13 }}>Mais etapas em breve...</span>
      </div>
      <div style={{ height: 20 }} />
    </div>
  );
}
