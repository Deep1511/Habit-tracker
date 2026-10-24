import { useState, useEffect, useMemo } from "react";

export default function NaukriProManager({ showToast }) {
  const [copiedKey, setCopiedKey] = useState(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Date key for local storage persistence
  const todayDateStr = useMemo(() => {
    const d = new Date();
    return d.toISOString().split("T")[0];
  }, []);

  // Checklist state stored in localStorage
  const [checklist, setChecklist] = useState(() => {
    try {
      const saved = localStorage.getItem(`naukri_checklist_${todayDateStr}`);
      return saved
        ? JSON.parse(saved)
        : {
            freshnessUpdate: false,
            applyFreshJobs: false,
            reversePitchHR: false,
            verifySkillsNotice: false,
            addDeployedLinks: false,
          };
    } catch {
      return {
        freshnessUpdate: false,
        applyFreshJobs: false,
        reversePitchHR: false,
        verifySkillsNotice: false,
        addDeployedLinks: false,
      };
    }
  });

  // Daily Metrics Counters
  const [metrics, setMetrics] = useState(() => {
    try {
      const saved = localStorage.getItem(`naukri_metrics_${todayDateStr}`);
      return saved
        ? JSON.parse(saved)
        : {
            jobsApplied: 0,
            profileViews: 0,
            recruiterCalls: 0,
            studyMins: 0,
          };
    } catch {
      return {
        jobsApplied: 0,
        profileViews: 0,
        recruiterCalls: 0,
        studyMins: 0,
      };
    }
  });

  // Active Sub-tab in Manager
  const [activeTab, setActiveTab] = useState("diagnostic"); // 'diagnostic' | 'protocol' | 'assets' | 'resdex_hacks' | 'office_blueprint'

  // Update clock every 10 seconds
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 10000);
    return () => clearInterval(timer);
  }, []);

  // Save checklist changes
  const toggleChecklistItem = (key) => {
    setChecklist((prev) => {
      const updated = { ...prev, [key]: !prev[key] };
      localStorage.setItem(`naukri_checklist_${todayDateStr}`, JSON.stringify(updated));
      return updated;
    });
    if (!checklist[key] && showToast) {
      showToast("🎯 Step checked off for today!", "success");
    }
  };

  // Update metrics
  const updateMetric = (key, delta) => {
    setMetrics((prev) => {
      const updated = { ...prev, [key]: Math.max(0, (prev[key] || 0) + delta) };
      localStorage.setItem(`naukri_metrics_${todayDateStr}`, JSON.stringify(updated));
      return updated;
    });
  };

  // Copy helper
  const handleCopy = (text, key, label) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    if (showToast) showToast(`📋 Copied ${label} to clipboard!`, "success");
    setTimeout(() => setCopiedKey(null), 2500);
  };

  // Calculate current golden window status
  const currentWindowStatus = useMemo(() => {
    const hours = currentTime.getHours();
    const minutes = currentTime.getMinutes();
    const totalMins = hours * 60 + minutes;

    // Morning Window: 09:15 AM (555) to 10:45 AM (645)
    if (totalMins >= 555 && totalMins <= 645) {
      return {
        type: "active-morning",
        title: "🔥 MORNING PEAK WINDOW IS ACTIVE NOW (09:15 AM – 10:45 AM)",
        desc: "Corporate HRs and Talent Acquisition leads are currently logging in and running Resdex candidate searches. Update a single character in your Naukri profile right now to appear on Page 1!",
        badge: "100% Recruiter Activity",
        theme: "emerald",
      };
    }

    // Afternoon Window: 02:30 PM (870) to 03:45 PM (945)
    if (totalMins >= 870 && totalMins <= 945) {
      return {
        type: "active-afternoon",
        title: "⚡ AFTERNOON 2ND WAVE ACTIVE (02:30 PM – 03:45 PM)",
        desc: "Recruiters are shortlisting candidates for tomorrow's interview schedules. Apply to fresh postings made today!",
        badge: "High Recruiter Activity",
        theme: "indigo",
      };
    }

    // Upcoming morning
    if (totalMins < 555) {
      const diff = 555 - totalMins;
      const h = Math.floor(diff / 60);
      const m = diff % 60;
      return {
        type: "upcoming",
        title: `⏳ Next Golden Window: Today at 09:15 AM (in ${h > 0 ? `${h}h ` : ""}${m}m)`,
        desc: "Get ready to trigger your profile timestamp freshness and apply to freshly posted MERN / Full-Stack openings.",
        badge: "Pre-Sourcing Window",
        theme: "amber",
      };
    }

    // Between morning and afternoon
    if (totalMins > 645 && totalMins < 870) {
      const diff = 870 - totalMins;
      const h = Math.floor(diff / 60);
      const m = diff % 60;
      return {
        type: "upcoming",
        title: `⏳ Next Afternoon Wave: 02:30 PM (in ${h > 0 ? `${h}h ` : ""}${m}m)`,
        desc: "Use this quiet block for SSC CGL revision or reviewing your portfolio project architectures.",
        badge: "Focus Block",
        theme: "slate",
      };
    }

    // Post afternoon
    return {
      type: "closed",
      title: "🌙 Recruiter Sourcing Closed for Today",
      desc: "Do NOT edit your profile timestamp late at night (it gets pushed down by 9:00 AM tomorrow). Prime window unlocks at 09:15 AM.",
      badge: "Sourcing Closed",
      theme: "slate",
    };
  }, [currentTime]);

  // Copyable ATS assets tailored for MERN Developer
  const ASSETS = {
    headline:
      "MERN Stack Developer | React.js, Node.js, Express.js, MongoDB, TypeScript | Next.js, Redux Toolkit, RESTful APIs, JWT Auth | Serving Notice / 15–30 Days Negotiable",
    summary: `• Full-Stack MERN Developer specializing in building high-performance, production web applications using React.js, Node.js, Express, and MongoDB.
• Hands-on experience developing production-grade applications with REST APIs, JWT authentication with HttpOnly cookies, and scalable Redux Toolkit state.
• Designed and deployed scalable database schemas with MongoDB aggregations ($lookup, $group) and Redis caching layers for high throughput.
• Strong foundation in JavaScript (ES6+), clean MVC architecture, unit testing, and Git version control.
• Notice Period: 15–30 Days (Immediate joiner / negotiable).`,
    keywords:
      "React.js, ReactJS, Node.js, NodeJS, Express.js, MongoDB, TypeScript, JavaScript, Redux Toolkit, Next.js, RESTful APIs, MERN Stack, Microservices, Tailwind CSS, Docker, Git, GitHub, Postman, AWS, JWT, WebSockets, Socket.io, Redis, Data Structures, Algorithms, Unit Testing, Jest, HTML5, CSS3, Full Stack",
    inmailScript: `Hi [Recruiter Name],

I noticed your team is actively sourcing for Full Stack / MERN Developers at [Company Name].

I specialize in building scalable web architectures using React.js, Node.js, Express, and MongoDB, with live deployed full-stack projects on my portfolio. I am actively interviewing and have a short notice period (15–30 days / negotiable).

Here is my portfolio & resume. Would love to connect and explore how I can add immediate value to your engineering team!

Live Portfolio: [Your Portfolio Link]
GitHub: [Your GitHub Link]

Best regards,
[Your Name]`,
  };

  const checklistTotal = Object.keys(checklist).length;
  const checklistDone = Object.values(checklist).filter(Boolean).length;
  const checklistPct = Math.round((checklistDone / checklistTotal) * 100);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* ════════════════════════════════════════════════════════════════
          EXECUTIVE HERO HEADER
      ════════════════════════════════════════════════════════════════ */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white border border-indigo-500/30 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="px-3 py-1 rounded-full bg-amber-400 text-slate-950 text-xs font-black tracking-wider uppercase flex items-center gap-1.5 shadow-sm">
                <i className="fa-solid fa-crown text-amber-900"></i>
                <span>Naukri Pro Recruiter Engine</span>
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold">
                Resdex Algorithm Optimized
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-bold">
                Solve 0-Calls Problem
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight">
              Naukri Pro Command Center & Recruiter Influx
            </h1>

            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              Having Naukri Pro is not enough if the <strong>Resdex search algorithm</strong> is burying your profile on Page 25. By fixing your notice period filter, daily 9:15 AM timestamp freshness, and deployed project links, your profile moves to <strong>Page 1 of recruiter searches</strong>.
            </p>
          </div>

          {/* Quick Metrics Badge */}
          <div className="bg-black/50 border border-white/10 rounded-2xl p-5 flex flex-col gap-3 min-w-[240px]">
            <div className="flex items-center justify-between text-xs font-bold text-slate-300">
              <span>Today's Recruiter Protocol</span>
              <span className="text-emerald-400 font-black">{checklistPct}%</span>
            </div>
            <div className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden border border-white/10">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-indigo-500 rounded-full transition-all duration-500"
                style={{ width: `${checklistPct}%` }}
              ></div>
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-400 font-semibold">
              <span>{checklistDone} of {checklistTotal} steps done</span>
              <span className="text-emerald-400">Target: 5+ Calls/Week</span>
            </div>
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════════════════════════════
          LIVE RECRUITER SOURCING RADAR (TIMING BANNER)
      ════════════════════════════════════════════════════════════════ */}
      <div
        className={`rounded-2xl p-5 border transition-all ${
          currentWindowStatus.theme === "emerald"
            ? "bg-emerald-950/40 border-emerald-500/50 text-emerald-100 shadow-lg shadow-emerald-950/20"
            : currentWindowStatus.theme === "indigo"
            ? "bg-indigo-950/40 border-indigo-500/50 text-indigo-100 shadow-lg shadow-indigo-950/20"
            : currentWindowStatus.theme === "amber"
            ? "bg-amber-950/30 border-amber-500/40 text-amber-100"
            : "bg-slate-900 border-white/10 text-slate-200"
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping"></span>
              <span className="text-xs font-black uppercase tracking-wider text-amber-300">
                {currentWindowStatus.badge}
              </span>
            </div>
            <h3 className="text-base sm:text-lg font-black text-white">
              {currentWindowStatus.title}
            </h3>
            <p className="text-xs text-slate-300 max-w-3xl leading-relaxed">
              {currentWindowStatus.desc}
            </p>
          </div>

          <a
            href="https://www.naukri.com/mnjuser/profile"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-slate-950 font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all whitespace-nowrap cursor-pointer flex-shrink-0"
          >
            <i className="fa-solid fa-arrow-up-right-from-square"></i>
            <span>Open Naukri Profile</span>
          </a>
        </div>
      </div>

      {/* ════════════════════════════════════════════════════════════════
          TAB NAVIGATION FOR NAUKRI PRO HUB
      ════════════════════════════════════════════════════════════════ */}
      <div className="bg-slate-900/80 rounded-2xl border border-white/10 p-2 flex items-center gap-2 overflow-x-auto shadow-md">
        <button
          onClick={() => setActiveTab("diagnostic")}
          className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "diagnostic"
              ? "bg-rose-600 text-white shadow-md shadow-rose-600/30"
              : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
          }`}
        >
          <i className="fa-solid fa-triangle-exclamation text-rose-300"></i>
          <span>1. Why 0 Calls? Diagnostic & Fix</span>
        </button>

        <button
          onClick={() => setActiveTab("protocol")}
          className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "protocol"
              ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
              : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
          }`}
        >
          <i className="fa-solid fa-list-check text-indigo-300"></i>
          <span>2. Daily Action Protocol</span>
        </button>

        <button
          onClick={() => setActiveTab("assets")}
          className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "assets"
              ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
              : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
          }`}
        >
          <i className="fa-solid fa-copy text-amber-300"></i>
          <span>3. One-Click Copy ATS Assets</span>
        </button>

        <button
          onClick={() => setActiveTab("resdex_hacks")}
          className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "resdex_hacks"
              ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
              : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
          }`}
        >
          <i className="fa-solid fa-brain text-purple-300"></i>
          <span>4. Resdex Algorithm Rules</span>
        </button>

        <button
          onClick={() => setActiveTab("office_blueprint")}
          className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
            activeTab === "office_blueprint"
              ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/30"
              : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
          }`}
        >
          <i className="fa-solid fa-business-time text-emerald-300"></i>
          <span>5. Office 2-Hour Sourcing Plan</span>
        </button>
      </div>

      {/* ════════════════════════════════════════════════════════════════
          TAB 1: WHY 0-CALLS DIAGNOSTIC (CORE PAIN POINT SOLVER)
      ════════════════════════════════════════════════════════════════ */}
      {activeTab === "diagnostic" && (
        <div className="space-y-6">
          <div className="p-6 rounded-3xl bg-slate-900/90 border border-rose-500/30 shadow-xl space-y-4">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <div className="w-10 h-10 rounded-xl bg-rose-500/20 border border-rose-500/40 flex items-center justify-center text-rose-400 text-lg">
                <i className="fa-solid fa-magnifying-glass-chart"></i>
              </div>
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <span>The Real Reason You Have Naukri Pro But Zero Calls/Emails</span>
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Buying Naukri Pro only gives you visibility features—it does NOT automatically push you above candidates who follow Resdex ranking rules.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {/* TRAP 1: Resdex Timestamp */}
              <div className="p-4 rounded-2xl bg-slate-950/60 border border-white/10 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-rose-400 flex items-center gap-1.5">
                    <i className="fa-solid fa-circle-xmark"></i> Trap #1: Stale Timestamp
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-rose-500/10 text-rose-300 border border-rose-500/20 font-mono">
                    High Impact
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Recruiters search candidates using <strong>Naukri Resdex</strong>. By default, results are sorted by <em>"Freshness / Profile Modified Date"</em>. If you updated your profile 3 days ago, you are on <strong>Page 18</strong>. Over 95% of recruiters never click past Page 2.
                </p>
                <div className="text-[11px] text-emerald-400 font-semibold bg-emerald-500/10 p-2 rounded-lg border border-emerald-500/20">
                  ✓ Fix: Edit 1 word in your Resume Headline every weekday morning at <strong>09:15 AM - 10:15 AM</strong>. This instantly jumps your profile to Page 1!
                </div>
              </div>

              {/* TRAP 2: Notice Period Filter */}
              <div className="p-4 rounded-2xl bg-slate-950/60 border border-white/10 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-rose-400 flex items-center gap-1.5">
                    <i className="fa-solid fa-circle-xmark"></i> Trap #2: Notice Period &gt; 30 Days
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-rose-500/10 text-rose-300 border border-rose-500/20 font-mono">
                    Filtered Out 85%
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  When HRs search on Naukri, they check the checkbox <strong>"Notice Period: 15 Days or Less"</strong>. If your profile says "60 Days", "90 Days", or "Fresher - Not Specified", the search algorithm completely hides your profile!
                </p>
                <div className="text-[11px] text-emerald-400 font-semibold bg-emerald-500/10 p-2 rounded-lg border border-emerald-500/20">
                  ✓ Fix: In your Naukri profile, select <strong>"15–30 Days"</strong> or <strong>"Currently Serving Notice Period"</strong>.
                </div>
              </div>

              {/* TRAP 3: No Clickable Live URLs */}
              <div className="p-4 rounded-2xl bg-slate-950/60 border border-white/10 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-rose-400 flex items-center gap-1.5">
                    <i className="fa-solid fa-circle-xmark"></i> Trap #3: Plain Text Resumes Without Live Links
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-rose-500/10 text-rose-300 border border-rose-500/20 font-mono">
                    6-Sec Scan
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Every applicant writes "MERN Developer" and "DSA LeetCode". Recruiters see 500 identical resumes. Resumes with <strong>clickable live demo links</strong> (Vercel, Render) and GitHub repositories get instant shortlists because they prove you can actually code.
                </p>
                <div className="text-[11px] text-emerald-400 font-semibold bg-emerald-500/10 p-2 rounded-lg border border-emerald-500/20">
                  ✓ Fix: Put 2 live deployed app links right under your project titles (e.g. <code>Live: https://your-app.vercel.app</code>).
                </div>
              </div>

              {/* TRAP 4: Applying to Stale 15+ Day Jobs */}
              <div className="p-4 rounded-2xl bg-slate-950/60 border border-white/10 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-rose-400 flex items-center gap-1.5">
                    <i className="fa-solid fa-circle-xmark"></i> Trap #4: Applying to 2-4 Week Old Postings
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-rose-500/10 text-rose-300 border border-rose-500/20 font-mono">
                    Zero Views
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Naukri jobs get 800+ applicants in 48 hours. Recruiters only open resumes from the <strong>first 25-50 applicants</strong>. Applying to jobs posted 10 or 20 days ago is like throwing your resume into a black hole.
                </p>
                <div className="text-[11px] text-emerald-400 font-semibold bg-emerald-500/10 p-2 rounded-lg border border-emerald-500/20">
                  ✓ Fix: Set your Naukri job search filter to <strong>"Freshness: Last 1 Day"</strong>. Apply only to fresh jobs posted within 24 hours.
                </div>
              </div>
            </div>

            {/* Instant Action CTA Bar */}
            <div className="mt-4 pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-xs text-slate-300">
                Ready to fix your profile? Copy the ATS headline & skills below:
              </span>
              <button
                type="button"
                onClick={() => setActiveTab("assets")}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-2 shadow-md transition-all cursor-pointer whitespace-nowrap"
              >
                <span>Go to Copy Assets</span>
                <i className="fa-solid fa-arrow-right text-xs"></i>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════════════════════════════
          TAB 2: DAILY ACTION PROTOCOL & METRICS COUNTERS
      ════════════════════════════════════════════════════════════════ */}
      {activeTab === "protocol" && (
        <div className="space-y-6">
          {/* Counters Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {/* Jobs Applied */}
            <div className="bg-slate-900/80 rounded-2xl border border-white/10 p-4 shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs font-bold text-slate-400">
                <span>Jobs Applied Today</span>
                <i className="fa-solid fa-paper-plane text-indigo-400"></i>
              </div>
              <div className="my-2 flex items-baseline gap-2">
                <span className="text-2xl sm:text-3xl font-black text-white font-mono">
                  {metrics.jobsApplied}
                </span>
                <span className="text-xs text-slate-400 font-bold">/ 10 target</span>
              </div>
              <div className="flex items-center gap-2 pt-1 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => updateMetric("jobsApplied", -1)}
                  className="w-7 h-7 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex items-center justify-center cursor-pointer transition-colors"
                >
                  -
                </button>
                <button
                  type="button"
                  onClick={() => updateMetric("jobsApplied", 1)}
                  className="flex-1 py-1 rounded-lg bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300 border border-indigo-500/30 font-bold text-xs flex items-center justify-center gap-1 cursor-pointer transition-colors"
                >
                  <i className="fa-solid fa-plus text-[10px]"></i>
                  <span>Log Applied</span>
                </button>
              </div>
            </div>

            {/* Profile Views */}
            <div className="bg-slate-900/80 rounded-2xl border border-white/10 p-4 shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs font-bold text-slate-400">
                <span>Recruiter Views Today</span>
                <i className="fa-solid fa-eye text-emerald-400"></i>
              </div>
              <div className="my-2 flex items-baseline gap-2">
                <span className="text-2xl sm:text-3xl font-black text-white font-mono">
                  {metrics.profileViews}
                </span>
                <span className="text-xs text-slate-400 font-bold">views</span>
              </div>
              <div className="flex items-center gap-2 pt-1 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => updateMetric("profileViews", -1)}
                  className="w-7 h-7 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex items-center justify-center cursor-pointer transition-colors"
                >
                  -
                </button>
                <button
                  type="button"
                  onClick={() => updateMetric("profileViews", 1)}
                  className="flex-1 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/30 font-bold text-xs flex items-center justify-center gap-1 cursor-pointer transition-colors"
                >
                  <i className="fa-solid fa-plus text-[10px]"></i>
                  <span>Log View</span>
                </button>
              </div>
            </div>

            {/* Recruiter Calls / InMails */}
            <div className="bg-slate-900/80 rounded-2xl border border-white/10 p-4 shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs font-bold text-slate-400">
                <span>Recruiter Calls & InMails</span>
                <i className="fa-solid fa-phone-volume text-amber-400"></i>
              </div>
              <div className="my-2 flex items-baseline gap-2">
                <span className="text-2xl sm:text-3xl font-black text-white font-mono">
                  {metrics.recruiterCalls}
                </span>
                <span className="text-xs text-amber-400 font-bold">leads</span>
              </div>
              <div className="flex items-center gap-2 pt-1 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => updateMetric("recruiterCalls", -1)}
                  className="w-7 h-7 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex items-center justify-center cursor-pointer transition-colors"
                >
                  -
                </button>
                <button
                  type="button"
                  onClick={() => updateMetric("recruiterCalls", 1)}
                  className="flex-1 py-1 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 font-bold text-xs flex items-center justify-center gap-1 cursor-pointer transition-colors"
                >
                  <i className="fa-solid fa-plus text-[10px]"></i>
                  <span>Log Call</span>
                </button>
              </div>
            </div>

            {/* Study Minutes */}
            <div className="bg-slate-900/80 rounded-2xl border border-white/10 p-4 shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between text-xs font-bold text-slate-400">
                <span>Tech Study Minutes</span>
                <i className="fa-solid fa-code text-cyan-400"></i>
              </div>
              <div className="my-2 flex items-baseline gap-2">
                <span className="text-2xl sm:text-3xl font-black text-white font-mono">
                  {metrics.studyMins}m
                </span>
                <span className="text-xs text-slate-400 font-bold">/ 120m</span>
              </div>
              <div className="flex items-center gap-2 pt-1 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => updateMetric("studyMins", -15)}
                  className="w-7 h-7 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex items-center justify-center cursor-pointer transition-colors"
                >
                  -
                </button>
                <button
                  type="button"
                  onClick={() => updateMetric("studyMins", 30)}
                  className="flex-1 py-1 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/30 font-bold text-xs flex items-center justify-center gap-1 cursor-pointer transition-colors"
                >
                  <i className="fa-solid fa-plus text-[10px]"></i>
                  <span>+30 Mins</span>
                </button>
              </div>
            </div>
          </div>

          {/* 5-Step Daily Checklist */}
          <div className="bg-slate-900/80 rounded-3xl border border-white/10 p-6 sm:p-7 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                  <i className="fa-solid fa-circle-check text-emerald-400"></i>
                  <span>Naukri Pro Daily Protocol Checklist (Run Mon–Fri)</span>
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Execute these 5 steps every single day to keep your profile on Page 1 of recruiter searches.
                </p>
              </div>
              <div className="text-xs font-mono font-bold text-slate-400">
                {todayDateStr}
              </div>
            </div>

            <div className="space-y-3 pt-2">
              {/* STEP 1 */}
              <div
                onClick={() => toggleChecklistItem("freshnessUpdate")}
                className={`p-4 rounded-2xl border transition-all cursor-pointer select-none flex items-start gap-4 ${
                  checklist.freshnessUpdate
                    ? "bg-emerald-950/40 border-emerald-500/50 text-emerald-100"
                    : "bg-slate-950/60 border-white/10 hover:border-indigo-400 text-slate-200"
                }`}
              >
                <div className="pt-0.5">
                  <i
                    className={`fa-solid text-xl ${
                      checklist.freshnessUpdate
                        ? "fa-circle-check text-emerald-400"
                        : "fa-circle text-slate-600"
                    }`}
                  ></i>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold text-indigo-300 bg-indigo-500/20 px-2 py-0.5 rounded-md border border-indigo-500/30">
                      Step 1 • 09:15 AM – 10:15 AM
                    </span>
                    <span className="text-xs font-bold text-white">
                      Trigger Resdex Timestamp Freshness (Page 1 Rank)
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Log in to Naukri. Click "Edit" on your Resume Headline (or re-upload your resume PDF) and click Save.
                    This updates your "Profile Modified" timestamp to the current minute, ensuring your profile appears on Page 1 when recruiters run morning searches.
                  </p>
                </div>
              </div>

              {/* STEP 2 */}
              <div
                onClick={() => toggleChecklistItem("applyFreshJobs")}
                className={`p-4 rounded-2xl border transition-all cursor-pointer select-none flex items-start gap-4 ${
                  checklist.applyFreshJobs
                    ? "bg-emerald-950/40 border-emerald-500/50 text-emerald-100"
                    : "bg-slate-950/60 border-white/10 hover:border-indigo-400 text-slate-200"
                }`}
              >
                <div className="pt-0.5">
                  <i
                    className={`fa-solid text-xl ${
                      checklist.applyFreshJobs
                        ? "fa-circle-check text-emerald-400"
                        : "fa-circle text-slate-600"
                    }`}
                  ></i>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold text-amber-300 bg-amber-500/20 px-2 py-0.5 rounded-md border border-amber-500/30">
                      Step 2 • 09:45 AM – 10:30 AM
                    </span>
                    <span className="text-xs font-bold text-white">
                      Apply to 5–10 Fresh Jobs Posted in the Last 24 Hours
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Search <code>MERN Developer</code> / <code>React Developer</code> $\rightarrow$ Filter by <strong>"Freshness: Last 1 Day"</strong>.
                    Recruiter statistics show that <strong>80% of downloaded resumes are among the first 25 applicants</strong>. Never waste time applying to 30-day-old job postings.
                  </p>
                </div>
              </div>

              {/* STEP 3 */}
              <div
                onClick={() => toggleChecklistItem("reversePitchHR")}
                className={`p-4 rounded-2xl border transition-all cursor-pointer select-none flex items-start gap-4 ${
                  checklist.reversePitchHR
                    ? "bg-emerald-950/40 border-emerald-500/50 text-emerald-100"
                    : "bg-slate-950/60 border-white/10 hover:border-indigo-400 text-slate-200"
                }`}
              >
                <div className="pt-0.5">
                  <i
                    className={`fa-solid text-xl ${
                      checklist.reversePitchHR
                        ? "fa-circle-check text-emerald-400"
                        : "fa-circle text-slate-600"
                    }`}
                  ></i>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold text-purple-300 bg-purple-500/20 px-2 py-0.5 rounded-md border border-purple-500/30">
                      Step 3 • 10:30 AM – 10:45 AM
                    </span>
                    <span className="text-xs font-bold text-white">
                      Review "Recruiter Actions" & Reverse-Pitch on LinkedIn
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Check your Naukri Pro "Recruiter Actions" tab to see which companies viewed your CV. Immediately copy the recruiter/company name, find them on LinkedIn, and send the personalized connection pitch message (from Tab 3).
                  </p>
                </div>
              </div>

              {/* STEP 4 */}
              <div
                onClick={() => toggleChecklistItem("verifySkillsNotice")}
                className={`p-4 rounded-2xl border transition-all cursor-pointer select-none flex items-start gap-4 ${
                  checklist.verifySkillsNotice
                    ? "bg-emerald-950/40 border-emerald-500/50 text-emerald-100"
                    : "bg-slate-950/60 border-white/10 hover:border-indigo-400 text-slate-200"
                }`}
              >
                <div className="pt-0.5">
                  <i
                    className={`fa-solid text-xl ${
                      checklist.verifySkillsNotice
                        ? "fa-circle-check text-emerald-400"
                        : "fa-circle text-slate-600"
                    }`}
                  ></i>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold text-rose-300 bg-rose-500/20 px-2 py-0.5 rounded-md border border-rose-500/30">
                      Step 4 • Profile Audit
                    </span>
                    <span className="text-xs font-bold text-white">
                      Lock in Notice Period $\le$ 30 Days & Fill All 30 Key Skills
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Ensure your notice period is marked as <strong>"15–30 Days"</strong> or <strong>"Currently Serving Notice"</strong>. If your profile shows 60 or 90 days, 85% of recruiters filter you out before opening your profile.
                  </p>
                </div>
              </div>

              {/* STEP 5 */}
              <div
                onClick={() => toggleChecklistItem("addDeployedLinks")}
                className={`p-4 rounded-2xl border transition-all cursor-pointer select-none flex items-start gap-4 ${
                  checklist.addDeployedLinks
                    ? "bg-emerald-950/40 border-emerald-500/50 text-emerald-100"
                    : "bg-slate-950/60 border-white/10 hover:border-indigo-400 text-slate-200"
                }`}
              >
                <div className="pt-0.5">
                  <i
                    className={`fa-solid text-xl ${
                      checklist.addDeployedLinks
                        ? "fa-circle-check text-emerald-400"
                        : "fa-circle text-slate-600"
                    }`}
                  ></i>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold text-teal-300 bg-teal-500/20 px-2 py-0.5 rounded-md border border-teal-500/30">
                      Step 5 • Portfolio Verification
                    </span>
                    <span className="text-xs font-bold text-white">
                      Embed Live Deployed URLs in Resume PDF & Profile Summary
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    Verify that your resume PDF contains clickable hyperlinks to your live projects on Vercel/Render and your GitHub repository. Recruiters spend only 6 seconds scanning before shortlisting.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════════════════════════════
          TAB 3: ONE-CLICK COPY ASSETS
      ════════════════════════════════════════════════════════════════ */}
      {activeTab === "assets" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* ASSET 1: RESUME HEADLINE */}
          <div className="bg-slate-900/80 rounded-3xl border border-white/10 p-6 shadow-xl flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-300 bg-indigo-500/20 px-2.5 py-1 rounded-lg border border-indigo-500/30">
                  Resdex Field #1 • Highest Search Weight
                </span>
                <span className="text-xs font-mono text-slate-400">
                  {ASSETS.headline.length} / 250 chars
                </span>
              </div>
              <h3 className="text-base font-bold text-white">
                Optimized Resume Headline
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                This appears immediately beneath your name in recruiter search listings.
              </p>
              <div className="mt-3 p-3.5 bg-slate-950 text-emerald-300 rounded-xl font-mono text-xs leading-relaxed border border-white/10">
                {ASSETS.headline}
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleCopy(ASSETS.headline, "headline", "Resume Headline")}
              className={`w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm ${
                copiedKey === "headline"
                  ? "bg-emerald-600 text-white"
                  : "bg-indigo-600 hover:bg-indigo-500 text-white"
              }`}
            >
              <i
                className={`fa-solid ${
                  copiedKey === "headline" ? "fa-circle-check" : "fa-copy"
                }`}
              ></i>
              <span>{copiedKey === "headline" ? "Copied Headline!" : "Copy Resume Headline"}</span>
            </button>
          </div>

          {/* ASSET 2: 30 CRITICAL KEY SKILLS */}
          <div className="bg-slate-900/80 rounded-3xl border border-white/10 p-6 shadow-xl flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-purple-300 bg-purple-500/20 px-2.5 py-1 rounded-lg border border-purple-500/30">
                  Resdex Field #2 • Exact Keyword Matches
                </span>
                <span className="text-xs font-mono text-slate-400">
                  30 High-Ranking Terms
                </span>
              </div>
              <h3 className="text-base font-bold text-white">
                30 High-Yield Key Skills
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Paste all 30 skills into your Naukri Key Skills box to match Boolean recruiter searches.
              </p>
              <div className="mt-3 p-3.5 bg-slate-950 text-indigo-300 rounded-xl font-mono text-xs leading-relaxed max-h-36 overflow-y-auto border border-white/10">
                {ASSETS.keywords}
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleCopy(ASSETS.keywords, "keywords", "30 Key Skills")}
              className={`w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm ${
                copiedKey === "keywords"
                  ? "bg-emerald-600 text-white"
                  : "bg-purple-600 hover:bg-purple-500 text-white"
              }`}
            >
              <i
                className={`fa-solid ${
                  copiedKey === "keywords" ? "fa-circle-check" : "fa-copy"
                }`}
              ></i>
              <span>{copiedKey === "keywords" ? "Copied 30 Skills!" : "Copy 30 Key Skills"}</span>
            </button>
          </div>

          {/* ASSET 3: PROFILE SUMMARY */}
          <div className="bg-slate-900/80 rounded-3xl border border-white/10 p-6 shadow-xl flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-teal-300 bg-teal-500/20 px-2.5 py-1 rounded-lg border border-teal-500/30">
                  ATS Profile Summary
                </span>
                <span className="text-xs font-mono text-slate-400">
                  5 Clean Bullets
                </span>
              </div>
              <h3 className="text-base font-bold text-white">
                Bulleted Profile Summary
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Displays in the candidate preview card. Focuses on tech stack, live work, and short notice.
              </p>
              <div className="mt-3 p-3.5 bg-slate-950 text-slate-200 rounded-xl font-mono text-xs leading-relaxed max-h-40 overflow-y-auto border border-white/10 whitespace-pre-line">
                {ASSETS.summary}
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleCopy(ASSETS.summary, "summary", "Profile Summary")}
              className={`w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm ${
                copiedKey === "summary"
                  ? "bg-emerald-600 text-white"
                  : "bg-teal-600 hover:bg-teal-500 text-white"
              }`}
            >
              <i
                className={`fa-solid ${
                  copiedKey === "summary" ? "fa-circle-check" : "fa-copy"
                }`}
              ></i>
              <span>{copiedKey === "summary" ? "Copied Summary!" : "Copy Profile Summary"}</span>
            </button>
          </div>

          {/* ASSET 4: RECRUITER INMAIL / LINKEDIN DM SCRIPT */}
          <div className="bg-slate-900/80 rounded-3xl border border-white/10 p-6 shadow-xl flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-300 bg-amber-500/20 px-2.5 py-1 rounded-lg border border-amber-500/30">
                  Reverse-Pitch DM
                </span>
                <span className="text-xs font-mono text-amber-400">
                  High Reply Rate
                </span>
              </div>
              <h3 className="text-base font-bold text-white">
                Direct Recruiter InMail & LinkedIn DM
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Send to HRs who view your profile or post hiring updates.
              </p>
              <div className="mt-3 p-3.5 bg-slate-950 text-amber-200 rounded-xl font-mono text-xs leading-relaxed max-h-40 overflow-y-auto border border-white/10 whitespace-pre-line">
                {ASSETS.inmailScript}
              </div>
            </div>

            <button
              type="button"
              onClick={() => handleCopy(ASSETS.inmailScript, "inmail", "DM Script")}
              className={`w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm ${
                copiedKey === "inmail"
                  ? "bg-emerald-600 text-white"
                  : "bg-amber-600 hover:bg-amber-500 text-white"
              }`}
            >
              <i
                className={`fa-solid ${
                  copiedKey === "inmail" ? "fa-circle-check" : "fa-copy"
                }`}
              ></i>
              <span>{copiedKey === "inmail" ? "Copied DM Script!" : "Copy DM Script"}</span>
            </button>
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════════════════════════════
          TAB 4: RESDEX ALGORITHM HACKS & GOLDEN RULES
      ════════════════════════════════════════════════════════════════ */}
      {activeTab === "resdex_hacks" && (
        <div className="bg-slate-900/80 rounded-3xl border border-white/10 p-6 sm:p-8 shadow-xl space-y-6">
          <div className="border-b border-white/10 pb-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <i className="fa-solid fa-brain text-purple-400"></i>
              <span>The Science of Naukri Resdex (Why Candidates Fail vs Win)</span>
            </h2>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              Resdex is a database search engine. Treat your profile like an SEO page:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* DO's */}
            <div className="p-5 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 space-y-3">
              <div className="text-sm font-bold text-emerald-300 flex items-center gap-2">
                <i className="fa-solid fa-circle-check text-emerald-400"></i>
                <span>WHAT TO ALWAYS DO (Recruiter Boosters):</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span><strong>Update at 09:15 AM - 10:15 AM:</strong> Recruiter queries peak between 9:45 AM and 11:30 AM. Fresh profiles get first-page rank.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span><strong>Set Notice Period $\le$ 30 Days:</strong> 85% of corporate recruiters filter out 60-90 day notices immediately.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span><strong>Use Synonym Pairs:</strong> Include both <code>React.js</code> AND <code>ReactJS</code>, <code>Node.js</code> AND <code>NodeJS</code>.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">✓</span>
                  <span><strong>Apply to &lt;24h Jobs:</strong> Applying to fresh postings yields a 5x higher CV download rate.</span>
                </li>
              </ul>
            </div>

            {/* DON'TS */}
            <div className="p-5 rounded-2xl bg-rose-950/30 border border-rose-500/30 space-y-3">
              <div className="text-sm font-bold text-rose-300 flex items-center gap-2">
                <i className="fa-solid fa-circle-xmark text-rose-400"></i>
                <span>WHAT TO NEVER DO (Algorithm Traps):</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="text-rose-400 font-bold">✕</span>
                  <span><strong>Never update late at night or on weekends:</strong> By Monday morning, thousands of candidate updates will bury you on Page 8.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-400 font-bold">✕</span>
                  <span><strong>Never write soft skills in Key Skills:</strong> Words like "Punctual", "Hardworking", "Leader" waste key search slots.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-400 font-bold">✕</span>
                  <span><strong>Avoid Canva multi-column graphical resumes:</strong> Resdex ATS parser struggles to read multi-column layouts, corrupting your indexed data.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-400 font-bold">✕</span>
                  <span><strong>Don't ignore the "Who Viewed You" tab:</strong> Those recruiters are warm leads; messaging them directly converts to interview calls.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════════════════════════════
          TAB 5: 2-HOUR OFFICE WEAPONIZER PLAN
      ════════════════════════════════════════════════════════════════ */}
      {activeTab === "office_blueprint" && (
        <div className="bg-slate-900/80 rounded-3xl border border-white/10 p-6 sm:p-8 shadow-xl space-y-6">
          <div className="border-b border-white/10 pb-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <i className="fa-solid fa-business-time text-emerald-400"></i>
              <span>How to Weaponize 2 Free Hours During the Workday</span>
            </h2>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed max-w-3xl">
              Using quiet office blocks to run your Naukri sourcing pipeline and light preparation keeps your evening focused on high-energy coding and SSC CGL revision.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* SPRINT 1 */}
            <div className="bg-slate-950/60 rounded-2xl p-5 border border-indigo-500/30 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-indigo-400 mb-2">
                  <span>BLOCK 1</span>
                  <span>20 Mins</span>
                </div>
                <div className="text-base font-bold text-white">
                  10:00 AM – 10:20 AM
                </div>
                <div className="text-xs font-semibold text-indigo-300 mt-1">
                  🚀 Naukri Fresh Sourcing & Applications
                </div>
                <ul className="mt-3 space-y-2 text-xs text-slate-300 leading-relaxed">
                  <li className="flex items-start gap-1.5">
                    <span className="text-indigo-400 font-bold">•</span>
                    <span>Re-save profile to hit <strong>Page 1 timestamp</strong>.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-indigo-400 font-bold">•</span>
                    <span>Apply to <strong>5–10 fresh jobs</strong> posted in the last 24h.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-indigo-400 font-bold">•</span>
                    <span>Send 2 quick connection requests to hiring HRs.</span>
                  </li>
                </ul>
              </div>
              <div className="pt-2 border-t border-white/10 text-[11px] font-bold text-indigo-300">
                Outcome: Instant application views before competition.
              </div>
            </div>

            {/* SPRINT 2 */}
            <div className="bg-slate-950/60 rounded-2xl p-5 border border-emerald-500/30 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-emerald-400 mb-2">
                  <span>BLOCK 2</span>
                  <span>45 Mins</span>
                </div>
                <div className="text-base font-bold text-white">
                  02:30 PM – 03:15 PM
                </div>
                <div className="text-xs font-semibold text-emerald-300 mt-1">
                  🧠 10% Core Logic Screening Drill
                </div>
                <ul className="mt-3 space-y-2 text-xs text-slate-300 leading-relaxed">
                  <li className="flex items-start gap-1.5">
                    <span className="text-emerald-400 font-bold">•</span>
                    <span>Review 1 standard logic pattern (Two Pointers, Hash Maps).</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-emerald-400 font-bold">•</span>
                    <span>Dry-run pointers and edge cases on notepad.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-emerald-400 font-bold">•</span>
                    <span>No heavy DP/Graphs—focus purely on screening rounds.</span>
                  </li>
                </ul>
              </div>
              <div className="pt-2 border-t border-white/10 text-[11px] font-bold text-emerald-300">
                Outcome: Sharp algorithmic logic in under 45 minutes.
              </div>
            </div>

            {/* SPRINT 3 */}
            <div className="bg-slate-950/60 rounded-2xl p-5 border border-cyan-500/30 flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-cyan-400 mb-2">
                  <span>BLOCK 3</span>
                  <span>50 Mins</span>
                </div>
                <div className="text-base font-bold text-white">
                  04:30 PM – 05:20 PM
                </div>
                <div className="text-xs font-semibold text-cyan-300 mt-1">
                  💻 MERN System Design & Architecture
                </div>
                <ul className="mt-3 space-y-2 text-xs text-slate-300 leading-relaxed">
                  <li className="flex items-start gap-1.5">
                    <span className="text-cyan-400 font-bold">•</span>
                    <span>Review API endpoint contracts & MongoDB schema designs.</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-cyan-400 font-bold">•</span>
                    <span>Study machine coding patterns (Debounce, Infinite Scroll).</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="text-cyan-400 font-bold">•</span>
                    <span>Evening coding at home is 100% execution, zero confusion.</span>
                  </li>
                </ul>
              </div>
              <div className="pt-2 border-t border-white/10 text-[11px] font-bold text-cyan-300">
                Outcome: Zero evening friction; pure project building.
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
