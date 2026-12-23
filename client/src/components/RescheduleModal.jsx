import { useState, useEffect } from "react";
import { formatLocalDate, addDaysToDateStr } from "../utils/dateUtils";

export default function RescheduleModal({
  isOpen,
  onClose,
  slot,
  onReschedule,
  onCascadeSubject,
  onEditSlot,
  onRevert,
}) {
  const [mode, setMode] = useState("timing"); // 'timing' | 'shift' | 'cancel'
  const [newDate, setNewDate] = useState("");
  const [newTime, setNewTime] = useState("");
  const [topicText, setTopicText] = useState("");
  const [teacherText, setTeacherText] = useState("");
  const [reason, setReason] = useState("");

  useEffect(() => {
    if (slot) {
      const todayStr = formatLocalDate(new Date());
      const baseDate = slot.date || todayStr;
      setNewDate(slot.rescheduledToDate || addDaysToDateStr(baseDate, 1));
      setNewTime(slot.rescheduledToTime || slot.timeSlot || "");
      setTopicText(slot.topic || "");
      setTeacherText(slot.teacher || "");
      setReason(slot.rescheduledReason || "");

      if (slot.status === "cancelled") setMode("cancel");
      else if (slot.status === "rescheduled") setMode("shift");
      else setMode("timing");
    }
  }, [slot]);

  if (!isOpen || !slot) return null;

  const handleQuickShift = (daysToAdd) => {
    const baseDate = slot.date || formatLocalDate(new Date());
    setNewDate(addDaysToDateStr(baseDate, daysToAdd));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === "timing") {
      onEditSlot(slot.id, {
        timeSlot: newTime.trim() || slot.timeSlot,
        topic: topicText.trim() || slot.topic,
        teacher: teacherText.trim() || slot.teacher,
        rescheduledReason: reason.trim(),
      });
      onClose();
      return;
    }

    if (mode === "shift") {
      if (!newDate) return;
      onReschedule(
        slot.id,
        newDate,
        newTime.trim() || slot.timeSlot,
        reason.trim() || "Topic shifted to another date",
        topicText.trim() || slot.topic
      );
      onClose();
      return;
    }

    if (mode === "cancel") {
      onEditSlot(slot.id, {
        status: "cancelled",
        rescheduledReason: reason.trim() || "Class cancelled",
      });
      onClose();
    }
  };

  const isModified =
    slot.status === "rescheduled" ||
    slot.status === "cancelled" ||
    (slot.rescheduledToDate && slot.rescheduledToDate !== slot.originalDate);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
      <div className="glass-panel-elevated w-full max-w-lg rounded-2xl overflow-hidden border border-white/15 bg-slate-900/95 shadow-2xl flex flex-col">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-white/10 flex items-start justify-between bg-gradient-to-r from-slate-900 via-amber-950/20 to-slate-900">
          <div>
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className="text-[11px] font-semibold tracking-wide uppercase px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                Edit / Cancel / Shift Class
              </span>
              <span className="text-xs text-slate-400 font-mono">
                Date: {slot.date}
              </span>
              {slot.originalDate && slot.originalDate !== slot.date && (
                <span className="text-[10px] text-slate-500 font-mono">
                  (Orig: {slot.originalDate})
                </span>
              )}
            </div>
            <h2 className="text-base font-bold text-white tracking-tight">
              {slot.subject}: {slot.topic}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Faculty: <span className="text-slate-300 font-medium">{slot.teacher}</span> •{" "}
              <span className="font-mono text-slate-300">{slot.timeSlot}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        {/* Mode Switcher */}
        <div className="px-4 sm:px-5 pt-4">
          <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-950/80 border border-white/10">
            <button
              type="button"
              onClick={() => setMode("timing")}
              className={`py-2 px-2 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
                mode === "timing"
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <i className="fa-regular fa-clock text-[11px]"></i>
              <span>Timing / Edit</span>
            </button>
            <button
              type="button"
              onClick={() => setMode("shift")}
              className={`py-2 px-2 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
                mode === "shift"
                  ? "bg-amber-600 text-white shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <i className="fa-solid fa-calendar-day text-[11px]"></i>
              <span>Shift Date</span>
            </button>
            <button
              type="button"
              onClick={() => setMode("cancel")}
              className={`py-2 px-2 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-1.5 ${
                mode === "cancel"
                  ? "bg-rose-600 text-white shadow-sm"
                  : "text-slate-400 hover:text-rose-300"
              }`}
            >
              <i className="fa-solid fa-ban text-[11px]"></i>
              <span>Cancel Class</span>
            </button>
          </div>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-5 space-y-4">
          {mode === "shift" && (
            <>
              {onCascadeSubject && (
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-400/25 space-y-2">
                  <div className="text-xs font-semibold text-amber-200 flex items-center gap-1.5">
                    <i className="fa-solid fa-forward-step"></i>
                    <span>Teacher Cancelled / Whole Subject Delayed?</span>
                  </div>
                  <p className="text-[11px] text-[#cbd5d3] leading-relaxed">
                    Instead of colliding with tomorrow&apos;s class, push this topic AND all upcoming <strong>{slot.subject}</strong> classes forward by 1 lecture day automatically.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onCascadeSubject(
                        slot.id,
                        reason.trim() || `${slot.subject} batch shifted +1 lecture`
                      );
                      onClose();
                    }}
                    className="w-full py-2 px-3 rounded-lg bg-amber-600/80 hover:bg-amber-600 text-white text-xs font-semibold transition-all flex items-center justify-center gap-1.5"
                  >
                    <i className="fa-solid fa-layer-group text-[11px]"></i>
                    <span>Push All Upcoming {slot.subject} Classes +1 Day (No Clash)</span>
                  </button>
                </div>
              )}

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                  Or Shift ONLY This Lecture (e.g. to Weekend):
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => handleQuickShift(1)}
                    className="py-1.5 px-2 rounded-lg bg-slate-800/80 border border-white/10 text-xs text-slate-300 hover:bg-slate-700 hover:text-white transition-all text-center"
                  >
                    Tomorrow (+1d)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickShift(2)}
                    className="py-1.5 px-2 rounded-lg bg-slate-800/80 border border-white/10 text-xs text-slate-300 hover:bg-slate-700 hover:text-white transition-all text-center"
                  >
                    In 2 Days (+2d)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickShift(7)}
                    className="py-1.5 px-2 rounded-lg bg-slate-800/80 border border-white/10 text-xs text-slate-300 hover:bg-slate-700 hover:text-white transition-all text-center"
                  >
                    Next Week (+7d)
                  </button>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                  New Class Date:
                </label>
                <input
                  type="date"
                  required
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="w-full rounded-xl bg-slate-950/80 border border-white/10 p-2.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500 font-mono"
                />
              </div>
            </>
          )}

          {mode !== "cancel" && (
            <>
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                  Class Timing:
                </label>
                <input
                  type="text"
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  placeholder="e.g. 04:00 PM - 05:00 PM"
                  className="w-full rounded-xl bg-slate-950/80 border border-white/10 p-2.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                  Topic Name:
                </label>
                <input
                  type="text"
                  value={topicText}
                  onChange={(e) => setTopicText(e.target.value)}
                  placeholder="Edit topic name if syllabus shifted"
                  className="w-full rounded-xl bg-slate-950/80 border border-white/10 p-2.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </>
          )}

          {mode === "timing" && (
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1.5">
                Faculty Name:
              </label>
              <input
                type="text"
                value={teacherText}
                onChange={(e) => setTeacherText(e.target.value)}
                placeholder="Teacher / Faculty name"
                className="w-full rounded-xl bg-slate-950/80 border border-white/10 p-2.5 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
              />
            </div>
          )}

          {mode === "cancel" && (
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/25 text-xs text-rose-200 space-y-2">
              <p className="font-semibold flex items-center gap-1.5 text-rose-300">
                <i className="fa-solid fa-circle-info"></i>
                Class Cancelled?
              </p>
              <p className="text-[11px] text-slate-300 leading-relaxed">
                If this topic is cancelled today and shifted to another day, click{" "}
                <button
                  type="button"
                  onClick={() => {
                    setReason((r) => r || "Class cancelled today — topic shifted");
                    setMode("shift");
                  }}
                  className="underline text-amber-300 font-semibold hover:text-amber-200"
                >
                  Shift Topic to Another Date →
                </button>
                . Or confirm below to mark today&apos;s class as Cancelled.
              </p>
            </div>
          )}

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">
              {mode === "cancel" ? "Cancel Reason:" : "Reason / Note (Optional):"}
            </label>
            <input
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder={
                mode === "cancel"
                  ? "e.g. Faculty unavailable / Holiday / Cancelled"
                  : mode === "timing"
                  ? "e.g. Timing changed from 11 AM to 4 PM"
                  : "e.g. Shifted to next working day"
              }
              className="w-full rounded-xl bg-slate-950/80 border border-white/10 p-2.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* Actions */}
          <div className="pt-2 flex items-center justify-between gap-2 border-t border-white/10 flex-wrap">
            {isModified ? (
              <button
                type="button"
                onClick={() => {
                  onRevert(slot.id);
                  onClose();
                }}
                className="px-3 py-1.5 rounded-xl border border-white/10 text-xs font-medium text-emerald-300 hover:bg-emerald-500/10 transition-all"
              >
                ↺ Restore Original
              </button>
            ) : (
              <span className="text-[11px] text-slate-500">Flexible batch control</span>
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-3 py-1.5 rounded-xl text-xs font-medium text-slate-400 hover:text-white"
              >
                Close
              </button>
              <button
                type="submit"
                className={`px-4 py-1.5 rounded-xl text-white text-xs font-semibold shadow-md flex items-center gap-1.5 transition-all ${
                  mode === "cancel"
                    ? "bg-rose-600 hover:bg-rose-500 shadow-rose-600/30"
                    : mode === "timing"
                    ? "bg-indigo-600 hover:bg-indigo-500 shadow-indigo-600/30"
                    : "bg-gradient-to-r from-amber-600 to-orange-500 hover:from-amber-500 hover:to-orange-400 shadow-amber-600/30"
                }`}
              >
                <i
                  className={`fa-solid ${
                    mode === "cancel"
                      ? "fa-ban"
                      : mode === "timing"
                      ? "fa-check"
                      : "fa-calendar-check"
                  } text-xs`}
                ></i>
                <span>
                  {mode === "cancel"
                    ? "Mark Cancelled"
                    : mode === "timing"
                    ? "Save Timing / Edit"
                    : "Shift Topic"}
                </span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
