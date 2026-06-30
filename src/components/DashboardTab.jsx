import { S, C } from "../styles/theme";
import { LESSONS } from "../data/lessons";

export default function DashboardTab({ stats, completedLessons }) {
  const days = ["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"];
  const maxXP = Math.max(...stats.weeklyXP, 1);
  const total = LESSONS.length;
  const pct = Math.round((completedLessons.length / total) * 100);

  const booksStudied = [
    { name:"Gênesis",    done: completedLessons.includes(1) },
    { name:"João",       done: completedLessons.includes(2) },
    { name:"Salmos",     done: completedLessons.includes(3) },
    { name:"Hebreus",    done: completedLessons.includes(4) },
    { name:"Filipenses", done: completedLessons.includes(5) || completedLessons.includes(6) },
  ];

  return (
    <div style={S.scroll}>
      <div style={S.dashTitle}>📊 Meu Progresso</div>

      <div style={{ display:"flex", gap:10, padding:"0 16px 12px" }}>
        {[
          { label:"XP Total",   value: stats.totalXP,          icon:"⚡", color: C.gold    },
          { label:"Sequência",  value: `${stats.streak}🔥`,    icon:"",   color: C.error   },
          { label:"Lições",     value: `${completedLessons.length}/${total}`, icon:"📖", color: C.primary },
        ].map(card => (
          <div key={card.label} style={{ flex:1, background: C.bgCard, borderRadius:14, padding:"12px 10px", textAlign:"center", border:`1px solid rgba(255,255,255,0.06)` }}>
            <div style={{ fontSize:22, fontWeight:900, color: card.color }}>{card.value}</div>
            <div style={{ fontSize:10, color: C.textSecondary, fontWeight:700, marginTop:2 }}>{card.label}</div>
          </div>
        ))}
      </div>

      <div style={S.dashCard}>
        <div style={S.dashCardTitle}>📅 XP esta semana</div>
        <div style={{ display:"flex", alignItems:"flex-end", gap:6, height:90, paddingTop:8 }}>
          {stats.weeklyXP.map((xp, i) => (
            <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:4 }}>
              <div style={{ fontSize:10, color: C.primary, fontWeight:700 }}>{xp || ""}</div>
              <div style={{ width:"100%", background: xp > 0 ? C.primary : C.bgSurface, borderRadius:"6px 6px 0 0",
                height:`${Math.max((xp / maxXP) * 70, xp > 0 ? 8 : 4)}px`, transition:"height 0.4s", opacity: xp > 0 ? 1 : 0.4 }} />
              <div style={{ fontSize:10, color: C.textSecondary, fontWeight:700 }}>{days[i]}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={S.dashCard}>
        <div style={S.dashCardTitle}>🎯 Progresso das lições</div>
        <div style={{ display:"flex", alignItems:"center", gap:20, padding:"8px 0" }}>
          <div style={{ position:"relative", width:80, height:80 }}>
            <svg width="80" height="80" viewBox="0 0 80 80">
              <circle cx="40" cy="40" r="32" fill="none" stroke={C.bgSurface} strokeWidth="10"/>
              <circle cx="40" cy="40" r="32" fill="none" stroke={C.primary} strokeWidth="10"
                strokeDasharray={`${2*Math.PI*32*pct/100} ${2*Math.PI*32}`}
                strokeLinecap="round" transform="rotate(-90 40 40)" />
            </svg>
            <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:900, fontSize:16, color: C.textPrimary }}>{pct}%</div>
          </div>
          <div>
            <div style={{ fontWeight:800, fontSize:20, color: C.textPrimary }}>{completedLessons.length}<span style={{ fontSize:13, color: C.textSecondary, fontWeight:400 }}>/{total} lições</span></div>
            <div style={{ fontSize:12, color: C.textSecondary, marginTop:4 }}>completadas</div>
            {completedLessons.length === total && <div style={{ fontSize:12, color: C.success, fontWeight:700, marginTop:4 }}>🎉 Todas completas!</div>}
          </div>
        </div>
      </div>

      <div style={S.dashCard}>
        <div style={S.dashCardTitle}>📚 Livros estudados</div>
        {booksStudied.map(b => (
          <div key={b.name} style={{ display:"flex", alignItems:"center", gap:12, padding:"8px 0", borderBottom:`1px solid rgba(255,255,255,0.05)` }}>
            <span style={{ fontSize:18 }}>{b.done ? "✅" : "⬜"}</span>
            <span style={{ fontSize:14, fontWeight: b.done ? 700 : 400, color: b.done ? C.textPrimary : C.textSecondary }}>{b.name}</span>
            {b.done && <span style={{ marginLeft:"auto", fontSize:11, color: C.success, fontWeight:700 }}>Completo</span>}
          </div>
        ))}
      </div>

      <div style={S.dashCard}>
        <div style={S.dashCardTitle}>📈 Estatísticas</div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
          {[
            { label:"Lições perfeitas",    value: stats.perfectLessons,      icon:"🕊️" },
            { label:"Desafios completos",  value: stats.challengesCompleted,  icon:"⚔️" },
            { label:"XP total",            value: stats.totalXP,             icon:"⚡" },
            { label:"Maior sequência",     value: `${stats.streak} dias`,    icon:"🔥" },
          ].map(s => (
            <div key={s.label} style={{ background: C.bgSurface, borderRadius:12, padding:"12px 10px", textAlign:"center" }}>
              <div style={{ fontSize:22 }}>{s.icon}</div>
              <div style={{ fontWeight:900, fontSize:18, color: C.textPrimary }}>{s.value}</div>
              <div style={{ fontSize:10, color: C.textSecondary, marginTop:2 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ height:16 }} />
    </div>
  );
}
