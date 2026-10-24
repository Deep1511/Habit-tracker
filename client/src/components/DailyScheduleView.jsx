import { useState, useMemo, useEffect } from "react";
import { SUBJECT_METADATA } from "../data/scheduleMasterData";
import { getTopicGuidance } from "../data/topicDetailsData";

export default function DailyScheduleView({
  slots = [],
  allSlots = [],
  activeDateStr,
  onDateChange,
  onToggleComplete,
  onToggleNoteTaken,
  onChangeUnderstanding,
  onOpenNoteModal,
  onOpenRescheduleModal,
  onOpenTopicDetailModal,
  loading = false,
}) {
  const [filter, setFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState("single"); // 'single' | 'upcoming_flow'
  const [showRoutineSync, setShowRoutineSync] = useState(true);

  // Day of week calculation (0: Sun, 6: Sat)
  const activeDayOfWeek = useMemo(() => {
    if (!activeDateStr) return new Date().getDay();
    const [y, m, d] = activeDateStr.split("-").map(Number);
    return new Date(y, m - 1, d).getDay();
  }, [activeDateStr]);

  const isSaturday = activeDayOfWeek === 6;
  const isSunday = activeDayOfWeek === 0;
  const defaultRoutineMode = isSaturday ? "saturday" : isSunday ? "sunday" : "weekday";
  const [routineMode, setRoutineMode] = useState(defaultRoutineMode);

  useEffect(() => {
    setRoutineMode(defaultRoutineMode);
  }, [defaultRoutineMode]);

  const todayStr = useMemo(() => new Date().toISOString().slice(0, 10), []);
  const isToday = activeDateStr === todayStr;

  // Quick navigation helper
  const shiftDate = (offset) => {
    const [y, m, d] = activeDateStr.split("-").map(Number);
    const date = new Date(y, m - 1, d);
    date.setDate(date.getDate() + offset);
    const nextStr = date.toISOString().slice(0, 10);
    onDateChange(nextStr);
  };

  // Day Name calculation
  const dayName = useMemo(() => {
    try {
      const [y, m, d] = activeDateStr.split("-").map(Number);
      const date = new Date(y, m - 1, d);
      return date.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric", year: "numeric" });
    } catch (e) {
      return activeDateStr;
    }
  }, [activeDateStr]);

  // Tomorrow string and next days
  const tomorrowStr = useMemo(() => {
    const [y, m, d] = activeDateStr.split("-").map(Number);
    const date = new Date(y, m - 1, d);
    date.setDate(date.getDate() + 1);
    return date.toISOString().slice(0, 10);
  }, [activeDateStr]);

  const tomorrowDayName = useMemo(() => {
    const [y, m, d] = tomorrowStr.split("-").map(Number);
    const date = new Date(y, m - 1, d);
    return date.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" });
  }, [tomorrowStr]);

  // Slots for tomorrow
  const tomorrowSlots = useMemo(() => {
    return allSlots.filter((s) => s.date === tomorrowStr);
  }, [allSlots, tomorrowStr]);

  // Find the next upcoming heavy batch day (with >= 3 classes) after activeDate
  const nextMajorBatchDay = useMemo(() => {
    const datesMap = {};
    allSlots.forEach((s) => {
      if (s.date > activeDateStr) {
        datesMap[s.date] = (datesMap[s.date] || 0) + 1;
      }
    });
    const majorDate = Object.keys(datesMap).sort().find((d) => datesMap[d] >= 3);
    if (!majorDate) return null;

    const [y, m, d] = majorDate.split("-").map(Number);
    const dateObj = new Date(y, m - 1, d);
    const formatted = dateObj.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" });
    const slotsList = allSlots.filter((s) => s.date === majorDate);

    return {
      date: majorDate,
      formatted,
      count: datesMap[majorDate],
      slots: slotsList,
    };
  }, [allSlots, activeDateStr]);

  // Next 7 Days Quick Strip from today
  const next7Days = useMemo(() => {
    const days = [];
    const base = new Date();
    for (let i = 0; i < 7; i++) {
      const d = new Date(base);
      d.setDate(d.getDate() + i);
      const ds = d.toISOString().slice(0, 10);
      const count = allSlots.filter((s) => s.date === ds).length;
      const dayShort = d.toLocaleDateString("en-US", { weekday: "short" });
      const dayNum = d.toLocaleDateString("en-US", { day: "numeric", month: "short" });
      days.push({
        date: ds,
        dayShort,
        dayNum,
        count,
        isToday: i === 0,
      });
    }
    return days;
  }, [allSlots]);

  // Multi-day flow (Today, Tomorrow, Day+2)
  const threeDaysFlow = useMemo(() => {
    const dates = [];
    const [y, m, d] = activeDateStr.split("-").map(Number);
    for (let i = 0; i < 3; i++) {
      const cur = new Date(y, m - 1, d);
      cur.setDate(cur.getDate() + i);
      const ds = cur.toISOString().slice(0, 10);
      const formatted = cur.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" });
      const daySlotList = allSlots.filter((s) => s.date === ds);
      dates.push({
        date: ds,
        formatted,
        isCurrent: i === 0,
        slots: daySlotList,
      });
    }
    return dates;
  }, [allSlots, activeDateStr]);

  // Current time check for "LIVE NOW" badge
  const isSlotLiveNow = (timeSlotStr) => {
    if (!isToday || !timeSlotStr) return false;
    try {
      const now = new Date();
      const currentMinutes = now.getHours() * 60 + now.getMinutes();

      const match = timeSlotStr.match(/(\d+):(\d+)\s*(AM|PM)\s*-\s*(\d+):(\d+)\s*(AM|PM)/i);
      if (!match) return false;

      let startH = parseInt(match[1]);
      const startM = parseInt(match[2]);
      const startP = match[3].toUpperCase();
      let endH = parseInt(match[4]);
      const endM = parseInt(match[5]);
      const endP = match[6].toUpperCase();

      if (startP === "PM" && startH !== 12) startH += 12;
      if (startP === "AM" && startH === 12) startH = 0;
      if (endP === "PM" && endH !== 12) endH += 12;
      if (endP === "AM" && endH === 12) endH = 0;

      const startTotal = startH * 60 + startM;
      const endTotal = endH * 60 + endM;

      return currentMinutes >= startTotal && currentMinutes <= endTotal;
    } catch (e) {
      return false;
    }
  };

  // Filter slots
  const filteredSlots = useMemo(() => {
    return slots.filter((slot) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTopic = slot.topic?.toLowerCase().includes(q);
        const matchesSubject = slot.subject?.toLowerCase().includes(q);
        const matchesTeacher = slot.teacher?.toLowerCase().includes(q);
        if (!matchesTopic && !matchesSubject && !matchesTeacher) return false;
      }

      if (filter === "completed") return slot.status === "completed";
      if (filter === "pending") return slot.status !== "completed";
      if (filter === "doubt") return slot.understanding === "doubt";
      if (filter === "notes_pending") return !slot.isNoteTaken;
      if (filter === "notes_taken") return !!slot.isNoteTaken;
      if (filter === "rescheduled") return slot.status === "rescheduled";
      return true;
    });
  }, [slots, filter, searchQuery]);

  // Summary counts for today
  const totalCount = slots.length;
  const completedCount = slots.filter((s) => s.status === "completed").length;
  const notesTakenCount = slots.filter((s) => s.isNoteTaken).length;
  const doubtsCount = slots.filter((s) => s.understanding === "doubt").length;
  const rescheduledCount = slots.filter((s) => s.status === "rescheduled").length;

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* 1. 7-Day Quick Strip & Fast Day Switcher */}
      <div className="glass-panel p-3 sm:p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
            <i className="fa-solid fa-calendar-week text-indigo-400"></i>
            7-Day Schedule Radar (Click any day to jump):
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setViewMode(viewMode === "single" ? "upcoming_flow" : "single")}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all border flex items-center gap-1.5 ${
                viewMode === "upcoming_flow"
                  ? "bg-indigo-600 border-indigo-500 text-white shadow-sm"
                  : "bg-slate-800/80 border-white/10 text-slate-300 hover:text-white"
              }`}
            >
              <i className="fa-solid fa-layer-group text-[10px]"></i>
              <span>{viewMode === "upcoming_flow" ? "Showing 3-Day Flow" : "Multi-Day View"}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-7 gap-2">
          {next7Days.map((day) => {
            const isSelected = day.date === activeDateStr;
            return (
              <button
                key={day.date}
                type="button"
                onClick={() => onDateChange(day.date)}
                className={`p-2 sm:p-2.5 rounded-xl border text-center transition-all relative overflow-hidden ${
                  isSelected
                    ? "bg-indigo-600 border-indigo-400 text-white shadow-lg shadow-indigo-600/30 ring-2 ring-indigo-400/40"
                    : "bg-slate-900/60 border-white/5 text-slate-400 hover:bg-slate-800/70 hover:text-slate-200"
                }`}
              >
                <span className="text-[10px] uppercase font-bold tracking-wider block opacity-75">
                  {day.isToday ? "Today" : day.dayShort}
                </span>
                <span className="text-xs sm:text-sm font-bold block my-0.5 text-white font-mono">
                  {day.dayNum}
                </span>
                <span className={`text-[10px] font-semibold px-1.5 py-0.2 rounded-md ${
                  day.count > 0 ? "bg-white/15 text-white" : "bg-white/5 text-slate-500"
                }`}>
                  {day.count} {day.count === 1 ? "Class" : "Classes"}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Top Bar: Date Navigator & Active Day Stats */}
      <div className="glass-panel p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Date Controls */}
        <div className="flex items-center flex-wrap gap-2">
          <button
            onClick={() => shiftDate(-1)}
            className="w-9 h-9 rounded-xl bg-slate-800/80 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-700 transition-all"
            title="Previous Day"
          >
            <i className="fa-solid fa-chevron-left text-xs"></i>
          </button>

          <button
            onClick={() => onDateChange(todayStr)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              isToday
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                : "bg-slate-800/80 border border-white/10 text-slate-300 hover:bg-slate-700 hover:text-white"
            }`}
          >
            Today
          </button>

          <button
            onClick={() => shiftDate(1)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              activeDateStr === tomorrowStr
                ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                : "bg-slate-800/80 border border-white/10 text-slate-300 hover:bg-slate-700 hover:text-white"
            }`}
          >
            Tomorrow
          </button>

          <div className="relative">
            <input
              type="date"
              value={activeDateStr}
              onChange={(e) => onDateChange(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-slate-900/90 border border-white/15 text-xs text-white font-mono focus:outline-none focus:border-indigo-500 shadow-inner"
            />
          </div>

          <button
            onClick={() => shiftDate(1)}
            className="w-9 h-9 rounded-xl bg-slate-800/80 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-700 transition-all"
            title="Next Day"
          >
            <i className="fa-solid fa-chevron-right text-xs"></i>
          </button>

          <div className="ml-2">
            <span className="text-sm sm:text-base font-bold text-white block">
              {dayName}
            </span>
            {isToday ? (
              <span className="text-[10px] text-emerald-400 font-medium flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span> Active Preparation Day
              </span>
            ) : (
              <span className="text-[10px] text-indigo-400 font-medium">
                Viewing Scheduled Timetable
              </span>
            )}
          </div>
        </div>

        {/* Day Metric Badges */}
        <div className="flex items-center flex-wrap gap-2 text-xs">
          <div className="px-3 py-1.5 rounded-xl bg-slate-900/80 border border-white/10 flex items-center gap-1.5 text-slate-300">
            <i className="fa-solid fa-layer-group text-indigo-400"></i>
            <span>Classes:</span>
            <span className="font-semibold text-white font-mono">{totalCount}</span>
          </div>

          <div className="px-3 py-1.5 rounded-xl bg-slate-900/80 border border-white/10 flex items-center gap-1.5 text-slate-300">
            <i className="fa-solid fa-circle-check text-emerald-400"></i>
            <span>Done:</span>
            <span className="font-semibold text-emerald-300 font-mono">
              {completedCount}/{totalCount}
            </span>
          </div>

          <div className="px-3 py-1.5 rounded-xl bg-slate-900/80 border border-white/10 flex items-center gap-1.5 text-slate-300">
            <i className="fa-solid fa-book text-cyan-400"></i>
            <span>Notes:</span>
            <span className="font-semibold text-cyan-300 font-mono">{notesTakenCount}</span>
          </div>

          {doubtsCount > 0 && (
            <div className="px-3 py-1.5 rounded-xl bg-rose-500/20 border border-rose-500/30 flex items-center gap-1.5 text-rose-300">
              <i className="fa-solid fa-triangle-exclamation text-rose-400"></i>
              <span>Doubts:</span>
              <span className="font-semibold text-rose-200 font-mono">{doubtsCount}</span>
            </div>
          )}

          {rescheduledCount > 0 && (
            <div className="px-3 py-1.5 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center gap-1.5 text-amber-300">
              <i className="fa-solid fa-clock-rotate-left text-amber-400"></i>
              <span>Rescheduled:</span>
              <span className="font-semibold text-amber-200 font-mono">{rescheduledCount}</span>
            </div>
          )}
        </div>
      </div>

      {/* 2.5 Synchronized 24H Daily Routine & Schedule Alignment Strip */}
      <div className="glass-panel p-4 sm:p-5 rounded-2xl border border-rose-500/30 bg-gradient-to-r from-slate-900 via-rose-950/20 to-slate-900 space-y-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
            <h3 className="text-xs sm:text-sm font-bold text-white flex items-center gap-1.5">
              <i className="fa-solid fa-timeline text-rose-400"></i>
              <span>
                {routineMode === "saturday"
                  ? "Saturday Builder Blueprint (Weekend Holiday Mode)"
                  : routineMode === "sunday"
                  ? "Sunday Champion Blueprint (Mock Test & Guilt-Free Recharge)"
                  : "Synchronized 24H Schedule Alignment (5:30 AM – 10:00 PM)"}
              </span>
            </h3>

            {/* Quick Mode Switcher Pills */}
            <div className="flex items-center rounded-lg bg-black/40 p-0.5 border border-white/10 ml-1">
              <button
                type="button"
                onClick={() => setRoutineMode("weekday")}
                className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-all ${
                  routineMode === "weekday"
                    ? "bg-indigo-600 text-white shadow-sm font-bold"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                🏢 Weekday
              </button>
              <button
                type="button"
                onClick={() => setRoutineMode("saturday")}
                className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-all ${
                  routineMode === "saturday"
                    ? "bg-rose-600 text-white shadow-sm font-bold"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                🚀 Saturday
              </button>
              <button
                type="button"
                onClick={() => setRoutineMode("sunday")}
                className={`px-2 py-0.5 rounded text-[10px] font-semibold transition-all ${
                  routineMode === "sunday"
                    ? "bg-amber-600 text-white shadow-sm font-bold"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                🏆 Sunday
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowRoutineSync(!showRoutineSync)}
            className="px-2.5 py-1 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-[11px] font-semibold text-slate-300 flex items-center gap-1.5 border border-white/5 transition-all"
          >
            <i className={`fa-solid ${showRoutineSync ? "fa-chevron-up" : "fa-chevron-down"} text-[10px]`}></i>
            <span>{showRoutineSync ? "Hide Routine Sync" : "Show 24H Routine Sync"}</span>
          </button>
        </div>

        {showRoutineSync && (
          <div className="space-y-3 pt-1">
            <p className="text-[11px] text-slate-300/90 leading-relaxed">
              {routineMode === "saturday"
                ? "No office commute today! High-leverage 3-Hour Deep MERN Sprint at home (10 AM–1 PM), 10% algorithmic logic (4 PM), and Saturday Ubtan Day #3 at 7:15 PM."
                : routineMode === "sunday"
                ? "Champion test routine: 60-min timed SSC CGL Tier-1 Mock Test (9:30 AM) + Error Notebook, Subject Vault doubts clearance, and 100% guilt-free recharge from 1 PM onwards!"
                : "Every class below is now scheduled inside your real-world hours: 5:45 AM Golden Slot at home, 9:45 AM & 11:30 AM SSC CGL at office desk, and 2:00 PM MERN Dev in the afternoon."}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 pt-1">
              {(routineMode === "saturday"
                ? [
                    { time: "06:00 AM", label: "Natural Rise & Chia", icon: "fa-seedling", type: "bio", desc: "No phone in bed" },
                    { time: "06:30 AM", label: "Morning Sun Walk (4k)", icon: "fa-person-walking", type: "bio", desc: "Soulful songs & fresh air" },
                    { time: "08:30 AM", label: "Nutritious Breakfast", icon: "fa-mug-hot", type: "bio", desc: "Poha/Muthiya + bath" },
                    { time: "10:00 AM", label: "💻 3H MERN Sprint", icon: "fa-code", type: "study", desc: "Uninterrupted deep code" },
                    { time: "01:00 PM", label: "Weekend Lunch & Rest", icon: "fa-utensils", type: "bio", desc: "Home food + 20m rest" },
                    { time: "04:00 PM", label: "10% Logic Marathon", icon: "fa-puzzle-piece", type: "study", desc: "Striver Two-Pointers drill" },
                    { time: "06:45 PM", label: "Mandir 15m Visit", icon: "fa-hands-praying", type: "bio", desc: "Evening spiritual reset" },
                    { time: "07:15 PM", label: "🥣 Saturday Ubtan #3", icon: "fa-spa", type: "bio", desc: "Besan 10m pack + dinner" },
                    { time: "08:30 PM", label: "Podcast Walk (4k)", icon: "fa-headphones", type: "bio", desc: "Raj Shamani / zero urge" },
                    { time: "10:15 PM", label: "Cold Aloe & Deep Sleep", icon: "fa-moon", type: "bio", desc: "Under-eye tap + recharge" },
                  ]
                : routineMode === "sunday"
                ? [
                    { time: "06:30 AM", label: "Morning Sun Walk (3.5k)", icon: "fa-person-walking", type: "bio", desc: "Bhajans in fresh morning air" },
                    { time: "08:00 AM", label: "Hydration & Fuel", icon: "fa-mug-hot", type: "bio", desc: "Chia water, almonds & food" },
                    { time: "09:30 AM", label: "📝 SSC CGL Mock Test", icon: "fa-clipboard-check", type: "study", desc: "60-min timed Tier-1 test" },
                    { time: "10:30 AM", label: "Error Notebook (45m)", icon: "fa-book-open", type: "study", desc: "Log every mistake & weak area" },
                    { time: "11:30 AM", label: "Clear Vault Doubts", icon: "fa-circle-question", type: "study", desc: "Resolve weekly flagged doubts" },
                    { time: "01:00 PM", label: "🌿 100% Guilt-Free Rest!", icon: "fa-couch", type: "bio", desc: "Family, friends & relaxation" },
                    { time: "04:00 PM", label: "Movies & Outings", icon: "fa-film", type: "bio", desc: "Zero guilt / pure recharge" },
                    { time: "06:45 PM", label: "Mandir 15m Visit", icon: "fa-hands-praying", type: "bio", desc: "Spiritual peace & gratitude" },
                    { time: "07:15 PM", label: "💧 Skin Rest Day", icon: "fa-spa", type: "bio", desc: "Cool water + aloe vera only" },
                    { time: "10:00 PM", label: "Monday Readiness", icon: "fa-moon", type: "bio", desc: "Sleep early for 5:30 AM!" },
                  ]
                : [
                    { time: "05:30 AM", label: "Rise & Chia Water", icon: "fa-seedling", type: "bio", desc: "No Phone in bed" },
                    { time: "05:45 AM", label: "Golden Study (45m)", icon: "fa-brain", type: "study", desc: "English Vocab / Speed Math" },
                    { time: "06:30 AM", label: "Sun Walk (3.5k)", icon: "fa-person-walking", type: "bio", desc: "Bhajans in morning sun" },
                    { time: "09:45 AM", label: "Office SSC CGL 1", icon: "fa-graduation-cap", type: "study", desc: "Maths / History deep work" },
                    { time: "11:30 AM", label: "Office SSC CGL 2", icon: "fa-book", type: "study", desc: "Reasoning / GS / PYQs" },
                    { time: "01:00 PM", label: "Lunch & Campus Stroll", icon: "fa-utensils", type: "bio", desc: "3 Rotis + 15m walk" },
                    { time: "02:00 PM", label: "Office MERN (40%)", icon: "fa-code", type: "study", desc: "Full-Stack Project Dev" },
                    { time: "04:30 PM", label: "Chana + Logic Drill", icon: "fa-puzzle-piece", type: "study", desc: "No Samosas! Striver drill" },
                    { time: "06:45 PM", label: "Mandir 15m Visit", icon: "fa-hands-praying", type: "bio", desc: "Evening spiritual anchor" },
                    { time: "07:15 PM", label: "Kitchen Ubtan & Dinner", icon: "fa-spa", type: "bio", desc: "Besan pack + eat by 8:15" },
                    { time: "08:30 PM", label: "Podcast Walk (3k)", icon: "fa-headphones", type: "bio", desc: "Raj Shamani / 0 porn" },
                    { time: "10:00 PM", label: "Deep Sleep (7.5h)", icon: "fa-moon", type: "bio", desc: "Fresh 5:30 AM wake up!" },
                  ]
              ).map((step, sIdx) => {
                const isStudy = step.type === "study";
                return (
                  <div
                    key={sIdx}
                    className={`p-2.5 rounded-xl border transition-all text-left relative overflow-hidden ${
                      isStudy
                        ? "bg-indigo-950/40 border-indigo-500/40 shadow-sm"
                        : "bg-slate-950/60 border-white/5"
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono mb-1">
                      <span className={isStudy ? "text-indigo-300 font-bold" : "text-slate-400"}>
                        {step.time}
                      </span>
                      <i className={`fa-solid ${step.icon} ${isStudy ? "text-indigo-400" : "text-rose-400"}`}></i>
                    </div>
                    <div className="text-xs font-bold text-white truncate">
                      {step.label}
                    </div>
                    <div className="text-[10px] text-slate-400 truncate mt-0.5">
                      {step.desc}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* 3. Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {[
            { id: "all", label: `All (${totalCount})` },
            { id: "pending", label: "Pending" },
            { id: "completed", label: "Completed" },
            { id: "doubt", label: `Doubts (${doubtsCount})`, color: "text-rose-400 border-rose-500/30" },
            { id: "notes_pending", label: "Notes Pending", color: "text-amber-400" },
            { id: "rescheduled", label: "Rescheduled", color: "text-orange-400" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setFilter(item.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all border ${
                filter === item.id
                  ? "bg-indigo-600 border-indigo-500 text-white shadow-sm"
                  : "bg-slate-900/60 border-white/5 text-slate-400 hover:text-slate-200 hover:bg-slate-800/80"
              } ${item.color || ""}`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-xs"></i>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search topic or teacher..."
            className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-slate-900/70 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      {/* 4. Active Slots List (Single Day View) */}
      {viewMode === "single" ? (
        loading ? (
          <div className="glass-panel p-12 text-center text-slate-400 space-y-3">
            <i className="fa-solid fa-spinner fa-spin text-2xl text-indigo-400"></i>
            <p className="text-xs">Loading timetable slots...</p>
          </div>
        ) : filteredSlots.length === 0 ? (
          slots.length === 0 && isSaturday ? (
            <div className="glass-panel p-6 sm:p-8 text-center space-y-4 border border-rose-500/30 bg-gradient-to-b from-slate-900 to-rose-950/20 rounded-3xl shadow-xl">
              <div className="w-14 h-14 rounded-2xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-400 mx-auto shadow-lg shadow-rose-500/10">
                <i className="fa-solid fa-laptop-code text-2xl"></i>
              </div>
              <div className="space-y-1">
                <span className="px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-[10px] font-bold border border-rose-500/40 uppercase tracking-wider">
                  Weekend Holiday • The Builder Day
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-white pt-1">
                  Saturday Deep MERN Sprint & Algorithm Logic
                </h3>
                <p className="text-xs text-slate-300 max-w-lg mx-auto leading-relaxed">
                  Zero office commute today! Your coaching batch reserves Saturdays for project execution. Dive into your 3-Hour MERN sprint, conquer Striver's logic drills, and unwind with your Saturday Ubtan ritual.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-xl mx-auto pt-2 text-left">
                <div className="p-3 rounded-xl bg-slate-950/80 border border-rose-500/30 space-y-1">
                  <span className="text-[10px] text-rose-300 font-mono font-bold block">10:00 AM – 1:00 PM</span>
                  <span className="text-xs font-bold text-white block">💻 3H MERN Project Sprint</span>
                  <span className="text-[11px] text-slate-400 block">Auth, APIs, UI & GitHub commit</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-950/80 border border-indigo-500/30 space-y-1">
                  <span className="text-[10px] text-indigo-300 font-mono font-bold block">04:00 PM – 5:30 PM</span>
                  <span className="text-xs font-bold text-white block">🧩 10% Logic Marathon</span>
                  <span className="text-[11px] text-slate-400 block">Striver A2Z Two-Pointers drill</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-950/80 border border-pink-500/30 space-y-1">
                  <span className="text-[10px] text-pink-300 font-mono font-bold block">07:15 PM – 7:45 PM</span>
                  <span className="text-xs font-bold text-white block">🥣 Saturday Ubtan Day #3</span>
                  <span className="text-[11px] text-slate-400 block">10-min Besan pack + cool rinse</span>
                </div>
              </div>
            </div>
          ) : slots.length === 0 && isSunday ? (
            <div className="glass-panel p-6 sm:p-8 text-center space-y-4 border border-amber-500/30 bg-gradient-to-b from-slate-900 to-amber-950/20 rounded-3xl shadow-xl">
              <div className="w-14 h-14 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 mx-auto shadow-lg shadow-amber-500/10">
                <i className="fa-solid fa-trophy text-2xl"></i>
              </div>
              <div className="space-y-1">
                <span className="px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-bold border border-amber-500/40 uppercase tracking-wider">
                  Weekend Holiday • Champion Test Day
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-white pt-1">
                  Sunday Mock Test & 100% Guilt-Free Recharge
                </h3>
                <p className="text-xs text-slate-300 max-w-lg mx-auto leading-relaxed">
                  Sunday is your exam simulation ritual: 60-minute Full-Length SSC CGL Tier-1 Mock Test + 45-minute error review in your Error Notebook. Once done, enjoy 100% guilt-free family time and rest from 1:00 PM onwards!
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-xl mx-auto pt-2 text-left">
                <div className="p-3 rounded-xl bg-slate-950/80 border border-amber-500/30 space-y-1">
                  <span className="text-[10px] text-amber-300 font-mono font-bold block">09:30 AM – 11:30 AM</span>
                  <span className="text-xs font-bold text-white block">📝 Full Tier-1 Mock Test</span>
                  <span className="text-[11px] text-slate-400 block">60m timed test + error review</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-950/80 border border-indigo-500/30 space-y-1">
                  <span className="text-[10px] text-indigo-300 font-mono font-bold block">11:30 AM – 1:00 PM</span>
                  <span className="text-xs font-bold text-white block">❓ Clear Vault Doubts</span>
                  <span className="text-[11px] text-slate-400 block">Resolve weekly flagged questions</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-950/80 border border-emerald-500/30 space-y-1">
                  <span className="text-[10px] text-emerald-300 font-mono font-bold block">01:00 PM Onwards</span>
                  <span className="text-xs font-bold text-white block">🌿 100% Guilt-Free Rest</span>
                  <span className="text-[11px] text-slate-400 block">Movies, family & complete recharge</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="glass-panel p-10 text-center space-y-3 border-dashed border-white/15">
              <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center text-slate-400 mx-auto">
                <i className="fa-solid fa-mug-hot text-xl"></i>
              </div>
              <h3 className="text-sm font-semibold text-white">
                {slots.length === 0 ? "No Batch Classes Scheduled for this Day" : "No classes match your filter"}
              </h3>
              <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
                {slots.length === 0
                  ? "This is a designated self-study / mock preparation window. Check tomorrow's schedule below or jump to the next coaching batch day!"
                  : "Try switching the filter above or clearing the search query."}
              </p>
            </div>
          )
        ) : (
          <div className="grid grid-cols-1 gap-3.5">
            {filteredSlots.map((slot) => renderSlotCard(slot))}
          </div>
        )
      ) : (
        /* Multi-Day Upcoming Flow View */
        <div className="space-y-6">
          {threeDaysFlow.map((dayGroup) => (
            <div key={dayGroup.date} className="glass-panel p-4 sm:p-5 space-y-3 border border-white/10">
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white tracking-wide uppercase font-mono">
                      {dayGroup.formatted}
                    </span>
                    {dayGroup.isCurrent && (
                      <span className="text-[10px] font-bold px-2 py-0.2 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                        Selected Day
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-slate-400">
                    {dayGroup.slots.length} {dayGroup.slots.length === 1 ? "Class scheduled" : "Classes scheduled"}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onDateChange(dayGroup.date);
                    setViewMode("single");
                  }}
                  className="px-2.5 py-1 rounded-lg bg-slate-800 border border-white/10 text-xs text-slate-300 hover:text-white hover:bg-slate-700"
                >
                  Focus Day →
                </button>
              </div>

              {dayGroup.slots.length === 0 ? (
                <p className="text-xs text-slate-500 py-3 text-center italic">
                  No batch lectures scheduled for this date (Self-study & Revision)
                </p>
              ) : (
                <div className="grid grid-cols-1 gap-3">
                  {dayGroup.slots.map((slot) => renderSlotCard(slot))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* 5. 🌅 NEXT DAY & UPCOMING BATCH PREVIEW SECTION */}
      <div className="glass-panel p-4 sm:p-5 bg-gradient-to-r from-slate-900 via-indigo-950/20 to-slate-900 border border-indigo-500/20 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
              <h3 className="text-sm sm:text-base font-bold text-white tracking-tight flex items-center gap-2">
                <span>Tomorrow's Schedule:</span>
                <span className="text-cyan-300 font-mono">{tomorrowDayName}</span>
              </h3>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              {tomorrowSlots.length > 0
                ? `${tomorrowSlots.length} session(s) scheduled for tomorrow. Here is what is coming up next:`
                : "No batch classes scheduled tomorrow (Sunday Self-Study & Mock prep)."}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onDateChange(tomorrowStr)}
            className="px-3.5 py-1.5 rounded-xl bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 hover:bg-cyan-500/30 text-xs font-semibold flex items-center gap-1.5 transition-all w-fit"
          >
            <span>Open Tomorrow's Timetable</span>
            <i className="fa-solid fa-arrow-right text-[10px]"></i>
          </button>
        </div>

        {/* Tomorrow Slots Preview */}
        {tomorrowSlots.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {tomorrowSlots.map((ts) => {
              const meta = SUBJECT_METADATA[ts.subjectId] || {};
              const tsGuidance = getTopicGuidance(ts.topic, ts.subject, ts.teacher);
              return (
                <div
                  key={ts.id}
                  onClick={() => onOpenTopicDetailModal(ts)}
                  className="p-3 rounded-xl bg-slate-950/70 border border-white/10 hover:border-cyan-500/40 cursor-pointer transition-all flex items-start justify-between gap-3 group"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                        {ts.timeSlot}
                      </span>
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded border ${meta.accentBg || "bg-indigo-500/20 text-indigo-300"}`}>
                        {ts.subject}
                      </span>
                      {tsGuidance.youtube && (
                        <a
                          href={tsGuidance.youtube.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="text-[10px] text-red-400 hover:text-red-300 flex items-center gap-1 font-medium bg-red-950/40 px-2 py-0.5 rounded border border-red-500/30 transition-all hover:bg-red-900/40"
                          title={`Watch on ${tsGuidance.youtube.channel}`}
                        >
                          <i className="fa-brands fa-youtube text-[11px] text-red-400"></i>
                          <span>{tsGuidance.youtube.channel}</span>
                          <i className="fa-solid fa-arrow-up-right-from-square text-[8px] opacity-70"></i>
                        </a>
                      )}
                    </div>
                    <h5 className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {ts.topic}
                    </h5>
                    <p className="text-[10px] text-slate-400">
                      Teacher: <span className="text-slate-300">{ts.teacher}</span>
                    </p>
                  </div>
                  <i className="fa-solid fa-circle-info text-slate-500 group-hover:text-cyan-400 text-xs mt-1"></i>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="p-3 rounded-xl bg-slate-950/40 border border-white/5 text-xs text-slate-400 flex items-center justify-between">
            <span>Sunday is reserved for full-length Mock tests and Striver DSA practice.</span>
            <button
              onClick={() => onDateChange(tomorrowStr)}
              className="text-cyan-400 hover:underline font-semibold"
            >
              Plan Tomorrow →
            </button>
          </div>
        )}

        {/* Next Heavy Coaching Day Radar (e.g. Monday Oct 26) */}
        {nextMajorBatchDay && nextMajorBatchDay.date !== tomorrowStr && (
          <div className="pt-2 border-t border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs">
              <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-semibold text-[10px]">
                NEXT FULL BATCH DAY
              </span>
              <span className="text-slate-300 font-bold">{nextMajorBatchDay.formatted}:</span>
              <span className="text-indigo-300 font-mono font-bold">{nextMajorBatchDay.count} Classes</span>
              <span className="text-slate-400 hidden md:inline">
                ({nextMajorBatchDay.slots.map((s) => s.subject).slice(0, 3).join(", ")}...)
              </span>
            </div>

            <button
              type="button"
              onClick={() => onDateChange(nextMajorBatchDay.date)}
              className="px-3 py-1 rounded-lg bg-indigo-600/30 border border-indigo-500/40 text-indigo-300 hover:bg-indigo-600/50 text-xs font-semibold flex items-center gap-1.5 transition-all w-fit"
            >
              <span>Jump to {nextMajorBatchDay.formatted}</span>
              <i className="fa-solid fa-arrow-right text-[10px]"></i>
            </button>
          </div>
        )}
      </div>
    </div>
  );

  // Helper to render individual slot card
  function renderSlotCard(slot) {
    const meta = SUBJECT_METADATA[slot.subjectId] || {};
    const isCompleted = slot.status === "completed";
    const isRescheduled = slot.status === "rescheduled";
    const isDoubt = slot.understanding === "doubt";
    const isUnderstood = slot.understanding === "understood";
    const isPartial = slot.understanding === "partially";
    const isLive = isSlotLiveNow(slot.timeSlot);
    const guidance = getTopicGuidance(slot.topic, slot.subject, slot.teacher);

    return (
      <div
        key={slot.id}
        className={`glass-panel p-4 sm:p-4.5 rounded-2xl border transition-all relative overflow-hidden group ${
          isDoubt
            ? "bg-rose-950/25 border-rose-500/50 shadow-lg shadow-rose-950/30"
            : isCompleted
            ? "bg-slate-900/50 border-emerald-500/30 opacity-90"
            : "bg-slate-900/80 border-white/10 hover:border-indigo-500/40 hover:bg-slate-800/70"
        } ${isLive ? "ring-2 ring-emerald-500/50 shadow-emerald-950/40" : ""}`}
      >
        {/* Left Accent Bar */}
        <div
          className={`absolute left-0 top-0 bottom-0 w-1.5 ${
            meta.color === "amber"
              ? "bg-amber-500"
              : meta.color === "sky"
              ? "bg-sky-500"
              : meta.color === "indigo"
              ? "bg-indigo-500"
              : meta.color === "rose"
              ? "bg-rose-500"
              : meta.color === "emerald"
              ? "bg-emerald-500"
              : meta.color === "teal"
              ? "bg-teal-500"
              : meta.color === "blue"
              ? "bg-blue-500"
              : meta.color === "violet"
              ? "bg-violet-500"
              : meta.color === "cyan"
              ? "bg-cyan-400"
              : "bg-fuchsia-500"
          }`}
        />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pl-2">
          {/* Slot Details - Clicking opens TopicDetailModal */}
          <div
            onClick={() => onOpenTopicDetailModal(slot)}
            className="space-y-1.5 flex-1 cursor-pointer"
            title="Click to view full syllabus breakdown, checklist, and shortcuts!"
          >
            {/* Badges Bar */}
            <div className="flex items-center flex-wrap gap-2">
              <span className="text-xs font-mono font-medium px-2.5 py-0.5 rounded-lg bg-slate-800/90 border border-white/10 text-slate-300 flex items-center gap-1.5">
                <i className="fa-regular fa-clock text-slate-400 text-[10px]"></i>
                {slot.timeSlot || "Scheduled Slot"}
              </span>

              {isLive && (
                <span className="px-2 py-0.5 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-[10px] font-bold text-emerald-300 flex items-center gap-1">
                  <span className="live-dot"></span> LIVE NOW
                </span>
              )}

              <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-lg border ${meta.accentBg || "bg-indigo-500/20 text-indigo-300 border-indigo-500/30"}`}>
                <i className={`fa-solid ${meta.icon || "fa-book"} mr-1 text-[10px]`}></i>
                {slot.subject}
              </span>

              {isRescheduled && (
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-lg bg-amber-500/20 border border-amber-500/40 text-amber-300 flex items-center gap-1">
                  <i className="fa-solid fa-clock-rotate-left"></i>
                  Rescheduled {slot.rescheduledToDate ? `to ${slot.rescheduledToDate}` : ""}
                </span>
              )}

              <span className="text-xs text-slate-400 flex items-center gap-1 ml-1">
                <i className="fa-solid fa-chalkboard-user text-slate-500 text-[10px]"></i>
                <span className="text-slate-300 font-medium">{slot.teacher}</span>
              </span>
            </div>

            {/* Topic Title with Quick Action Indicator */}
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className={`text-sm sm:text-base font-bold tracking-tight text-white group-hover:text-indigo-300 transition-colors ${isCompleted ? "line-through text-slate-400" : ""}`}>
                {slot.topic}
              </h4>
              <span className="text-[10px] text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-md border border-indigo-500/20 opacity-0 group-hover:opacity-100 transition-opacity">
                Click for details & checklist ↗
              </span>
            </div>

            {/* Appended Recommended YouTube Lecture / Channel for this Topic */}
            {guidance.youtube && (
              <div className="pt-0.5 pb-0.5">
                <a
                  href={guidance.youtube.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-red-950/40 border border-red-500/30 text-red-300 hover:bg-red-900/50 hover:border-red-400 text-[11px] font-medium transition-all group/yt shadow-sm"
                  title={`Watch "${guidance.youtube.title}" on YouTube`}
                >
                  <i className="fa-brands fa-youtube text-red-400 text-xs group-hover/yt:scale-110 transition-transform"></i>
                  <span className="font-semibold text-white/90">{guidance.youtube.channel}:</span>
                  <span className="text-red-200/90 truncate max-w-[200px] sm:max-w-[320px]">{guidance.youtube.title}</span>
                  <i className="fa-solid fa-arrow-up-right-from-square text-[9px] opacity-70"></i>
                </a>
              </div>
            )}

            {/* Key Subtopics / What you need to cover snippet */}
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="text-[11px] text-indigo-400 font-semibold shrink-0">
                <i className="fa-solid fa-bullseye mr-1"></i>Cover:
              </span>
              <span className="text-[11px] text-slate-300 line-clamp-1">
                {guidance.syllabus ? guidance.syllabus.slice(0, 2).join(" • ") : "Core theories & PYQs"}
              </span>
            </div>

            {/* Rescheduled Explanation if present */}
            {slot.rescheduledReason && (
              <p className="text-[11px] text-amber-400/90 flex items-center gap-1">
                <i className="fa-solid fa-info-circle text-[10px]"></i>
                Reschedule Note: {slot.rescheduledReason}
              </p>
            )}

            {/* User Notes Preview if written */}
            {slot.notes && (
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  onOpenNoteModal(slot);
                }}
                className="p-2 rounded-xl bg-slate-950/60 border border-white/5 text-xs text-slate-300 hover:border-indigo-500/40 transition-all font-mono line-clamp-2 max-w-2xl"
              >
                <span className="text-indigo-400 font-bold mr-1">📝 Notes:</span>
                {slot.notes}
              </div>
            )}
          </div>

          {/* Interactive Control Buttons */}
          <div className="flex items-center flex-wrap sm:flex-nowrap gap-2 pt-2 lg:pt-0 border-t lg:border-t-0 border-white/5">
            {/* View Details Button */}
            <button
              type="button"
              onClick={() => onOpenTopicDetailModal(slot)}
              className="px-2.5 py-1.5 rounded-xl bg-indigo-600/20 border border-indigo-500/30 text-indigo-300 hover:bg-indigo-600/30 text-xs font-semibold flex items-center gap-1 transition-all"
              title="View full topic breakdown and what to do"
            >
              <i className="fa-solid fa-circle-info text-xs"></i>
              <span>Details</span>
            </button>

            {/* Notes Taken Toggle */}
            <button
              type="button"
              onClick={() => onToggleNoteTaken(slot.id, !slot.isNoteTaken)}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all border ${
                slot.isNoteTaken
                  ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/25"
                  : "bg-slate-800/80 border-white/10 text-slate-400 hover:text-slate-200 hover:bg-slate-700"
              }`}
              title={slot.isNoteTaken ? "Notes are documented" : "Click to mark notes as taken"}
            >
              <i className={`fa-solid ${slot.isNoteTaken ? "fa-check text-emerald-400" : "fa-pen"}`}></i>
              <span>{slot.isNoteTaken ? "Notes Taken" : "Note Pending"}</span>
            </button>

            {/* Comprehension Dropdown / Selector */}
            <div className="flex items-center rounded-xl bg-slate-950/70 border border-white/10 p-0.5">
              <button
                type="button"
                onClick={() => onChangeUnderstanding(slot.id, "understood")}
                className={`px-2 py-1 rounded-lg text-xs font-medium transition-all ${
                  isUnderstood
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "text-slate-400 hover:text-slate-200"
                }`}
                title="Fully Understood"
              >
                <i className="fa-solid fa-check text-[10px] mr-1"></i> Understood
              </button>
              <button
                type="button"
                onClick={() => onChangeUnderstanding(slot.id, "partially")}
                className={`px-2 py-1 rounded-lg text-xs font-medium transition-all ${
                  isPartial
                    ? "bg-amber-600 text-white shadow-sm"
                    : "text-slate-400 hover:text-slate-200"
                }`}
                title="Partially Understood"
              >
                Partial
              </button>
              <button
                type="button"
                onClick={() => {
                  onChangeUnderstanding(slot.id, "doubt");
                  onOpenNoteModal({ ...slot, understanding: "doubt" });
                }}
                className={`px-2 py-1 rounded-lg text-xs font-semibold transition-all ${
                  isDoubt
                    ? "bg-rose-600 text-white shadow-sm ring-1 ring-rose-400"
                    : "text-rose-400 hover:bg-rose-500/15"
                }`}
                title="Not Understood / Need to Ask Teacher"
              >
                <i className="fa-solid fa-triangle-exclamation text-[10px] mr-1"></i> Doubt
              </button>
            </div>

            {/* Note Drawer Button */}
            <button
              type="button"
              onClick={() => onOpenNoteModal(slot)}
              className={`p-2 rounded-xl text-xs font-medium border transition-all ${
                slot.notes
                  ? "bg-indigo-500/20 border-indigo-500/40 text-indigo-300 hover:bg-indigo-500/30"
                  : "bg-slate-800/80 border-white/10 text-slate-400 hover:text-white hover:bg-slate-700"
              }`}
              title="Open Notes & Doubts Pad"
            >
              <i className="fa-solid fa-file-pen text-xs"></i>
            </button>

            {/* Reschedule Button */}
            <button
              type="button"
              onClick={() => onOpenRescheduleModal(slot)}
              className="p-2 rounded-xl bg-slate-800/80 border border-white/10 text-xs font-medium text-slate-400 hover:text-amber-300 hover:bg-amber-500/10 hover:border-amber-500/30 transition-all"
              title="Reschedule this class to another date"
            >
              <i className="fa-solid fa-clock-rotate-left text-xs"></i>
            </button>

            {/* Complete Button */}
            <button
              type="button"
              onClick={() => onToggleComplete(slot.id, !isCompleted)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm ${
                isCompleted
                  ? "bg-emerald-600 hover:bg-emerald-500 text-white"
                  : "bg-slate-800 hover:bg-slate-700 border border-white/10 text-slate-300 hover:text-white"
              }`}
            >
              <i className={`fa-solid ${isCompleted ? "fa-circle-check" : "fa-circle"}`}></i>
              <span>{isCompleted ? "Done" : "Mark Done"}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }
}
