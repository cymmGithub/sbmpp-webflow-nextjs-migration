import { emergencyDuty, officeHours } from "./data/contact";

/*
 * State of the office and of the emergency line in Warsaw time.
 * Pure functions: the time zone of the device must not change the result.
 */

const ON_DAY = [
  "w niedzielę",
  "w poniedziałek",
  "we wtorek",
  "w środę",
  "w czwartek",
  "w piątek",
  "w sobotę",
];

/* Month and day. Easter Monday and Corpus Christi move with Easter. */
const FIXED_HOLIDAYS = [
  "1-1",
  "1-6",
  "5-1",
  "5-3",
  "8-15",
  "11-1",
  "11-11",
  "12-24",
  "12-25",
  "12-26",
];

const warsaw = new Intl.DateTimeFormat("en-US", {
  timeZone: "Europe/Warsaw",
  year: "numeric",
  month: "numeric",
  day: "numeric",
  hour: "numeric",
  minute: "numeric",
  hourCycle: "h23",
});

/* `day` is midnight UTC of the date in Warsaw, so that adding days is safe when the clocks change */
function warsawTime(now: Date) {
  const part = Object.fromEntries(
    warsaw.formatToParts(now).map(({ type, value }) => [type, Number(value)]),
  );
  return {
    day: new Date(Date.UTC(part.year, part.month - 1, part.day)),
    hour: part.hour + part.minute / 60,
  };
}

function addDays(day: Date, count: number): Date {
  return new Date(day.getTime() + count * 86_400_000);
}

/* Anonymous Gregorian algorithm */
function easter(year: number): Date {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((8 * b + 13) / 25) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const n = h + l - 7 * Math.floor((a + 11 * h + 22 * l) / 451) + 114;
  return new Date(Date.UTC(year, Math.floor(n / 31) - 1, (n % 31) + 1));
}

function isHoliday(day: Date): boolean {
  if (FIXED_HOLIDAYS.includes(`${day.getUTCMonth() + 1}-${day.getUTCDate()}`)) return true;
  const sinceEaster = (day.getTime() - easter(day.getUTCFullYear()).getTime()) / 86_400_000;
  return sinceEaster === 1 || sinceEaster === 60;
}

function hoursOn(day: Date) {
  if (isHoliday(day)) return undefined;
  return officeHours.find(({ days }) => days.includes(day.getUTCDay()));
}

export interface OfficeState {
  open: boolean;
  text: string;
  /** Index of today's row in officeHours, -1 on days off */
  todayRow: number;
}

export function officeState(now: Date): OfficeState {
  const { day, hour } = warsawTime(now);
  const today = hoursOn(day);
  const todayRow = today ? officeHours.indexOf(today) : -1;
  if (today && hour >= today.open && hour < today.close) {
    return { open: true, text: `Czynne dziś do ${today.close}:00`, todayRow };
  }
  if (today && hour < today.open) {
    return { open: false, text: `Nieczynne, otwieramy dziś o ${today.open}:00`, todayRow };
  }
  let ahead = 1;
  while (!hoursOn(addDays(day, ahead))) ahead++;
  const next = addDays(day, ahead);
  const when = ahead === 1 ? "jutro" : ON_DAY[next.getUTCDay()];
  return {
    open: false,
    text: `Nieczynne, otwieramy ${when} o ${hoursOn(next)!.open}:00`,
    todayRow,
  };
}

export interface EmergencyState {
  onDuty: boolean;
  text: string;
  /** For the strip above the header */
  short: string;
  /** The office is open and the line is not on duty: show the office number too */
  officeOpen: boolean;
}

export function emergencyState(now: Date): EmergencyState {
  const { day, hour } = warsawTime(now);
  const today = hoursOn(day);
  // On a day off the line is on duty all day; hoursOn() knows weekends and holidays.
  if (!today || hour >= emergencyDuty.from || hour < emergencyDuty.to) {
    const text = "Teraz odbiera pogotowie";
    return { onDuty: true, text, short: text, officeOpen: false };
  }
  const officeOpen = hour >= today.open && hour < today.close;
  const office = officeOpen
    ? `Biuro czynne dziś do ${today.close}:00.`
    : hour < today.open
      ? `Biuro otwieramy dziś o ${today.open}:00.`
      : "Biuro jest już zamknięte.";
  return {
    onDuty: false,
    text: `Pogotowie odbiera od ${emergencyDuty.from}:00. ${office}`,
    short: `Pogotowie od ${emergencyDuty.from}:00`,
    officeOpen,
  };
}
