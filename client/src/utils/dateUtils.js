/**
 * Timezone-Safe Date Utilities for Local Calendar Matching
 * Eliminates UTC rollback bugs where local midnight shifts back 1 day in toISOString()
 */

// Formats a Date object to "YYYY-MM-DD" in local time
export function formatLocalDate(dateObj = new Date()) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

// Parses "YYYY-MM-DD" safely at local noon (12:00 PM) to avoid midnight boundary shifts
export function parseLocalDate(dateStr) {
  if (!dateStr) return new Date();
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d, 12, 0, 0);
}

// Adds or subtracts days to a "YYYY-MM-DD" string safely
export function addDaysToDateStr(dateStr, days) {
  const date = parseLocalDate(dateStr);
  date.setDate(date.getDate() + days);
  return formatLocalDate(date);
}

// Gets formatted day name (e.g., "Saturday, Oct 24, 2026")
export function formatDayName(
  dateStr,
  options = { weekday: "long", month: "short", day: "numeric", year: "numeric" }
) {
  try {
    const date = parseLocalDate(dateStr);
    return date.toLocaleDateString("en-US", options);
  } catch (e) {
    return dateStr;
  }
}
