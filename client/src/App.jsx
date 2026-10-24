import { useState, useEffect, useCallback, useMemo } from "react";
import {
  fetchSchedule,
  updateScheduleSlot,
  rescheduleSlotApi,
  revertRescheduleApi,
  resetAllScheduleApi,
  fetchSubjectsSummary,
  addCustomTopicApi,
  getLocalCache,
  setLocalCache,
} from "./api";
import { SUBJECT_METADATA } from "./data/scheduleMasterData";
import { formatLocalDate } from "./utils/dateUtils";
import HeaderBar from "./components/HeaderBar";
import DailyScheduleView from "./components/DailyScheduleView";
import SubjectVaultView from "./components/SubjectVaultView";
import MernTrackView from "./components/MernTrackView";
import RescheduledBacklogView from "./components/RescheduledBacklogView";
import NoteModal from "./components/NoteModal";
import RescheduleModal from "./components/RescheduleModal";
import ResetModal from "./components/ResetModal";
import TopicDetailModal from "./components/TopicDetailModal";
import NaukriProManager from "./components/NaukriProManager";
import DailyBioRoutineHub from "./components/DailyBioRoutineHub";

export default function App() {
  // Active Navigation Tab
  const [activeTab, setActiveTab] = useState("schedule");

  // Timezone-safe Today Date Benchmark (e.g. 2026-10-24)
  const todayStr = useMemo(() => formatLocalDate(new Date()), []);
  const [activeDateStr, setActiveDateStr] = useState(todayStr);

  // Core Data States
  const [allSlots, setAllSlots] = useState(() => getLocalCache("all_slots", []));
  const [subjectsSummary, setSubjectsSummary] = useState(() => getLocalCache("subjects_summary", []));
  const [loading, setLoading] = useState(true);

  // Modals
  const [noteSlot, setNoteSlot] = useState(null);
  const [detailSlot, setDetailSlot] = useState(null);
  const [rescheduleSlot, setRescheduleSlot] = useState(null);
  const [showResetModal, setShowResetModal] = useState(false);
  const [isResetting, setIsResetting] = useState(false);


  // Toast Notifications
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  }, []);

  // Fetch Full Schedule & Subject Summaries
  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const [scheduleData, summaryData] = await Promise.all([
        fetchSchedule(),
        fetchSubjectsSummary(),
      ]);

      if (Array.isArray(scheduleData) && scheduleData.length > 0) {
        setAllSlots(scheduleData);
        setLocalCache("all_slots", scheduleData);
      }
      if (Array.isArray(summaryData) && summaryData.length > 0) {
        setSubjectsSummary(summaryData);
        setLocalCache("subjects_summary", summaryData);
      }
    } catch (err) {
      console.error("Failed to load schedule from server:", err);
      showToast("Connected via local cache mode", "info");
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // Slots for the active selected day
  const daySlots = useMemo(() => {
    return allSlots.filter((slot) => slot.date === activeDateStr);
  }, [allSlots, activeDateStr]);

  // Overall statistics
  const stats = useMemo(() => {
    const todaySlots = allSlots.filter((s) => s.date === todayStr);
    const todayDone = todaySlots.filter((s) => s.status === "completed").length;
    const todayTotal = todaySlots.length;

    const totalSlots = allSlots.length;
    const totalNotes = allSlots.filter((s) => s.isNoteTaken).length;
    const notesTakenPercent = totalSlots > 0 ? Math.round((totalNotes / totalSlots) * 100) : 0;

    const doubtsCount = allSlots.filter((s) => s.understanding === "doubt").length;

    return {
      todayDone,
      todayTotal,
      notesTakenPercent,
      doubtsCount,
    };
  }, [allSlots, todayStr]);

  // 1. Toggle Complete
  const handleToggleComplete = async (slotId, isCompleted) => {
    const newStatus = isCompleted ? "completed" : "scheduled";
    // Optimistic UI update
    setAllSlots((prev) =>
      prev.map((s) => (s.id === slotId ? { ...s, status: newStatus } : s))
    );
    setDetailSlot((prev) => (prev && prev.id === slotId ? { ...prev, status: newStatus } : prev));
    showToast(isCompleted ? "✓ Class marked completed!" : "Marked as pending", "success");

    try {
      await updateScheduleSlot(slotId, { status: newStatus });
      // Update subjects summary
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  // 2. Toggle Notes Taken
  const handleToggleNoteTaken = async (slotId, isNoteTaken) => {
    setAllSlots((prev) =>
      prev.map((s) => (s.id === slotId ? { ...s, isNoteTaken } : s))
    );
    setDetailSlot((prev) => (prev && prev.id === slotId ? { ...prev, isNoteTaken } : prev));
    showToast(isNoteTaken ? "📝 Notes marked as taken!" : "Notes marked pending", "info");

    try {
      await updateScheduleSlot(slotId, { isNoteTaken });
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  // 3. Change Understanding Level
  const handleChangeUnderstanding = async (slotId, understanding) => {
    setAllSlots((prev) =>
      prev.map((s) => (s.id === slotId ? { ...s, understanding } : s))
    );
    setDetailSlot((prev) => (prev && prev.id === slotId ? { ...prev, understanding } : prev));
    if (understanding === "doubt") {
      showToast("⚠️ Marked as Doubt! Prioritized in Subject Vault", "warning");
    } else if (understanding === "understood") {
      showToast("🌟 Marked as Understood! Keep going!", "success");
    }

    try {
      await updateScheduleSlot(slotId, { understanding });
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  // 3b. Save Detail Notes from TopicDetailModal
  const handleSaveDetailNotes = async (slotId, notes) => {
    const isNoteTaken = notes.trim().length > 0;
    setAllSlots((prev) =>
      prev.map((s) => (s.id === slotId ? { ...s, notes, isNoteTaken } : s))
    );
    setDetailSlot((prev) => (prev && prev.id === slotId ? { ...prev, notes, isNoteTaken } : prev));
    showToast("Topic notes saved successfully!", "success");

    try {
      await updateScheduleSlot(slotId, { notes, isNoteTaken });
      loadData();
    } catch (err) {
      console.error(err);
    }
  };


  // 4. Save Notes & Doubts from Modal
  const handleSaveNote = async (updatedSlot) => {
    setAllSlots((prev) =>
      prev.map((s) => (s.id === updatedSlot.id ? { ...s, ...updatedSlot } : s))
    );
    showToast("Notes & Doubts saved successfully!", "success");

    try {
      await updateScheduleSlot(updatedSlot.id, {
        notes: updatedSlot.notes,
        understanding: updatedSlot.understanding,
        isNoteTaken: updatedSlot.isNoteTaken,
      });
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  // 5. Reschedule Class
  const handleReschedule = async (slotId, newDate, newTime, reason) => {
    try {
      const res = await rescheduleSlotApi(slotId, newDate, newTime, reason);
      showToast(`Class rescheduled to ${newDate}!`, "success");
      await loadData();
      setActiveDateStr(newDate);
    } catch (err) {
      console.error(err);
      showToast("Failed to reschedule: " + err.message, "error");
    }
  };

  // 6. Revert Rescheduled Class
  const handleRevertReschedule = async (slotId) => {
    try {
      await revertRescheduleApi(slotId);
      showToast("Class restored to original date!", "info");
      await loadData();
    } catch (err) {
      console.error(err);
    }
  };

  // 7. Reset All & Start Fresh from Today
  const handleResetAll = async (fromDate) => {
    try {
      setIsResetting(true);
      const res = await resetAllScheduleApi(fromDate);
      showToast(res.message || "Fresh schedule initialized from today!", "success");
      setShowResetModal(false);
      setActiveDateStr(fromDate);
      await loadData();
    } catch (err) {
      console.error(err);
      showToast("Reset failed: " + err.message, "error");
    } finally {
      setIsResetting(false);
    }
  };

  // 8. Add Custom Topic to Subject Vault
  const handleAddCustomTopic = async (topicData) => {
    try {
      await addCustomTopicApi(topicData);
      showToast("Custom topic added to vault!", "success");
      await loadData();
    } catch (err) {
      console.error(err);
      showToast("Failed to add custom topic", "error");
    }
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed top-5 right-5 z-50 animate-bounce">
          <div
            className={`px-4 py-2.5 rounded-2xl shadow-2xl backdrop-blur-xl border text-xs font-semibold flex items-center gap-2.5 ${
              toast.type === "warning"
                ? "bg-rose-500/90 text-white border-rose-400"
                : toast.type === "info"
                ? "bg-indigo-600/90 text-white border-indigo-400"
                : "bg-emerald-600/90 text-white border-emerald-400"
            }`}
          >
            <i
              className={`fa-solid ${
                toast.type === "warning"
                  ? "fa-triangle-exclamation"
                  : toast.type === "info"
                  ? "fa-circle-info"
                  : "fa-circle-check"
              }`}
            ></i>
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* Top Header & Navigation Bar */}
      <HeaderBar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenReset={() => setShowResetModal(true)}
        stats={stats}
        activeDateStr={activeDateStr}
        onDateChange={setActiveDateStr}
      />

      {/* Main Workspace Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8">
        {activeTab === "schedule" && (
          <DailyScheduleView
            slots={daySlots}
            allSlots={allSlots}
            activeDateStr={activeDateStr}
            onDateChange={setActiveDateStr}
            onToggleComplete={handleToggleComplete}
            onToggleNoteTaken={handleToggleNoteTaken}
            onChangeUnderstanding={handleChangeUnderstanding}
            onOpenNoteModal={setNoteSlot}
            onOpenRescheduleModal={setRescheduleSlot}
            onOpenTopicDetailModal={setDetailSlot}
            loading={loading}
          />
        )}

        {activeTab === "routine" && (
          <DailyBioRoutineHub activeDateStr={activeDateStr} />
        )}

        {activeTab === "subjects" && (
          <SubjectVaultView
            subjectsSummary={subjectsSummary}
            onOpenNoteModal={setNoteSlot}
            onOpenRescheduleModal={setRescheduleSlot}
            onOpenTopicDetailModal={setDetailSlot}
            onToggleComplete={handleToggleComplete}
            onToggleNoteTaken={handleToggleNoteTaken}
            onChangeUnderstanding={handleChangeUnderstanding}
            onAddCustomTopic={handleAddCustomTopic}
            loading={loading}
          />
        )}

        {activeTab === "mern" && (
          <MernTrackView
            slots={allSlots}
            onOpenNoteModal={setNoteSlot}
            onToggleComplete={handleToggleComplete}
            onToggleNoteTaken={handleToggleNoteTaken}
            onChangeUnderstanding={handleChangeUnderstanding}
            onNavigateToNaukri={() => setActiveTab("naukri")}
            onOpenTopicDetailModal={setDetailSlot}
          />
        )}

        {activeTab === "naukri" && (
          <NaukriProManager showToast={showToast} onNavigateTab={setActiveTab} />
        )}

        {activeTab === "rescheduled" && (
          <RescheduledBacklogView
            slots={allSlots}
            onOpenRescheduleModal={setRescheduleSlot}
            onOpenNoteModal={setNoteSlot}
            onRevertReschedule={handleRevertReschedule}
            onToggleComplete={handleToggleComplete}
            onOpenTopicDetailModal={setDetailSlot}
            onDateChange={(date) => {
              setActiveDateStr(date);
              setActiveTab("schedule");
            }}
          />
        )}
      </main>

      {/* Rich Topic Detail & Syllabus Action Modal */}
      <TopicDetailModal
        isOpen={!!detailSlot}
        onClose={() => setDetailSlot(null)}
        slot={detailSlot}
        onToggleComplete={handleToggleComplete}
        onToggleNoteTaken={handleToggleNoteTaken}
        onChangeUnderstanding={handleChangeUnderstanding}
        onSaveNotes={handleSaveDetailNotes}
        onOpenReschedule={setRescheduleSlot}
      />

      {/* Note & Doubt Modal */}
      <NoteModal
        isOpen={!!noteSlot}
        onClose={() => setNoteSlot(null)}
        slot={noteSlot}
        onSave={handleSaveNote}
      />

      {/* Reschedule Modal */}
      <RescheduleModal
        isOpen={!!rescheduleSlot}
        onClose={() => setRescheduleSlot(null)}
        slot={rescheduleSlot}
        onReschedule={handleReschedule}
        onRevert={handleRevertReschedule}
      />

      {/* Reset Modal */}
      <ResetModal
        isOpen={showResetModal}
        onClose={() => setShowResetModal(false)}
        onConfirmReset={handleResetAll}
        isResetting={isResetting}
      />
    </div>
  );
}

