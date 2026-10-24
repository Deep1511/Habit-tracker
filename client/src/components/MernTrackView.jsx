import { useState } from "react";
import { MERN_ROADMAP_TOPICS } from "../data/scheduleMasterData";
import { getTopicGuidance } from "../data/topicDetailsData";

export const MERN_YOUTUBE_CHANNELS = [
  {
    id: "chai_aur_code",
    name: "Chai aur Code",
    creator: "Hitesh Choudhary",
    lang: "Hindi",
    subscribers: "800K+",
    badge: "Must Watch for Backend",
    badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/30",
    avatar: "fa-mug-hot",
    avatarColor: "from-amber-600 to-orange-500",
    url: "https://www.youtube.com/@chaiaurcode",
    playlists: [
      {
        title: "Chai aur Backend (Mega Production Series)",
        url: "https://www.youtube.com/playlist?list=PLu71SKxNbfoBGh_8p_vP43_5W_g32Tfl4",
        topicsCovered: "Clean MVC architecture, asyncHandler wrapper, JWT access/refresh token rotation in HttpOnly cookies, MongoDB Aggregations ($lookup, $group, $facet), Cloudinary file uploads with Multer, API response & error standards.",
      },
      {
        title: "Chai aur React",
        url: "https://www.youtube.com/playlist?list=PLu71SKxNbfoDqgPchmvIsL4hTnJIrtige",
        topicsCovered: "React Fiber, Virtual DOM reconciliation, Custom hooks (useCurrency, useDebounce), Context API, Redux Toolkit.",
      },
    ],
    whyBest: "Hands down the most industry-accurate backend engineering course in Hindi. Teaches exactly how production code is written in companies—not toy projects.",
  },
  {
    id: "roadside_coder",
    name: "RoadsideCoder",
    creator: "Piyush Agarwal",
    lang: "Hindi / English",
    subscribers: "300K+",
    badge: "#1 for Machine Coding",
    badgeColor: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30",
    avatar: "fa-laptop-code",
    avatarColor: "from-cyan-600 to-blue-500",
    url: "https://www.youtube.com/@RoadsideCoder",
    playlists: [
      {
        title: "Frontend Machine Coding Round Series",
        url: "https://www.youtube.com/playlist?list=PLKhlp2qtUcSaX2v1h5y6wAepz_X5jW5F8",
        topicsCovered: "Autocomplete search bar with debounce & cache, High-performance Infinite scroll with IntersectionObserver, Interactive Kanban board, Nested comment tree, Pagination, File explorer.",
      },
      {
        title: "React JS Interview Questions & Custom Hooks",
        url: "https://www.youtube.com/playlist?list=PLKhlp2qtUcSb_pnACvNxvX2fwhxKAoStT",
        topicsCovered: "Custom hooks suite (useDebounce, useThrottle, useFetch, useOnClickOutside), React lifecycle, state batching.",
      },
    ],
    whyBest: "The undisputed top channel for passing Indian frontend & full-stack machine coding rounds. Covers the exact UI components asked by Swiggy, Flipkart, and tech startups.",
  },
  {
    id: "piyush_garg",
    name: "Piyush Garg",
    creator: "Piyush Garg",
    lang: "Hindi / English",
    subscribers: "400K+",
    badge: "WebSockets, Redis & Scale",
    badgeColor: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
    avatar: "fa-server",
    avatarColor: "from-indigo-600 to-purple-500",
    url: "https://www.youtube.com/@piyushgargdev",
    playlists: [
      {
        title: "WebSockets & Socket.io Crash Course (Scale to Millions)",
        url: "https://www.youtube.com/playlist?list=PLinedj3B308A89k9-y_c9r37v5a8m26sV",
        topicsCovered: "Real-time chat engine, Socket.io rooms, Redis Pub/Sub adapter for multi-server scaling, WebSockets vs HTTP polling, typing indicators.",
      },
      {
        title: "Redis Crash Course & Caching Architecture",
        url: "https://www.youtube.com/watch?v=kYJzXv8U2iI",
        topicsCovered: "Cache-Aside pattern, TTL, string & hash data types, rate limiting middleware, session storage in Redis.",
      },
      {
        title: "Docker & Production Deployment",
        url: "https://www.youtube.com/playlist?list=PLinedj3B308B_fK1b77Q2W6wE_P-P_oE7",
        topicsCovered: "Dockerizing Node & React apps, multi-stage builds, deploying to AWS EC2 & Render.",
      },
    ],
    whyBest: "Focuses on modern production engineering—WebSockets, Redis caching, microservices, and system design that elevate you from a beginner to a high-earning full-stack engineer.",
  },
  {
    id: "namastedev",
    name: "Akshay Saini (NamasteDev)",
    creator: "Akshay Saini",
    lang: "English / Hindi",
    subscribers: "1.2M+",
    badge: "Gold Standard for JS Internals",
    badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
    avatar: "fa-brain",
    avatarColor: "from-emerald-600 to-teal-500",
    url: "https://www.youtube.com/@akshaymarch7",
    playlists: [
      {
        title: "Namaste JavaScript (Season 1 & 2)",
        url: "https://www.youtube.com/playlist?list=PLlasXeu85E9cQ32gLCvAvr9vNaUccPVNP",
        topicsCovered: "Execution context, call stack, hoisting, closures, scope chain, event loop (microtasks vs macrotasks), JS engine internals, polyfills (map, filter, reduce, bind), async/await.",
      },
      {
        title: "Namaste React",
        url: "https://www.youtube.com/@akshaymarch7/playlists",
        topicsCovered: "Virtual DOM diffing algorithm, React Fiber architecture, component lifecycle, custom hooks, Redux Toolkit, performance optimization.",
      },
    ],
    whyBest: "Every interviewer in India knows Akshay Saini. If you watch Namaste JavaScript, you will easily answer any JavaScript runtime, closure, or event loop question in tech interviews.",
  },
  {
    id: "lama_dev",
    name: "Lama Dev",
    creator: "Safak K.",
    lang: "English",
    subscribers: "700K+",
    badge: "Full-Stack Project Proof",
    badgeColor: "bg-rose-500/20 text-rose-300 border-rose-500/30",
    avatar: "fa-rocket",
    avatarColor: "from-rose-600 to-pink-500",
    url: "https://www.youtube.com/@LamaDev",
    playlists: [
      {
        title: "Full Stack MERN E-Commerce App with Stripe Payment",
        url: "https://www.youtube.com/results?search_query=lama+dev+mern+ecommerce+stripe",
        topicsCovered: "Complete e-commerce store with product catalog, cart, user authentication, Stripe payment gateway, admin order dashboard.",
      },
      {
        title: "Real-Time Chat App with MERN & Socket.io",
        url: "https://www.youtube.com/results?search_query=lama+dev+mern+chat+app+socket.io",
        topicsCovered: "Real-time messaging, online indicators, chat rooms, responsive Tailwind CSS UI.",
      },
    ],
    whyBest: "Superb for building polished, visually stunning portfolio projects with live deployed payment gateways and real-time chat features that wow recruiters.",
  },
  {
    id: "dave_gray",
    name: "Dave Gray",
    creator: "Dave Gray",
    lang: "English",
    subscribers: "500K+",
    badge: "Rock-Solid Auth & Security",
    badgeColor: "bg-violet-500/20 text-violet-300 border-violet-500/30",
    avatar: "fa-shield-halved",
    avatarColor: "from-violet-600 to-purple-500",
    url: "https://www.youtube.com/@DaveGrayTeachesCode",
    playlists: [
      {
        title: "MERN Stack Full Tutorial & JWT Authentication",
        url: "https://www.youtube.com/playlist?list=PL0Zuz27SZ-6P4dQUsoDAT8A2whBqcpcub",
        topicsCovered: "Production Express server, MongoDB Mongoose schema validation, JWT access & refresh token rotation in HttpOnly cookies, RBAC, RTK Query integration.",
      },
    ],
    whyBest: "Patient, thorough, step-by-step teacher with clean code standards and strict adherence to web security best practices.",
  },
  {
    id: "take_u_forward",
    name: "take U forward",
    creator: "Striver (Raj Vikramaditya)",
    lang: "Hindi / English",
    subscribers: "800K+",
    badge: "10% Core Logic & Screening",
    badgeColor: "bg-teal-500/20 text-teal-300 border-teal-500/30",
    avatar: "fa-puzzle-piece",
    avatarColor: "from-teal-600 to-emerald-500",
    url: "https://www.youtube.com/@takeUforward",
    playlists: [
      {
        title: "Striver's A2Z DSA Course — Step 3 Arrays & Step 10 Sliding Window",
        url: "https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/",
        topicsCovered: "Two Pointers, Sliding Window (Max Subarray, Longest Substring), Frequency Hash Maps, Valid Parentheses, Rotated Binary Search (Only the 10% screening questions; skip heavy DP/Graphs!).",
      },
    ],
    whyBest: "Best resource to keep your algorithmic problem-solving sharp for 30-minute online screening rounds without getting bogged down in complex DP or Graphs.",
  },
];

