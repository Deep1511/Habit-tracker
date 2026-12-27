import { useState, useEffect, useMemo } from "react";
import { getMernTracker, updateMernTracker, getLocalCache } from "../api";
import { MERN_FOUNDATION_TRACKS, REACT_PREP_TRACK } from "../data/mernFoundationData";

const STORAGE_KEY = "mern_foundation_checks_v1";
const ALL_TRACKS = [REACT_PREP_TRACK, ...MERN_FOUNDATION_TRACKS];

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

      const subjectsPayload = ALL_TRACKS.map((track, idx) => ({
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

  const { totalCount, doneCount, prepDone, prepTotal } = useMemo(() => {
    let total = 0;
    let done = 0;
    ALL_TRACKS.forEach((tr) => {
      total += tr.topics.length;
      tr.topics.forEach((t) => {
        if (checkedMap[t.id]) done++;
      });
    });
    const pTotal = REACT_PREP_TRACK.topics.length;
    const pDone = REACT_PREP_TRACK.topics.filter((t) => checkedMap[t.id]).length;
    return { totalCount: total, doneCount: done, prepDone: pDone, prepTotal: pTotal };
  }, [checkedMap]);

  const percent = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;

  const visibleTracks =
    activeTrack === "all"
      ? ALL_TRACKS
      : ALL_TRACKS.filter((t) => t.id === activeTrack);

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Simple Header */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-400/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-teal-500/15 text-teal-200 border border-teal-400/25">
              OFFICE TECH • REACT PREP + MERN + 30M GENAI
            </span>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/15 text-amber-200 border border-amber-400/25">
              React Prep: {prepDone}/{prepTotal}
            </span>
          </div>
          <h2 className="text-lg font-semibold text-[#e5eae8]">
            MERN Stack From Scratch &amp; Jan 4 React Lecture Prep
          </h2>
          <p className="text-xs text-[#93a3a8]">
            Tick each topic as you finish notes or practice — see clearly what&apos;s done and what&apos;s left.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <span className="text-sm font-semibold font-mono text-emerald-300 block">
              {doneCount} / {totalCount}
            </span>
            <span className="text-[10px] text-[#93a3a8]">{percent}% Done</span>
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
          className={`px-3 py-1.5 rounded-xl text-xs font-medium border whitespace-nowrap ${
            activeTrack === "all"
              ? "bg-emerald-500/20 border-emerald-400/30 text-emerald-200"
              : "bg-[#141a1e] border-slate-400/10 text-[#93a3a8] hover:text-[#e5eae8]"
          }`}
        >
          All ({totalCount})
        </button>
        {ALL_TRACKS.map((tr) => {
          const isPrep = tr.id === REACT_PREP_TRACK.id;
          return (
            <button
              key={tr.id}
              type="button"
              onClick={() => setActiveTrack(tr.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium border whitespace-nowrap ${
                activeTrack === tr.id
                  ? isPrep
                    ? "bg-amber-500/20 border-amber-400/35 text-amber-200"
                    : "bg-emerald-500/20 border-emerald-400/30 text-emerald-200"
                  : "bg-[#141a1e] border-slate-400/10 text-[#93a3a8] hover:text-[#e5eae8]"
              }`}
            >
              {isPrep ? "React Lec Prep (Jan 4)" : tr.name}
            </button>
          );
        })}
      </div>

      {/* Tracks Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {visibleTracks.map((track) => {
          const trackDone = track.topics.filter((t) => checkedMap[t.id]).length;
          const isPrep = track.id === REACT_PREP_TRACK.id;
          return (
            <div
              key={track.id}
              className={`glass-panel p-4 rounded-2xl border space-y-3 ${
                isPrep
                  ? "border-amber-400/25 md:col-span-2"
                  : "border-slate-400/15"
              }`}
            >
              <div className="flex items-center justify-between border-b border-slate-400/10 pb-2">
                <div className="flex items-center gap-2">
                  {isPrep && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-amber-500/15 text-amber-200 border border-amber-400/30">
                      PRIORITY THIS WEEK
                    </span>
                  )}
                  <h3 className="text-sm font-semibold text-[#e5eae8]">{track.name}</h3>
                </div>
                <span className={`text-xs font-mono ${isPrep ? "text-amber-200" : "text-teal-200"}`}>
                  {trackDone} / {track.topics.length} done ({track.topics.length - trackDone} left)
                </span>
              </div>

              <div className={`grid gap-1.5 ${isPrep ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"}`}>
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
