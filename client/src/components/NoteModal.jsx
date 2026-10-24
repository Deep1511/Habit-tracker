import { useState, useEffect } from "react";

export default function NoteModal({
  isOpen,
  onClose,
  slot,
  onSave,
}) {
  const [notes, setNotes] = useState("");
  const [understanding, setUnderstanding] = useState("pending");
  const [isNoteTaken, setIsNoteTaken] = useState(false);

  useEffect(() => {
    if (slot) {
      setNotes(slot.notes || "");
      setUnderstanding(slot.understanding || "pending");
      setIsNoteTaken(!!slot.isNoteTaken);
    }
  }, [slot]);

  if (!isOpen || !slot) return null;

  const handleSave = () => {
    onSave({
      ...slot,
      notes,
      understanding,
      isNoteTaken,
    });
    onClose();
  };

  const insertSnippet = (snippet) => {
    setNotes((prev) => (prev ? `${prev}\n${snippet}` : snippet));
    setIsNoteTaken(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
      <div className="glass-panel-elevated w-full max-w-xl rounded-2xl overflow-hidden border border-white/15 bg-slate-900/95 shadow-2xl flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-white/10 flex items-start justify-between bg-gradient-to-r from-slate-900 via-indigo-950/30 to-slate-900">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[11px] font-semibold tracking-wide uppercase px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                {slot.subject}
              </span>
              <span className="text-xs text-slate-400 font-mono">
                {slot.timeSlot} • {slot.date}
              </span>
            </div>
            <h2 className="text-lg font-bold text-white tracking-tight">
              {slot.topic}
            </h2>
            <p className="text-xs text-slate-400 flex items-center gap-1.5 mt-0.5">
              <i className="fa-solid fa-chalkboard-user text-slate-500"></i>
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

        {/* Modal Body */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-4 flex-1">
          {/* Quick Understanding Selector */}
          <div>
            <label className="text-xs font-semibold text-slate-300 block mb-1.5">
              Topic Comprehension & Status:
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => {
                  setUnderstanding("understood");
                  setIsNoteTaken(true);
                }}
                className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                  understanding === "understood"
                    ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-300 shadow-sm"
                    : "bg-slate-800/60 border-white/5 text-slate-400 hover:text-slate-200"
                }`}
              >
                <i className="fa-solid fa-circle-check text-emerald-400"></i>
                <span>Understood</span>
              </button>

              <button
                type="button"
                onClick={() => setUnderstanding("partially")}
                className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                  understanding === "partially"
                    ? "bg-amber-500/20 border-amber-500/50 text-amber-300 shadow-sm"
                    : "bg-slate-800/60 border-white/5 text-slate-400 hover:text-slate-200"
                }`}
              >
                <i className="fa-solid fa-circle-half-stroke text-amber-400"></i>
                <span>Partially</span>
              </button>

              <button
                type="button"
                onClick={() => setUnderstanding("doubt")}
                className={`py-2 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                  understanding === "doubt"
                    ? "bg-rose-500/25 border-rose-500/60 text-rose-300 shadow-sm ring-1 ring-rose-500/30"
                    : "bg-slate-800/60 border-white/5 text-slate-400 hover:text-slate-200"
                }`}
              >
                <i className="fa-solid fa-circle-exclamation text-rose-400"></i>
                <span>Doubt / Help</span>
              </button>
            </div>
            {understanding === "doubt" && (
              <p className="text-[11px] text-rose-400/90 mt-1.5 flex items-center gap-1">
                <i className="fa-solid fa-triangle-exclamation"></i>
                This topic will be prioritized in your <strong>Subject Doubt Vault</strong> for revision.
              </p>
            )}
          </div>

          {/* Notes Taken Toggle */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-800/60 border border-white/5">
            <div className="flex items-center gap-2.5">
              <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${isNoteTaken ? "bg-emerald-500/20 text-emerald-400" : "bg-slate-700 text-slate-400"}`}>
                <i className="fa-solid fa-book"></i>
              </div>
              <div>
                <span className="text-xs font-semibold text-slate-200 block">Class Notes Taken?</span>
                <span className="text-[11px] text-slate-400">Mark whether you have written / stored notes for this class</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsNoteTaken(!isNoteTaken)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                isNoteTaken
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "bg-slate-700 text-slate-300 hover:bg-slate-600"
              }`}
            >
              {isNoteTaken ? "✓ Notes Taken" : "Pending"}
            </button>
          </div>

          {/* Note / Doubt Text Area */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-slate-300">
                Notes, Doubts & Key Formulas:
              </label>
              {/* Quick tags */}
              <div className="flex items-center gap-1 text-[10px]">
                <button
                  type="button"
                  onClick={() => insertSnippet("❓ [DOUBT]: ")}
                  className="px-2 py-0.5 rounded bg-rose-500/15 text-rose-300 border border-rose-500/20 hover:bg-rose-500/25"
                >
                  + Doubt
                </button>
                <button
                  type="button"
                  onClick={() => insertSnippet("📐 [FORMULA]: ")}
                  className="px-2 py-0.5 rounded bg-sky-500/15 text-sky-300 border border-sky-500/20 hover:bg-sky-500/25"
                >
                  + Formula
                </button>
                <button
                  type="button"
                  onClick={() => insertSnippet("⚡ [SHORTCUT]: ")}
                  className="px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/20 hover:bg-amber-500/25"
                >
                  + Shortcut
                </button>
              </div>
            </div>
            <textarea
              value={notes}
              onChange={(e) => {
                setNotes(e.target.value);
                if (e.target.value.trim().length > 0) setIsNoteTaken(true);
              }}
              rows={6}
              placeholder="Write your class takeaways, formulas, doubts, or specific questions here..."
              className="w-full rounded-xl bg-slate-950/80 border border-white/10 p-3 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 font-mono leading-relaxed resize-none"
            ></textarea>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-white/10 bg-slate-950/50 flex items-center justify-between">
          <span className="text-[11px] text-slate-500">
            {notes.length} characters • Auto-synced
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3 py-1.5 rounded-xl text-xs font-medium text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md shadow-indigo-600/30 flex items-center gap-1.5 transition-all"
            >
              <i className="fa-solid fa-floppy-disk text-xs"></i>
              <span>Save Note</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