export default function MernTrackView({
  slots = [],
  onOpenNoteModal,
  onToggleComplete,
  onToggleNoteTaken,
  onChangeUnderstanding,
  onNavigateToNaukri,
  onOpenTopicDetailModal,
}) {
  const [activeTab, setActiveTab] = useState("all");
  const [search, setSearch] = useState("");
  const [showChannelsView, setShowChannelsView] = useState(false);

  const phases = [
    { id: "all", label: "All Modules" },
    { id: "Production Projects", label: "Production Projects (40%)", icon: "fa-rocket" },
    { id: "Frontend & Machine Coding", label: "Frontend & Machine Coding", icon: "fa-laptop-code" },
    { id: "Backend Systems", label: "Backend Systems & APIs", icon: "fa-server" },
    { id: "10% Core Logic Drill", label: "10% Logic & Screening Drills", icon: "fa-puzzle-piece" },
  ];

  // Map MERN slots from database schedule
  const mernSlotsMap = {};
  slots.filter((s) => s.subjectId === "mern_dsa").forEach((s) => {
    mernSlotsMap[s.topic] = s;
  });

  const filteredTopics = MERN_ROADMAP_TOPICS.filter((t) => {
    if (activeTab !== "all" && t.phase !== activeTab) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return t.title.toLowerCase().includes(q) || t.phase.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Strategic Focus Header Banner */}
      <div className="glass-panel p-6 border-l-4 border-l-cyan-400 bg-gradient-to-r from-slate-900 via-cyan-950/30 to-slate-900 rounded-3xl relative overflow-hidden shadow-2xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 flex items-center gap-1.5">
                <i className="fa-solid fa-code text-cyan-400"></i>
                40% MERN DEV • 10% LOGIC
              </span>
              <span className="text-xs text-slate-400 font-mono">
                Heavy DSA Removed • Optimized for Real Recruiter Shortlisting
              </span>
            </div>
            <h2 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
              Production Full-Stack & Recruiter-Ready Projects
            </h2>
            <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
              In today's market, mass LeetCode grinding does not get callbacks. Hiring managers shortlist developers who have <strong>live deployed web applications</strong>, clean GitHub repositories, robust REST/GraphQL APIs, and machine coding proficiency.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <button
              type="button"
              onClick={() => setShowChannelsView(!showChannelsView)}
              className={`px-4 py-3 rounded-2xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer whitespace-nowrap shadow-md ${
                showChannelsView
                  ? "bg-rose-600 text-white shadow-rose-600/30"
                  : "bg-slate-800 hover:bg-slate-700 text-rose-300 border border-rose-500/30"
              }`}
            >
              <i className="fa-brands fa-youtube text-rose-400 text-sm"></i>
              <span>{showChannelsView ? "Hide YouTube Channels" : "📺 Best YouTube Channels"}</span>
            </button>

            {onNavigateToNaukri && (
              <button
                type="button"
                onClick={onNavigateToNaukri}
                className="px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 hover:from-emerald-400 hover:to-teal-400 text-xs font-black flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all cursor-pointer whitespace-nowrap"
              >
                <i className="fa-solid fa-briefcase"></i>
                <span>Fix 0-Calls on Naukri Pro</span>
              </button>
            )}

            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-3 rounded-2xl bg-slate-800/80 border border-white/10 text-slate-200 hover:text-white hover:bg-slate-700 text-xs font-semibold flex items-center justify-center gap-2 transition-all shadow-sm whitespace-nowrap"
            >
              <i className="fa-brands fa-github text-sm"></i>
              <span>GitHub Repos</span>
            </a>
          </div>
        </div>
      </div>

      {/* ════════════════════════════════════════════════════════════════
          YOUTUBE CHANNELS & PLAYLISTS CURATED SECTION
      ════════════════════════════════════════════════════════════════ */}
      {showChannelsView && (
        <div className="bg-slate-900/90 rounded-3xl border border-rose-500/30 p-6 sm:p-7 shadow-2xl space-y-6 animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-600 to-red-500 flex items-center justify-center text-white text-xl shadow-lg shadow-rose-600/30">
                <i className="fa-brands fa-youtube"></i>
              </div>
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <span>Best YouTube Channels Covering This Exact MERN Curriculum</span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 font-mono">
                    7 Handpicked Channels
                  </span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Organized by topic mastery: Backend Architecture, Machine Coding, WebSockets/Redis, and JS Internals.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowChannelsView(false)}
              className="text-xs text-slate-400 hover:text-white flex items-center gap-1 self-start sm:self-auto cursor-pointer"
            >
              <i className="fa-solid fa-xmark"></i>
              <span>Close Guide</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {MERN_YOUTUBE_CHANNELS.map((ch) => (
              <div
                key={ch.id}
                className="bg-slate-950/70 border border-white/10 rounded-2xl p-5 flex flex-col justify-between space-y-4 hover:border-cyan-500/40 transition-all shadow-md relative overflow-hidden"
              >
                <div className="space-y-3">
                  {/* Channel Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-11 h-11 rounded-xl bg-gradient-to-tr ${ch.avatarColor} flex items-center justify-center text-white text-lg shadow-md`}>
                        <i className={`fa-solid ${ch.avatar}`}></i>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="text-base font-bold text-white">{ch.name}</h4>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${ch.badgeColor}`}>
                            {ch.badge}
                          </span>
                        </div>
                        <div className="text-xs text-slate-400 flex items-center gap-2 mt-0.5">
                          <span>By {ch.creator}</span>
                          <span>•</span>
                          <span className="text-slate-300">{ch.lang}</span>
                          <span>•</span>
                          <span className="text-slate-400 font-mono">{ch.subscribers}</span>
                        </div>
                      </div>
                    </div>

                    <a
                      href={ch.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-xl bg-red-600/20 hover:bg-red-600/30 text-red-300 border border-red-500/30 text-xs font-semibold flex items-center gap-1.5 transition-all flex-shrink-0"
                    >
                      <i className="fa-brands fa-youtube"></i>
                      <span>Visit</span>
                    </a>
                  </div>

                  {/* Why this channel is best */}
                  <div className="p-3 rounded-xl bg-slate-900 border border-white/5 text-xs text-slate-300 leading-relaxed">
                    <strong className="text-cyan-300">Why recommended: </strong>
                    {ch.whyBest}
                  </div>

                  {/* Playlists */}
                  <div className="space-y-2">
                    <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      Recommended Playlists & What to Watch:
                    </div>
                    {ch.playlists.map((pl, idx) => (
                      <div key={idx} className="p-2.5 rounded-xl bg-slate-900/60 border border-white/5 space-y-1">
                        <a
                          href={pl.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-bold text-indigo-300 hover:text-indigo-200 flex items-center gap-1.5 group"
                        >
                          <i className="fa-solid fa-play-circle text-rose-400 text-xs group-hover:scale-110 transition-transform"></i>
                          <span>{pl.title}</span>
                          <i className="fa-solid fa-arrow-up-right-from-square text-[9px] text-slate-500"></i>
                        </a>
                        <p className="text-[11px] text-slate-400 leading-snug">
                          {pl.topicsCovered}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Market Reality Callout Card */}
      <div className="p-4 rounded-2xl bg-indigo-950/30 border border-indigo-500/30 flex items-start gap-3.5">
        <div className="w-8 h-8 rounded-xl bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400 flex-shrink-0 mt-0.5">
          <i className="fa-solid fa-lightbulb"></i>
        </div>
        <div className="text-xs text-slate-300 leading-relaxed flex-1">
          <strong className="text-indigo-300 font-semibold">Strategic Pivot Active:</strong> We reduced DSA to a <strong>10% daily logic drill</strong> (Arrays, Sliding Window, Hash Maps) so you stay sharp for online screening tests, while reallocating <strong>40% of your time to building real portfolio apps</strong> (Payment integrations, WebSockets, MongoDB aggregations) that trigger actual recruiter interview calls.
        </div>
      </div>

      {/* Phase Navigation Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {phases.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setActiveTab(p.id)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border flex items-center gap-2 ${
              activeTab === p.id
                ? "bg-cyan-600 border-cyan-500 text-white shadow-lg shadow-cyan-600/30"
                : "bg-slate-900/70 border-white/5 text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
            }`}
          >
            {p.icon && <i className={`fa-solid ${p.icon} text-xs`}></i>}
            <span>{p.label}</span>
          </button>
        ))}
      </div>

      {/* Search Input */}
      <div className="relative max-w-md">
        <i className="fa-solid fa-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-xs"></i>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter projects, machine coding patterns, backend APIs..."
          className="w-full pl-9 pr-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-all"
        />
      </div>

      {/* Grid of Roadmap Topics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredTopics.map((topic) => {
          const slot = mernSlotsMap[topic.title];
          const isDone = slot?.status === "completed";
          const isDoubt = slot?.understanding === "doubt";
          const guidance = getTopicGuidance(topic.title, "MERN Full Stack Dev", "Mentor");

          const effectiveSlot = slot || {
            topic: topic.title,
            subject: "MERN Full Stack Dev",
            teacher: guidance.youtube?.creator || "Hitesh Choudhary",
            subjectId: "mern_dsa",
            date: "Roadmap Module",
          };

          return (
            <div
              key={topic.id}
              className={`glass-panel p-4 rounded-2xl border transition-all relative ${
                isDoubt
                  ? "bg-rose-950/20 border-rose-500/40 shadow-sm"
                  : isDone
                  ? "bg-slate-900/50 border-emerald-500/30 opacity-90"
                  : "bg-slate-900/80 border-white/10 hover:border-cyan-500/30 hover:bg-slate-800/70"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                        topic.phase === "Production Projects"
                          ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/30"
                          : topic.phase === "Frontend & Machine Coding"
                          ? "bg-cyan-500/10 text-cyan-300 border-cyan-500/30"
                          : topic.phase === "Backend Systems"
                          ? "bg-indigo-500/10 text-indigo-300 border-indigo-500/30"
                          : "bg-amber-500/10 text-amber-300 border-amber-500/30"
                      }`}
                    >
                      {topic.phase}
                    </span>
                    {topic.link && (
                      <a
                        href={topic.link}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[10px] text-slate-400 hover:text-cyan-300 flex items-center gap-1"
                      >
                        <i className="fa-solid fa-link text-[9px]"></i> Repo
                      </a>
                    )}
                  </div>

                  <div
                    onClick={() => onOpenTopicDetailModal && onOpenTopicDetailModal(effectiveSlot)}
                    className="cursor-pointer group/title flex items-center gap-2"
                    title="Click to view full syllabus breakdown & checklist"
                  >
                    <h4 className={`text-sm font-bold text-white group-hover/title:text-cyan-300 leading-snug transition-colors ${isDone ? "line-through text-slate-400" : ""}`}>
                      {topic.title}
                    </h4>
                    <span className="text-[10px] text-cyan-400 opacity-0 group-hover/title:opacity-100 transition-opacity">
                      Details ↗
                    </span>
                  </div>

                  {/* Appended Recommended YouTube Lecture / Channel */}
                  {guidance.youtube && (
                    <div className="pt-0.5">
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
                        <span className="text-red-200/90 truncate max-w-[180px] sm:max-w-[240px]">{guidance.youtube.title}</span>
                        <i className="fa-solid fa-arrow-up-right-from-square text-[9px] opacity-70"></i>
                      </a>
                    </div>
                  )}

                  {slot?.notes && (
                    <p className="text-[11px] text-slate-400 font-mono line-clamp-2 mt-1 bg-slate-950/60 p-2 rounded-lg border border-white/5">
                      📝 {slot.notes}
                    </p>
                  )}
                </div>

                {/* Right Action Controls */}
                <div className="flex flex-col gap-1.5 items-end flex-shrink-0">
                  {slot ? (
                    <>
                      <button
                        type="button"
                        onClick={() => onToggleComplete(slot.id, !isDone)}
                        className={`w-7 h-7 rounded-xl flex items-center justify-center transition-all ${
                          isDone
                            ? "bg-emerald-600 text-white shadow-sm"
                            : "bg-slate-800 border border-white/10 text-slate-400 hover:text-white"
                        }`}
                        title={isDone ? "Completed" : "Mark as done"}
                      >
                        <i className={`fa-solid ${isDone ? "fa-check" : "fa-circle"}`}></i>
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenNoteModal(slot)}
                        className="p-1 px-2 rounded-lg bg-slate-800 border border-white/10 text-[10px] text-slate-300 hover:text-white transition-all"
                      >
                        {slot.notes ? "Edit Note" : "+ Note"}
                      </button>
                    </>
                  ) : (
                    <span className="text-[10px] text-slate-500 font-mono">Curriculum</span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
