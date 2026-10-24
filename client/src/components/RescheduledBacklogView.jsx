import { useState } from "react";
import { SUBJECT_METADATA } from "../data/scheduleMasterData";
import { getTopicGuidance } from "../data/topicDetailsData";

export default function RescheduledBacklogView({
  slots = [],
  onOpenRescheduleModal,
  onOpenNoteModal,
  onRevertReschedule,
  onToggleComplete,
  onDateChange,
  onOpenTopicDetailModal,
}) {
  const [filter, setFilter] = useState("pending"); // 'pending' | 'completed' | 'all'

  // Extract all slots that are rescheduled or have a rescheduled date
  const rescheduledSlots = slots.filter((s) => {
    return s.status === "rescheduled" || (s.rescheduledToDate && s.rescheduledToDate !== s.originalDate);
  });

  const pendingSlots = rescheduledSlots.filter((s) => s.status !== "completed");
  const completedSlots = rescheduledSlots.filter((s) => s.status === "completed");

  const displayedSlots = filter === "pending" ? pendingSlots : filter === "completed" ? completedSlots : rescheduledSlots;

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header Banner */}
      <div className="glass-panel p-5 border-l-4 border-l-amber-500 bg-gradient-to-r from-slate-900 via-amber-950/20 to-slate-900">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                RESCHEDULE ENGINE
              </span>
              <span className="text-xs text-slate-400">
                Zero Lost Lectures Backlog System
              </span>
            </div>
            <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
              <i className="fa-solid fa-clock-rotate-left text-amber-400"></i>
              Rescheduled & Postponed Classes Center
            </h2>
            <p className="text-xs text-slate-400 mt-1 max-w-2xl leading-relaxed">
              Whenever a coaching lecture or study session is postponed or missed, it is safely stored here. You can assign a new target date, review your notes, or mark it completed when watched.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-3.5 py-2 rounded-xl bg-slate-900/80 border border-white/10 text-center">
              <span className="text-lg font-bold text-amber-400 font-mono block">
                {pendingSlots.length}
              </span>
              <span className="text-[10px] text-slate-400">Pending Catch-Up</span>
            </div>
            <div className="px-3.5 py-2 rounded-xl bg-slate-900/80 border border-white/10 text-center">
              <span className="text-lg font-bold text-emerald-400 font-mono block">
                {completedSlots.length}
              </span>
              <span className="text-[10px] text-slate-400">Covered</span>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => setFilter("pending")}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border ${
            filter === "pending"
              ? "bg-amber-600 border-amber-500 text-white shadow-sm"
              : "bg-slate-900/60 border-white/5 text-slate-400 hover:text-white"
          }`}
        >
          Pending Catch-Up ({pendingSlots.length})
        </button>

        <button
          type="button"
          onClick={() => setFilter("completed")}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border ${
            filter === "completed"
              ? "bg-emerald-600 border-emerald-500 text-white shadow-sm"
              : "bg-slate-900/60 border-white/5 text-slate-400 hover:text-white"
          }`}
        >
          Already Caught Up ({completedSlots.length})
        </button>

        <button
          type="button"
          onClick={() => setFilter("all")}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all border ${
            filter === "all"
              ? "bg-indigo-600 border-indigo-500 text-white shadow-sm"
              : "bg-slate-900/60 border-white/5 text-slate-400 hover:text-white"
          }`}
        >
          All Rescheduled ({rescheduledSlots.length})
        </button>
      </div>

      {/* Rescheduled Cards List */}
      {displayedSlots.length === 0 ? (
        <div className="glass-panel p-10 text-center space-y-3 border-dashed border-white/15">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mx-auto">
            <i className="fa-solid fa-check-double text-xl"></i>
          </div>
          <h3 className="text-sm font-semibold text-white">
            {filter === "pending" ? "Great Discipline! No Pending Rescheduled Classes" : "No classes found"}
          </h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            All your timetable lectures are currently on schedule. If a class is cancelled in future, click "Reschedule" on its daily card to track it here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3.5">
          {displayedSlots.map((slot) => {
            const meta = SUBJECT_METADATA[slot.subjectId] || {};
            const isCompleted = slot.status === "completed";

            return (
              <div
                key={slot.id}
                className={`glass-panel p-4 rounded-2xl border transition-all ${
                  isCompleted
                    ? "bg-slate-900/50 border-emerald-500/30 opacity-80"
                    : "bg-slate-900/80 border-amber-500/30 shadow-md shadow-amber-950/20"
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div className="space-y-1.5 flex-1">
                    {/* Badge line */}
                    <div className="flex items-center flex-wrap gap-2 text-xs">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${meta.accentBg || "bg-indigo-500/20 text-indigo-300"}`}>
                        {slot.subject}
                      </span>

                      {/* Date shift badge */}
                      <span className="px-2 py-0.5 rounded-lg bg-amber-500/20 border border-amber-500/30 text-amber-300 text-[11px] font-mono flex items-center gap-1.5">
                        <span>Original: {slot.originalDate || "Previous"}</span>
                        <i className="fa-solid fa-arrow-right text-[9px] text-amber-400"></i>
                        <strong>Rescheduled To: {slot.rescheduledToDate || slot.date}</strong>
                      </span>

                      <span className="text-xs text-slate-400">
                        Teacher: <strong className="text-slate-300">{slot.teacher}</strong>
                      </span>
                    </div>

                    <div
                      onClick={() => onOpenTopicDetailModal && onOpenTopicDetailModal(slot)}
                      className="cursor-pointer group/title flex items-center gap-2"
                      title="Click to view full syllabus breakdown & checklist"
                    >
                      <h4 className={`text-sm sm:text-base font-bold text-white group-hover/title:text-indigo-300 transition-colors ${isCompleted ? "line-through text-slate-400" : ""}`}>
                        {slot.topic}
                      </h4>
                      <span className="text-[10px] text-indigo-400 opacity-0 group-hover/title:opacity-100 transition-opacity">
                        Details ↗
                      </span>
                    </div>

                    {/* Appended Recommended YouTube Lecture / Channel */}
                    {(() => {
                      const guidance = getTopicGuidance(slot.topic, slot.subject, slot.teacher);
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

                    {slot.rescheduledReason && (
                      <p className="text-xs text-slate-400 flex items-center gap-1">
                        <i className="fa-solid fa-message text-[10px] text-slate-500"></i>
                        <span>Reason: {slot.rescheduledReason}</span>
                      </p>
                    )}

                    {slot.notes && (
                      <p className="text-xs text-slate-300 font-mono bg-slate-950/60 p-2 rounded-lg border border-white/5 line-clamp-2">
                        📝 Notes: {slot.notes}
                      </p>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center flex-wrap gap-2">
                    {/* View on that date */}
                    <button
                      type="button"
                      onClick={() => onDateChange(slot.rescheduledToDate || slot.date)}
                      className="px-3 py-1.5 rounded-xl bg-slate-800 border border-white/10 text-xs text-slate-300 hover:text-white hover:bg-slate-700 transition-all flex items-center gap-1"
                      title="Jump to date in Timetable"
                    >
                      <i className="fa-regular fa-calendar text-[10px]"></i>
                      <span>Jump to Date</span>
                    </button>

                    {/* Change Reschedule date */}
                    <button
                      type="button"
                      onClick={() => onOpenRescheduleModal(slot)}
                      className="px-3 py-1.5 rounded-xl bg-amber-500/20 border border-amber-500/30 text-amber-300 hover:bg-amber-500/30 text-xs font-semibold transition-all flex items-center gap-1"
                    >
                      <i className="fa-solid fa-calendar-day text-[10px]"></i>
                      <span>Change Date</span>
                    </button>

                    {/* Notes Modal */}
                    <button
                      type="button"
                      onClick={() => onOpenNoteModal(slot)}
                      className="p-1.5 px-2.5 rounded-xl bg-slate-800 border border-white/10 text-xs text-slate-400 hover:text-white"
                      title="Edit Notes"
                    >
                      <i className="fa-solid fa-file-pen text-xs"></i>
                    </button>

                    {/* Revert back to original */}
                    <button
                      type="button"
                      onClick={() => onRevertReschedule(slot.id)}
                      className="p-1.5 px-2.5 rounded-xl bg-slate-800 border border-white/10 text-xs text-slate-400 hover:text-rose-300 hover:bg-rose-500/10"
                      title="Revert back to original timetable date"
                    >
                      <i className="fa-solid fa-undo text-xs"></i>
                    </button>

                    {/* Mark Done */}
                    <button
                      type="button"
                      onClick={() => onToggleComplete(slot.id, !isCompleted)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                        isCompleted
                          ? "bg-emerald-600 text-white"
                          : "bg-slate-800 border border-white/10 text-slate-300 hover:bg-emerald-600 hover:text-white"
                      }`}
                    >
                      <i className={`fa-solid ${isCompleted ? "fa-check-circle" : "fa-circle"}`}></i>
                      <span>{isCompleted ? "Done" : "Catch Up Done"}</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
