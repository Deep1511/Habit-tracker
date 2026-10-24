import { useState, useEffect } from "react";

export default function HeaderBar({
  activeTab,
  setActiveTab,
  onOpenReset,
  stats = { todayDone: 0, todayTotal: 0, notesTakenPercent: 0, doubtsCount: 0, streak: 0 },
  activeDateStr,
  onDateChange,
}) {
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true,
        })
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  const navTabs = [
    { id: "schedule", label: "Daily Timetable", icon: "fa-calendar-day" },
    { id: "routine", label: "Daily Routine & Skincare", icon: "fa-heart-pulse", badge: "Fat Loss & Skin", badgeColor: "bg-rose-500/20 text-rose-300 border border-rose-500/40" },
    { id: "subjects", label: "Subject Vault & Doubts", icon: "fa-book-bookmark", badge: stats.doubtsCount > 0 ? stats.doubtsCount : null, badgeColor: "bg-rose-500 text-white" },
    { id: "mern", label: "MERN Dev & Projects (40%)", icon: "fa-code", badge: "40%", badgeColor: "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40" },
    { id: "naukri", label: "Naukri Pro & Calls", icon: "fa-briefcase", badge: "Fix 0-Calls", badgeColor: "bg-emerald-500 text-slate-950 font-black animate-pulse" },
    { id: "rescheduled", label: "Rescheduled Classes", icon: "fa-clock-rotate-left" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#090d16]/90 backdrop-blur-xl border-b border-white/10 px-4 lg:px-8 py-3.5 shadow-xl transition-all">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Brand & Live Clock */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-cyan-500 to-emerald-400 flex items-center justify-center text-white shadow-lg shadow-indigo-500/25 ring-1 ring-white/20">
              <i className="fa-solid fa-graduation-cap text-lg"></i>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-1.5">
                  NEXUS <span className="bg-gradient-to-r from-indigo-400 to-cyan-300 bg-clip-text text-transparent">360</span>
                </h1>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300">
                  50:40:10 RATIO
                </span>
              </div>
              <div className="text-xs text-slate-400 flex items-center gap-2">
                <span className="flex items-center gap-1 text-emerald-400">
                  <span className="live-dot"></span> LIVE
                </span>
                <span>•</span>
                <span className="font-mono text-slate-300">{currentTime || "10:30 AM"}</span>
                <span>•</span>
                <span className="text-slate-300 font-medium">50% SSC CGL • 40% MERN Dev • 10% Logic</span>
              </div>
            </div>
          </div>
        </div>

        {/* Global Quick Metric Pills */}
        <div className="flex items-center flex-wrap gap-2 text-xs">
          {/* Today's completion */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800/80 border border-white/5 text-slate-300">
            <i className="fa-solid fa-circle-check text-emerald-400"></i>
            <span>Today:</span>
            <span className="font-semibold text-white font-mono">
              {stats.todayDone}/{stats.todayTotal || 0}
            </span>
          </div>

          {/* Notes Taken Rate */}
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800/80 border border-white/5 text-slate-300">
            <i className="fa-solid fa-pen-nib text-cyan-400"></i>
            <span>Notes:</span>
            <span className="font-semibold text-cyan-300 font-mono">
              {stats.notesTakenPercent}%
            </span>
          </div>

          {/* Doubts Alert */}
          <div
            onClick={() => setActiveTab("subjects")}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border cursor-pointer transition-all ${
              stats.doubtsCount > 0
                ? "bg-rose-500/15 border-rose-500/30 text-rose-300 hover:bg-rose-500/25"
                : "bg-slate-800/80 border-white/5 text-slate-300"
            }`}
            title="Click to view all subject doubts"
          >
            <i className="fa-solid fa-circle-question text-rose-400"></i>
            <span>Doubts:</span>
            <span className="font-semibold text-rose-300 font-mono">
              {stats.doubtsCount}
            </span>
          </div>

          {/* Wipe & Fresh Start from Today */}
          <button
            onClick={onOpenReset}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-red-500/20 to-orange-500/20 border border-red-500/30 text-red-300 hover:bg-red-500/30 text-xs font-medium transition-all shadow-sm"
            title="Clear past records and initialize fresh from today"
          >
            <i className="fa-solid fa-rotate-right text-xs"></i>
            <span>New From Today</span>
          </button>
        </div>
      </div>

      {/* Navigation Tab Bar */}
      <div className="max-w-7xl mx-auto mt-3 pt-2.5 border-t border-white/5 flex items-center justify-between gap-2 overflow-x-auto">
        <div className="flex items-center gap-1.5">
          {navTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
                }`}
              >
                <i className={`fa-solid ${tab.icon} text-xs`}></i>
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${tab.badgeColor}`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Active tracking date indicator */}
        <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-400 bg-slate-900/60 border border-white/5 px-2.5 py-1 rounded-lg">
          <i className="fa-regular fa-calendar text-slate-500"></i>
          <span>Active Date:</span>
          <span className="text-slate-200 font-mono font-medium">{activeDateStr}</span>
        </div>
      </div>
    </header>
  );
}
