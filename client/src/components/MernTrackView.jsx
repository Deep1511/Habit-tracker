import { useState, useEffect, useMemo } from "react";
import { getMernTracker, updateMernTracker, getLocalCache } from "../api";

const FOUNDATION_TRACKS = [
  {
    id: "mern_js",
    name: "JavaScript Core",
    topics: [
      { id: "js_ec", name: "Execution Context, Call Stack & Hoisting" },
      { id: "js_closure", name: "Scope Chain, Lexical Environment & Closures" },
      { id: "js_async", name: "Promises, async/await & Error Handling" },
      { id: "js_loop", name: "Event Loop (Microtask vs Macrotask Queue)" },
      { id: "js_arr", name: "Array Methods (map, filter, reduce, find)" },
      { id: "js_perf", name: "Debounce, Throttle & Deep Clone" },
    ],
  },
  {
    id: "mern_react",
    name: "React.js Core",
    topics: [
      { id: "react_state", name: "Functional Components, Props vs State" },
      { id: "react_hooks", name: "useState, useEffect (Dependencies & Cleanup), useRef" },
      { id: "react_forms", name: "Controlled Forms & Validation" },
      { id: "react_ctx", name: "Context API & Redux Toolkit Basics" },
      { id: "react_perf", name: "useMemo, useCallback & React.memo" },
      { id: "react_custom", name: "Custom Hooks (useDebounce, useFetch)" },
    ],
  },
  {
    id: "mern_node",
    name: "Node.js & Express",
    topics: [
      { id: "node_arch", name: "Node.js Event Loop & Core Modules (fs, path)" },
      { id: "node_mw", name: "Express Routing & Middleware Chain" },
      { id: "node_err", name: "Centralized Error Handling & Input Validation" },
      { id: "node_rest", name: "REST API Design & HTTP Status Codes" },
      { id: "node_auth", name: "JWT Authentication & Protected Routes (RBAC)" },
    ],
  },
  {
    id: "mern_mongo",
    name: "MongoDB Core",
    topics: [
      { id: "db_crud", name: "CRUD Operations & Query Operators" },
      { id: "db_schema", name: "Mongoose Schemas, Models & Validation" },
      { id: "db_rel", name: "Embedded vs Referenced Relations (1:1, 1:N)" },
      { id: "db_index", name: "Indexing & explain() Basics" },
      { id: "db_agg", name: "Aggregation ($match, $group, $lookup, $project)" },
    ],
  },
];

const STORAGE_KEY = "mern_foundation_checks_v1";

export default function MernTrackView() {
  const [checkedMap, setCheckedMap] = useState(() => {
    try {
      const local = localStorage.getItem(STORAGE_KEY);
      if (local) return JSON.parse(local);
    } catch {}
    const cached = getLocalCache("mern_tracker", null);
    if (cached?.subjects) {
      const map = {};
      cached.subjects.forEach((s) =>
        s.topics?.forEach((t) => {
          if (t.covered) map[t.id] = true;
        })
      );
      return map;
    }
    return {};
  });

  const [activeTrack, setActiveTrack] = useState("all");

  useEffect(() => {
    getMernTracker()
      .then((res) => {
        if (res?.subjects) {
          setCheckedMap((prev) => {
            const merged = { ...prev };
            res.subjects.forEach((s) =>
              s.topics?.forEach((t) => {
                if (t.covered) merged[t.id] = true;
              })
            );
            return merged;
          });
        }
      })
      .catch(() => {});
  }, []);

  const toggleTopic = (topicId) => {
    setCheckedMap((prev) => {
      const next = { ...prev, [topicId]: !prev[topicId] };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {}

      const subjectsPayload = FOUNDATION_TRACKS.map((track, idx) => ({
        id: track.id,
        name: track.name,
        order: idx,
        topics: track.topics.map((t, tIdx) => ({
          id: t.id,
          name: t.name,
          order: tIdx,
          covered: Boolean(next[t.id]),
        })),
      }));
      updateMernTracker(subjectsPayload).catch(() => {});
      return next;
    });
  };

  const { totalCount, doneCount } = useMemo(() => {
    let total = 0;
    let done = 0;
    FOUNDATION_TRACKS.forEach((tr) => {
      total += tr.topics.length;
      tr.topics.forEach((t) => {
        if (checkedMap[t.id]) done++;
      });
    });
    return { totalCount: total, doneCount: done };
  }, [checkedMap]);

  const percent = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  const visibleTracks =
    activeTrack === "all"
      ? FOUNDATION_TRACKS
      : FOUNDATION_TRACKS.filter((t) => t.id === activeTrack);

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Simple Header */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-400/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-teal-500/15 text-teal-200 border border-teal-400/25">
              GENAI PAUSED
            </span>
            <h2 className="text-lg font-semibold text-[#e5eae8]">
              MERN Stack Foundation Checklist
            </h2>
          </div>
          <p className="text-xs text-[#93a3a8]">
            Focus on 1 topic for 30–40 mins at 8:00 PM. Steady fundamentals, zero pressure.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <span className="text-sm font-semibold font-mono text-emerald-300 block">
              {doneCount} / {totalCount}
            </span>
            <span className="text-[10px] text-[#93a3a8]">{percent}% Solid</span>
          </div>
          <div className="w-24 h-2 rounded-full bg-[#131a1e] overflow-hidden">
            <div
              className="h-full bg-emerald-400/80 transition-all duration-300"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Filter Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setActiveTrack("all")}
          className={`px-3 py-1.5 rounded-xl text-xs font-medium border ${
            activeTrack === "all"
              ? "bg-emerald-500/20 border-emerald-400/30 text-emerald-200"
              : "bg-[#141a1e] border-slate-400/10 text-[#93a3a8] hover:text-[#e5eae8]"
          }`}
        >
          All Modules
        </button>
        {FOUNDATION_TRACKS.map((tr) => (
          <button
            key={tr.id}
            type="button"
            onClick={() => setActiveTrack(tr.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium border whitespace-nowrap ${
              activeTrack === tr.id
                ? "bg-emerald-500/20 border-emerald-400/30 text-emerald-200"
                : "bg-[#141a1e] border-slate-400/10 text-[#93a3a8] hover:text-[#e5eae8]"
            }`}
          >
            {tr.name}
          </button>
        ))}
      </div>

      {/* Tracks Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {visibleTracks.map((track) => {
          const trackDone = track.topics.filter((t) => checkedMap[t.id]).length;
          return (
            <div key={track.id} className="glass-panel p-4 rounded-2xl border border-slate-400/15 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-400/10 pb-2">
                <h3 className="text-sm font-semibold text-[#e5eae8]">{track.name}</h3>
                <span className="text-xs font-mono text-teal-200">
                  {trackDone}/{track.topics.length}
                </span>
              </div>

              <div className="space-y-1.5">
                {track.topics.map((topic) => {
                  const isDone = Boolean(checkedMap[topic.id]);
                  return (
                    <label
                      key={topic.id}
                      onClick={(e) => {
                        e.preventDefault();
                        toggleTopic(topic.id);
                      }}
                      className={`flex items-center gap-2.5 p-2.5 rounded-xl border cursor-pointer text-xs transition-all ${
                        isDone
                          ? "bg-emerald-500/10 border-emerald-400/25 text-[#93a3a8] line-through"
                          : "bg-[#131a1e] border-slate-400/10 text-[#e5eae8] hover:border-slate-400/25"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isDone}
                        readOnly
                        className="accent-emerald-400 w-4 h-4 cursor-pointer"
                      />
                      <span>{topic.name}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
