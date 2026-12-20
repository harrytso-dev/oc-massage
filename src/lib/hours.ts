import type { SiteConfig } from "@/types/site";

type Hours = SiteConfig["hours"];
type DayKey = keyof Hours;

const DAY_LABELS: Record<DayKey, string> = {
  mon: "Monday",
  tue: "Tuesday",
  wed: "Wednesday",
  thu: "Thursday",
  fri: "Friday",
  sat: "Saturday",
  sun: "Sunday",
};

export function dayLabel(day: DayKey): string {
  return DAY_LABELS[day];
}

export function orderedDays(): DayKey[] {
  return ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
}

function parseRange(value: string): { open: number; close: number } | null {
  if (!value || value.trim().toLowerCase() === "closed") return null;
  const match = value
    .trim()
    .match(/^(\d{1,2}):(\d{2})\s*[–-]\s*(\d{1,2}):(\d{2})$/);
  if (!match) return null;
  const [, oh, om, ch, cm] = match;
  return {
    open: Number(oh) * 60 + Number(om),
    close: Number(ch) * 60 + Number(cm),
  };
}

/** Current date/time parts in Europe/London, independent of server timezone. */
function nowInLondon(date: Date): { dayKey: DayKey; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/London",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);

  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const weekday = get("weekday").toLowerCase();
  const hour = Number(get("hour"));
  const minute = Number(get("minute"));

  const weekdayMap: Record<string, DayKey> = {
    mon: "mon",
    tue: "tue",
    wed: "wed",
    thu: "thu",
    fri: "fri",
    sat: "sat",
    sun: "sun",
  };

  const dayKey = weekdayMap[weekday.slice(0, 3)] ?? "mon";
  return { dayKey, minutes: hour * 60 + minute };
}

export function isOpenNow(hours: Hours, date: Date = new Date()): boolean {
  const { dayKey, minutes } = nowInLondon(date);
  const range = parseRange(hours[dayKey]);
  if (!range) return false;
  return minutes >= range.open && minutes < range.close;
}

export function todayKey(date: Date = new Date()): DayKey {
  return nowInLondon(date).dayKey;
}

export type { DayKey };
