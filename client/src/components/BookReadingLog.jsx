import { useState, useEffect, useMemo } from "react";
import {
  fetchReadingLogsApi,
  addReadingLogApi,
  deleteReadingLogApi,
  getLocalCache,
} from "../api";
import { formatLocalDate } from "../utils/dateUtils";

/**
 * Daily Book Reading & Key Learnings Log (Default: Atomic Habits)
 * Designed for low-friction daily wins: log pages read + 1 short takeaway.
 */
export default function BookReadingLog({ activeDateStr, showToast }) {
  const todayStr = activeDateStr || formatLocalDate(new Date());
  const [logs, setLogs] = useState(() => getLocalCache("reading_logs", []));
  const [bookTitle, setBookTitle] = useState("Atomic Habits");
  const [pagesRead, setPagesRead] = useState(10);
  const [pageRange, setPageRange] = useState("");
  const [takeaway, setTakeaway] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let mounted = true;
    fetchReadingLogsApi()
      .then((data) => {
        if (mounted && Array.isArray(data)) {
          setLogs(data);
        }
      })
      .catch(() => {});
    return () => {
      mounted = false;
    };
  }, []);

  const totalPages = useMemo(
    () => logs.reduce((sum, item) => sum + (Number(item.pagesRead) || 0), 0),
    [logs]
  );

  const uniqueDays = useMemo(() => {
    return new Set(logs.map((l) => l.date)).size;
  }, [logs]);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!takeaway.trim()) return;
    setSaving(true);
    const payload = {
      date: todayStr,
      bookTitle: bookTitle.trim() || "Atomic Habits",
      pagesRead: Number(pagesRead) || 0,
      pageRange: pageRange.trim(),
      takeaway: takeaway.trim(),
    };
    try {
      const saved = await addReadingLogApi(payload);
      setLogs((prev) => [saved, ...prev]);
      setTakeaway("");
      setPageRange("");
      if (showToast) showToast("📖 Reading & learning saved!", "success");
    } catch (err) {
      const fallback = { ...payload, id: `read_${Date.now()}` };
      setLogs((prev) => [fallback, ...prev]);
      setTakeaway("");
      setPageRange("");
      if (showToast) showToast("Saved locally!", "info");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    setLogs((prev) => prev.filter((item) => item.id !== id));
    try {
      await deleteReadingLogApi(id);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="glass-panel p-4 sm:p-5 rounded-2xl border border-slate-400/15 bg-[#182125]/90 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-400/10 pb-3">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-400/25 text-[10px] font-semibold uppercase tracking-wider">
              1% Better Daily
            </span>
            <h3 className="text-sm sm:text-base font-semibold text-[#e5eae8] flex items-center gap-2">
              <i className="fa-solid fa-book-open text-emerald-300/80"></i>
              <span>Daily Book Reading &amp; Key Learnings Log</span>
            </h3>
          </div>
          <p className="text-xs text-[#93a3a8] mt-1">
            Even 5–10 pages of <strong className="text-emerald-200 font-medium">Atomic Habits</strong> + 1 line of what you learned counts as a win.
          </p>
        </div>

        <div className="flex items-center gap-2.5 text-xs">
          <div className="px-3 py-1.5 rounded-xl bg-[#131a1d] border border-slate-400/10 text-center">
            <span className="text-sm font-semibold text-emerald-200 font-mono block">{totalPages}</span>
            <span className="text-[10px] text-[#93a3a8]">Total Pages</span>
          </div>
          <div className="px-3 py-1.5 rounded-xl bg-[#131a1d] border border-slate-400/10 text-center">
            <span className="text-sm font-semibold text-teal-200 font-mono block">{uniqueDays}</span>
            <span className="text-[10px] text-[#93a3a8]">Days Read</span>
          </div>
        </div>
      </div>

      {/* Add Reading Entry Form */}
      <form onSubmit={handleSave} className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div>
            <label className="text-[11px] font-medium text-[#cbd5d3] block mb-1">
              Book Name
            </label>
            <input
              type="text"
              value={bookTitle}
              onChange={(e) => setBookTitle(e.target.value)}
              placeholder="Atomic Habits"
              className="w-full rounded-xl glass-input px-3 py-2 text-xs"
            />
          </div>

          <div>
            <label className="text-[11px] font-medium text-[#cbd5d3] block mb-1">
              Pages Read Today
            </label>
            <div className="flex items-center gap-1.5">
              <input
                type="number"
                min="0"
                value={pagesRead}
                onChange={(e) => setPagesRead(e.target.value)}
                className="w-20 rounded-xl glass-input px-2.5 py-2 text-xs font-mono"
              />
              {[5, 10, 15].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setPagesRead(preset)}
                  className={`px-2 py-1.5 rounded-lg text-[11px] font-medium border transition-all ${
                    Number(pagesRead) === preset
                      ? "bg-emerald-500/25 border-emerald-400/40 text-emerald-200"
                      : "bg-[#131a1d] border-slate-400/15 text-[#93a3a8] hover:text-[#e5eae8]"
                  }`}
                >
                  {preset}p
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-[11px] font-medium text-[#cbd5d3] block mb-1">
              Page Range (Optional)
            </label>
            <input
              type="text"
              value={pageRange}
              onChange={(e) => setPageRange(e.target.value)}
              placeholder="e.g. p. 1 - 12"
              className="w-full rounded-xl glass-input px-3 py-2 text-xs"
            />
          </div>
        </div>

        <div>
          <label className="text-[11px] font-medium text-[#cbd5d3] block mb-1">
            What did you learn today? (1–2 lines)
          </label>
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="text"
              required
              value={takeaway}
              onChange={(e) => setTakeaway(e.target.value)}
              placeholder="e.g. Systems beat goals — focus on making the habit obvious & 2-minute easy."
              className="flex-1 rounded-xl glass-input px-3 py-2 text-xs placeholder-[#6f7f85]"
            />
            <button
              type="submit"
              disabled={saving || !takeaway.trim()}
              className="px-4 py-2 rounded-xl bg-emerald-600/80 hover:bg-emerald-600 disabled:opacity-50 text-white text-xs font-semibold flex items-center justify-center gap-1.5 whitespace-nowrap transition-all"
            >
              <i className="fa-solid fa-plus text-[11px]"></i>
              <span>{saving ? "Saving..." : "Log Today's Learning"}</span>
            </button>
          </div>
        </div>
      </form>

      {/* Recent Logs List */}
      {logs.length > 0 && (
        <div className="space-y-2 pt-2 border-t border-slate-400/10 max-h-60 overflow-y-auto">
          {logs.slice(0, 10).map((item) => (
            <div
              key={item.id}
              className="p-2.5 rounded-xl bg-[#131a1d] border border-slate-400/10 flex items-start justify-between gap-3 text-xs"
            >
              <div className="space-y-0.5 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-mono text-[10px] text-[#93a3a8] bg-[#1a2228] px-2 py-0.5 rounded">
                    {item.date}
                  </span>
                  <span className="font-semibold text-emerald-200">{item.bookTitle}</span>
                  <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-teal-500/15 text-teal-200 border border-teal-400/20">
                    +{item.pagesRead} pages {item.pageRange ? `(${item.pageRange})` : ""}
                  </span>
                </div>
                <p className="text-[#cbd5d3] leading-relaxed pt-0.5">
                  💡 {item.takeaway}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleDelete(item.id)}
                className="text-[#6f7f85] hover:text-rose-300 p-1 transition-colors"
                title="Delete entry"
              >
                <i className="fa-solid fa-trash text-[11px]"></i>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
