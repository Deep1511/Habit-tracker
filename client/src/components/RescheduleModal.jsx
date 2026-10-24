import { useState, useEffect } from "react";
import { formatLocalDate, addDaysToDateStr } from "../utils/dateUtils";

export default function RescheduleModal({
  isOpen,
  onClose,
  slot,
  onReschedule,
  onRevert,
}) {
  const [newDate, setNewDate] = useState("");
  const [newTime, setNewTime] = useState("");
  const [reason, setReason] = useState("");

  useEffect(() => {
    if (slot) {
      // Default new date to tomorrow or current slot date safely
      const todayStr = formatLocalDate(new Date());
      const tomorrowStr = addDaysToDateStr(todayStr, 1);
      setNewDate(slot.rescheduledToDate || tomorrowStr);
      setNewTime(slot.rescheduledToTime || slot.timeSlot || "");
      setReason(slot.rescheduledReason || "Shifted / Busy on scheduled date");
    }
  }, [slot]);

  if (!isOpen || !slot) return null;

  const handleQuickShift = (daysToAdd) => {
    const baseDate = slot.date || formatLocalDate(new Date());
    setNewDate(addDaysToDateStr(baseDate, daysToAdd));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newDate) return;
    onReschedule(slot.id, newDate, newTime, reason);
    onClose();
  };

  const isAlreadyRescheduled = slot.status === "rescheduled" || (slot.rescheduledToDate && slot.rescheduledToDate !== slot.originalDate);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
      <div className="glass-panel-elevated w-full max-w-md rounded-2xl overflow-hidden border border-white/15 bg-slate-900/95 shadow-2xl flex flex-col">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-white/10 flex items-start justify-between bg-gradient-to-r from-slate-900 via-amber-950/20 to-slate-900">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[11px] font-semibold tracking-wide uppercase px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                Reschedule Class
              </span>
              <span className="text-xs text-slate-400 font-mono">
                Original: {slot.originalDate || slot.date}
              </span>
            </div>
            <h2 className="text-base font-bold text-white tracking-tight">
              {slot.subject}: {slot.topic}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Teacher: <span className="text-slate-300 font-medium">{slot.teacher}</span>
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-5 space-y-4">
          {/* Quick Date Presets */}
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">
              Quick Move Presets:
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

          {/* Target Reschedule Date */}
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">
              Target Rescheduled Date:
            </label>
            <input
              type="date"
              required
              value={newDate}
              onChange={(e) => setNewDate(e.target.value)}
              className="w-full rounded-xl bg-slate-950/80 border border-white/10 p-2.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500 font-mono"
            />
          </div>

          {/* Time slot */}
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">
              Time Slot:
            </label>
            <input
              type="text"
              value={newTime}
              onChange={(e) => setNewTime(e.target.value)}
              placeholder="e.g. 3:00 PM - 4:00 PM or Morning Backup"
              className="w-full rounded-xl bg-slate-950/80 border border-white/10 p-2.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* Reason */}
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">
              Reason / Context (Optional):
            </label>
            <input
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="e.g. Batch cancelled by teacher / Personal travel / Extra practice needed"
              className="w-full rounded-xl bg-slate-950/80 border border-white/10 p-2.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* Actions */}
          <div className="pt-2 flex items-center justify-between gap-2 border-t border-white/10">
            {isAlreadyRescheduled ? (
              <button
                type="button"
                onClick={() => {
                  onRevert(slot.id);
                  onClose();
                }}
                className="px-3 py-1.5 rounded-xl border border-white/10 text-xs font-medium text-slate-400 hover:text-rose-300 hover:bg-rose-500/10 transition-all"
              >
                Revert to Original
              </button>
            ) : (
              <span className="text-[11px] text-slate-500">Zero lost lectures</span>
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-3 py-1.5 rounded-xl text-xs font-medium text-slate-400 hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-amber-600 to-orange-500 hover:from-amber-500 hover:to-orange-400 text-white text-xs font-semibold shadow-md shadow-amber-600/30 flex items-center gap-1.5 transition-all"
              >
                <i className="fa-solid fa-calendar-check text-xs"></i>
                <span>Confirm Reschedule</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
