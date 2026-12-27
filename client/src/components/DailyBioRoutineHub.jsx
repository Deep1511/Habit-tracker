import { useState, useEffect, useMemo } from "react";
import { formatLocalDate, addDaysToDateStr, formatDayName } from "../utils/dateUtils";
import { getMonthHabits, upsertDay } from "../api";
import BookReadingLog from "./BookReadingLog";

const WEEKDAY_HABITS = [
  {
    id: "morning_walk",
    slotKey: "walk",
    label: "Morning Run / Walk",
    time: "5:45 – 6:45 AM",
    detail: "Start slow (35–45m), no phone on wake-up, return home by 7:15 AM.",
    icon: "fa-person-walking",
  },
  {
    id: "office_tech",
    slotKey: "focus1",
    label: "Office: Tech Prep Only",
    time: "9:15 AM – 6:00 PM",
    detail: "Prep Jan 4 React lectures, MERN basics, or 30m GenAI in free pockets (zero SSC at desk).",
    icon: "fa-code",
  },
  {
    id: "lunch_walk",
    slotKey: "lunch",
    label: "Lunch & 10-Min Walk",
    time: "1:00 – 2:00 PM",
    detail: "Eat calmly, take 10m walk & rest eyes (max 15m break scroll, never at desk).",
    icon: "fa-utensils",
  },
  {
    id: "evening_ssc",
    slotKey: "focus2",
    label: "Evening SSC CGL at Home",
    time: "7:45 – 9:15 PM",
    detail: "After Mandir & dinner, watch 1–2 recorded lectures calmly at 1.25x–1.5x.",
    icon: "fa-graduation-cap",
  },
  {
    id: "night_sleep",
    slotKey: "sleep",
    label: "Stretch, Book & Sleep",
    time: "9:20 – 10:45 PM",
    detail: "10m neck/back stretch, 5–10p Atomic Habits, Bedtime Mode + phone away from bed.",
    icon: "fa-moon",
  },
];

const SATURDAY_HABITS = [
  {
    id: "morning_walk",
    slotKey: "walk",
    label: "Morning Run / Walk",
    time: "5:45 – 7:00 AM",
    detail: "Steady pace outdoors in fresh morning air; no phone before stepping out.",
    icon: "fa-person-walking",
  },
  {
    id: "sat_ssc",
    slotKey: "focus1",
    label: "SSC CGL Weekend Catch-Up",
    time: "9:30 – 12:00 PM",
    detail: "Cover 2–3 shifted/missed weekday lectures at 1.25x–1.5x with short notes.",
    icon: "fa-graduation-cap",
  },
  {
    id: "sat_react",
    slotKey: "focus2",
    label: "React Teaching Prep / MERN",
    time: "4:00 – 5:00 PM",
    detail: "Prepare next week's React lecture snippets or tick 2–3 MERN Foundation topics.",
    icon: "fa-code",
  },
  {
    id: "sat_mandir",
    slotKey: "lunch",
    label: "Family, Lunch & Mandir",
    time: "1:00 – 7:30 PM",
    detail: "Relaxed weekend lunch, afternoon rest, and calm evening Mandir visit.",
    icon: "fa-hands-praying",
  },
  {
    id: "night_sleep",
    slotKey: "sleep",
    label: "Atomic Habits & Sleep",
    time: "9:30 – 10:45 PM",
    detail: "Log 5–10 pages + 1 learning, phone kept outside bed reach before sleep.",
    icon: "fa-moon",
  },
];

