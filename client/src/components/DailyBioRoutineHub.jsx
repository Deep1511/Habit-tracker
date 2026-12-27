import { useState, useEffect, useMemo } from "react";
import { formatLocalDate, addDaysToDateStr, formatDayName } from "../utils/dateUtils";
import BookReadingLog from "./BookReadingLog";

const WEEKDAY_HABITS = [
  { id: "morning_walk", label: "Morning Run / Walk", time: "5:45 AM", icon: "fa-person-walking" },
  { id: "office_tech", label: "Office: React Prep / MERN / GenAI (30m)", time: "At Office", icon: "fa-code" },
  { id: "lunch_walk", label: "Lunch 1–2 PM + 10m Walk", time: "1:00 PM", icon: "fa-utensils" },
  { id: "evening_ssc", label: "Evening: 1–2 SSC CGL Lectures", time: "7:45 – 9:15 PM", icon: "fa-graduation-cap" },
  { id: "night_sleep", label: "Atomic Habits + Sleep by 10 PM", time: "9:30 – 10:00 PM", icon: "fa-moon" },
];

const SATURDAY_HABITS = [
  { id: "morning_walk", label: "Morning Run / Walk", time: "5:45 AM", icon: "fa-person-walking" },
  { id: "sat_ssc", label: "SSC CGL Catch-Up (2–3 Lectures)", time: "9:30 AM", icon: "fa-graduation-cap" },
  { id: "sat_react", label: "React Teaching Prep / MERN Polish", time: "Afternoon", icon: "fa-code" },
  { id: "sat_mandir", label: "Mandir & Relaxed Evening", time: "6:45 PM", icon: "fa-hands-praying" },
  { id: "night_sleep", label: "Atomic Habits + Sleep by 10 PM", time: "9:30 – 10:00 PM", icon: "fa-moon" },
];

const SUNDAY_HABITS = [
  { id: "morning_walk", label: "Gentle Morning Walk", time: "6:00 AM", icon: "fa-person-walking" },
  { id: "sun_review", label: "Weekly Doubts & Notes Recap", time: "9:30 AM", icon: "fa-circle-question" },
  { id: "sun_rest", label: "Guilt-Free Rest & Family Time", time: "11:00 AM+", icon: "fa-couch" },
  { id: "sun_mandir", label: "Mandir Visit", time: "6:45 PM", icon: "fa-hands-praying" },
  { id: "night_sleep", label: "Atomic Habits + 10 PM Sleep", time: "9:30 – 10:00 PM", icon: "fa-moon" },
];

