import { useState, useMemo } from "react";
import { SUBJECT_METADATA } from "../data/scheduleMasterData";

export default function SubjectVaultView({
  subjectsSummary = [],
  onOpenNoteModal,
  onOpenRescheduleModal,
  onToggleComplete,
  onChangeUnderstanding,
  onAddCustomTopic,
}) {
  const [selectedSubjectId, setSelectedSubjectId] = useState("advanced_maths");
  const [filter, setFilter] = useState("all"); // 'all' | 'doubt' | 'completed' | 'rescheduled' | 'cancelled'
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTopicTitle, setNewTopicTitle] = useState("");
  const [newTopicNotes, setNewTopicNotes] = useState("");
  const [newTopicUnderstanding, setNewTopicUnderstanding] = useState("doubt");

  const visibleSubjects = useMemo(
    () => subjectsSummary.filter((s) => s.subjectId !== "mern_dsa"),
    [subjectsSummary]
  );

  const currentSubject = useMemo(() => {
    return (
      visibleSubjects.find((s) => s.subjectId === selectedSubjectId) ||
      visibleSubjects[0] || {
        subjectId: selectedSubjectId,
        name: SUBJECT_METADATA[selectedSubjectId]?.name || "Subject",
        teacher: SUBJECT_METADATA[selectedSubjectId]?.teacher || "",
        timeSlot: SUBJECT_METADATA[selectedSubjectId]?.timeSlot || "",
        topics: [],
        totalTopics: 0,
        completedCount: 0,
        doubtsCount: 0,
      }
    );
  }, [visibleSubjects, selectedSubjectId]);

  const filteredTopics = useMemo(() => {
    const list = currentSubject.topics || [];
    return list.filter((topic) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        if (
          !topic.topic?.toLowerCase().includes(q) &&
          !topic.notes?.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      if (filter === "doubt") return topic.understanding === "doubt";
      if (filter === "completed") return topic.status === "completed";
      if (filter === "rescheduled") return topic.status === "rescheduled";
      if (filter === "cancelled") return topic.status === "cancelled";
      return true;
    });
  }, [currentSubject, filter, searchQuery]);

  const handleCreateTopic = (e) => {
    e.preventDefault();
    if (!newTopicTitle.trim()) return;
    onAddCustomTopic({
      subjectId: currentSubject.subjectId,
      topic: newTopicTitle.trim(),
      notes: newTopicNotes.trim(),
      understanding: newTopicUnderstanding,
      isNoteTaken: newTopicNotes.trim().length > 0,
    });
    setNewTopicTitle("");
    setNewTopicNotes("");
    setShowAddModal(false);
  };

  return (
    <div className="space-y-5 animate-fadeIn">
      {/* Subject Selector Grid */}
      <div className="glass-panel p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-[#e5eae8]">
              Subject Vault &amp; Doubts
            </h2>
            <p className="text-xs text-[#93a3a8]">
              Pick a subject to track syllabus progress, notes, or doubts.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="px-3.5 py-1.5 rounded-xl bg-emerald-600/80 hover:bg-emerald-600 text-white text-xs font-semibold flex items-center gap-1.5"
          >
            <i className="fa-solid fa-plus text-xs"></i>
            <span>Add Topic / Doubt</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          {visibleSubjects.map((sub) => {
            const isSelected = sub.subjectId === currentSubject.subjectId;
            const percent =
              sub.totalTopics > 0
                ? Math.round((sub.completedCount / sub.totalTopics) * 100)
                : 0;

            return (
              <button
                key={sub.subjectId}
                type="button"
                onClick={() => {
                  setSelectedSubjectId(sub.subjectId);
                  setFilter("all");
                  setSearchQuery("");
                }}
                className={`p-3 rounded-xl border text-left transition-all ${
                  isSelected
                    ? "bg-emerald-500/15 border-emerald-400/40"
                    : "bg-[#131a1e] border-slate-400/10 hover:border-slate-400/25"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs font-semibold text-[#e5eae8] truncate">
                    {sub.name}
                  </span>
                  {sub.doubtsCount > 0 && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-200">
                      {sub.doubtsCount}
                    </span>
                  )}
                </div>
                <p className="text-[10px] text-[#93a3a8] truncate">{sub.teacher}</p>
                <div className="mt-2 flex items-center justify-between text-[10px] text-[#93a3a8] font-mono">
                  <span>{percent}%</span>
                  <span>
                    {sub.completedCount}/{sub.totalTopics}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {[
            { id: "all", label: `All (${currentSubject.totalTopics})` },
            { id: "doubt", label: `Doubts (${currentSubject.doubtsCount})` },
            { id: "completed", label: `Done (${currentSubject.completedCount})` },
            { id: "rescheduled", label: "Shifted" },
            { id: "cancelled", label: "Cancelled" },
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
            placeholder={`Search ${currentSubject.name}...`}
            className="w-full pl-8 pr-3 py-1.5 rounded-xl glass-input text-xs"
          />
        </div>
      </div>

      {/* Topic List */}
      {filteredTopics.length === 0 ? (
        <div className="glass-panel p-10 text-center text-xs text-[#93a3a8]">
          No topics match this filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-2.5">
          {filteredTopics.map((topic, idx) => {
            const isCompleted = topic.status === "completed";
            const isCancelled = topic.status === "cancelled";
            const isDoubt = topic.understanding === "doubt";
            const isRescheduled = topic.status === "rescheduled";

            return (
              <div
                key={topic.id || `topic_${idx}`}
                className={`glass-panel p-3.5 rounded-2xl border transition-all flex flex-col md:flex-row md:items-center justify-between gap-3 ${
                  isCancelled
                    ? "border-rose-400/25 opacity-75"
                    : isDoubt
                    ? "border-rose-400/35"
                    : isCompleted
                    ? "border-emerald-400/25 opacity-85"
                    : "border-slate-400/15"
                }`}
              >
                <div className="space-y-1 flex-1">
                  <div className="flex items-center flex-wrap gap-2 text-[11px]">
                    <span className="font-mono text-[#93a3a8] bg-[#131a1e] px-2 py-0.5 rounded">
                      #{idx + 1} • {topic.date || "Scheduled"}
                    </span>
                    {isCancelled && (
                      <span className="px-2 py-0.5 rounded bg-rose-500/15 text-rose-300 font-semibold">
                        CANCELLED
                      </span>
                    )}
                    {isRescheduled && (
                      <span className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-200">
                        Shifted
                      </span>
                    )}
                    {isDoubt && (
                      <span className="px-2 py-0.5 rounded bg-rose-500/15 text-rose-200 font-semibold">
                        DOUBT
                      </span>
                    )}
                  </div>

                  <h4
                    className={`text-sm font-semibold text-[#e5eae8] ${
                      isCompleted || isCancelled ? "line-through text-[#93a3a8]" : ""
                    }`}
                  >
                    {topic.topic}
                  </h4>

                  {topic.notes && (
                    <p className="text-xs text-[#cbd5d3] bg-[#131a1e] p-2 rounded-lg border border-slate-400/10 line-clamp-2">
                      📝 {topic.notes}
                    </p>
                  )}
                </div>

                <div className="flex items-center flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleComplete(topic.id, !isCompleted)}
                    className={`px-3 py-1 rounded-xl text-xs font-semibold border ${
                      isCompleted
                        ? "bg-emerald-500/20 border-emerald-400/35 text-emerald-200"
                        : "bg-[#131a1e] border-slate-400/15 text-[#cbd5d3] hover:text-white"
                    }`}
                  >
                    {isCompleted ? "Done" : "Mark Done"}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onChangeUnderstanding(topic.id, isDoubt ? "understood" : "doubt")
                    }
                    className={`px-2.5 py-1 rounded-xl text-xs font-medium border ${
                      isDoubt
                        ? "bg-rose-500/20 border-rose-400/35 text-rose-200"
                        : "bg-[#131a1e] border-slate-400/15 text-[#93a3a8] hover:text-rose-200"
                    }`}
                  >
                    {isDoubt ? "Doubt" : "Doubt?"}
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenNoteModal(topic)}
                    className="px-2.5 py-1 rounded-xl bg-[#131a1e] border border-slate-400/15 text-xs text-[#cbd5d3] hover:text-white"
                  >
                    Notes
                  </button>

                  {!topic.isCustom && (
                    <button
                      type="button"
                      onClick={() => onOpenRescheduleModal(topic)}
                      className="px-2.5 py-1 rounded-xl bg-[#131a1e] border border-slate-400/15 text-xs text-amber-200 hover:text-white"
                    >
                      Edit / Shift
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add Topic / Doubt Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="glass-panel-elevated w-full max-w-md rounded-2xl overflow-hidden border border-slate-400/20 flex flex-col">
            <div className="p-4 border-b border-slate-400/10 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#e5eae8]">
                Add Topic / Doubt ({currentSubject.name})
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="text-[#93a3a8] hover:text-white"
              >
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>

            <form onSubmit={handleCreateTopic} className="p-4 space-y-3">
              <input
                type="text"
                required
                placeholder="Topic or question..."
                value={newTopicTitle}
                onChange={(e) => setNewTopicTitle(e.target.value)}
                className="w-full rounded-xl glass-input p-2.5 text-xs"
              />

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setNewTopicUnderstanding("doubt")}
                  className={`p-2 rounded-xl border text-xs font-medium ${
                    newTopicUnderstanding === "doubt"
                      ? "bg-rose-500/20 border-rose-400/40 text-rose-200"
                      : "bg-[#131a1e] border-slate-400/10 text-[#93a3a8]"
                  }`}
                >
                  Mark as Doubt
                </button>
                <button
                  type="button"
                  onClick={() => setNewTopicUnderstanding("understood")}
                  className={`p-2 rounded-xl border text-xs font-medium ${
                    newTopicUnderstanding === "understood"
                      ? "bg-emerald-500/20 border-emerald-400/40 text-emerald-200"
                      : "bg-[#131a1e] border-slate-400/10 text-[#93a3a8]"
                  }`}
                >
                  Understood
                </button>
              </div>

              <textarea
                rows={3}
                placeholder="Notes or formula (optional)..."
                value={newTopicNotes}
                onChange={(e) => setNewTopicNotes(e.target.value)}
                className="w-full rounded-xl glass-input p-2.5 text-xs"
              />

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-3 py-1.5 rounded-xl text-xs text-[#93a3a8] hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded-xl bg-emerald-600/80 hover:bg-emerald-600 text-white text-xs font-semibold"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
