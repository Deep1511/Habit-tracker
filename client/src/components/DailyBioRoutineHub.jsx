import { useState, useEffect, useMemo } from "react";
import { formatLocalDate } from "../utils/dateUtils";

export default function DailyBioRoutineHub({ activeDateStr }) {
  const [activeSubTab, setActiveSubTab] = useState("all");
  const [timerSeconds, setTimerSeconds] = useState(600); // 10 minutes for Ubtan pack
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [showUrgeModal, setShowUrgeModal] = useState(false);
  const [waterGlasses, setWaterGlasses] = useState(0);

  // Compute active day of week safely at noon (0: Sun, 6: Sat)
  const dayOfWeek = useMemo(() => {
    if (!activeDateStr) return new Date().getDay();
    const [y, m, d] = activeDateStr.split("-").map(Number);
    return new Date(y, m - 1, d, 12, 0, 0).getDay();
  }, [activeDateStr]);

  const defaultScheduleMode = dayOfWeek === 6 ? "saturday" : dayOfWeek === 0 ? "sunday" : "weekday";
  const [scheduleMode, setScheduleMode] = useState(defaultScheduleMode);

  useEffect(() => {
    setScheduleMode(defaultScheduleMode);
  }, [defaultScheduleMode]);

  const isUbtanDay = dayOfWeek === 1 || dayOfWeek === 3 || dayOfWeek === 6; // Mon, Wed, Sat

  // Daily Habits state backed by localStorage
  const storageKey = `daily_bio_habits_${activeDateStr || formatLocalDate(new Date())}`;
  const [habits, setHabits] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved
        ? JSON.parse(saved)
        : {
            wake_530: false,
            golden_study: false,
            chia_seeds: false,
            morning_walk: false,
            sunscreen: false,
            ssc_office: false,
            lunch_stroll: false,
            mern_office: false,
            no_samosa: false,
            mandir_visit: false,
            kitchen_ubtan: false,
            podcast_walk: false,
            night_aloe: false,
          };
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(habits));
    } catch (e) {
      console.error(e);
    }
  }, [habits, storageKey]);

  // 10-Minute Skincare Timer Effect
  useEffect(() => {
    let interval = null;
    if (isTimerRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev - 1);
      }, 1000);
    } else if (timerSeconds === 0 && isTimerRunning) {
      setIsTimerRunning(false);
      try {
        const audio = new Audio("https://actions.google.com/sounds/v1/alarms/beep_short.ogg");
        audio.play().catch(() => {});
      } catch (e) {}
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timerSeconds]);

  const toggleHabit = (id) => {
    setHabits((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedHabitsCount = Object.values(habits).filter(Boolean).length;
  const totalHabitsCount = 13;
  const habitPercentage = Math.round((completedHabitsCount / totalHabitsCount) * 100);

  // Format Timer
  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* 1. Master Header Banner */}
      <div className="glass-panel p-6 sm:p-7 rounded-3xl border border-rose-500/30 bg-gradient-to-r from-slate-900 via-rose-950/20 to-slate-900 shadow-2xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 text-[11px] font-bold flex items-center gap-1.5 uppercase tracking-wider">
                <i className="fa-solid fa-heart-pulse text-rose-400"></i>
                Clinical Psychology & Bio-Reset
              </span>
              <span className="text-xs text-slate-400 font-mono">
                Belly Fat Loss • Kitchen Dermatology • Stealth Office Deep Work
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Daily Master Blueprint & Skincare Protocol
            </h2>

            <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
              Designed specifically for your routine: Leverage your <strong>free office hours</strong> to finish your SSC CGL & MERN study, replace 4:30 PM fried samosas with clean protein, protect oily skin with kitchen ubtan, and melt belly fat with enjoyable podcast walks.
            </p>
          </div>

          {/* Quick Metrics & Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Daily Habit Score */}
            <div className="p-4 rounded-2xl bg-slate-950/80 border border-white/10 flex items-center gap-4 shadow-inner">
              <div className="relative w-14 h-14 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="28" cy="28" r="23" stroke="#1e293b" strokeWidth="4" fill="transparent" />
                  <circle
                    cx="28"
                    cy="28"
                    r="23"
                    stroke="#f43f5e"
                    strokeWidth="4"
                    fill="transparent"
                    strokeDasharray={144.5}
                    strokeDashoffset={144.5 - (144.5 * habitPercentage) / 100}
                    strokeLinecap="round"
                    className="transition-all duration-700"
                  />
                </svg>
                <span className="absolute text-xs font-bold text-white font-mono">
                  {habitPercentage}%
                </span>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold block">
                  Today's Habits Done
                </span>
                <span className="text-sm font-bold text-white font-mono">
                  {completedHabitsCount} of {totalHabitsCount} Habits
                </span>
              </div>
            </div>

            {/* Emergency Anti-Urge Reset Button */}
            <button
              type="button"
              onClick={() => setShowUrgeModal(true)}
              className="px-4 py-3.5 rounded-2xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-rose-600/30 transition-all hover:scale-[1.02] cursor-pointer"
            >
              <i className="fa-solid fa-shield-halved text-sm animate-pulse"></i>
              <span>Anti-Urge Dopamine Shield</span>
            </button>
          </div>
        </div>

        {/* Navigation Sub-Tabs */}
        <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2 overflow-x-auto pb-1">
          {[
            { id: "all", label: "Overview & Habits", icon: "fa-list-check" },
            { id: "timeline", label: "24-Hour Timeline", icon: "fa-clock" },
            { id: "skincare", label: "Kitchen Dermatology", icon: "fa-spa" },
            { id: "fatloss", label: "Belly Fat Engine", icon: "fa-fire" },
            { id: "stickynotes", label: "Physical Sticky Notes Guide", icon: "fa-note-sticky" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border flex items-center gap-1.5 ${
                activeSubTab === tab.id
                  ? "bg-rose-600 border-rose-500 text-white shadow-md shadow-rose-600/30"
                  : "bg-slate-900/60 border-white/5 text-slate-400 hover:text-white hover:bg-slate-800"
              }`}
            >
              <i className={`fa-solid ${tab.icon} text-xs`}></i>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 2. TAB: OVERVIEW & DAILY HABITS CHECKLIST */}
      {(activeSubTab === "all" || activeSubTab === "timeline") && (
        <div className="space-y-6">
          {/* Daily 11 Pillars Interactive Check Grid */}
          <div className="glass-panel p-5 sm:p-6 rounded-2xl border border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <i className="fa-solid fa-square-check text-rose-400"></i>
                  Today's Daily Bio-Habits Checklist ({activeDateStr})
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Click each habit as you complete it during the day. Builds streak and dopamine reward.
                </p>
              </div>

              {completedHabitsCount === totalHabitsCount && (
                <span className="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-1 animate-bounce">
                  🎉 ALL 11 HABITS COMPLETED!
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                {
                  id: "wake_530",
                  title: scheduleMode === "saturday" ? "6:00 AM Natural Rise (No Phone in Bed)" : scheduleMode === "sunday" ? "6:30 AM Sunday Rise (No Phone in Bed)" : "5:30 AM Wake Up (No Phone in Bed)",
                  time: scheduleMode === "saturday" ? "6:00 AM" : scheduleMode === "sunday" ? "6:30 AM" : "5:30 AM",
                  icon: "fa-bell",
                  desc: "Splashing cold water on eyes, immediate feet on the floor.",
                },
                {
                  id: "chia_seeds",
                  title: "Chia Water & 5 Soaked Almonds",
                  time: scheduleMode === "saturday" ? "6:15 AM" : scheduleMode === "sunday" ? "6:45 AM" : "5:35 AM",
                  icon: "fa-seedling",
                  desc: "Hydrates brain cells & provides clean fiber before study.",
                },
                {
                  id: "golden_study",
                  title: scheduleMode === "saturday"
                    ? "Desk Setup & Morning Focus Plan"
                    : scheduleMode === "sunday"
                    ? "Exam Mindset & Formula Revision"
                    : "Golden Morning Study Block (45 Mins)",
                  time: scheduleMode === "saturday" ? "8:30 - 9:30 AM" : scheduleMode === "sunday" ? "8:30 - 9:15 AM" : "5:45 - 6:30 AM",
                  icon: "fa-brain",
                  desc: scheduleMode === "saturday"
                    ? "Prepare code repos and technical features before deep sprint."
                    : scheduleMode === "sunday"
                    ? "Quick 30-min formula and grammar rule refresh before mock test."
                    : "Vocab & Idioms / Speed Math / Logic Drills with zero distraction.",
                },
                {
                  id: "morning_walk",
                  title: scheduleMode === "saturday"
                    ? "Weekend Sunlight Walk (4,000 steps)"
                    : scheduleMode === "sunday"
                    ? "Morning Sun Walk (3,500 steps)"
                    : "Sunlight Walk (2.5 km / 3,500 steps)",
                  time: scheduleMode === "saturday" ? "6:30 - 7:30 AM" : scheduleMode === "sunday" ? "6:45 - 7:45 AM" : "6:30 - 7:15 AM",
                  icon: "fa-person-walking",
                  desc: "Listen to Bhajans/songs in morning sunlight for fat loss.",
                },
                {
                  id: "sunscreen",
                  title: "Apply Deconstruct Sunscreen",
                  time: "8:00 AM",
                  icon: "fa-sun",
                  desc: "Protects face from UV tanning & dark pimple marks.",
                },
                {
                  id: "ssc_office",
                  title: scheduleMode === "saturday"
                    ? "💻 Saturday 3H Deep MERN Sprint"
                    : scheduleMode === "sunday"
                    ? "📝 Full-Length SSC CGL Tier-1 Mock Test"
                    : "Office Block 1: SSC CGL Finished",
                  time: scheduleMode === "saturday" ? "10:00 AM - 1:00 PM" : scheduleMode === "sunday" ? "9:30 - 11:30 AM" : "9:45 AM - 1:00 PM",
                  icon: scheduleMode === "saturday" ? "fa-laptop-code" : scheduleMode === "sunday" ? "fa-clipboard-check" : "fa-graduation-cap",
                  desc: scheduleMode === "saturday"
                    ? "3-hour uninterrupted full-stack project coding & live GitHub commit!"
                    : scheduleMode === "sunday"
                    ? "60-min strict timed exam test + 45-min error notebook analysis!"
                    : "Headset on. 50% quota 100% completed before lunch!",
                },
                {
                  id: "lunch_stroll",
                  title: scheduleMode === "saturday" || scheduleMode === "sunday" ? "Post-Lunch Restful Digest Walk" : "15-Min Post-Lunch Campus Walk",
                  time: "1:30 - 1:45 PM",
                  icon: "fa-shoe-prints",
                  desc: "Cuts blood glucose spike by 30%, stops belly fat storage.",
                },
                {
                  id: "mern_office",
                  title: scheduleMode === "saturday"
                    ? "🧩 Striver 10% Logic Marathon"
                    : scheduleMode === "sunday"
                    ? "❓ Weekly Doubts Cleared in Vault"
                    : "Office Block 2: MERN Dev (40%)",
                  time: scheduleMode === "saturday" ? "4:00 - 5:30 PM" : scheduleMode === "sunday" ? "11:30 AM - 1:00 PM" : "2:00 - 4:00 PM",
                  icon: scheduleMode === "saturday" ? "fa-puzzle-piece" : scheduleMode === "sunday" ? "fa-circle-question" : "fa-code",
                  desc: scheduleMode === "saturday"
                    ? "Solve 2–3 algorithmic problems (Two Pointers / Sliding Window)."
                    : scheduleMode === "sunday"
                    ? "Review and resolve all doubts accumulated in Subject Vault across week."
                    : "Build production components & backend API endpoints.",
                },
                {
                  id: "no_samosa",
                  title: scheduleMode === "saturday" || scheduleMode === "sunday" ? "Clean Weekend Protein Snack" : "Roasted Chana (No Fried Samosa/Vadapav)",
                  time: "4:30 PM",
                  icon: "fa-bowl-food",
                  desc: "Protected liver from trans-fats & eliminated evening fatigue.",
                },
                {
                  id: "mandir_visit",
                  title: "15-Min Mandir Visit",
                  time: "6:45 - 7:00 PM",
                  icon: "fa-hands-praying",
                  desc: "Spiritual grounding transition from day to evening.",
                },
                {
                  id: "kitchen_ubtan",
                  title: isUbtanDay
                    ? scheduleMode === "saturday" ? "🥣 Saturday Kitchen Ubtan Day #3" : "🥣 Kitchen Ubtan (Besan + Haldi + Dahi)"
                    : "💧 Skin Barrier Rest (Cool Water & Aloe)",
                  time: "7:15 PM",
                  icon: "fa-spa",
                  desc: isUbtanDay
                    ? "10-minute natural face pack for tan and oil control."
                    : "Protects acid mantle: cool water splash & dab pure Aloe Vera.",
                },
                {
                  id: "podcast_walk",
                  title: scheduleMode === "saturday" ? "Long Podcast Walk (4,000 steps)" : "Raj Shamani Podcast Walk (3,000 steps)",
                  time: "8:30 - 9:15 PM",
                  icon: "fa-headphones",
                  desc: "Walks off dinner glucose & eliminates porn/reels urge.",
                },
                {
                  id: "night_aloe",
                  title: "Cold Aloe Vera + Phone Across Room",
                  time: scheduleMode === "saturday" ? "10:15 PM" : "10:00 PM",
                  icon: "fa-moon",
                  desc: "Under-eye dark circle repair and deep restorative sleep.",
                },
              ].map((h) => {
                const isChecked = !!habits[h.id];
                return (
                  <div
                    key={h.id}
                    onClick={() => toggleHabit(h.id)}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 relative overflow-hidden ${
                      isChecked
                        ? "bg-slate-900/60 border-emerald-500/40 shadow-sm"
                        : "bg-slate-950/70 border-white/5 hover:border-white/15"
                    }`}
                  >
                    <div
                      className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs mt-0.5 shrink-0 transition-colors ${
                        isChecked
                          ? "bg-emerald-500 text-white font-bold"
                          : "border border-slate-700 bg-slate-900 text-transparent"
                      }`}
                    >
                      <i className="fa-solid fa-check"></i>
                    </div>

                    <div className="space-y-0.5 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <h4
                          className={`text-xs font-bold leading-tight ${
                            isChecked ? "line-through text-slate-400" : "text-white"
                          }`}
                        >
                          {h.title}
                        </h4>
                        <span className="text-[10px] font-mono text-slate-400 shrink-0">
                          {h.time}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 leading-snug">
                        {h.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Detailed Hour-by-Hour Timeline with Day-Mode Selector */}
          <div className="glass-panel p-5 sm:p-6 rounded-2xl border border-white/10 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <i className="fa-solid fa-timeline text-indigo-400"></i>
                  <span>24-Hour Master Timeline Blueprint</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Office weekdays vs. Weekend builder & mock test schedules
                </p>
              </div>

              {/* Day Mode Switcher */}
              <div className="flex items-center rounded-xl bg-slate-950/80 p-1 border border-white/10 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => setScheduleMode("weekday")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                    scheduleMode === "weekday"
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <i className="fa-solid fa-building text-[10px]"></i>
                  <span>Mon–Fri (Office)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setScheduleMode("saturday")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                    scheduleMode === "saturday"
                      ? "bg-rose-600 text-white shadow-sm"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <i className="fa-solid fa-rocket text-[10px]"></i>
                  <span>Saturday (Builder)</span>
                </button>

                <button
                  type="button"
                  onClick={() => setScheduleMode("sunday")}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                    scheduleMode === "sunday"
                      ? "bg-amber-600 text-white shadow-sm"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  <i className="fa-solid fa-trophy text-[10px]"></i>
                  <span>Sunday (Mock & Rest)</span>
                </button>
              </div>
            </div>

            {/* Mode Banner */}
            <div className={`p-3 rounded-xl border text-xs flex items-center justify-between gap-3 ${
              scheduleMode === "weekday"
                ? "bg-indigo-950/30 border-indigo-500/30 text-indigo-300"
                : scheduleMode === "saturday"
                ? "bg-rose-950/30 border-rose-500/30 text-rose-300"
                : "bg-amber-950/30 border-amber-500/30 text-amber-300"
            }`}>
              <div className="flex items-center gap-2">
                <i className={`fa-solid ${
                  scheduleMode === "weekday" ? "fa-briefcase" : scheduleMode === "saturday" ? "fa-laptop-code" : "fa-clipboard-check"
                } text-sm`}></i>
                <span>
                  {scheduleMode === "weekday" && "Office Weekday: 5:45 AM Golden Slot + 2 Office SSC CGL Blocks + Afternoon MERN Dev."}
                  {scheduleMode === "saturday" && "Saturday Holiday: 3-Hour Uninterrupted MERN Sprint + Striver Logic + Evening Kitchen Ubtan."}
                  {scheduleMode === "sunday" && "Sunday Holiday: Full-Length SSC CGL Mock Test + Doubt Clear + 100% Guilt-Free Family Recharge."}
                </span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-black/20 font-bold uppercase">
                {scheduleMode} mode
              </span>
            </div>

            <div className="space-y-3 relative before:absolute before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
              {(scheduleMode === "saturday" ? [
                {
                  time: "6:00 AM – 6:30 AM",
                  phase: "Weekend Awakening",
                  title: "Natural Rise & Chia Water (No Rush)",
                  desc: "Wake up naturally without alarm shock. Warm Chia water + soaked almonds.",
                  color: "border-sky-500/40 bg-sky-950/20 text-sky-300",
                  icon: "fa-seedling",
                },
                {
                  time: "6:30 AM – 7:30 AM",
                  phase: "Morning Sunlight & Walking",
                  title: "1-Hour Morning Walk (4,000 Steps) + Soulful Songs",
                  desc: "Energizing weekend walk in fresh air. Sets positive dopamine for the day.",
                  color: "border-emerald-500/40 bg-emerald-950/20 text-emerald-300",
                  icon: "fa-person-walking",
                },
                {
                  time: "8:30 AM – 9:30 AM",
                  phase: "Breakfast & Shower",
                  title: "Nutritious Breakfast + Bath",
                  desc: "Poha / Dudhi na Muthiya / Uttapam. Clean desk setup.",
                  color: "border-teal-500/40 bg-teal-950/20 text-teal-300",
                  icon: "fa-mug-hot",
                },
                {
                  time: "10:00 AM – 1:00 PM (3 Hours)",
                  phase: "SATURDAY MERN BUILDER SPRINT",
                  title: "💻 3-Hour Deep Full-Stack Project Sprint",
                  desc: "Uninterrupted home focus! Build a full production feature (Payment Gateway, WebSockets, MongoDB aggregations). Push commit to GitHub & live deploy.",
                  color: "border-rose-500/40 bg-rose-950/30 text-rose-300 font-semibold",
                  icon: "fa-code",
                  badge: "Portfolio Project",
                },
                {
                  time: "1:00 PM – 2:00 PM",
                  phase: "Weekend Lunch",
                  title: "Wholesome Lunch & Short Power Rest",
                  desc: "Fresh home-cooked food. 20-min restful break (no screen).",
                  color: "border-cyan-500/40 bg-cyan-950/20 text-cyan-300",
                  icon: "fa-utensils",
                },
                {
                  time: "4:00 PM – 5:30 PM",
                  phase: "10% Logic Marathon",
                  title: "Striver's A2Z Logic Drill (2-3 Questions)",
                  desc: "Solve 2–3 algorithmic logic problems (Two Pointers / Sliding Window) with zero distraction.",
                  color: "border-indigo-500/40 bg-indigo-950/20 text-indigo-300",
                  icon: "fa-puzzle-piece",
                  badge: "10% Logic",
                },
                {
                  time: "6:45 PM – 7:15 PM",
                  phase: "Spiritual Reset",
                  title: "Mandir Visit & Evening Peace",
                  desc: "15 peaceful minutes at the temple for mental grounding.",
                  color: "border-violet-500/40 bg-violet-950/20 text-violet-300",
                  icon: "fa-hands-praying",
                },
                {
                  time: "7:15 PM – 7:45 PM",
                  phase: "SATURDAY UBTAN RITUAL",
                  title: "🥣 Saturday Kitchen Ubtan Pack (Besan + Haldi + Dahi)",
                  desc: "Apply 10-min face pack while relaxing in living room. Gently rinse with cool water. Gives your face a weekend glow!",
                  color: "border-pink-500/40 bg-pink-950/20 text-pink-300",
                  icon: "fa-spa",
                  badge: "Ubtan Day #3",
                },
                {
                  time: "8:30 PM – 9:30 PM",
                  phase: "Evening Decompression",
                  title: "Long Raj Shamani Podcast Walk (4,000 Steps) & Dinner",
                  desc: "Walk outside listening to entrepreneurship podcasts. Wholesome dinner by 9:30 PM.",
                  color: "border-amber-500/40 bg-amber-950/20 text-amber-300",
                  icon: "fa-headphones",
                },
                {
                  time: "10:15 PM",
                  phase: "Night Care & Sleep",
                  title: "Cold Aloe Vera Eye Care & Deep Restful Sleep",
                  desc: "Under-eye aloe vera dab. Phone charging across room. Sleep soundly.",
                  color: "border-blue-500/40 bg-blue-950/20 text-blue-300",
                  icon: "fa-moon",
                },
              ] : scheduleMode === "sunday" ? [
                {
                  time: "6:30 AM – 7:30 AM",
                  phase: "Sunday Awakening",
                  title: "Morning Sun Walk (3,500 Steps) & Bhajans",
                  desc: "Gentle morning walk to absorb natural sunlight and fresh air.",
                  color: "border-emerald-500/40 bg-emerald-950/20 text-emerald-300",
                  icon: "fa-person-walking",
                },
                {
                  time: "8:00 AM – 9:00 AM",
                  phase: "Morning Fuel",
                  title: "Relaxed Breakfast & Water Hydration",
                  desc: "Chia water, almonds, and warm breakfast. Clean mind setup.",
                  color: "border-teal-500/40 bg-teal-950/20 text-teal-300",
                  icon: "fa-mug-hot",
                },
                {
                  time: "9:30 AM – 11:30 AM (2 Hours)",
                  phase: "CHAMPION EXAM SIMULATION",
                  title: "📝 Full-Length SSC CGL Tier-1 Mock Test & Error Notebook",
                  desc: "60-min timed exam condition test (Maths, Reasoning, English, GK) + 45-min error analysis. Write every mistake in error notebook!",
                  color: "border-amber-500/40 bg-amber-950/30 text-amber-300 font-semibold",
                  icon: "fa-clipboard-check",
                  badge: "Mock Test",
                },
                {
                  time: "11:30 AM – 1:00 PM",
                  phase: "Weekly Doubt Clearance",
                  title: "Clear Flagged Doubts in Subject Vault",
                  desc: "Open 'Subject Vault & Doubts' tab in Habit Tracker. Review all doubts flagged during the week.",
                  color: "border-indigo-500/40 bg-indigo-950/20 text-indigo-300",
                  icon: "fa-circle-question",
                },
                {
                  time: "1:00 PM Onwards",
                  phase: "100% GUILT-FREE RECOVERY",
                  title: "🌿 Family Time, Friends, Movie & Social Recharging",
                  desc: "Because your mock test and weekly goals are done, enjoy Sunday with total peace of mind. Zero guilt, zero urge for cheap scrolling!",
                  color: "border-emerald-500/40 bg-emerald-950/20 text-emerald-300",
                  icon: "fa-couch",
                  badge: "Guilt-Free Rest",
                },
                {
                  time: "9:45 PM – 10:00 PM",
                  phase: "Monday Readiness",
                  title: "Cold Aloe Vera + 10:00 PM Sleep",
                  desc: "Phone across room. Sleep on time so Monday morning 5:30 AM wake-up feels effortless!",
                  color: "border-blue-500/40 bg-blue-950/20 text-blue-300",
                  icon: "fa-moon",
                },
              ] : [
                {
                  time: "5:30 AM – 5:45 AM",
                  phase: "Awakening & Hydration",
                  title: "5:30 AM Rise & Gut Activation (Zero Phone)",
                  desc: "Splash cold water on face. Drink warm water with Chia seeds + 5 soaked almonds. Brain wakes up clean.",
                  color: "border-sky-500/40 bg-sky-950/20 text-sky-300",
                  icon: "fa-seedling",
                },
                {
                  time: "5:45 AM – 6:30 AM (45 Mins)",
                  phase: "BRAHMA MUHURTA STUDY SLOT",
                  title: "🧠 Golden Morning Memory & Speed Drills",
                  desc: "Peak cognitive retention window! Rotate: (1) SSC CGL English Vocab & Idioms (Black Book), (2) Speed Math (Squares 1-50, Cubes 1-30, Tables), or (3) 10% Logic DSA screening drill. 100% quiet house!",
                  color: "border-amber-500/40 bg-amber-950/30 text-amber-300 font-semibold",
                  icon: "fa-brain",
                  badge: "Golden Study Slot",
                },
                {
                  time: "6:30 AM – 7:15 AM",
                  phase: "Sunlight & Metabolic Walk",
                  title: "2.5 km Morning Walk (3,500 Steps) + Bhajans / Songs",
                  desc: "Natural morning sunlight into eyes anchors circadian cortisol, melting visceral belly fat and wiping out anxiety.",
                  color: "border-emerald-500/40 bg-emerald-950/20 text-emerald-300",
                  icon: "fa-person-walking",
                },
                {
                  time: "7:15 AM – 8:30 AM",
                  phase: "Bath, Nutrition & Commute",
                  title: "Breakfast (Poha/Muthiya) + Deconstruct Sunscreen + Drive",
                  desc: "Healthy steamed breakfast with half-sugar tea. Apply sunscreen to prevent tanning. Drive to office with 90s songs.",
                  color: "border-teal-500/40 bg-teal-950/20 text-teal-300",
                  icon: "fa-car",
                },
                {
                  time: "9:45 AM – 1:00 PM",
                  phase: "STEALTH OFFICE BLOCK 1 (50% SSC CGL)",
                  title: "Complete 50% SSC CGL Quota at Office Desk",
                  desc: "Headphones on. Watch Sahil Sir / Tarun Grover lectures, write notes, solve 15 PYQs. Finished before lunch!",
                  color: "border-indigo-500/40 bg-indigo-950/30 text-indigo-300",
                  icon: "fa-graduation-cap",
                  badge: "50% SSC CGL",
                },
                {
                  time: "1:00 PM – 2:00 PM",
                  phase: "Metabolic Lunch & Digestion",
                  title: "Lunch (3 Rotis + Shaak) + 15-Minute Post-Meal Stroll",
                  desc: "Reduce 4 rotis to 3. Walk 15 mins on office campus to drop insulin spike and prevent afternoon sleepiness.",
                  color: "border-cyan-500/40 bg-cyan-950/20 text-cyan-300",
                  icon: "fa-utensils",
                },
                {
                  time: "2:00 PM – 4:00 PM",
                  phase: "STEALTH OFFICE BLOCK 2 (40% MERN DEV)",
                  title: "Full-Stack Project Coding & Machine Coding",
                  desc: "Open VS Code. Code production features (Auth, APIs, UI) using Chai aur Code / RoadsideCoder.",
                  color: "border-blue-500/40 bg-blue-950/30 text-blue-300",
                  icon: "fa-code",
                  badge: "40% MERN",
                },
                {
                  time: "4:00 PM – 5:30 PM",
                  phase: "Samosa Shield & Logic Drill",
                  title: "Roasted Chana + Striver's 10% Logic Screening Drill",
                  desc: "Eat roasted chana/makhana instead of fried vadapav/samosas. 30 mins logic drill (Sliding Window/Two Pointers).",
                  color: "border-rose-500/40 bg-rose-950/20 text-rose-300",
                  icon: "fa-puzzle-piece",
                  badge: "10% Logic",
                },
                {
                  time: "6:00 PM – 7:10 PM",
                  phase: "Spiritual Transition",
                  title: "Commute Home + 15-Minute Mandir Visit",
                  desc: "Relaxing drive. Spend 15 minutes at Mandir for peace and mental reset. Arrive home with a clear conscience.",
                  color: "border-violet-500/40 bg-violet-950/20 text-violet-300",
                  icon: "fa-hands-praying",
                },
                {
                  time: "7:10 PM – 8:15 PM",
                  phase: "Anti-Bedroom & Skincare",
                  title: isUbtanDay ? "🥣 Kitchen Ubtan (Besan + Haldi + Dahi) + Dinner" : "💧 Skin Rest (Rose Water / Aloe) + Wholesome Dinner",
                  desc: isUbtanDay ? "Today is Ubtan Day! Apply 10-min face pack in living room. Eat 2 Rotis + Shaak by 8:15 PM." : "Skin Rest Day: Cool water splash + dab Rose Water/Aloe. Dinner finished by 8:15 PM.",
                  color: isUbtanDay ? "border-pink-500/40 bg-pink-950/20 text-pink-300" : "border-slate-700 bg-slate-900/60 text-slate-300",
                  icon: "fa-spa",
                  badge: isUbtanDay ? "Ubtan Day" : "Rest Day",
                },
                {
                  time: "8:30 PM – 9:15 PM",
                  phase: "Dopamine & Fat-Burn Walk",
                  title: "Raj Shamani Podcast Walk (3,000 Steps)",
                  desc: "Walk outside for 35 mins with podcast. Burns dinner calories, satisfies your craving for good content, zero urge for porn.",
                  color: "border-amber-500/40 bg-amber-950/20 text-amber-300",
                  icon: "fa-headphones",
                },
                {
                  time: "9:30 PM – 10:00 PM",
                  phase: "Digital Sunset & Deep Sleep",
                  title: "Cold Aloe Vera Eye Care + Phone Across Room + 10 PM Sleep",
                  desc: "Refrigerated Patanjali Aloe Vera under eyes. Phone stays on desk out of reach. Deep 7.5-hour sleep (10:00 PM to 5:30 AM = optimal 5 sleep cycles!).",
                  color: "border-indigo-500/40 bg-indigo-950/20 text-indigo-300",
                  icon: "fa-moon",
                },
              ]).map((item, idx) => (
                <div key={idx} className="relative pl-9 group">
                  <div className={`absolute left-2.5 top-2.5 w-3.5 h-3.5 rounded-full border-2 bg-slate-900 ${item.color.split(" ")[0]} group-hover:scale-125 transition-transform`} />
                  
                  <div className={`p-4 rounded-2xl border ${item.color} transition-all`}>
                    <div className="flex items-center justify-between gap-2 flex-wrap mb-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-white/10 font-mono">
                          {item.time}
                        </span>
                        <span className="text-xs font-semibold text-slate-300">
                          {item.phase}
                        </span>
                      </div>
                      {item.badge && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/15 text-white">
                          {item.badge}
                        </span>
                      )}
                    </div>

                    <h4 className="text-sm font-bold text-white flex items-center gap-2">
                      <i className={`fa-solid ${item.icon} text-xs opacity-75`}></i>
                      <span>{item.title}</span>
                    </h4>
                    <p className="text-xs text-slate-300/90 leading-relaxed mt-1">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 3. TAB: KITCHEN DERMATOLOGY & SKINCARE */}
      {(activeSubTab === "all" || activeSubTab === "skincare") && (
        <div className="space-y-6">
          <div className="glass-panel p-5 sm:p-6 rounded-2xl border border-rose-500/30 bg-gradient-to-r from-slate-900 to-rose-950/20 space-y-5">
            <div>
              <span className="px-2.5 py-0.5 rounded-md bg-rose-500/20 text-rose-300 border border-rose-500/40 text-[10px] font-bold uppercase tracking-wider">
                Household Dermatology
              </span>
              <h3 className="text-lg font-bold text-white mt-1">
                The 3-Ingredient Kitchen Ubtan (For Oily, Tanned & Acne Skin)
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">
                Commercial scrubs damage acne. This kitchen formulation dissolves excess sebum, gently removes UV tanning, and kills acne-causing bacteria without chemicals.
              </p>
            </div>

            {/* Weekly Ubtan Schedule Indicator */}
            <div className="p-4 rounded-2xl bg-slate-950/80 border border-white/10 space-y-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="text-xs font-bold text-white flex items-center gap-1.5">
                  <i className="fa-solid fa-calendar-check text-rose-400"></i>
                  Weekly 3-Day Ubtan Schedule (Alternate Days to Prevent Rebound Oiliness)
                </span>
                <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                  isUbtanDay ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40 animate-pulse" : "bg-slate-800 text-slate-400 border-white/10"
                }`}>
                  {isUbtanDay ? "🟢 TODAY IS UBTAN DAY!" : "💧 TODAY IS SKIN REST DAY"}
                </span>
              </div>

              <div className="grid grid-cols-7 gap-1.5 text-center text-xs">
                {[
                  { day: "Mon", isPack: true, label: "Ubtan #1" },
                  { day: "Tue", isPack: false, label: "Rest" },
                  { day: "Wed", isPack: true, label: "Ubtan #2" },
                  { day: "Thu", isPack: false, label: "Rest" },
                  { day: "Fri", isPack: false, label: "Rest" },
                  { day: "Sat", isPack: true, label: "Ubtan #3" },
                  { day: "Sun", isPack: false, label: "Rest" },
                ].map((d, idx) => {
                  const isCurrentDay = (dayOfWeek === 0 ? 6 : dayOfWeek - 1) === idx;
                  return (
                    <div
                      key={idx}
                      className={`p-2 rounded-xl border transition-all ${
                        isCurrentDay ? "ring-2 ring-rose-400 shadow-md" : ""
                      } ${
                        d.isPack
                          ? "bg-rose-950/40 border-rose-500/40 text-rose-200"
                          : "bg-slate-900/60 border-white/5 text-slate-400"
                      }`}
                    >
                      <span className="text-[10px] font-bold block">{d.day}</span>
                      <span className="text-[9px] font-semibold block mt-0.5 opacity-90">{d.label}</span>
                    </div>
                  );
                })}
              </div>

              <p className="text-[11px] text-slate-400 leading-relaxed">
                💡 <strong>Dermatologist Note:</strong> Using Besan 3 times a week (Mon, Wed, Sat) clears oil & tan without stripping your skin barrier. On Rest Days (Tue, Thu, Fri, Sun), just rinse with cool water and dab Rose Water / Aloe Vera.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl bg-slate-950/70 border border-white/5 space-y-1.5">
                <div className="text-rose-400 font-bold text-xs uppercase flex items-center gap-1.5">
                  <i className="fa-solid fa-spoon"></i> 1. Besan (Gram Flour)
                </div>
                <div className="text-xs text-slate-300 leading-relaxed">
                  <strong>1 Tablespoon:</strong> Cleanses deep pores, absorbs excess oil, and gently lifts dead tanned skin.
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950/70 border border-white/5 space-y-1.5">
                <div className="text-amber-400 font-bold text-xs uppercase flex items-center gap-1.5">
                  <i className="fa-solid fa-leaf"></i> 2. Haldi (Turmeric)
                </div>
                <div className="text-xs text-slate-300 leading-relaxed">
                  <strong>1 Pinch Only:</strong> Natural Curcumin kills acne bacteria, reduces active pimple redness, and restores glow.
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-950/70 border border-white/5 space-y-1.5">
                <div className="text-sky-400 font-bold text-xs uppercase flex items-center gap-1.5">
                  <i className="fa-solid fa-droplet"></i> 3. Curd (Dahi) / Rose Water
                </div>
                <div className="text-xs text-slate-300 leading-relaxed">
                  <strong>1.5 Tablespoon:</strong> Lactic acid gently dissolves dark spots and balances skin pH without drying.
                </div>
              </div>
            </div>

            {/* Interactive 10-Minute Ubtan Timer */}
            <div className="p-4 rounded-2xl bg-slate-950/90 border border-rose-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1 text-center sm:text-left">
                <span className="text-xs font-bold text-white flex items-center justify-center sm:justify-start gap-2">
                  <i className="fa-solid fa-stopwatch text-rose-400"></i>
                  10-Minute Face Pack Timer
                </span>
                <p className="text-[11px] text-slate-400">
                  Apply pack, start timer, and sit in living room. Do not let it become completely bone-dry.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-2xl sm:text-3xl font-black font-mono text-rose-300 bg-rose-950/40 px-4 py-1.5 rounded-xl border border-rose-500/30">
                  {formatTime(timerSeconds)}
                </span>

                <button
                  type="button"
                  onClick={() => setIsTimerRunning(!isTimerRunning)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    isTimerRunning
                      ? "bg-amber-600 hover:bg-amber-500 text-white"
                      : "bg-rose-600 hover:bg-rose-500 text-white shadow-md shadow-rose-600/30"
                  }`}
                >
                  {isTimerRunning ? "Pause" : timerSeconds === 600 ? "Start Timer" : "Resume"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsTimerRunning(false);
                    setTimerSeconds(600);
                  }}
                  className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
                >
                  Reset
                </button>
              </div>
            </div>

            {/* Night Eye Care & Warning */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-slate-950/60 border border-indigo-500/20 space-y-2">
                <h4 className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
                  <i className="fa-solid fa-eye"></i>
                  Dark Circle Cold Aloe Tapping (10:15 PM)
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Keep your Patanjali Aloe Vera in the fridge. Before sleeping, dab cold gel under your eyes with your ring finger for 60 seconds. Reduces puffiness, increases microcirculation, and fades pigmentation.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-2">
                <h4 className="text-xs font-bold text-rose-300 flex items-center gap-1.5">
                  <i className="fa-solid fa-triangle-exclamation"></i>
                  Stop Harsh Scrubbing on Active Pimples
                </h4>
                <p className="text-xs text-rose-200/90 leading-relaxed">
                  Physical walnut/apricot scrubs rupture infected acne follicles and cause deep dark marks. Stick to the gentle Besan pack and always apply Deconstruct sunscreen before going out in the sun.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. TAB: BELLY FAT & METABOLIC RESET */}
      {(activeSubTab === "all" || activeSubTab === "fatloss") && (
        <div className="glass-panel p-5 sm:p-6 rounded-2xl border border-amber-500/30 bg-gradient-to-r from-slate-900 to-amber-950/20 space-y-5">
          <div>
            <span className="px-2.5 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-bold uppercase tracking-wider">
              Metabolic Fat-Loss Science
            </span>
            <h3 className="text-lg font-bold text-white mt-1">
              The 3 Non-Negotiable Belly Fat Principles
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">
              Belly fat is visceral fat driven by insulin spikes and evening cortisol. You do not need exhausting gym workouts—follow these 3 daily rules:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-slate-950/80 border border-white/5 space-y-2">
              <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center text-sm font-bold">
                1
              </div>
              <h4 className="text-sm font-bold text-white">Eliminate 4:30 PM Fried Samosas</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Deep-fried vadapav and samosas in the office spike insulin right before leaving work. Replace them with <strong>Roasted Chana or Makhana</strong> from your desk drawer.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/80 border border-white/5 space-y-2">
              <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-sm font-bold">
                2
              </div>
              <h4 className="text-sm font-bold text-white">7,000 Steps Daily (Split in 2)</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                <strong>3,000 steps</strong> at 6:45 AM with bhajans + <strong>1,000 steps</strong> post-lunch stroll + <strong>3,000 steps</strong> at 8:30 PM with Raj Shamani podcasts. Burns 350+ kcal easily!
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-950/80 border border-white/5 space-y-2">
              <div className="w-8 h-8 rounded-xl bg-sky-500/20 text-sky-400 flex items-center justify-center text-sm font-bold">
                3
              </div>
              <h4 className="text-sm font-bold text-white">Finish Dinner by 8:15 PM</h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Finishing dinner early gives your digestive tract a full <strong>2.5 hours before sleep</strong>, triggering overnight human growth hormone (HGH) for visceral abdominal fat burning.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 5. TAB: PHYSICAL STICKY NOTES & PRINTABLE GUIDE */}
      {(activeSubTab === "all" || activeSubTab === "stickynotes") && (
        <div className="glass-panel p-5 sm:p-6 rounded-2xl border border-indigo-500/30 bg-gradient-to-r from-slate-900 to-indigo-950/20 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="px-2.5 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 text-[10px] font-bold uppercase tracking-wider">
                Tactile Habit Architecture
              </span>
              <h3 className="text-lg font-bold text-white mt-1">
                Where to Stick Your Physical Sticky Notes & Exactly What to Write
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">
                Physical sticky notes intercept your subconscious habits before your brain has time to open reels or seek junk food. Here are your 4 exact cards:
              </p>
            </div>

            <div className="flex items-center gap-2.5 flex-wrap self-start sm:self-center">
              <a
                href="/DAILY_ROUTINE_AND_STICKY_NOTES.pdf"
                download="DAILY_ROUTINE_AND_STICKY_NOTES.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold flex items-center gap-2 transition-all shadow-lg shadow-rose-600/30 whitespace-nowrap"
              >
                <i className="fa-solid fa-file-pdf"></i>
                <span>Download PDF (Ready to Print)</span>
              </a>

              <a
                href="/STICKY_NOTES_AND_ROUTINE_GUIDE.html"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-white/10 text-xs font-bold flex items-center gap-2 transition-all whitespace-nowrap"
              >
                <i className="fa-solid fa-arrow-up-right-from-square"></i>
                <span>Open Printable Guide</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Sticky Note 1: Office Monitor */}
            <div className="p-4 rounded-2xl bg-amber-400 text-slate-950 shadow-xl border border-amber-300 space-y-2 transform sm:-rotate-1 transition-transform hover:rotate-0">
              <div className="flex items-center justify-between border-b border-slate-900/20 pb-1.5">
                <span className="text-[10px] font-black uppercase tracking-wider bg-black/10 px-2 py-0.5 rounded">
                  📌 STICKY NOTE #1: OFFICE MONITOR (BOTTOM CORNER)
                </span>
                <i className="fa-solid fa-desktop text-xs"></i>
              </div>
              <h4 className="text-sm font-black tracking-tight">STEALTH OFFICE DEEP WORK</h4>
              <ul className="text-xs font-bold space-y-1 list-disc list-inside">
                <li>9:45 AM: Headset On → SSC CGL Finished before Lunch!</li>
                <li>1:30 PM: 15-Min Post-Meal Campus Walk</li>
                <li>2:00 PM: MERN Dev + 10% Logic Drill</li>
                <li>4:30 PM: Roasted Chana Only (NO Samosa / Vadapav!)</li>
              </ul>
            </div>

            {/* Sticky Note 2: Bedroom Mirror */}
            <div className="p-4 rounded-2xl bg-yellow-300 text-slate-950 shadow-xl border border-yellow-200 space-y-2 transform sm:rotate-1 transition-transform hover:rotate-0">
              <div className="flex items-center justify-between border-b border-slate-900/20 pb-1.5">
                <span className="text-[10px] font-black uppercase tracking-wider bg-black/10 px-2 py-0.5 rounded">
                  📌 STICKY NOTE #2: BEDROOM MIRROR / DOOR
                </span>
                <i className="fa-solid fa-door-open text-xs"></i>
              </div>
              <h4 className="text-sm font-black tracking-tight">5:30 AM RISE & GOLDEN STUDY</h4>
              <ul className="text-xs font-bold space-y-1 list-disc list-inside">
                <li>5:30 AM: Rise & Chia seeds (NO Phone in bed!)</li>
                <li>5:45 - 6:30 AM: 🧠 GOLDEN STUDY (Vocab & Speed Math)</li>
                <li>6:30 AM: 2.5 km Sun Walk (Bhajans/Morning songs)</li>
                <li>8:00 AM: Deconstruct Sunscreen on face & neck</li>
              </ul>
            </div>

            {/* Sticky Note 3: Kitchen Counter */}
            <div className="p-4 rounded-2xl bg-emerald-300 text-slate-950 shadow-xl border border-emerald-200 space-y-2 transform sm:rotate-1 transition-transform hover:rotate-0">
              <div className="flex items-center justify-between border-b border-slate-900/20 pb-1.5">
                <span className="text-[10px] font-black uppercase tracking-wider bg-black/10 px-2 py-0.5 rounded">
                  📌 STICKY NOTE #3: KITCHEN COUNTER / FRIDGE
                </span>
                <i className="fa-solid fa-kitchen-set text-xs"></i>
              </div>
              <h4 className="text-sm font-black tracking-tight">🥣 KITCHEN UBTAN & REST DAYS</h4>
              <ul className="text-xs font-bold space-y-1 list-disc list-inside">
                <li><strong>Mon, Wed, Sat (10 Mins):</strong> Besan + Haldi + Dahi</li>
                <li><strong>Tue, Thu, Fri, Sun:</strong> REST DAYS (Water & Aloe only)</li>
                <li>Dinner finished by 8:15 PM (2.5h gut rest before bed)</li>
                <li>Overnight Fast: 8:15 PM to 6:45 AM (Burns belly fat)</li>
              </ul>
            </div>

            {/* Sticky Note 4: Phone Charger Spot */}
            <div className="p-4 rounded-2xl bg-rose-300 text-slate-950 shadow-xl border border-rose-200 space-y-2 transform sm:-rotate-1 transition-transform hover:rotate-0">
              <div className="flex items-center justify-between border-b border-slate-900/20 pb-1.5">
                <span className="text-[10px] font-black uppercase tracking-wider bg-black/10 px-2 py-0.5 rounded">
                  📌 STICKY NOTE #4: DESK ACROSS ROOM (PHONE CHARGER)
                </span>
                <i className="fa-solid fa-battery-charging text-xs"></i>
              </div>
              <h4 className="text-sm font-black tracking-tight">10:00 PM DIGITAL SUNSET</h4>
              <ul className="text-xs font-bold space-y-1 list-disc list-inside">
                <li>9:45 PM: Phone PLUGGED IN HERE (Zero bed scroll!)</li>
                <li>Cold Patanjali Aloe Vera under eyes (60s tap)</li>
                <li>10:00 PM Sleep (7.5h) → Fresh 5:30 AM wake up!</li>
                <li>Weekend: Saturday MERN Sprint & Sunday Mock Test!</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* 6. EMERGENCY ANTI-URGE & DOPAMINE CIRCUIT BREAKER MODAL */}
      {showUrgeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
          <div className="glass-panel-elevated w-full max-w-lg rounded-3xl p-6 sm:p-7 border border-red-500/40 bg-slate-900/95 shadow-2xl space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2 text-rose-400 font-bold text-sm uppercase tracking-wider">
                <i className="fa-solid fa-triangle-exclamation text-base animate-bounce"></i>
                Emergency Dopamine Circuit-Breaker
              </div>
              <button
                type="button"
                onClick={() => setShowUrgeModal(false)}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-black text-white tracking-tight">
                Feeling Lazy, Bored, or Craving Porn / Instagram?
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Your brain is not in danger; it is simply experiencing a <strong>temporary dopamine dip</strong>. An urge lasts only <strong>7 to 10 minutes</strong>. Perform these 3 instant physical breakers:
              </p>
            </div>

            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-sky-950/40 border border-sky-500/30 flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                  1
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Splash Ice-Cold Water on Face</h4>
                  <p className="text-[11px] text-slate-300 mt-0.5">
                    Triggers the <em>Mammalian Dive Reflex</em>, immediately lowering heart rate and dissipating sexual or anxious arousal in 30 seconds.
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-amber-950/40 border border-amber-500/30 flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                  2
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Leave the Bedroom Immediately</h4>
                  <p className="text-[11px] text-slate-300 mt-0.5">
                    Step into the living room, balcony, or porch. Do 15 pushups or drink a cold glass of water. Urges cannot survive in open public spaces.
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                  3
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Put on Upbeat Songs or Raj Shamani Podcast</h4>
                  <p className="text-[11px] text-slate-300 mt-0.5">
                    Put on earphones. Listen to an uplifting Kishore Kumar song or high-energy podcast for 5 minutes. Your dopamine will instantly rebalance!
                  </p>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowUrgeModal(false)}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs transition-all shadow-lg shadow-emerald-600/30"
            >
              I Did It! Urge Neutralized → Back to Life
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