export default function DailyBioRoutineHub({ activeDateStr, showToast }) {
  const dateKey = activeDateStr || formatLocalDate(new Date());
  const storageKey = `calm_habits_${dateKey}`;

  const dayOfWeek = useMemo(() => {
    const [y, m, d] = dateKey.split("-").map(Number);
    return new Date(y, m - 1, d, 12, 0, 0).getDay();
  }, [dateKey]);

  const activeHabitsList =
    dayOfWeek === 6 ? SATURDAY_HABITS : dayOfWeek === 0 ? SUNDAY_HABITS : WEEKDAY_HABITS;
  const dayLabel =
    dayOfWeek === 6 ? "Saturday (Holiday)" : dayOfWeek === 0 ? "Sunday (Holiday)" : "Weekday (Office)";

  const [habits, setHabits] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Load saved state when activeDateStr changes
  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      setHabits(saved ? JSON.parse(saved) : {});
    } catch {
      setHabits({});
    }
  }, [storageKey]);

  const toggleHabit = (id) => {
    setHabits((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  // Optional 3-Min 4-6 Calm Breathing Timer
  const [breathActive, setBreathActive] = useState(false);
  const [breathSecs, setBreathSecs] = useState(180);

  useEffect(() => {
    if (!breathActive) return;
    if (breathSecs <= 0) {
      setBreathActive(false);
      if (showToast) showToast("3-minute calm breathing complete", "success");
      return;
    }
    const timer = setInterval(() => setBreathSecs((s) => s - 1), 1000);
    return () => clearInterval(timer);
  }, [breathActive, breathSecs, showToast]);

  const breathCycle = (180 - breathSecs) % 10; // 0-3 Inhale 4s, 4-9 Exhale 6s
  const breathCue = breathCycle < 4 ? "Inhale gently (4s)..." : "Exhale slowly (6s)...";

  const doneCount = activeHabitsList.filter((h) => habits[h.id]).length;

  // Last 7 days consistency dots (Solid >= 3, Min Win = 1-2 or book logged, Empty = 0)
  const weeklyDots = useMemo(() => {
    const today = formatLocalDate(new Date());
    let bookDates = new Set();
    try {
      const rawLogs = localStorage.getItem("ht_cache_reading_logs");
      if (rawLogs) {
        JSON.parse(rawLogs).forEach((l) => {
          if (l.date) bookDates.add(l.date);
        });
      }
    } catch {}

    const days = [];
    for (let i = 6; i >= 0; i--) {
      const dStr = addDaysToDateStr(today, -i);
      let count = 0;
      try {
        const saved = localStorage.getItem(`calm_habits_${dStr}`);
        if (saved) {
          count = Object.values(JSON.parse(saved)).filter(Boolean).length;
        }
      } catch {}
      const hasBook = bookDates.has(dStr);
      const level = count >= 3 || (count >= 2 && hasBook) ? "solid" : count >= 1 || hasBook ? "min" : "empty";
      days.push({
        date: dStr,
        shortDay: formatDayName(dStr, { weekday: "short" }),
        level,
        count,
        isToday: i === 0,
      });
    }
    return days;
  }, [habits]);

  const activeDaysThisWeek = weeklyDots.filter((d) => d.level !== "empty").length;

  return (
    <div className="space-y-5 animate-fadeIn pb-8">
      {/* 0. 7-Day Visual Consistency Dots */}
      <div className="glass-panel px-4 py-3.5 rounded-2xl border border-slate-400/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-xs sm:text-sm font-semibold text-[#e5eae8]">
            Last 7 Days Consistency ({activeDaysThisWeek} / 7 active)
          </h3>
          <p className="text-[11px] text-[#93a3a8]">
            Green = 3+ habits • Amber = Minimum Win (1–2 habits or Atomic Habits logged — chain stays alive!)
          </p>
        </div>

        <div className="flex items-center gap-2">
          {weeklyDots.map((d) => (
            <div key={d.date} className="flex flex-col items-center gap-1">
              <span
                className={`w-6 h-6 rounded-full border flex items-center justify-center text-[10px] font-mono ${
                  d.level === "solid"
                    ? "bg-emerald-500/25 border-emerald-400/50 text-emerald-200"
                    : d.level === "min"
                    ? "bg-amber-500/20 border-amber-400/40 text-amber-200"
                    : "bg-[#131a1e] border-slate-400/15 text-[#6f7f85]"
                } ${d.isToday ? "ring-1 ring-emerald-300/60" : ""}`}
                title={`${d.date}: ${d.count} habits`}
              >
                {d.level === "solid" ? "✓" : d.level === "min" ? "•" : ""}
              </span>
              <span className="text-[9px] text-[#93a3a8]">{d.shortDay}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 1. 5 Simple Daily Habits */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-400/15 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-400/10 pb-3">
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-[#e5eae8] flex items-center gap-2">
              <i className="fa-solid fa-leaf text-emerald-300"></i>
              <span>Daily 5-Point Check-In ({dateKey} • {dayLabel})</span>
            </h2>
            <p className="text-xs text-[#93a3a8] mt-0.5">
              {dayOfWeek === 0 || dayOfWeek === 6
                ? "Weekend Holiday Routine — catch up calmly and rest without guilt."
                : "Weekday Routine — Tech (React/MERN/GenAI) at office, SSC CGL lectures peacefully at home."}
            </p>
          </div>
          <div className="px-3 py-1.5 rounded-xl bg-[#131a1e] border border-slate-400/10 text-xs font-mono text-emerald-300 self-start sm:self-auto">
            {doneCount} / {activeHabitsList.length} Done
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {activeHabitsList.map((h) => {
            const checked = Boolean(habits[h.id]);
            return (
              <button
                key={h.id}
                type="button"
                onClick={() => toggleHabit(h.id)}
                className={`p-3.5 rounded-xl border text-left transition-all flex flex-col justify-between gap-2 ${
                  checked
                    ? "bg-emerald-500/15 border-emerald-400/35 text-[#e5eae8]"
                    : "bg-[#131a1e] border-slate-400/10 text-[#cbd5d3] hover:border-slate-400/25"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono text-[#93a3a8]">{h.time}</span>
                  <i
                    className={`fa-solid ${
                      checked ? "fa-circle-check text-emerald-300" : `${h.icon} text-[#93a3a8]`
                    }`}
                  ></i>
                </div>
                <span className={`text-xs font-semibold ${checked ? "line-through text-emerald-200" : ""}`}>
                  {h.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Atomic Habits Daily Reading & Key Learnings Log */}
      <BookReadingLog activeDateStr={dateKey} showToast={showToast} />

      {/* 3. Simple 3-Min 4-6 Calm Breathing */}
      <div className="glass-panel p-4 rounded-2xl border border-slate-400/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-[#e5eae8] flex items-center gap-2">
            <i className="fa-solid fa-wind text-teal-300"></i>
            <span>4–6 Calm Breathing (3 Min)</span>
          </h3>
          <p className="text-xs text-[#93a3a8]">
            {breathActive
              ? `${breathCue} (${Math.floor(breathSecs / 60)}:${String(breathSecs % 60).padStart(2, "0")} left)`
              : "Feeling anxious or tired? Take 3 minutes to inhale 4s and exhale slowly for 6s."}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              if (!breathActive && breathSecs === 0) setBreathSecs(180);
              setBreathActive(!breathActive);
            }}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold border ${
              breathActive
                ? "bg-amber-500/15 border-amber-400/30 text-amber-200"
                : "bg-teal-500/15 border-teal-400/30 text-teal-200"
            }`}
          >
            {breathActive ? "Pause" : "Start 3-Min Breath"}
          </button>
          {breathSecs < 180 && (
            <button
              type="button"
              onClick={() => {
                setBreathActive(false);
                setBreathSecs(180);
              }}
              className="px-3 py-1.5 rounded-xl bg-[#131a1e] border border-slate-400/15 text-xs text-[#93a3a8] hover:text-white"
            >
              Reset
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
