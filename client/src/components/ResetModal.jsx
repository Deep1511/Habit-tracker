import { useState } from "react";

export default function ResetModal({
  isOpen,
  onClose,
  onConfirmReset,
  isResetting,
}) {
  const [fromDate, setFromDate] = useState("2026-10-24");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="glass-panel-elevated w-full max-w-lg rounded-2xl overflow-hidden border border-red-500/30 bg-slate-900/95 shadow-2xl flex flex-col">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-white/10 bg-gradient-to-r from-red-950/40 via-slate-900 to-slate-900 flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-500/20 border border-red-500/30 flex items-center justify-center text-red-400">
              <i className="fa-solid fa-triangle-exclamation text-lg"></i>
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-tight">
                Fresh Start & Reset From Today
              </h2>
              <p className="text-xs text-slate-400">
                Wipe past clutter & initialize full timetable from today
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-white"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4">
          <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 text-xs text-red-200 leading-relaxed">
            <p className="font-semibold mb-1 flex items-center gap-1.5 text-red-300">
              <i className="fa-solid fa-bolt"></i>
              What this action will do:
            </p>
            <ul className="list-disc list-inside space-y-1 text-slate-300">
              <li>Wipe all outdated historical test logs and prior schedules.</li>
              <li>Seed the complete 499-slot timetable from the PDF Study Plan.</li>
              <li>Initialize day-by-day MERN Stack & Striver DSA tracking starting from today.</li>
              <li>Set your preparation kickoff benchmark to <strong>today ({fromDate})</strong>.</li>
            </ul>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">
              Launch Date Benchmark:
            </label>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="w-full rounded-xl bg-slate-950/80 border border-white/10 p-2.5 text-xs text-slate-200 focus:outline-none focus:border-red-500 font-mono"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/10 bg-slate-950/60 flex items-center justify-between">
          <span className="text-[11px] text-slate-500">
            Cannot be undone • Instant seed
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isResetting}
              className="px-3.5 py-1.5 rounded-xl text-xs font-medium text-slate-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={isResetting}
              onClick={() => onConfirmReset(fromDate)}
              className="px-4 py-1.5 rounded-xl bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white text-xs font-semibold shadow-md shadow-red-600/30 flex items-center gap-1.5 transition-all"
            >
              {isResetting ? (
                <>
                  <i className="fa-solid fa-spinner fa-spin text-xs"></i>
                  <span>Initializing...</span>
                </>
              ) : (
                <>
                  <i className="fa-solid fa-trash-can text-xs"></i>
                  <span>Wipe & Start New</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
