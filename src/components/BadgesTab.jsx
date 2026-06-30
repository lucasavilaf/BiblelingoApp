import { S, C } from "../styles/theme";
import { BADGES_DEF } from "../data/badges";

export default function BadgesTab({ earned }) {
  return (
    <div style={S.scroll}>
      <div style={S.dashTitle}>🏅 Conquistas</div>
      <div style={{ padding:"0 16px", fontSize:13, color: C.textSecondary, marginBottom:14 }}>
        {earned.length}/{BADGES_DEF.length} desbloqueadas
      </div>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, padding:"0 16px" }}>
        {BADGES_DEF.map(b => {
          const unlocked = earned.includes(b.id);
          return (
            <div key={b.id} style={{
              background: unlocked ? C.bgCard : C.bgBase,
              borderRadius: 16,
              padding: "18px 12px",
              textAlign: "center",
              border: unlocked ? `2px solid ${C.gold}` : `2px solid rgba(255,255,255,0.06)`,
              boxShadow: unlocked ? `0 4px 16px rgba(255,183,3,0.15)` : 'none',
              opacity: unlocked ? 1 : 0.5,
              transition: "all 0.2s",
            }}>
              <div style={{ fontSize:40, filter: unlocked ? "none" : "grayscale(1)", marginBottom:6 }}>{b.icon}</div>
              <div style={{ fontWeight:800, fontSize:13, color: unlocked ? C.textPrimary : C.textSecondary }}>{b.name}</div>
              <div style={{ fontSize:11, color: C.textSecondary, marginTop:4, lineHeight:1.4 }}>{b.desc}</div>
              {unlocked && <div style={{ marginTop:8, fontSize:11, color: C.gold, fontWeight:700 }}>✨ Desbloqueado</div>}
            </div>
          );
        })}
      </div>
      <div style={{ height:20 }} />
    </div>
  );
}
