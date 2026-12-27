import { useState, useEffect, useMemo } from "react";
import { getMernTracker, updateMernTracker, getLocalCache } from "../api";
import { MERN_FOUNDATION_TRACKS } from "../data/mernFoundationData";

const REACT_PREP_OUTLINE = [
  {
    lec: "Lecture 1",
    day: "Mon 28 Dec Prep",
    title: "What is React, SPA vs MPA, Virtual DOM, Vite Setup & First Component",
    points: "Why React exists (DOM updates), Vite folder structure, main.jsx -> App.jsx, function Component() { return ... }",
  },
  {
    lec: "Lecture 2",
    day: "Tue 29 Dec Prep",
    title: "JSX Rules, Expressions, Import/Export & Profile Card Practice",
    points: "Single root / Fragment <>, className, {} for JS inside HTML, clean component splitting",
  },
  {
    lec: "Lecture 3",
    day: "Wed 30 Dec Prep",
    title: "Props (Data Flow), Destructuring, Lists (.map) & Keys",
    points: "Parent -> Child read-only props, props.children, rendering arrays with .map(), why key={id} (avoid index)",
  },
  {
    lec: "Lecture 4",
    day: "Thu 31 Dec Prep",
    title: "Conditional Rendering, Events & Intro to useState",
    points: "Ternary ?:, &&, early return, onClick/onChange, why normal variables don't re-render UI -> useState",
  },
  {
    lec: "Lecture 5",
    day: "Fri 1 Jan Prep",
    title: "useState (Arrays/Objects) + Controlled Forms -> Mini Todo App",
    points: "Immutable updates (...spread, .filter), value + onChange + onSubmit(e.preventDefault()), simple validation",
  },
  {
    lec: "Lecture 6",
    day: "Sat 2 Jan Prep",
    title: "useEffect, API Fetching & Loading/Error States",
    points: "Side effects, dependency array ([] vs [id]), fetch() + async/await, loading & error UI states",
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
  const [showTeachingKit, setShowTeachingKit] = useState(true);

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

      const subjectsPayload = MERN_FOUNDATION_TRACKS.map((track, idx) => ({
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
    MERN_FOUNDATION_TRACKS.forEach((tr) => {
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
      ? MERN_FOUNDATION_TRACKS
      : MERN_FOUNDATION_TRACKS.filter((t) => t.id === activeTrack);

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Simple Header */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-400/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-teal-500/15 text-teal-200 border border-teal-400/25">
              OFFICE TECH • MERN + 30M GENAI
            </span>
            <h2 className="text-lg font-semibold text-[#e5eae8]">
              MERN Stack From Scratch
            </h2>
          </div>
          <p className="text-xs text-[#93a3a8]">
            At office free time, prep your <strong>Jan 4 React Lectures</strong>, cover <strong>2–3 MERN topics</strong>, or watch <strong>30m GenAI</strong>. Zero awkwardness at work.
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

      {/* Jan 4 React Company Lecture Prep Kit */}
      <div className="glass-panel p-4 rounded-2xl border border-amber-400/25 space-y-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-amber-500/15 text-amber-200 border border-amber-400/30">
              STARTS JAN 4 • 1 HR LECTURES
            </span>
            <h3 className="text-sm font-semibold text-[#e5eae8]">
              Company React Teaching Prep (Dec 28 – Jan 3)
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setShowTeachingKit(!showTeachingKit)}
            className="text-xs text-[#93a3a8] hover:text-white"
          >
            {showTeachingKit ? "Hide Outline" : "Show Outline"}
          </button>
        </div>

        {showTeachingKit && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            {REACT_PREP_OUTLINE.map((item) => (
              <div
                key={item.lec}
                className="p-3 rounded-xl bg-[#131a1e] border border-slate-400/10 space-y-1"
              >
                <div className="flex items-center justify-between text-[10px] font-mono">
                  <span className="text-amber-200 font-semibold">{item.lec}</span>
                  <span className="text-[#93a3a8]">{item.day}</span>
                </div>
                <div className="text-xs font-semibold text-[#e5eae8]">{item.title}</div>
                <div className="text-[11px] text-[#93a3a8] leading-snug">{item.points}</div>
              </div>
            ))}
          </div>
        )}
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
          All Modules ({totalCount})
        </button>
        {MERN_FOUNDATION_TRACKS.map((tr) => (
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
                {track.topics.map((topic, idx) => {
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
                        className="accent-emerald-400 w-4 h-4 cursor-pointer shrink-0"
                      />
                      <span className="font-mono text-[10px] text-[#93a3a8] shrink-0">
                        {idx + 1}.
                      </span>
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
