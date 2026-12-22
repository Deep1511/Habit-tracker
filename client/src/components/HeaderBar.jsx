import { useState, useEffect } from "react";

export default function HeaderBar({
  activeTab,
  setActiveTab,
  onOpenReset,
  stats = { todayDone: 0, todayTotal: 0, notesTakenPercent: 0, doubtsCount: 0, streak: 0 },
  activeDateStr,
}) {
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      );
    };
    updateTime();
    const timer = setInterval(updateTime, 15000);
    return () => clearInterval(timer);
  }, []);

  const navTabs = [
    { id: "schedule", label: "Daily Timetable", icon: "fa-calendar-day" },
    { id: "subjects", label: "Subject Vault", icon: "fa-book-bookmark", badge: stats.doubtsCount > 0 ? stats.doubtsCount : null, badgeColor: "bg-rose-500/20 text-rose-200 border border-rose-400/30" },
    { id: "mern", label: "MERN Foundation", icon: "fa-code" },
    { id: "routine", label: "Routine & Book", icon: "fa-leaf" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#141b1f]/90 backdrop-blur-xl border-b border-slate-400/10 px-4 lg:px-8 py-3.5 transition-all">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3">
        {/* Brand & Quiet Clock */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-400/25 flex items-center justify-center text-emerald-300">
            <i className="fa-solid fa-seedling text-base"></i>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base sm:text-lg font-semibold tracking-tight text-[#e5eae8]">
                NEXUS <span className="text-emerald-300/90 font-normal">Calm Space</span>
              </h1>
              <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-400/20 text-emerald-300/90">
                1% Daily
              </span>
            </div>
            <div className="text-xs text-[#93a3a8] flex items-center gap-2 mt-0.5">
              <span className="font-mono text-[#cbd5d3]">{currentTime || "08:00 PM"}</span>
              <span>•</span>
              <span>SSC CGL Batch + MERN Foundation + Atomic Habits</span>
            </div>
          </div>
        </div>

        {/* Calm Quick Metric Pills */}
        <div className="flex items-center flex-wrap gap-2 text-xs">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#1a2228] border border-slate-400/10 text-[#cbd5d3]">
            <i className="fa-solid fa-circle-check text-emerald-400/80"></i>
            <span>Today:</span>
            <span className="font-semibold text-[#e5eae8] font-mono">
              {stats.todayDone}/{stats.todayTotal || 0}
            </span>
          </div>

          <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#1a2228] border border-slate-400/10 text-[#cbd5d3]">
            <i className="fa-solid fa-pen-nib text-teal-300/80"></i>
            <span>Notes:</span>
            <span className="font-semibold text-teal-200 font-mono">
              {stats.notesTakenPercent}%
            </span>
          </div>

          <div
            onClick={() => setActiveTab("subjects")}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border cursor-pointer transition-all ${
              stats.doubtsCount > 0
                ? "bg-rose-500/10 border-rose-400/25 text-rose-200 hover:bg-rose-500/15"
                : "bg-[#1a2228] border-slate-400/10 text-[#cbd5d3]"
            }`}
            title="Click to view all subject doubts"
          >
            <i className="fa-solid fa-circle-question text-rose-300/80"></i>
            <span>Doubts:</span>
            <span className="font-semibold font-mono">{stats.doubtsCount}</span>
          </div>

          <button
            onClick={onOpenReset}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1a2228] border border-slate-400/15 text-[#cbd5d3] hover:text-white hover:border-emerald-400/30 text-xs font-medium transition-all"
            title="Reset & initialize fresh batch timetable"
          >
            <i className="fa-solid fa-rotate-right text-[11px] text-emerald-300/80"></i>
            <span>Reset Batch</span>
          </button>
        </div>
      </div>

      {/* Navigation Tab Bar */}
      <div className="max-w-7xl mx-auto mt-3 pt-2.5 border-t border-slate-400/10 flex items-center justify-between gap-2 overflow-x-auto">
        <div className="flex items-center gap-1.5">
          {navTabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all whitespace-nowrap ${
                  isActive
                    ? "bg-emerald-500/20 text-emerald-200 border border-emerald-400/30"
                    : "text-[#93a3a8] hover:text-[#e5eae8] hover:bg-white/5 border border-transparent"
                }`}
              >
                <i className={`fa-solid ${tab.icon} text-xs`}></i>
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-semibold ${tab.badgeColor}`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="hidden sm:flex items-center gap-1.5 text-xs text-[#93a3a8] bg-[#1a2228] border border-slate-400/10 px-2.5 py-1 rounded-lg">
          <i className="fa-regular fa-calendar text-emerald-300/70"></i>
          <span>Date:</span>
          <span className="text-[#e5eae8] font-mono font-medium">{activeDateStr}</span>
        </div>
      </div>
    </header>
  );
}
