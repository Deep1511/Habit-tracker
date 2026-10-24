import { useState, useEffect } from "react";
import { getTopicGuidance } from "../data/topicDetailsData";
import { SUBJECT_METADATA } from "../data/scheduleMasterData";

export default function TopicDetailModal({
  isOpen,
  onClose,
  slot,
  onToggleComplete,
  onToggleNoteTaken,
  onChangeUnderstanding,
  onSaveNotes,
  onOpenReschedule,
}) {
  const [personalNotes, setPersonalNotes] = useState("");
  const [checklist, setChecklist] = useState({
    watched: false,
    notesWritten: false,
    problemsSolved: false,
    doubtClarified: false,
  });

  useEffect(() => {
    if (slot) {
      setPersonalNotes(slot.notes || "");
      setChecklist({
        watched: slot.status === "completed",
        notesWritten: !!slot.isNoteTaken,
        problemsSolved: slot.status === "completed",
        doubtClarified: slot.understanding === "understood",
      });
    }
  }, [slot]);

  if (!isOpen || !slot) return null;

  const meta = SUBJECT_METADATA[slot.subjectId] || {};
  const guidance = getTopicGuidance(slot.topic, slot.subject, slot.teacher);

  const handleSaveNotes = () => {
    onSaveNotes(slot.id, personalNotes);
  };

  const isCompleted = slot.status === "completed";
  const isDoubt = slot.understanding === "doubt";
  const isUnderstood = slot.understanding === "understood";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="glass-panel-elevated w-full max-w-2xl rounded-2xl overflow-hidden border border-white/20 bg-slate-900/95 shadow-2xl flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-white/10 bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 flex items-start justify-between">
          <div className="space-y-1">
            <div className="flex items-center flex-wrap gap-2">
              <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-lg border ${meta.accentBg || "bg-indigo-500/20 text-indigo-300"}`}>
                <i className={`fa-solid ${meta.icon || "fa-book"} mr-1`}></i>
                {slot.subject}
              </span>
              <span className="text-xs text-slate-400 font-mono bg-slate-800/80 px-2.5 py-0.5 rounded-lg border border-white/5">
                <i className="fa-regular fa-clock mr-1 text-[10px]"></i>
                {slot.timeSlot || "Scheduled Slot"}
              </span>
              <span className="text-xs text-slate-400 font-mono">
                {slot.date}
              </span>
            </div>

            <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight mt-1">
              {slot.topic}
            </h2>

            <p className="text-xs text-slate-400 flex items-center gap-1.5">
              <i className="fa-solid fa-chalkboard-user text-slate-500"></i>
              Faculty Mentor: <span className="text-slate-200 font-medium">{slot.teacher}</span>
            </p>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 flex-1 divide-y divide-white/10">
          {/* Section 0: 📺 Recommended YouTube Video / Lecture for this Topic */}
          {guidance.youtube && (
            <div className="p-4 rounded-2xl bg-gradient-to-r from-red-950/40 via-slate-900 to-red-950/25 border border-red-500/30 shadow-lg relative overflow-hidden group">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2 py-0.5 rounded-md bg-red-600/30 text-red-300 border border-red-500/40 text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                      <i className="fa-brands fa-youtube text-red-400"></i>
                      Recommended Video / Lecture
                    </span>
                    <span className="text-[11px] font-semibold text-slate-200 bg-slate-800/90 px-2 py-0.5 rounded-md border border-white/10 flex items-center gap-1">
                      <i className="fa-solid fa-chalkboard-user text-slate-400 text-[10px]"></i>
                      {guidance.youtube.channel}
                      {guidance.youtube.creator && guidance.youtube.creator !== guidance.youtube.channel && (
                        <span className="text-slate-400 font-normal">({guidance.youtube.creator})</span>
                      )}
                    </span>
                  </div>

                  <h4 className="text-sm sm:text-base font-bold text-white group-hover:text-red-200 transition-colors">
                    {guidance.youtube.title}
                  </h4>

                  {guidance.youtube.tip && (
                    <p className="text-xs text-slate-300/90 leading-relaxed flex items-start gap-1.5 pt-0.5">
                      <i className="fa-solid fa-lightbulb text-amber-400 mt-0.5 shrink-0 text-[11px]"></i>
                      <span>
                        <strong className="text-amber-200">How to Study:</strong> {guidance.youtube.tip}
                      </span>
                    </p>
                  )}
                </div>

                <a
                  href={guidance.youtube.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-lg shadow-red-600/30 whitespace-nowrap self-start sm:self-center group/btn shrink-0"
                >
                  <i className="fa-brands fa-youtube text-sm group-hover/btn:scale-110 transition-transform"></i>
                  <span>Watch on YouTube</span>
                  <i className="fa-solid fa-arrow-up-right-from-square text-[10px] opacity-80"></i>
                </a>
              </div>
            </div>
          )}

          {/* Section 1: 🎯 What You Need To Cover (Syllabus Breakdown) */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-indigo-500/20 text-indigo-300 flex items-center justify-center text-xs">
                <i className="fa-solid fa-bullseye"></i>
              </div>
              <h3 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider">
                What You Need To Cover in this Topic:
              </h3>
            </div>

            <ul className="grid grid-cols-1 gap-2 pl-2">
              {guidance.syllabus?.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0"></span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Section 2: 📋 What You Need To Do (Action Checklist) */}
          <div className="pt-4 space-y-2.5">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-300 flex items-center justify-center text-xs">
                <i className="fa-solid fa-list-check"></i>
              </div>
              <h3 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider">
                Action Checklist (What I Need To Do):
              </h3>
            </div>

            <div className="space-y-2 pl-2">
              {guidance.whatToDo?.map((task, idx) => (
                <label
                  key={idx}
                  className="flex items-start gap-3 p-2.5 rounded-xl bg-slate-950/50 border border-white/5 hover:border-white/10 cursor-pointer text-xs text-slate-300 transition-all"
                >
                  <input
                    type="checkbox"
                    className="mt-0.5 rounded border-slate-700 bg-slate-900 text-indigo-600 focus:ring-0 cursor-pointer"
                  />
                  <span className="leading-relaxed">{task}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Section 3: 💡 Shortcuts, Formulas & Tricks */}
          {guidance.shortcuts && (
            <div className="pt-4 space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-300 flex items-center justify-center text-xs">
                  <i className="fa-solid fa-bolt"></i>
                </div>
                <h3 className="text-xs sm:text-sm font-bold text-amber-300 uppercase tracking-wider">
                  High-Yield Shortcut & Formula Tips:
                </h3>
              </div>

              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200 leading-relaxed font-mono">
                {Array.isArray(guidance.shortcuts) ? (
                  <ul className="space-y-1 list-disc list-inside">
                    {guidance.shortcuts.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul>
                ) : (
                  <p>{guidance.shortcuts}</p>
                )}
              </div>
            </div>
          )}

          {/* Section 4: ⚠️ Exam Traps to Avoid */}
          {guidance.examTraps && (
            <div className="pt-4 space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-rose-500/20 text-rose-300 flex items-center justify-center text-xs">
                  <i className="fa-solid fa-triangle-exclamation"></i>
                </div>
                <h3 className="text-xs sm:text-sm font-bold text-rose-300 uppercase tracking-wider">
                  Exam & Interview Traps to Avoid:
                </h3>
              </div>

              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-200 leading-relaxed">
                <p>{guidance.examTraps}</p>
              </div>
            </div>
          )}

          {/* Section 5: 📝 Personal Notes & Doubt Field */}
          <div className="pt-4 space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-white flex items-center gap-2">
                <i className="fa-solid fa-pen-to-square text-indigo-400"></i>
                My Notes, Doubts & Formulas for this Topic:
              </label>
              <button
                type="button"
                onClick={handleSaveNotes}
                className="px-2.5 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-semibold flex items-center gap-1 shadow-sm"
              >
                <i className="fa-solid fa-floppy-disk text-[10px]"></i>
                Save Note
              </button>
            </div>

            <textarea
              rows={4}
              value={personalNotes}
              onChange={(e) => setPersonalNotes(e.target.value)}
              placeholder="Write your notes, questions to ask the mentor, or formula reminders here..."
              className="w-full rounded-xl bg-slate-950/80 border border-white/10 p-3 text-xs text-slate-200 font-mono focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        {/* Modal Footer Controls */}
        <div className="p-4 border-t border-white/10 bg-slate-950/70 flex flex-wrap items-center justify-between gap-3">
          {/* Quick Understanding Toggles */}
          <div className="flex items-center rounded-xl bg-slate-900 border border-white/10 p-0.5 text-xs">
            <button
              type="button"
              onClick={() => onChangeUnderstanding(slot.id, "understood")}
              className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                isUnderstood
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <i className="fa-solid fa-check mr-1 text-[10px]"></i> Understood
            </button>
            <button
              type="button"
              onClick={() => onChangeUnderstanding(slot.id, "doubt")}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                isDoubt
                  ? "bg-rose-600 text-white shadow-sm ring-1 ring-rose-400"
                  : "text-rose-400 hover:bg-rose-500/10"
              }`}
            >
              <i className="fa-solid fa-triangle-exclamation mr-1 text-[10px]"></i> Flag Doubt
            </button>
          </div>

          <div className="flex items-center gap-2">
            {/* Notes Taken */}
            <button
              type="button"
              onClick={() => onToggleNoteTaken(slot.id, !slot.isNoteTaken)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                slot.isNoteTaken
                  ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-300"
                  : "bg-slate-800 border-white/10 text-slate-400 hover:text-white"
              }`}
            >
              <i className={`fa-solid ${slot.isNoteTaken ? "fa-check mr-1 text-emerald-400" : "fa-pen mr-1"}`}></i>
              {slot.isNoteTaken ? "Notes Taken" : "Mark Notes Taken"}
            </button>

            {/* Reschedule */}
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenReschedule(slot);
              }}
              className="px-3 py-1.5 rounded-xl bg-slate-800 border border-white/10 text-xs font-medium text-slate-300 hover:text-amber-300 hover:bg-amber-500/10 transition-all"
            >
              <i className="fa-solid fa-clock-rotate-left mr-1"></i> Reschedule
            </button>

            {/* Complete */}
            <button
              type="button"
              onClick={() => onToggleComplete(slot.id, !isCompleted)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all shadow-sm ${
                isCompleted
                  ? "bg-emerald-600 hover:bg-emerald-500 text-white"
                  : "bg-indigo-600 hover:bg-indigo-500 text-white"
              }`}
            >
              <i className={`fa-solid ${isCompleted ? "fa-check-double mr-1" : "fa-circle-check mr-1"}`}></i>
              {isCompleted ? "Completed ✓" : "Mark Done"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
