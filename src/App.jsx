import { useState, useEffect, useCallback } from "react";
import { S, C } from "./styles/theme";
import { loadLS, saveLS } from "./utils/storage";
import { initSpeech } from "./utils/audio";
import { LESSONS, LANG_FLAG, LANG_NAME } from "./data/lessons";
import { BADGES_DEF } from "./data/badges";
import LessonScreen from "./components/LessonScreen";
import ResultScreen from "./components/ResultScreen";
import ChallengeTab from "./components/ChallengeTab";
import DashboardTab from "./components/DashboardTab";
import BadgesTab from "./components/BadgesTab";
import MapTab from "./components/MapTab";

export default function BibleLingo() {
  const [stats, setStats] = useState(() => loadLS("bl_stats", {
    totalXP: 0, streak: 1, lessonsCompleted: 0, perfectLessons: 0,
    challengesCompleted: 0, weeklyXP: [0,0,0,0,0,0,0], lastDate: null,
  }));
  const [completedLessons, setCompletedLessons] = useState(() => loadLS("bl_completed", []));
  const [earnedBadges, setEarnedBadges] = useState(() => loadLS("bl_badges", []));
  const [selectedLang, setSelectedLang] = useState(() => loadLS("bl_lang", "en"));

  const [screen, setScreen] = useState("home");
  const [activeTab, setActiveTab] = useState("map");
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [lessonResult, setLessonResult] = useState(null);
  const [showLangPicker, setShowLangPicker] = useState(false);
  const [showBadgeToast, setShowBadgeToast] = useState(null);
  const [reminderSet, setReminderSet] = useState(() => loadLS("bl_reminder", false));

  useEffect(() => { saveLS("bl_stats", stats); }, [stats]);
  useEffect(() => { saveLS("bl_completed", completedLessons); }, [completedLessons]);
  useEffect(() => { saveLS("bl_badges", earnedBadges); }, [earnedBadges]);
  useEffect(() => { saveLS("bl_lang", selectedLang); }, [selectedLang]);

  // Pré-carrega as vozes de narração (corrige áudio no Chrome)
  useEffect(() => { initSpeech(); }, []);

  // Reset streak if user skipped more than 1 day
  useEffect(() => {
    const saved = loadLS("bl_stats", null);
    if (saved?.lastDate) {
      const today = new Date().toISOString().slice(0, 10);
      const diffDays = Math.floor((new Date(today) - new Date(saved.lastDate)) / 86400000);
      if (diffDays > 1) {
        setStats(s => ({ ...s, streak: 0 }));
      }
    }
  }, []);

  const checkBadges = useCallback((newStats) => {
    const newlyEarned = BADGES_DEF.filter(b => !earnedBadges.includes(b.id) && b.check(newStats));
    if (newlyEarned.length > 0) {
      setEarnedBadges(prev => [...prev, ...newlyEarned.map(b => b.id)]);
      setShowBadgeToast(newlyEarned[0]);
      setTimeout(() => setShowBadgeToast(null), 3500);
    }
  }, [earnedBadges]);

  function finishLesson(lesson, passed, xpEarned, perfect, errors, totalExercises) {
    setLessonResult({ lesson, passed, xpEarned, perfect, errors: errors || 0, totalExercises: totalExercises || 1 });
    if (passed) {
      const newCompleted = [...new Set([...completedLessons, lesson.id])];
      setCompletedLessons(newCompleted);
      const today = new Date().toISOString().slice(0, 10);
      const day = new Date().getDay();
      const newWeeklyXP = [...stats.weeklyXP];
      newWeeklyXP[day] = (newWeeklyXP[day] || 0) + xpEarned;

      let newStreak = stats.streak;
      if (stats.lastDate !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().slice(0, 10);
        newStreak = stats.lastDate === yesterdayStr ? stats.streak + 1 : 1;
      }

      const newStats = {
        ...stats,
        totalXP: stats.totalXP + xpEarned,
        streak: newStreak,
        lastDate: today,
        lessonsCompleted: newCompleted.length,
        perfectLessons: stats.perfectLessons + (perfect ? 1 : 0),
        weeklyXP: newWeeklyXP,
      };
      setStats(newStats);
      checkBadges(newStats);
    }
    setScreen("result");
  }

  function finishChallenge(xpEarned) {
    const newStats = {
      ...stats,
      totalXP: stats.totalXP + xpEarned,
      challengesCompleted: stats.challengesCompleted + 1,
    };
    setStats(newStats);
    checkBadges(newStats);
  }

  function handleReminder() {
    if (!("Notification" in window)) { alert("Seu browser não suporta notificações."); return; }
    Notification.requestPermission().then(p => {
      if (p === "granted") {
        setReminderSet(true);
        saveLS("bl_reminder", true);
        new Notification("BibleLingo 📖", { body: "Lembrete de estudo ativado! Volte amanhã. 🙏", icon: "" });
      }
    });
  }

  if (screen === "lesson" && selectedLesson) {
    return <LessonScreen lesson={selectedLesson} lang={selectedLang}
      onFinish={finishLesson} onExit={() => setScreen("home")} />;
  }
  if (screen === "result" && lessonResult) {
    return <ResultScreen result={lessonResult}
      onContinue={() => setScreen("home")}
      onRetry={() => setScreen("lesson")} />;
  }

  return (
    <div style={S.app}>
      {showBadgeToast && (
        <div style={S.badgeToast}>
          <span style={{ fontSize: 32 }}>{showBadgeToast.icon}</span>
          <div>
            <div style={{ fontWeight: 900, fontSize: 14, color: "#fff" }}>Conquista desbloqueada!</div>
            <div style={{ fontSize: 12, color: "#ffd" }}>{showBadgeToast.name}</div>
          </div>
        </div>
      )}

      <div style={S.topBar}>
        <div style={S.topLogo}>
          <div style={{ width: 32, height: 32, background: C.primary, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, lineHeight: 1 }}>✝</div>
          <span style={S.logoText}>BibleLingo</span>
        </div>
        <div style={S.topStats}>
          <div style={S.statPill}>🔥 {stats.streak}</div>
          <div style={S.statPill}>⚡ {stats.totalXP}</div>
          <button style={S.langBtn} onClick={() => setShowLangPicker(true)}>
            {LANG_FLAG[selectedLang]}
          </button>
        </div>
      </div>

      {showLangPicker && (
        <div style={S.overlay} onClick={() => setShowLangPicker(false)}>
          <div style={S.modal} onClick={e => e.stopPropagation()}>
            <div style={S.modalTitle}>🌐 Escolha o idioma</div>
            {["en","es"].map(lang => (
              <button key={lang}
                style={{ ...S.langOption, borderColor: selectedLang === lang ? C.primary : 'rgba(255,255,255,0.08)', background: selectedLang === lang ? 'rgba(79,195,247,0.08)' : C.bgSurface }}
                onClick={() => { setSelectedLang(lang); setShowLangPicker(false); }}>
                <span style={{ fontSize: 34 }}>{LANG_FLAG[lang]}</span>
                <div>
                  <div style={{ fontWeight: 800, fontSize: 15, color: C.textPrimary }}>{LANG_NAME[lang]}</div>
                  <div style={{ fontSize: 11, color: C.textSecondary }}>{lang === "en" ? "World English Bible (WEB)" : "Reina-Valera 1909 (RV1909)"}</div>
                  <div style={{ fontSize: 10, color: C.success, fontWeight: 700 }}>✅ Domínio Público</div>
                </div>
                {selectedLang === lang && <span style={{ color: C.primary, fontSize: 20, marginLeft: "auto" }}>✓</span>}
              </button>
            ))}
          </div>
        </div>
      )}

      <div style={S.tabContent}>
        {activeTab === "map" && (
          <MapTab lessons={LESSONS} completedLessons={completedLessons} selectedLang={selectedLang}
            reminderSet={reminderSet} onReminder={handleReminder}
            onStart={lesson => { setSelectedLesson(lesson); setScreen("lesson"); }} />
        )}
        {activeTab === "challenge" && (
          <ChallengeTab lang={selectedLang} onFinish={finishChallenge} />
        )}
        {activeTab === "dashboard" && <DashboardTab stats={stats} completedLessons={completedLessons} />}
        {activeTab === "badges" && <BadgesTab earned={earnedBadges} />}
      </div>

      <div style={S.bottomNav}>
        {[
          { id: "map",       icon: "🗺️",  label: "Lições" },
          { id: "challenge", icon: "⚔️",  label: "Desafio" },
          { id: "dashboard", icon: "📊",  label: "Progresso" },
          { id: "badges",    icon: "🏅",  label: "Conquistas" },
        ].map(tab => (
          <button key={tab.id}
            style={{ ...S.navBtn, ...(activeTab === tab.id ? S.navBtnActive : {}) }}
            onClick={() => setActiveTab(tab.id)}>
            <span style={{ fontSize: 22 }}>{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