const SUNDAY_HABITS = [
  {
    id: "morning_walk",
    slotKey: "walk",
    label: "Gentle Morning Walk",
    time: "6:00 – 7:00 AM",
    detail: "Easy recovery walk to keep momentum without exhausting legs.",
    icon: "fa-person-walking",
  },
  {
    id: "sun_review",
    slotKey: "focus1",
    label: "Weekly Doubts & Notes Recap",
    time: "9:30 – 10:30 AM",
    detail: "Quick 45–60m look over flagged Doubts & next week's Lecture 1–2 dry run.",
    icon: "fa-circle-question",
  },
  {
    id: "sun_rest",
    slotKey: "focus2",
    label: "Guilt-Free Rest & Recovery",
    time: "11:00 AM Onwards",
    detail: "Total mental recharge: family, outings, movie, and catch-up sleep.",
    icon: "fa-couch",
  },
  {
    id: "sun_mandir",
    slotKey: "lunch",
    label: "Evening Mandir & Dinner",
    time: "6:45 – 8:30 PM",
    detail: "Quiet spiritual reset before starting Monday fresh.",
    icon: "fa-hands-praying",
  },
  {
    id: "night_sleep",
    slotKey: "sleep",
    label: "Atomic Habits + Early Sleep",
    time: "9:30 – 10:30 PM",
    detail: "Log today's pages, 3m 4-6 breathing, and sleep on time for Monday 5:45 AM.",
    icon: "fa-moon",
  },
];

const PILLAR_LABELS = [
  { key: "walk", label: "Morning Walk" },
  { key: "focus1", label: "Primary Block" },
  { key: "lunch", label: "Lunch / Reset" },
  { key: "focus2", label: "Secondary Block" },
  { key: "sleep", label: "Book & Sleep" },
];

function getHabitsForDate(dateStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  const dow = new Date(y, m - 1, d, 12, 0, 0).getDay();
  if (dow === 6) return { list: SATURDAY_HABITS, label: "Saturday (Holiday)", dow };
  if (dow === 0) return { list: SUNDAY_HABITS, label: "Sunday (Holiday)", dow };
  return { list: WEEKDAY_HABITS, label: "Weekday (Office)", dow };
}

