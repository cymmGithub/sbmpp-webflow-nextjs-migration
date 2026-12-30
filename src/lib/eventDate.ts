const format = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("pl-PL", { timeZone: "Europe/Warsaw", ...options });

const parts = format({ day: "numeric", month: "long", year: "numeric" });
const weekday = format({ weekday: "long" });
const time = format({ hour: "2-digit", minute: "2-digit" });

/** Polish parts of an ISO date: "29", "czerwca", "2026", "poniedziałek", "16:30" */
export function eventDate(iso: string) {
  const date = new Date(iso);
  const get = (type: string) => parts.formatToParts(date).find((p) => p.type === type)!.value;
  return {
    day: get("day"),
    month: get("month"),
    year: get("year"),
    weekday: weekday.format(date),
    time: time.format(date),
  };
}
