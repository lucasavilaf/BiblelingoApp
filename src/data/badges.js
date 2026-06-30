export const BADGES_DEF = [
  { id: "first_lesson", icon: "🌱", name: "Primeira Semente", desc: "Complete sua 1ª lição", check: s => s.lessonsCompleted >= 1 },
  { id: "streak_3",    icon: "🕯️", name: "Chama Acesa",      desc: "3 dias seguidos",      check: s => s.streak >= 3 },
  { id: "streak_7",    icon: "🔥", name: "Chama Viva",        desc: "7 dias seguidos",      check: s => s.streak >= 7 },
  { id: "xp_100",      icon: "⭐", name: "Estrela Nascente",  desc: "100 XP acumulados",    check: s => s.totalXP >= 100 },
  { id: "xp_500",      icon: "🌟", name: "Estrela de Davi",   desc: "500 XP acumulados",    check: s => s.totalXP >= 500 },
  { id: "perfect",     icon: "🕊️", name: "Pomba da Paz",      desc: "Lição sem erros",      check: s => s.perfectLessons >= 1 },
  { id: "lessons_5",   icon: "📖", name: "Escriba Fiel",      desc: "5 lições completas",   check: s => s.lessonsCompleted >= 5 },
  { id: "challenge",   icon: "⚔️", name: "Guerreiro da Fé",   desc: "Complete 1 desafio semanal", check: s => s.challengesCompleted >= 1 },
];
