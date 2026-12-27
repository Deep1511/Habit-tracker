import { useState, useEffect, useCallback, useMemo } from "react";
import {
  fetchSchedule,
  updateScheduleSlot,
  rescheduleSlotApi,
  cascadeSubjectApi,
  revertRescheduleApi,
  resetAllScheduleApi,
  fetchSubjectsSummary,
  addCustomTopicApi,
  getLocalCache,
  setLocalCache,
} from "./api";
import { formatLocalDate } from "./utils/dateUtils";
import HeaderBar from "./components/HeaderBar";
import DailyScheduleView from "./components/DailyScheduleView";
import SubjectVaultView from "./components/SubjectVaultView";
import MernTrackView from "./components/MernTrackView";
import NoteModal from "./components/NoteModal";
import RescheduleModal from "./components/RescheduleModal";
import ResetModal from "./components/ResetModal";
import DailyBioRoutineHub from "./components/DailyBioRoutineHub";

export default function App() {
  const [activeTab, setActiveTab] = useState("schedule");
  const todayStr = useMemo(() => formatLocalDate(new Date()), []);
  const [activeDateStr, setActiveDateStr] = useState(todayStr);

  const [allSlots, setAllSlots] = useState(() => getLocalCache("all_slots", []));
  const [subjectsSummary, setSubjectsSummary] = useState(() =>
    getLocalCache("subjects_summary", [])
  );
  const [loading, setLoading] = useState(true);

  const [noteSlot, setNoteSlot] = useState(null);
  const [rescheduleSlot, setRescheduleSlot] = useState(null);
  const [showResetModal, setShowResetModal] = useState(false);
  const [isResetting, setIsResetting] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }, []);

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
      showToast("Offline cache mode", "info");
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const daySlots = useMemo(
    () => allSlots.filter((slot) => slot.date === activeDateStr),
    [allSlots, activeDateStr]
  );

  const stats = useMemo(() => {
    const todaySlots = allSlots.filter((s) => s.date === todayStr);
    const todayDone = todaySlots.filter((s) => s.status === "completed").length;
    const todayTotal = todaySlots.length;
    const totalSlots = allSlots.length;
    const totalNotes = allSlots.filter((s) => s.isNoteTaken).length;
    const notesTakenPercent =
      totalSlots > 0 ? Math.round((totalNotes / totalSlots) * 100) : 0;
    const doubtsCount = allSlots.filter((s) => s.understanding === "doubt").length;

    return { todayDone, todayTotal, notesTakenPercent, doubtsCount };
  }, [allSlots, todayStr]);

  const handleToggleComplete = async (slotId, isCompleted) => {
    const newStatus = isCompleted ? "completed" : "scheduled";
    setAllSlots((prev) =>
      prev.map((s) => (s.id === slotId ? { ...s, status: newStatus } : s))
    );
    showToast(isCompleted ? "Marked done" : "Marked pending", "success");

    try {
      await updateScheduleSlot(slotId, { status: newStatus });
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleChangeUnderstanding = async (slotId, understanding) => {
    setAllSlots((prev) =>
      prev.map((s) => (s.id === slotId ? { ...s, understanding } : s))
    );
    showToast(
      understanding === "doubt" ? "Flagged as Doubt" : "Marked Understood",
      understanding === "doubt" ? "warning" : "success"
    );

    try {
      await updateScheduleSlot(slotId, { understanding });
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveNote = async (updatedSlot) => {
    setAllSlots((prev) =>
      prev.map((s) => (s.id === updatedSlot.id ? { ...s, ...updatedSlot } : s))
    );
    showToast("Notes saved", "success");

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

  const handleReschedule = async (slotId, newDate, newTime, reason, newTopic) => {
    try {
      await rescheduleSlotApi(slotId, newDate, newTime, reason, newTopic);
      showToast(`Topic shifted to ${newDate}`, "success");
      await loadData();
      setActiveDateStr(newDate);
    } catch (err) {
      console.error(err);
      showToast("Failed to shift class: " + err.message, "warning");
    }
  };

  const handleCascadeSubject = async (slotId, reason) => {
    try {
      const res = await cascadeSubjectApi(slotId, reason);
      showToast(res.message || "Subject classes shifted forward by 1 day", "success");
      await loadData();
      if (res.firstMovedTo) setActiveDateStr(res.firstMovedTo);
    } catch (err) {
      console.error(err);
      showToast("Failed to shift subject: " + err.message, "warning");
    }
  };

  const handleEditSlot = async (slotId, updates) => {
    setAllSlots((prev) =>
      prev.map((s) => (s.id === slotId ? { ...s, ...updates } : s))
    );
    showToast(
      updates.status === "cancelled" ? "Class marked cancelled" : "Class updated",
      updates.status === "cancelled" ? "warning" : "success"
    );

    try {
      await updateScheduleSlot(slotId, updates);
      await loadData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleRevertReschedule = async (slotId) => {
    try {
      await revertRescheduleApi(slotId);
      showToast("Class restored to original date", "info");
      await loadData();
    } catch (err) {
      console.error(err);
    }
  };

  const handleResetAll = async (fromDate) => {
    try {
      setIsResetting(true);
      const res = await resetAllScheduleApi(fromDate);
      showToast(res.message || "Fresh batch schedule initialized", "success");
      setShowResetModal(false);
      setActiveDateStr(fromDate);
      await loadData();
    } catch (err) {
      console.error(err);
      showToast("Reset failed: " + err.message, "warning");
    } finally {
      setIsResetting(false);
    }
  };

  const handleAddCustomTopic = async (topicData) => {
    try {
      await addCustomTopicApi(topicData);
      showToast("Topic added", "success");
      await loadData();
    } catch (err) {
      console.error(err);
      showToast("Failed to add topic", "warning");
    }
  };

  return (
    <div className="min-h-screen bg-[#11171a] text-[#e5eae8] flex flex-col font-sans selection:bg-emerald-500/30 selection:text-emerald-100">
      {toast && (
        <div className="fixed top-5 right-5 z-50 transition-opacity duration-200">
          <div
            className={`px-4 py-2.5 rounded-xl shadow-lg backdrop-blur-md border text-xs font-medium flex items-center gap-2.5 ${
              toast.type === "warning"
                ? "bg-[#2a1f22]/95 text-rose-200 border-rose-400/30"
                : toast.type === "info"
                ? "bg-[#1d2733]/95 text-sky-200 border-sky-400/30"
                : "bg-[#192823]/95 text-emerald-200 border-emerald-400/30"
            }`}
          >
            <i
              className={`fa-solid ${
                toast.type === "warning"
                  ? "fa-circle-exclamation text-rose-300"
                  : toast.type === "info"
                  ? "fa-circle-info text-sky-300"
                  : "fa-circle-check text-emerald-300"
              }`}
            ></i>
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      <HeaderBar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenReset={() => setShowResetModal(true)}
        stats={stats}
        activeDateStr={activeDateStr}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6">
        {activeTab === "schedule" && (
          <DailyScheduleView
            slots={daySlots}
            allSlots={allSlots}
            activeDateStr={activeDateStr}
            onDateChange={setActiveDateStr}
            onToggleComplete={handleToggleComplete}
            onChangeUnderstanding={handleChangeUnderstanding}
            onOpenNoteModal={setNoteSlot}
            onOpenRescheduleModal={setRescheduleSlot}
            onRevertReschedule={handleRevertReschedule}
            loading={loading}
          />
        )}

        {activeTab === "subjects" && (
          <SubjectVaultView
            subjectsSummary={subjectsSummary}
            onOpenNoteModal={setNoteSlot}
            onOpenRescheduleModal={setRescheduleSlot}
            onToggleComplete={handleToggleComplete}
            onChangeUnderstanding={handleChangeUnderstanding}
            onAddCustomTopic={handleAddCustomTopic}
          />
        )}

        {activeTab === "mern" && <MernTrackView />}

        {activeTab === "routine" && (
          <DailyBioRoutineHub
            activeDateStr={activeDateStr}
            onDateChange={setActiveDateStr}
            showToast={showToast}
          />
        )}
      </main>

      <NoteModal
        isOpen={!!noteSlot}
        onClose={() => setNoteSlot(null)}
        slot={noteSlot}
        onSave={handleSaveNote}
      />

      <RescheduleModal
        isOpen={!!rescheduleSlot}
        onClose={() => setRescheduleSlot(null)}
        slot={rescheduleSlot}
        onReschedule={handleReschedule}
        onCascadeSubject={handleCascadeSubject}
        onEditSlot={handleEditSlot}
        onRevert={handleRevertReschedule}
      />

      <ResetModal
        isOpen={showResetModal}
        onClose={() => setShowResetModal(false)}
        onConfirmReset={handleResetAll}
        isResetting={isResetting}
      />
    </div>
  );
}
