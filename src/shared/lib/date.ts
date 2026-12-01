// Dates travel as "YYYY-MM-DD" (months as "YYYY-MM"). Arithmetic is done in UTC so the device zone never shifts a day.
const APP_UTC_OFFSET_MS = 7 * 60 * 60 * 1000; // Asia/Jakarta, no daylight saving
const DAY_NAMES = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
const MONTH_NAMES = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];
const SHORT_MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const DAYS_PER_WEEK = 7;
const MONDAY_OFFSET = 6;
const MONTH_LENGTH = "YYYY-MM".length;
const DATE_LENGTH = "YYYY-MM-DD".length;

function toUtcDate(date: string): Date {
  const [year, month, day = 1] = date.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

export function todayInAppZone(now: Date = new Date()): string {
  return new Date(now.getTime() + APP_UTC_OFFSET_MS).toISOString().slice(0, DATE_LENGTH);
}

export function monthOf(date: string): string {
  return date.slice(0, MONTH_LENGTH);
}

export function formatMonth(month: string): string {
  const date = toUtcDate(month);
  return `${MONTH_NAMES[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

export function formatDate(date: string): string {
  return `${toUtcDate(date).getUTCDate()} ${formatMonth(monthOf(date))}`;
}

export function formatShortDate(date: string): string {
  const day = toUtcDate(date);
  return `${day.getUTCDate()} ${SHORT_MONTH_NAMES[day.getUTCMonth()]} ${day.getUTCFullYear()}`;
}

export function formatLongDate(date: string): string {
  return `${DAY_NAMES[toUtcDate(date).getUTCDay()]}, ${formatDate(date)}`;
}

export function shiftMonth(month: string, step: number): string {
  const date = toUtcDate(month);
  date.setUTCMonth(date.getUTCMonth() + step);
  return date.toISOString().slice(0, MONTH_LENGTH);
}

// Monday-first calendar cells; null fills the days outside the month.
export function monthCells(month: string): (string | null)[] {
  const first = toUtcDate(month);
  const leading = (first.getUTCDay() + MONDAY_OFFSET) % DAYS_PER_WEEK;
  const dayCount = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
  const days = Array.from({ length: dayCount }, (_, index) => `${month}-${String(index + 1).padStart(2, "0")}`);
  const trailing = (DAYS_PER_WEEK - ((leading + dayCount) % DAYS_PER_WEEK)) % DAYS_PER_WEEK;
  return [...Array<null>(leading).fill(null), ...days, ...Array<null>(trailing).fill(null)];
}
