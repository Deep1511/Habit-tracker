import { useState, useMemo, useEffect } from "react";
import { SUBJECT_METADATA } from "../data/scheduleMasterData";
import { MERN_FOUNDATION_TRACKS } from "../data/mernFoundationData";
import { formatLocalDate, addDaysToDateStr, formatDayName } from "../utils/dateUtils";

const ALL_MERN_TOPICS = MERN_FOUNDATION_TRACKS.flatMap((tr) => tr.topics);

export default function DailyScheduleView({
  slots = [],
  allSlots = [],
  activeDateStr,
  onDateChange,
  onToggleComplete,
  onChangeUnderstanding,
  onOpenNoteModal,
  onOpenRescheduleModal,
  onRevertReschedule,
  loading = false,
}) {
  const [filter, setFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [showBacklog, setShowBacklog] = useState(false);
  const [showRoutine, setShowRoutine] = useState(false);

  // Quiet Focus Timer (25m / 40m)
  const [focusMins, setFocusMins] = useState(40);
  const [timerSecs, setTimerSecs] = useState(40 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (!timerRunning) return;
    if (timerSecs <= 0) {
      setTimerRunning(false);
      return;
    }
    const id = setInterval(() => setTimerSecs((s) => s - 1), 1000);
    return () => clearInterval(id);
  }, [timerRunning, timerSecs]);

  const startPresetTimer = (mins) => {
    setFocusMins(mins);
    setTimerSecs(mins * 60);
    setTimerRunning(true);
  };

  const activeDayOfWeek = useMemo(() => {
    if (!activeDateStr) return new Date().getDay();
    const [y, m, d] = activeDateStr.split("-").map(Number);
    return new Date(y, m - 1, d, 12, 0, 0).getDay();
  }, [activeDateStr]);

  const defaultRoutineMode =
    activeDayOfWeek === 6 ? "saturday" : activeDayOfWeek === 0 ? "sunday" : "weekday";
  const [routineMode, setRoutineMode] = useState(defaultRoutineMode);

  useEffect(() => {
    setRoutineMode(defaultRoutineMode);
  }, [defaultRoutineMode]);

  const todayStr = useMemo(() => formatLocalDate(new Date()), []);
  const isToday = activeDateStr === todayStr;
  const tomorrowStr = useMemo(() => addDaysToDateStr(todayStr, 1), [todayStr]);
  const isTomorrowSelected = activeDateStr === tomorrowStr;

  const shiftDate = (offset) => onDateChange(addDaysToDateStr(activeDateStr, offset));
  const dayName = useMemo(() => formatDayName(activeDateStr), [activeDateStr]);
  const nextDayStr = useMemo(() => addDaysToDateStr(activeDateStr, 1), [activeDateStr]);
  const nextDayName = useMemo(() => formatDayName(nextDayStr), [nextDayStr]);

  const parseStartMinutes = (timeSlotStr) => {
    if (!timeSlotStr) return 9999;
    const m = timeSlotStr.match(/(\d+):(\d+)\s*(AM|PM)/i);
    if (!m) return 9999;
    let h = parseInt(m[1], 10);
    const min = parseInt(m[2], 10);
    const period = m[3].toUpperCase();
    if (period === "PM" && h !== 12) h += 12;
    if (period === "AM" && h === 12) h = 0;
    return h * 60 + min;
  };

  const sortChronological = (list) =>
    [...list].sort((a, b) => parseStartMinutes(a.timeSlot) - parseStartMinutes(b.timeSlot));

  const nextDaySlots = useMemo(
    () => sortChronological(allSlots.filter((s) => s.date === nextDayStr)),
    [allSlots, nextDayStr]
  );

  const backlogSlots = useMemo(
    () =>
      allSlots.filter(
        (s) =>
          s.status === "rescheduled" ||
          s.status === "cancelled" ||
          (s.rescheduledToDate && s.rescheduledToDate !== s.originalDate)
      ),
    [allSlots]
  );

  // Auto-pick the single Next-Up item (today's next pending class, or next MERN Foundation topic)
  const nextUpItem = useMemo(() => {
    const pendingToday = sortChronological(
      slots.filter((s) => s.status !== "completed" && s.status !== "cancelled")
    );
    if (pendingToday.length > 0) {
      const next = pendingToday[0];
      return {
        kind: "class",
        label: `${next.timeSlot || "Class"} • ${next.subject}: ${next.topic}`,
        slot: next,
      };
    }

    let checkedMern = {};
    try {
      const raw = localStorage.getItem("mern_foundation_checks_v1");
      if (raw) checkedMern = JSON.parse(raw);
    } catch {}
    const nextTopic = ALL_MERN_TOPICS.find((t) => !checkedMern[t.id]) || ALL_MERN_TOPICS[0];
    return {
      kind: "mern",
      label: `Evening MERN (45m): ${nextTopic.name}`,
    };
  }, [slots]);

  // Detect same-day time or same-subject overlaps among active (non-cancelled) classes
  const overlapSlotIds = useMemo(() => {
    const active = slots.filter((s) => s.status !== "cancelled");
    const timeCounts = {};
    const subjCounts = {};
    active.forEach((s) => {
      if (s.timeSlot) timeCounts[s.timeSlot] = (timeCounts[s.timeSlot] || 0) + 1;
      subjCounts[s.subjectId] = (subjCounts[s.subjectId] || 0) + 1;
    });
    const flagged = new Set();
    active.forEach((s) => {
      if ((s.timeSlot && timeCounts[s.timeSlot] > 1) || subjCounts[s.subjectId] > 1) {
        flagged.add(s.id);
      }
    });
    return flagged;
  }, [slots]);

  // Lightweight 3-day / 7-day recall & active doubts list (hidden if empty)
  const revisionDueList = useMemo(() => {
    const d3 = addDaysToDateStr(activeDateStr, -3);
    const d7 = addDaysToDateStr(activeDateStr, -7);
    return allSlots
      .filter(
        (s) =>
          s.understanding === "doubt" ||
          (s.status === "completed" && (s.date === d3 || s.date === d7))
      )
      .slice(0, 4);
  }, [allSlots, activeDateStr]);

  const filteredSlots = useMemo(() => {
    const matched = slots.filter((slot) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const match =
          slot.topic?.toLowerCase().includes(q) ||
          slot.subject?.toLowerCase().includes(q) ||
          slot.teacher?.toLowerCase().includes(q);
        if (!match) return false;
      }
      if (filter === "completed") return slot.status === "completed";
      if (filter === "pending") return slot.status !== "completed" && slot.status !== "cancelled";
      if (filter === "doubt") return slot.understanding === "doubt";
      if (filter === "rescheduled") return slot.status === "rescheduled";
      if (filter === "cancelled") return slot.status === "cancelled";
      return true;
    });
    return sortChronological(matched);
  }, [slots, filter, searchQuery]);

  const totalCount = slots.length;
  const completedCount = slots.filter((s) => s.status === "completed").length;
  const doubtsCount = slots.filter((s) => s.understanding === "doubt").length;
  const shiftedCount = slots.filter((s) => s.status === "rescheduled").length;
  const cancelledCount = slots.filter((s) => s.status === "cancelled").length;

  const isSlotLiveNow = (timeSlotStr) => {
    if (!isToday || !timeSlotStr) return false;
    const match = timeSlotStr.match(/(\d+):(\d+)\s*(AM|PM)\s*-\s*(\d+):(\d+)\s*(AM|PM)/i);
    if (!match) return false;
    const now = new Date();
    const cur = now.getHours() * 60 + now.getMinutes();
    let sH = parseInt(match[1], 10);
    const sM = parseInt(match[2], 10);
    if (match[3].toUpperCase() === "PM" && sH !== 12) sH += 12;
    if (match[3].toUpperCase() === "AM" && sH === 12) sH = 0;
    let eH = parseInt(match[4], 10);
    const eM = parseInt(match[5], 10);
    if (match[6].toUpperCase() === "PM" && eH !== 12) eH += 12;
    if (match[6].toUpperCase() === "AM" && eH === 12) eH = 0;
    return cur >= sH * 60 + sM && cur <= eH * 60 + eM;
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* 1. Date Bar & Summary */}
      <div className="glass-panel p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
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
            onClick={() => onDateChange(todayStr)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium ${
              isToday
                ? "bg-emerald-500/20 text-emerald-200 border border-emerald-400/30"
                : "bg-[#141a1e] border border-slate-400/15 text-[#93a3a8] hover:text-[#e5eae8]"
            }`}
          >
            Today
          </button>

          <button
            type="button"
            onClick={() => onDateChange(tomorrowStr)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium ${
              isTomorrowSelected
                ? "bg-emerald-500/20 text-emerald-200 border border-emerald-400/30"
                : "bg-[#141a1e] border border-slate-400/15 text-[#93a3a8] hover:text-[#e5eae8]"
            }`}
          >
            Tomorrow
          </button>

          <input
            type="date"
            value={activeDateStr}
            onChange={(e) => onDateChange(e.target.value)}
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

          <span className="ml-1 text-sm sm:text-base font-semibold text-[#e5eae8]">
            {dayName}
          </span>
        </div>

        <div className="flex items-center flex-wrap gap-2 text-xs">
          <div className="px-3 py-1.5 rounded-xl bg-[#141a1e] border border-slate-400/10 text-[#cbd5d3]">
            Done:{" "}
            <strong className="text-emerald-300 font-mono">
              {completedCount}/{totalCount}
            </strong>
          </div>

          <button
            type="button"
            onClick={() => setShowBacklog(!showBacklog)}
            className={`px-3 py-1.5 rounded-xl border text-xs font-medium flex items-center gap-1.5 ${
              showBacklog
                ? "bg-amber-500/20 border-amber-400/30 text-amber-200"
                : "bg-[#141a1e] border-slate-400/15 text-[#cbd5d3] hover:text-white"
            }`}
          >
            <i className="fa-solid fa-clock-rotate-left text-[11px] text-amber-300"></i>
            <span>Shifted / Cancelled ({backlogSlots.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setShowRoutine(!showRoutine)}
            className="px-3 py-1.5 rounded-xl bg-[#141a1e] border border-slate-400/15 text-[#cbd5d3] hover:text-white text-xs font-medium flex items-center gap-1.5"
          >
            <i className="fa-solid fa-leaf text-[11px] text-emerald-300"></i>
            <span>{showRoutine ? "Hide Rhythm" : "Daily Rhythm"}</span>
          </button>
        </div>
      </div>

      {/* 1.5 Right Now / Next Up + Quiet Focus Timer */}
      <div className="glass-panel px-4 py-3 rounded-2xl border border-emerald-400/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-400/25 text-[10px] font-semibold text-emerald-300 uppercase shrink-0">
            Next Up
          </span>
          <span className="text-xs sm:text-sm font-medium text-[#e5eae8] truncate">
            {nextUpItem.label}
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="font-mono text-xs font-semibold text-emerald-200 bg-[#131a1e] border border-slate-400/15 px-2.5 py-1 rounded-lg">
            {String(Math.floor(timerSecs / 60)).padStart(2, "0")}:
            {String(timerSecs % 60).padStart(2, "0")}
          </span>

          {!timerRunning ? (
            <>
              <button
                type="button"
                onClick={() => startPresetTimer(25)}
                className="px-2.5 py-1 rounded-lg bg-emerald-500/15 border border-emerald-400/25 text-emerald-200 hover:bg-emerald-500/25 text-xs font-medium"
              >
                25m
              </button>
              <button
                type="button"
                onClick={() => startPresetTimer(40)}
                className="px-2.5 py-1 rounded-lg bg-emerald-600/80 hover:bg-emerald-600 text-white text-xs font-semibold"
              >
                Start 40m
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => setTimerRunning(false)}
              className="px-2.5 py-1 rounded-lg bg-amber-500/20 border border-amber-400/30 text-amber-200 text-xs font-medium"
            >
              Pause
            </button>
          )}

          {timerSecs !== focusMins * 60 && (
            <button
              type="button"
              onClick={() => {
                setTimerRunning(false);
                setTimerSecs(focusMins * 60);
              }}
              className="px-2 py-1 rounded-lg bg-[#131a1e] border border-slate-400/15 text-[#93a3a8] hover:text-white text-xs"
              title="Reset timer"
            >
              ↺
            </button>
          )}
        </div>
      </div>

      {/* 2. Optional Collapsible Calm Rhythm Strip */}
      {showRoutine && (
        <div className="glass-panel p-4 rounded-2xl border border-slate-400/15 space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <span className="text-xs font-semibold text-[#e5eae8]">
              Calm Daily Rhythm ({routineMode === "saturday" ? "Saturday" : routineMode === "sunday" ? "Sunday" : "Weekday"})
            </span>
            <div className="flex items-center rounded-lg bg-[#11171a] p-0.5 border border-slate-400/15">
              {["weekday", "saturday", "sunday"].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setRoutineMode(m)}
                  className={`px-2.5 py-0.5 rounded text-[11px] capitalize ${
                    routineMode === m
                      ? "bg-emerald-500/20 text-emerald-200 font-semibold"
                      : "text-[#93a3a8] hover:text-white"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {(routineMode === "saturday"
              ? [
                  { time: "05:45 AM", label: "Walk / Run", desc: "Steady morning pace" },
                  { time: "09:30 AM", label: "SSC Catch-Up", desc: "2–3 recorded lectures @ 1.25x" },
                  { time: "01:30 PM", label: "Lunch & Rest", desc: "Family & recharge" },
                  { time: "04:00 PM", label: "React Prep / MERN", desc: "Calm polish (optional)" },
                  { time: "06:45 PM", label: "Mandir", desc: "Evening reset" },
                  { time: "09:30 PM", label: "Atomic Habits", desc: "5–10p + 10 PM sleep" },
                ]
              : routineMode === "sunday"
              ? [
                  { time: "06:00 AM", label: "Gentle Walk", desc: "Fresh air" },
                  { time: "09:30 AM", label: "Doubts & Notes Recap", desc: "45–60m weekly review" },
                  { time: "11:00 AM", label: "Guilt-Free Rest", desc: "Full Sunday off" },
                  { time: "06:45 PM", label: "Mandir", desc: "Calm evening" },
                  { time: "09:30 PM", label: "Atomic Habits", desc: "5–10p + 1-line log" },
                  { time: "10:00 PM", label: "Sleep", desc: "Ready for Monday" },
                ]
              : [
                  { time: "05:45 AM", label: "Walk / Run", desc: "Gradual stamina build" },
                  { time: "09:15 AM", label: "Office: Tech Only", desc: "React Prep / MERN + 30m GenAI" },
                  { time: "01:00 PM", label: "Lunch + 10m Walk", desc: "Rest eyes (1–2 PM)" },
                  { time: "06:45 PM", label: "Mandir & Dinner", desc: "Decompress till 7:45 PM" },
                  { time: "07:45 PM", label: "1–2 SSC Lectures", desc: "Watch calmly @ 1.25–1.5x" },
                  { time: "09:20 PM", label: "Stretch + Book", desc: "Atomic Habits + 10 PM sleep" },
                ]
            ).map((step, idx) => (
              <div
                key={idx}
                className="p-2.5 rounded-xl bg-[#131a1e] border border-slate-400/10"
              >
                <div className="text-[10px] font-mono text-emerald-300/90">{step.time}</div>
                <div className="text-xs font-semibold text-[#e5eae8] truncate mt-0.5">{step.label}</div>
                <div className="text-[10px] text-[#93a3a8] truncate">{step.desc}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. Optional Shifted / Cancelled Backlog Drawer */}
      {showBacklog && (
        <div className="glass-panel p-4 rounded-2xl border border-amber-400/25 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-amber-200 flex items-center gap-2">
              <i className="fa-solid fa-clock-rotate-left"></i>
              <span>All Shifted &amp; Cancelled Classes ({backlogSlots.length})</span>
            </h3>
            <button
              type="button"
              onClick={() => setShowBacklog(false)}
              className="text-xs text-[#93a3a8] hover:text-white"
            >
              Close
            </button>
          </div>

          {backlogSlots.length === 0 ? (
            <p className="text-xs text-[#93a3a8]">No shifted or cancelled classes right now.</p>
          ) : (
            <div className="grid grid-cols-1 gap-2 max-h-72 overflow-y-auto">
              {backlogSlots.map((slot) => (
                <div
                  key={slot.id}
                  className="p-3 rounded-xl bg-[#131a1e] border border-slate-400/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-[#e5eae8]">{slot.subject}: {slot.topic}</span>
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded font-medium ${
                          slot.status === "cancelled"
                            ? "bg-rose-500/15 text-rose-300"
                            : "bg-amber-500/15 text-amber-300"
                        }`}
                      >
                        {slot.status === "cancelled"
                          ? `Cancelled (${slot.date})`
                          : `${slot.originalDate} → ${slot.date}`}
                      </span>
                    </div>
                    {slot.rescheduledReason && (
                      <p className="text-[11px] text-[#93a3a8] mt-0.5">{slot.rescheduledReason}</p>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenRescheduleModal(slot)}
                      className="px-2.5 py-1 rounded-lg bg-[#1a2228] border border-slate-400/15 text-amber-200 hover:text-white"
                    >
                      Edit / Shift
                    </button>
                    {onRevertReschedule && (
                      <button
                        type="button"
                        onClick={() => onRevertReschedule(slot.id)}
                        className="px-2.5 py-1 rounded-lg bg-[#1a2228] border border-slate-400/15 text-emerald-300 hover:text-white"
                      >
                        Restore
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* 4. Filter Pills & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {[
            { id: "all", label: `All (${totalCount})` },
            { id: "pending", label: "Pending" },
            { id: "completed", label: `Done (${completedCount})` },
            { id: "doubt", label: `Doubts (${doubtsCount})` },
            { id: "rescheduled", label: `Shifted (${shiftedCount})` },
            { id: "cancelled", label: `Cancelled (${cancelledCount})` },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap border ${
                filter === item.id
                  ? "bg-emerald-500/20 border-emerald-400/30 text-emerald-200"
                  : "bg-[#141a1e] border-slate-400/10 text-[#93a3a8] hover:text-[#e5eae8]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-60">
          <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-[#6f7f85] text-xs"></i>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search topic or faculty..."
            className="w-full pl-8 pr-3 py-1.5 rounded-xl glass-input text-xs"
          />
        </div>
      </div>

      {/* 5. Today's Class Cards */}
      {loading ? (
        <div className="glass-panel p-10 text-center text-[#93a3a8] text-xs">
          Loading timetable...
        </div>
      ) : filteredSlots.length === 0 ? (
        <div className="glass-panel p-10 text-center space-y-2 border-dashed border-slate-400/20">
          <i className="fa-solid fa-mug-hot text-xl text-emerald-300/70"></i>
          <h3 className="text-sm font-semibold text-[#e5eae8]">
            {slots.length === 0 ? "No Classes Scheduled Today" : "No classes match this filter"}
          </h3>
          <p className="text-xs text-[#93a3a8] max-w-md mx-auto">
            {slots.length === 0
              ? "Use today for calm self-study, MERN Foundation, or weekend catch-up."
              : "Try switching the filter or clearing your search."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3">
          {filteredSlots.map((slot) => {
            const meta = SUBJECT_METADATA[slot.subjectId] || {};
            const isCompleted = slot.status === "completed";
            const isRescheduled = slot.status === "rescheduled";
            const isCancelled = slot.status === "cancelled";
            const isDoubt = slot.understanding === "doubt";
            const isLive = !isCancelled && isSlotLiveNow(slot.timeSlot);

            return (
              <div
                key={slot.id}
                className={`glass-panel p-4 rounded-2xl border transition-all ${
                  isCancelled
                    ? "bg-[#14191d] border-rose-400/25 opacity-75"
                    : isDoubt
                    ? "border-rose-400/35"
                    : isCompleted
                    ? "border-emerald-400/25 opacity-85"
                    : "border-slate-400/15"
                } ${isLive ? "ring-1 ring-emerald-400/40" : ""}`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center flex-wrap gap-2">
                      <span className="text-xs font-mono px-2.5 py-0.5 rounded-lg bg-[#131a1e] border border-slate-400/15 text-[#cbd5d3]">
                        {slot.timeSlot || "Scheduled"}
                      </span>

                      {isLive && (
                        <span className="px-2 py-0.5 rounded-lg bg-emerald-500/15 border border-emerald-400/30 text-[10px] font-semibold text-emerald-300">
                          LIVE NOW
                        </span>
                      )}

                      <span className={`text-[11px] font-medium px-2.5 py-0.5 rounded-lg border ${meta.accentBg || "bg-slate-800 text-slate-300 border-slate-700"}`}>
                        {slot.subject}
                      </span>

                      {isCancelled && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-lg bg-rose-500/15 border border-rose-400/30 text-rose-300">
                          CANCELLED
                        </span>
                      )}

                      {isRescheduled && (
                        <span className="text-[10px] font-medium px-2 py-0.5 rounded-lg bg-amber-500/15 border border-amber-400/30 text-amber-200">
                          Shifted {slot.rescheduledFromDate ? `from ${slot.rescheduledFromDate}` : ""}
                        </span>
                      )}

                      {overlapSlotIds.has(slot.id) && (
                        <span
                          className="text-[10px] font-medium px-2 py-0.5 rounded-lg bg-amber-500/20 border border-amber-400/40 text-amber-200"
                          title="Another class is on this same time or subject today — use Edit / Shift"
                        >
                          ⚠️ Time / Subject Overlap
                        </span>
                      )}

                      <span className="text-xs text-[#93a3a8]">
                        {slot.teacher}
                      </span>
                    </div>

                    <h4 className={`text-sm sm:text-base font-semibold text-[#e5eae8] ${isCompleted || isCancelled ? "line-through text-[#93a3a8]" : ""}`}>
                      {slot.topic}
                    </h4>

                    {slot.rescheduledReason && (
                      <p className="text-[11px] text-amber-200/80">
                        Note: {slot.rescheduledReason}
                      </p>
                    )}

                    {slot.notes && (
                      <p className="text-xs text-[#cbd5d3] bg-[#131a1e] p-2 rounded-lg border border-slate-400/10 line-clamp-2">
                        📝 {slot.notes}
                      </p>
                    )}
                  </div>

                  {/* Clean 4 Actions */}
                  <div className="flex items-center flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleComplete(slot.id, !isCompleted)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 border ${
                        isCompleted
                          ? "bg-emerald-500/20 border-emerald-400/35 text-emerald-200"
                          : "bg-[#131a1e] border-slate-400/15 text-[#cbd5d3] hover:text-white"
                      }`}
                    >
                      <i className={`fa-solid ${isCompleted ? "fa-circle-check" : "fa-circle"}`}></i>
                      <span>{isCompleted ? "Done" : "Mark Done"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        const next = isDoubt ? "understood" : "doubt";
                        onChangeUnderstanding(slot.id, next);
                      }}
                      className={`px-2.5 py-1.5 rounded-xl text-xs font-medium border ${
                        isDoubt
                          ? "bg-rose-500/20 border-rose-400/35 text-rose-200"
                          : "bg-[#131a1e] border-slate-400/15 text-[#93a3a8] hover:text-rose-200"
                      }`}
                      title="Toggle Doubt"
                    >
                      <i className="fa-solid fa-circle-question mr-1"></i>
                      <span>{isDoubt ? "Doubt" : "Doubt?"}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenNoteModal(slot)}
                      className={`px-2.5 py-1.5 rounded-xl text-xs font-medium border ${
                        slot.notes
                          ? "bg-teal-500/15 border-teal-400/30 text-teal-200"
                          : "bg-[#131a1e] border-slate-400/15 text-[#93a3a8] hover:text-white"
                      }`}
                    >
                      <i className="fa-solid fa-pen mr-1 text-[10px]"></i>
                      <span>Note</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenRescheduleModal(slot)}
                      className="px-2.5 py-1.5 rounded-xl bg-[#131a1e] border border-slate-400/15 text-xs font-medium text-amber-200/90 hover:text-white flex items-center gap-1"
                      title="Change timing, cancel, or shift date"
                    >
                      <i className="fa-solid fa-pen-to-square text-[11px]"></i>
                      <span>Edit / Shift</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 5.5 Quiet 10-Min Quick Revision Due (only shown when doubts or 3d/7d recall items exist) */}
      {revisionDueList.length > 0 && (
        <div className="glass-panel p-4 rounded-2xl border border-amber-400/20 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-amber-200 flex items-center gap-1.5">
              <i className="fa-solid fa-rotate-left text-[11px]"></i>
              <span>10-Min Quick Revision Due ({revisionDueList.length})</span>
            </span>
            <span className="text-[10px] text-[#93a3a8]">Doubts &amp; 3-day / 7-day recall</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {revisionDueList.map((rev) => (
              <div
                key={rev.id}
                onClick={() => onOpenNoteModal(rev)}
                className="px-3 py-2 rounded-xl bg-[#131a1e] border border-slate-400/10 hover:border-amber-400/30 cursor-pointer flex items-center justify-between gap-2 text-xs"
              >
                <span className="text-[#e5eae8] truncate">
                  <strong className="text-amber-200 font-medium">{rev.subject}:</strong> {rev.topic}
                </span>
                <span className="text-[10px] text-[#93a3a8] shrink-0">
                  {rev.understanding === "doubt" ? "Doubt" : rev.date}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. Quiet Tomorrow Lookahead */}
      <div className="glass-panel p-4 rounded-2xl border border-slate-400/10 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-[#cbd5d3]">
            Tomorrow ({nextDayName}): {nextDaySlots.length} {nextDaySlots.length === 1 ? "class" : "classes"}
          </span>
          <button
            type="button"
            onClick={() => onDateChange(nextDayStr)}
            className="text-xs text-emerald-300 hover:underline font-medium"
          >
            View Tomorrow →
          </button>
        </div>

        {nextDaySlots.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {nextDaySlots.map((ts) => (
              <div
                key={ts.id}
                className="px-3 py-2 rounded-xl bg-[#131a1e] border border-slate-400/10 flex items-center justify-between gap-2 text-xs"
              >
                <span className="text-[#e5eae8] truncate">
                  <strong className="text-emerald-300 font-medium">{ts.subject}:</strong> {ts.topic}
                </span>
                <span className="text-[10px] font-mono text-[#93a3a8] shrink-0">{ts.timeSlot}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
