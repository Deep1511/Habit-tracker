import { useState, useMemo } from "react";
import { SUBJECT_METADATA } from "../data/scheduleMasterData";
import { getTopicGuidance } from "../data/topicDetailsData";

export default function SubjectVaultView({
  subjectsSummary = [],
  onOpenNoteModal,
  onOpenRescheduleModal,
  onOpenTopicDetailModal,
  onToggleComplete,
  onToggleNoteTaken,
  onChangeUnderstanding,
  onAddCustomTopic,
  loading = false,
}) {

  const [selectedSubjectId, setSelectedSubjectId] = useState("arithmetic_maths");
  const [filter, setFilter] = useState("all"); // 'all' | 'doubt' | 'notes_pending' | 'completed' | 'rescheduled'
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTopicTitle, setNewTopicTitle] = useState("");
  const [newTopicNotes, setNewTopicNotes] = useState("");
  const [newTopicUnderstanding, setNewTopicUnderstanding] = useState("doubt");

  // Current Subject
  const currentSubject = useMemo(() => {
    return (
      subjectsSummary.find((s) => s.subjectId === selectedSubjectId) ||
      subjectsSummary[0] || {
        subjectId: selectedSubjectId,
        name: SUBJECT_METADATA[selectedSubjectId]?.name || "Subject",
        teacher: SUBJECT_METADATA[selectedSubjectId]?.teacher || "",
        timeSlot: SUBJECT_METADATA[selectedSubjectId]?.timeSlot || "",
        topics: [],
        totalTopics: 0,
        completedCount: 0,
        notesTakenCount: 0,
        doubtsCount: 0,
      }
    );
  }, [subjectsSummary, selectedSubjectId]);

  const meta = SUBJECT_METADATA[selectedSubjectId] || {};

  // Filter topics
  const filteredTopics = useMemo(() => {
    const list = currentSubject.topics || [];
    return list.filter((topic) => {
      // Search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchTitle = topic.topic?.toLowerCase().includes(q);
        const matchNotes = topic.notes?.toLowerCase().includes(q);
        if (!matchTitle && !matchNotes) return false;
      }

      // Filter
      if (filter === "doubt") return topic.understanding === "doubt";
      if (filter === "notes_pending") return !topic.isNoteTaken;
      if (filter === "completed") return topic.status === "completed";
      if (filter === "rescheduled") return topic.status === "rescheduled";
      return true;
    });
  }, [currentSubject, filter, searchQuery]);

  const handleCreateTopic = (e) => {
    e.preventDefault();
    if (!newTopicTitle.trim()) return;
    onAddCustomTopic({
      subjectId: selectedSubjectId,
      topic: newTopicTitle.trim(),
      notes: newTopicNotes.trim(),
      understanding: newTopicUnderstanding,
      isNoteTaken: newTopicNotes.trim().length > 0,
    });
    setNewTopicTitle("");
    setNewTopicNotes("");
    setShowAddModal(false);
  };

  const totalDoubtsAcrossAll = subjectsSummary.reduce((sum, s) => sum + (s.doubtsCount || 0), 0);

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Subject Selector Carousel / Badges */}
      <div className="glass-panel p-4 sm:p-5">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <i className="fa-solid fa-graduation-cap text-indigo-400"></i>
              Subject Master Vault & Doubt Lists
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Select any subject to view topics, notes, pending doubts, and formula lists
            </p>
          </div>

          {totalDoubtsAcrossAll > 0 && (
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs font-semibold">
              <i className="fa-solid fa-circle-exclamation text-rose-400"></i>
              <span>{totalDoubtsAcrossAll} Total Doubts Across Syllabus</span>
            </div>
          )}
        </div>

        {/* Horizontal Subject Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          {subjectsSummary.map((sub) => {
            const isSelected = sub.subjectId === selectedSubjectId;
            const subMeta = SUBJECT_METADATA[sub.subjectId] || {};
            const percent = sub.totalTopics > 0 ? Math.round((sub.completedCount / sub.totalTopics) * 100) : 0;

            return (
              <button
                key={sub.subjectId}
                type="button"
                onClick={() => {
                  setSelectedSubjectId(sub.subjectId);
                  setFilter("all");
                  setSearchQuery("");
                }}
                className={`p-3 rounded-2xl border text-left transition-all relative overflow-hidden group ${
                  isSelected
                    ? "bg-slate-800/90 border-indigo-500/60 shadow-lg shadow-indigo-950/40 ring-1 ring-indigo-500/30"
                    : "bg-slate-900/60 border-white/5 hover:bg-slate-800/60 hover:border-white/10"
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs ${subMeta.accentBg || "bg-indigo-500/20 text-indigo-300 border-indigo-500/30"}`}>
                    <i className={`fa-solid ${subMeta.icon || "fa-book"}`}></i>
                  </div>
                  {sub.doubtsCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded-md bg-rose-500/25 border border-rose-500/40 text-[10px] font-bold text-rose-300">
                      {sub.doubtsCount} ❓
                    </span>
                  )}
                </div>

                <h4 className="text-xs font-bold text-white tracking-tight truncate">
                  {sub.name}
                </h4>
                <p className="text-[10px] text-slate-400 truncate">
                  {sub.teacher}
                </p>

                {/* Progress bar */}
                <div className="mt-2 flex items-center justify-between text-[10px] text-slate-400">
                  <span>{percent}% done</span>
                  <span className="font-mono text-slate-300">{sub.completedCount}/{sub.totalTopics}</span>
                </div>
                <div className="w-full bg-slate-950/80 rounded-full h-1 mt-1 overflow-hidden">
                  <div
                    className="bg-indigo-500 h-full rounded-full transition-all duration-500"
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Subject Details Header */}
      <div className="glass-panel p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 border-l-4 border-l-indigo-500">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-lg border ${meta.accentBg || "bg-indigo-500/20 text-indigo-300"}`}>
              {meta.tag || currentSubject.name}
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Regular Time: {currentSubject.timeSlot}
            </span>
          </div>
          <h3 className="text-xl font-bold text-white tracking-tight">
            {currentSubject.name}
          </h3>
          <p className="text-xs text-slate-400 flex items-center gap-2">
            <span>Teacher: <strong className="text-slate-200">{currentSubject.teacher}</strong></span>
            <span>•</span>
            <span>Total Topics: <strong className="text-white font-mono">{currentSubject.totalTopics}</strong></span>
            <span>•</span>
            <span>Notes Taken: <strong className="text-cyan-300 font-mono">{currentSubject.notesTakenCount}</strong></span>
          </p>
        </div>

        {/* Subject Action Hub */}
        <div className="flex items-center flex-wrap gap-2">
          {/* Quick Filter: Doubts Only */}
          <button
            type="button"
            onClick={() => setFilter(filter === "doubt" ? "all" : "doubt")}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all border ${
              filter === "doubt"
                ? "bg-rose-600 text-white border-rose-500 shadow-md shadow-rose-600/30"
                : "bg-rose-500/15 border-rose-500/30 text-rose-300 hover:bg-rose-500/25"
            }`}
          >
            <i className="fa-solid fa-triangle-exclamation"></i>
            <span>Doubts List ({currentSubject.doubtsCount})</span>
          </button>

          {/* Quick Filter: Notes Pending */}
          <button
            type="button"
            onClick={() => setFilter(filter === "notes_pending" ? "all" : "notes_pending")}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all border ${
              filter === "notes_pending"
                ? "bg-amber-600 text-white border-amber-500"
                : "bg-amber-500/15 border-amber-500/30 text-amber-300 hover:bg-amber-500/25"
            }`}
          >
            <i className="fa-solid fa-book-open"></i>
            <span>Notes Pending</span>
          </button>

          {/* Add Custom Doubt or Topic */}
          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md shadow-indigo-600/30 flex items-center gap-1.5 transition-all"
          >
            <i className="fa-solid fa-plus text-xs"></i>
            <span>Add Topic / Doubt</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar for Topics */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {[
            { id: "all", label: `All Topics (${currentSubject.totalTopics})` },
            { id: "doubt", label: `Doubts (${currentSubject.doubtsCount})`, color: "text-rose-400" },
            { id: "notes_pending", label: "Notes Pending", color: "text-amber-400" },
            { id: "completed", label: `Done (${currentSubject.completedCount})`, color: "text-emerald-400" },
            { id: "rescheduled", label: `Rescheduled (${currentSubject.rescheduledCount || 0})`, color: "text-orange-400" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setFilter(item.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all border ${
                filter === item.id
                  ? "bg-indigo-600 border-indigo-500 text-white shadow-sm"
                  : "bg-slate-900/60 border-white/5 text-slate-400 hover:text-slate-200"
              } ${item.color || ""}`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-xs"></i>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Search ${currentSubject.name}...`}
            className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-slate-900/70 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
          />
        </div>
      </div>

      {/* Topic Cards List */}
      {filteredTopics.length === 0 ? (
        <div className="glass-panel p-10 text-center space-y-3 border-dashed border-white/15">
          <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center text-slate-400 mx-auto">
            <i className="fa-solid fa-clipboard-check text-xl text-emerald-400"></i>
          </div>
          <h3 className="text-sm font-semibold text-white">
            {filter === "doubt" ? "🎉 Zero Doubts in this Subject!" : "No topics match this filter"}
          </h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            {filter === "doubt"
              ? "All topics for this subject are understood or pending review. You're doing great!"
              : "Try switching to All Topics or searching for a different keyword."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3">
          {filteredTopics.map((topic, idx) => {
            const isCompleted = topic.status === "completed";
            const isDoubt = topic.understanding === "doubt";
            const isUnderstood = topic.understanding === "understood";
            const isPartial = topic.understanding === "partially";
            const isRescheduled = topic.status === "rescheduled";

            return (
              <div
                key={topic.id || `topic_${idx}`}
                className={`glass-panel p-4 rounded-2xl border transition-all relative ${
                  isDoubt
                    ? "bg-rose-950/25 border-rose-500/50 shadow-md shadow-rose-950/40"
                    : isCompleted
                    ? "bg-slate-900/50 border-emerald-500/30 opacity-90"
                    : "bg-slate-900/80 border-white/10 hover:border-white/20"
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
                  {/* Topic info */}
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center flex-wrap gap-2 text-xs">
                      <span className="font-mono text-slate-400 text-[11px] bg-slate-800/80 px-2 py-0.5 rounded border border-white/5">
                        #{idx + 1} • {topic.date || "Scheduled"}
                      </span>

                      {/* Status Badges */}
                      {isDoubt && (
                        <span className="px-2 py-0.5 rounded bg-rose-500/20 border border-rose-500/40 text-rose-300 text-[10px] font-bold flex items-center gap-1">
                          <i className="fa-solid fa-triangle-exclamation"></i>
                          DOUBT FLAGGED
                        </span>
                      )}

                      {isRescheduled && (
                        <span className="px-2 py-0.5 rounded bg-amber-500/20 border border-amber-500/40 text-amber-300 text-[10px] font-semibold flex items-center gap-1">
                          <i className="fa-solid fa-clock-rotate-left"></i>
                          Rescheduled
                        </span>
                      )}

                      {topic.isCustom && (
                        <span className="px-2 py-0.5 rounded bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 text-[10px] font-semibold">
                          Custom Added
                        </span>
                      )}
                    </div>

                    <div
                      onClick={() => onOpenTopicDetailModal && onOpenTopicDetailModal(topic)}
                      className="cursor-pointer group/title flex items-center gap-2"
                      title="Click to view full syllabus breakdown & checklist"
                    >
                      <h4 className={`text-sm sm:text-base font-bold text-white group-hover/title:text-indigo-300 transition-colors ${isCompleted ? "line-through text-slate-400" : ""}`}>
                        {topic.topic}
                      </h4>
                      <span className="text-[10px] text-indigo-400 opacity-0 group-hover/title:opacity-100 transition-opacity">
                        View Details ↗
                      </span>
                    </div>

                    {/* Appended Recommended YouTube Lecture / Channel */}
                    {(() => {
                      const guidance = getTopicGuidance(topic.topic, currentSubject?.name, currentSubject?.teacher);
                      return guidance.youtube ? (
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
                      ) : null;
                    })()}

                    {/* Notes preview or doubt explanation */}
                    {topic.notes && (
                      <div
                        onClick={() => onOpenNoteModal(topic)}
                        className={`p-2.5 rounded-xl border text-xs cursor-pointer font-mono leading-relaxed transition-all ${
                          isDoubt
                            ? "bg-rose-950/40 border-rose-500/30 text-rose-200 hover:bg-rose-950/60"
                            : "bg-slate-950/60 border-white/10 text-slate-300 hover:border-indigo-500/40"
                        }`}
                      >
                        <div className="font-bold mb-1 flex items-center gap-1 text-[11px] text-indigo-300">
                          <i className="fa-solid fa-note-sticky"></i>
                          <span>Personal Notes & Doubts:</span>
                        </div>
                        <p className="whitespace-pre-line line-clamp-3">{topic.notes}</p>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center flex-wrap gap-2 pt-2 md:pt-0">
                    {/* View Details Button */}
                    <button
                      type="button"
                      onClick={() => onOpenTopicDetailModal && onOpenTopicDetailModal(topic)}
                      className="px-2.5 py-1 rounded-xl bg-indigo-600/20 border border-indigo-500/30 text-indigo-300 hover:bg-indigo-600/30 text-xs font-semibold flex items-center gap-1 transition-all"
                      title="View full topic breakdown, checklist and shortcuts"
                    >
                      <i className="fa-solid fa-circle-info text-xs"></i>
                      <span>Details</span>
                    </button>

                    {/* Resolve Doubt / Change Understanding */}
                    <div className="flex items-center rounded-xl bg-slate-950/80 border border-white/10 p-0.5">
                      <button
                        type="button"
                        onClick={() => onChangeUnderstanding(topic.id, "understood")}
                        className={`px-2 py-1 rounded-lg text-xs font-medium transition-all ${
                          isUnderstood
                            ? "bg-emerald-600 text-white"
                            : "text-slate-400 hover:text-slate-200"
                        }`}
                        title="Mark Understood (Resolves Doubt)"
                      >
                        <i className="fa-solid fa-check text-[10px] mr-1"></i> Understood
                      </button>
                      <button
                        type="button"
                        onClick={() => onChangeUnderstanding(topic.id, "doubt")}
                        className={`px-2 py-1 rounded-lg text-xs font-semibold transition-all ${
                          isDoubt
                            ? "bg-rose-600 text-white shadow-sm ring-1 ring-rose-400"
                            : "text-rose-400 hover:bg-rose-500/10"
                        }`}
                        title="Mark as Doubt"
                      >
                        <i className="fa-solid fa-triangle-exclamation text-[10px] mr-1"></i> Doubt
                      </button>
                    </div>

                    {/* Notes Taken Toggle */}
                    <button
                      type="button"
                      onClick={() => onToggleNoteTaken(topic.id, !topic.isNoteTaken)}
                      className={`px-2.5 py-1 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-all ${
                        topic.isNoteTaken
                          ? "bg-emerald-500/15 border-emerald-500/30 text-emerald-300"
                          : "bg-slate-800 border-white/10 text-slate-400 hover:text-white"
                      }`}
                      title={topic.isNoteTaken ? "Notes taken" : "Notes pending"}
                    >
                      <i className={`fa-solid ${topic.isNoteTaken ? "fa-check text-emerald-400" : "fa-pen"}`}></i>
                      <span>{topic.isNoteTaken ? "Notes Taken" : "Pending"}</span>
                    </button>

                    {/* Open Note Modal */}
                    <button
                      type="button"
                      onClick={() => onOpenNoteModal(topic)}
                      className="p-1.5 px-2.5 rounded-xl bg-slate-800 border border-white/10 text-xs text-slate-300 hover:text-white hover:bg-slate-700 transition-all flex items-center gap-1"
                      title="Edit Notes & Doubts"
                    >
                      <i className="fa-solid fa-file-pen text-xs"></i>
                      <span>Notes</span>
                    </button>

                    {/* Reschedule Button */}
                    <button
                      type="button"
                      onClick={() => onOpenRescheduleModal(topic)}
                      className="p-1.5 px-2 rounded-xl bg-slate-800 border border-white/10 text-xs text-slate-400 hover:text-amber-300 hover:bg-amber-500/10 transition-all"
                      title="Reschedule this class"
                    >
                      <i className="fa-solid fa-clock-rotate-left text-xs"></i>
                    </button>

                    {/* Mark Done Checkbox */}
                    <button
                      type="button"
                      onClick={() => onToggleComplete(topic.id, !isCompleted)}
                      className={`px-3 py-1 rounded-xl text-xs font-bold transition-all flex items-center gap-1 ${
                        isCompleted
                          ? "bg-emerald-600 hover:bg-emerald-500 text-white"
                          : "bg-slate-800 hover:bg-slate-700 border border-white/10 text-slate-300"
                      }`}
                    >
                      <i className={`fa-solid ${isCompleted ? "fa-circle-check" : "fa-circle"}`}></i>
                      <span>{isCompleted ? "Done" : "Complete"}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Modal: Add Custom Topic or Doubt */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
          <div className="glass-panel-elevated w-full max-w-lg rounded-2xl overflow-hidden border border-white/15 bg-slate-900/95 shadow-2xl flex flex-col">
            <div className="p-4 border-b border-white/10 flex items-center justify-between">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <i className="fa-solid fa-plus text-indigo-400"></i>
                Add Custom Topic / Doubt to {currentSubject.name}
              </h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-white"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>

            <form onSubmit={handleCreateTopic} className="p-4 space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Topic / Concept Name:
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Surds formula derivation / Tricky doubt question #4"
                  value={newTopicTitle}
                  onChange={(e) => setNewTopicTitle(e.target.value)}
                  className="w-full rounded-xl bg-slate-950/80 border border-white/10 p-2.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Initial Status:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setNewTopicUnderstanding("doubt")}
                    className={`p-2 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 ${
                      newTopicUnderstanding === "doubt"
                        ? "bg-rose-500/25 border-rose-500/50 text-rose-300"
                        : "bg-slate-800 text-slate-400"
                    }`}
                  >
                    <i className="fa-solid fa-triangle-exclamation"></i>
                    Mark as Doubt (Need Help)
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewTopicUnderstanding("understood")}
                    className={`p-2 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5 ${
                      newTopicUnderstanding === "understood"
                        ? "bg-emerald-500/25 border-emerald-500/50 text-emerald-300"
                        : "bg-slate-800 text-slate-400"
                    }`}
                  >
                    <i className="fa-solid fa-check"></i>
                    Understood (Self-Study)
                  </button>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Notes / Why not understood / Formula:
                </label>
                <textarea
                  rows={4}
                  placeholder="Explain why this topic was difficult, question statement, or formula..."
                  value={newTopicNotes}
                  onChange={(e) => setNewTopicNotes(e.target.value)}
                  className="w-full rounded-xl bg-slate-950/80 border border-white/10 p-2.5 text-xs text-white font-mono focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-3.5 py-1.5 rounded-xl text-xs text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md shadow-indigo-600/30"
                >
                  Add Topic
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