function readLocalHabits(dateStr) {
  try {
    const raw = localStorage.getItem(`calm_habits_${dateStr}`);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export default function DailyBioRoutineHub({ activeDateStr, onDateChange, showToast }) {
  const todayStr = useMemo(() => formatLocalDate(new Date()), []);
  const dateKey = activeDateStr || todayStr;
  const tomorrowStr = useMemo(() => addDaysToDateStr(todayStr, 1), [todayStr]);
  const storageKey = `calm_habits_${dateKey}`;

  const { list: activeHabitsList, label: dayLabel, dow: dayOfWeek } = useMemo(
    () => getHabitsForDate(dateKey),
    [dateKey]
  );

  const [habits, setHabits] = useState(() => readLocalHabits(dateKey));
  const [historyMap, setHistoryMap] = useState({}); // { "YYYY-MM-DD": { ...habits } }
  const [showReport, setShowReport] = useState(true);

  useEffect(() => {
    setHabits(readLocalHabits(dateKey));
  }, [dateKey]);

  // Sync current & previous month from MongoDB so reports are accurate across sessions
  useEffect(() => {
    const curMonth = dateKey.slice(0, 7);
    const prevDate = addDaysToDateStr(`${curMonth}-01`, -1);
    const prevMonth = prevDate.slice(0, 7);

    Promise.all([
      getMonthHabits(curMonth).catch(() => []),
      prevMonth !== curMonth ? getMonthHabits(prevMonth).catch(() => []) : Promise.resolve([]),
    ]).then(([curDays, prevDays]) => {
      const merged = {};
      [...(Array.isArray(prevDays) ? prevDays : []), ...(Array.isArray(curDays) ? curDays : [])].forEach(
        (d) => {
          if (d?.date && d?.habits) {
            merged[d.date] = d.habits;
            try {
              const local = readLocalHabits(d.date);
              if (Object.keys(local).length === 0 && Object.keys(d.habits).length > 0) {
                localStorage.setItem(`calm_habits_${d.date}`, JSON.stringify(d.habits));
              }
            } catch {}
          }
        }
      );
      setHistoryMap(merged);
      if (merged[dateKey]) {
        setHabits((prev) => ({ ...merged[dateKey], ...prev }));
      }
    });
  }, [dateKey]);

  const toggleHabit = (id) => {
    setHabits((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {}
      setHistoryMap((h) => ({ ...h, [dateKey]: next }));
      upsertDay(dateKey, { habits: next }).catch(() => {});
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

  const breathCycle = (180 - breathSecs) % 10;
  const breathCue = breathCycle < 4 ? "Inhale gently (4s)..." : "Exhale slowly (6s)...";

  const doneCount = activeHabitsList.filter((h) => habits[h.id]).length;

  // Build 7-day & 30-day Report Metrics
  const report = useMemo(() => {
    let bookDates = new Set();
    let totalPagesRead = 0;
    try {
      const rawLogs = localStorage.getItem("ht_cache_reading_logs");
      if (rawLogs) {
        const parsed = JSON.parse(rawLogs);
        parsed.forEach((l) => {
          if (l.date) bookDates.add(l.date);
          totalPagesRead += Number(l.pagesRead) || 0;
        });
      }
    } catch {}

    const getDayData = (dStr) => {
      const local = readLocalHabits(dStr);
      const remote = historyMap[dStr] || {};
      const combined = { ...remote, ...local };
      const { list, label } = getHabitsForDate(dStr);
      const count = list.filter((item) => combined[item.id]).length;
      return { combined, list, label, count, total: list.length };
    };

    const last7Days = [];
    const pillarCounts = { walk: 0, focus1: 0, lunch: 0, focus2: 0, sleep: 0 };
    let weekDoneSum = 0;

    for (let i = 6; i >= 0; i--) {
      const dStr = addDaysToDateStr(todayStr, -i);
      const { combined, list, label, count, total } = getDayData(dStr);
      const hasBook = bookDates.has(dStr);
      const level = count >= 3 || (count >= 2 && hasBook) ? "solid" : count >= 1 || hasBook ? "min" : "empty";
      weekDoneSum += count;
      list.forEach((item) => {
        if (combined[item.id] && item.slotKey) {
          pillarCounts[item.slotKey] = (pillarCounts[item.slotKey] || 0) + 1;
        }
      });
      last7Days.push({
        date: dStr,
        shortDay: formatDayName(dStr, { weekday: "short" }),
        label,
        count,
        total,
        hasBook,
        level,
        isToday: i === 0,
      });
    }

    let active30 = 0;
    for (let i = 0; i < 30; i++) {
      const dStr = addDaysToDateStr(todayStr, -i);
      const { count } = getDayData(dStr);
      if (count > 0 || bookDates.has(dStr)) active30++;
    }

    const active7 = last7Days.filter((d) => d.level !== "empty").length;
    const weeklyPct = Math.round((weekDoneSum / 35) * 100);

    return { last7Days, active7, active30, weeklyPct, totalPagesRead, pillarCounts };
  }, [habits, historyMap, todayStr]);

  const shiftDate = (offset) => {
    if (onDateChange) onDateChange(addDaysToDateStr(dateKey, offset));
  };

  return (
    <div className="space-y-5 animate-fadeIn pb-8">
      {/* 0. Date Navigation Bar */}
      <div className="glass-panel p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center flex-wrap gap-2">
          <button
            type="button"
            onClick={() => shiftDate(-1)}
            className="w-8 h-8 rounded-xl bg-[#141a1e] border border-slate-400/15 flex items-center justify-center text-[#93a3a8] hover:text-white"
            title="Previous Day"
          >
            <i className="fa-solid fa-chevron-left text-xs"></i>
          </button>

          <button
            type="button"
            onClick={() => onDateChange && onDateChange(todayStr)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium ${
              dateKey === todayStr
                ? "bg-emerald-500/20 text-emerald-200 border border-emerald-400/30"
                : "bg-[#141a1e] border border-slate-400/15 text-[#93a3a8] hover:text-[#e5eae8]"
            }`}
          >
            Today
          </button>

          <button
            type="button"
            onClick={() => onDateChange && onDateChange(tomorrowStr)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium ${
              dateKey === tomorrowStr
                ? "bg-emerald-500/20 text-emerald-200 border border-emerald-400/30"
                : "bg-[#141a1e] border border-slate-400/15 text-[#93a3a8] hover:text-[#e5eae8]"
            }`}
          >
            Tomorrow
          </button>

          <input
            type="date"
            value={dateKey}
            onChange={(e) => onDateChange && onDateChange(e.target.value)}
            className="px-3 py-1.5 rounded-xl glass-input text-xs font-mono"
          />

          <button
            type="button"
            onClick={() => shiftDate(1)}
            className="w-8 h-8 rounded-xl bg-[#141a1e] border border-slate-400/15 flex items-center justify-center text-[#93a3a8] hover:text-white"
            title="Next Day"
          >
            <i className="fa-solid fa-chevron-right text-xs"></i>
          </button>

          <span className="text-xs sm:text-sm font-semibold text-[#e5eae8] ml-1">
            {formatDayName(dateKey)}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setShowReport(!showReport)}
          className={`px-3 py-1.5 rounded-xl border text-xs font-medium flex items-center gap-1.5 self-start sm:self-auto ${
            showReport
              ? "bg-teal-500/15 border-teal-400/30 text-teal-200"
              : "bg-[#141a1e] border-slate-400/15 text-[#cbd5d3] hover:text-white"
          }`}
        >
          <i className="fa-solid fa-chart-simple text-[11px]"></i>
          <span>{showReport ? "Hide Report" : "Show Progress Report"}</span>
        </button>
      </div>

      {/* 1. Detailed Daily 5-Point Checklist */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-400/15 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-400/10 pb-3">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-base sm:text-lg font-semibold text-[#e5eae8] flex items-center gap-2">
                <i className="fa-solid fa-leaf text-emerald-300"></i>
                <span>Daily Routine Plan ({dayLabel})</span>
              </h2>
            </div>
            <p className="text-xs text-[#93a3a8] mt-0.5">
              {dayOfWeek === 0 || dayOfWeek === 6
                ? "Weekend Holiday Routine — catch up calmly and recharge without guilt."
                : "Weekday Routine — Tech (React/MERN/GenAI) at office, SSC CGL lectures calmly at home."}
            </p>
          </div>
          <div className="px-3 py-1.5 rounded-xl bg-[#131a1e] border border-slate-400/10 text-xs font-mono text-emerald-300 self-start sm:self-auto">
            {doneCount} / {activeHabitsList.length} Done
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {activeHabitsList.map((h) => {
            const checked = Boolean(habits[h.id]);
            return (
              <button
                key={h.id}
                type="button"
                onClick={() => toggleHabit(h.id)}
                className={`p-4 rounded-xl border text-left transition-all flex flex-col justify-between gap-2 ${
                  checked
                    ? "bg-emerald-500/15 border-emerald-400/35 text-[#e5eae8]"
                    : "bg-[#131a1e] border-slate-400/10 text-[#cbd5d3] hover:border-slate-400/25"
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="text-[11px] font-mono text-emerald-300/90 bg-[#1a2228] px-2 py-0.5 rounded">
                    {h.time}
                  </span>
                  <i
                    className={`fa-solid ${
                      checked ? "fa-circle-check text-emerald-300 text-base" : `${h.icon} text-[#93a3a8]`
                    }`}
                  ></i>
                </div>
                <div>
                  <div className={`text-sm font-semibold ${checked ? "line-through text-emerald-200" : "text-[#e5eae8]"}`}>
                    {h.label}
                  </div>
                  <p className="text-[11px] text-[#93a3a8] mt-1 leading-relaxed">
                    {h.detail}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Weekly & 30-Day Progress Report */}
      {showReport && (
        <div className="glass-panel p-5 rounded-2xl border border-slate-400/15 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-400/10 pb-3">
            <div>
              <h3 className="text-sm sm:text-base font-semibold text-[#e5eae8] flex items-center gap-2">
                <i className="fa-solid fa-chart-line text-teal-300"></i>
                <span>Routine Progress Report</span>
              </h3>
              <p className="text-xs text-[#93a3a8]">
                Click any day below to jump to that date and review or update it.
              </p>
            </div>

            <div className="flex items-center gap-2">
              {report.last7Days.map((d) => (
                <button
                  key={d.date}
                  type="button"
                  onClick={() => onDateChange && onDateChange(d.date)}
                  className="flex flex-col items-center gap-1 group"
                  title={`${d.date}: ${d.count}/${d.total} habits`}
                >
                  <span
                    className={`w-7 h-7 rounded-full border flex items-center justify-center text-[10px] font-mono transition-all ${
                      d.level === "solid"
                        ? "bg-emerald-500/25 border-emerald-400/50 text-emerald-200"
                        : d.level === "min"
                        ? "bg-amber-500/20 border-amber-400/40 text-amber-200"
                        : "bg-[#131a1e] border-slate-400/15 text-[#6f7f85]"
                    } ${d.date === dateKey ? "ring-2 ring-teal-300/70" : ""}`}
                  >
                    {d.level === "solid" ? "✓" : d.level === "min" ? "•" : ""}
                  </span>
                  <span className="text-[9px] text-[#93a3a8] group-hover:text-white">{d.shortDay}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 4 Summary Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="p-3 rounded-xl bg-[#131a1e] border border-slate-400/10">
              <span className="text-[10px] text-[#93a3a8] uppercase block">Last 7 Days Active</span>
              <span className="text-base font-semibold font-mono text-emerald-300">{report.active7} / 7 days</span>
            </div>
            <div className="p-3 rounded-xl bg-[#131a1e] border border-slate-400/10">
              <span className="text-[10px] text-[#93a3a8] uppercase block">7-Day Completion</span>
              <span className="text-base font-semibold font-mono text-teal-200">{report.weeklyPct}%</span>
            </div>
            <div className="p-3 rounded-xl bg-[#131a1e] border border-slate-400/10">
              <span className="text-[10px] text-[#93a3a8] uppercase block">30-Day Active Days</span>
              <span className="text-base font-semibold font-mono text-[#e5eae8]">{report.active30} / 30</span>
            </div>
            <div className="p-3 rounded-xl bg-[#131a1e] border border-slate-400/10">
              <span className="text-[10px] text-[#93a3a8] uppercase block">Atomic Habits Read</span>
              <span className="text-base font-semibold font-mono text-amber-200">{report.totalPagesRead} pages</span>
            </div>
          </div>

          {/* Pillar Breakdown & 7-Day Table */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-[#131a1e] border border-slate-400/10 space-y-2">
              <div className="text-xs font-semibold text-[#cbd5d3]">7-Day Consistency by Habit</div>
              {PILLAR_LABELS.map((p) => {
                const cnt = report.pillarCounts[p.key] || 0;
                const pct = Math.round((cnt / 7) * 100);
                return (
                  <div key={p.key} className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-[#cbd5d3]">{p.label}</span>
                      <span className="font-mono text-emerald-300">{cnt}/7</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full bg-[#1a2228] overflow-hidden">
                      <div className="h-full bg-emerald-400/75" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="p-3.5 rounded-xl bg-[#131a1e] border border-slate-400/10 space-y-1.5">
              <div className="text-xs font-semibold text-[#cbd5d3] mb-1">Daily Breakdown (Last 7 Days)</div>
              {report.last7Days.map((d) => (
                <button
                  key={d.date}
                  type="button"
                  onClick={() => onDateChange && onDateChange(d.date)}
                  className={`w-full px-2.5 py-1.5 rounded-lg flex items-center justify-between text-xs transition-all ${
                    d.date === dateKey
                      ? "bg-emerald-500/15 text-emerald-200"
                      : "hover:bg-white/5 text-[#cbd5d3]"
                  }`}
                >
                  <span className="font-mono text-[11px]">
                    {d.date} ({d.shortDay})
                  </span>
                  <span className="text-[11px] text-[#93a3a8] hidden sm:inline">{d.label}</span>
                  <span className="font-mono text-[11px]">
                    {d.count}/{d.total} {d.hasBook ? "• 📖" : ""}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 3. Atomic Habits Daily Reading & Key Learnings Log */}
      <BookReadingLog activeDateStr={dateKey} showToast={showToast} />

      {/* 4. Simple 3-Min 4-6 Calm Breathing */}
      <div className="glass-panel p-4 rounded-2xl border border-slate-400/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-[#e5eae8] flex items-center gap-2">
            <i className="fa-solid fa-wind text-teal-300"></i>
            <span>4–6 Calm Breathing (3 Min)</span>
          </h3>
          <p className="text-xs text-[#93a3a8]">
            {breathActive
              ? `${breathCue} (${Math.floor(breathSecs / 60)}:${String(breathSecs % 60).padStart(2, "0")} left)`
              : "Feeling anxious or awake at night? Take 3 minutes: inhale 4s, exhale slowly 6s."}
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
