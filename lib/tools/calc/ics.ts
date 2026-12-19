import { addDays } from "./dates";

const compact = (iso: string) => iso.replaceAll("-", "");

/** All-day calendar event `daysBefore` days ahead of the expiry date. */
export function reminderIcs(opts: {
  expiry: string;
  title: string;
  description: string;
  daysBefore?: number;
}): string {
  const day = addDays(opts.expiry, -(opts.daysBefore ?? 7));
  const esc = (s: string) =>
    s.replace(/[\;,]/g, (m) => `\\${m}`).replace(/\n/g, "\\n");
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Tijaratk//Tools//EN",
    "BEGIN:VEVENT",
    `UID:${compact(opts.expiry)}-${Math.abs(hash(opts.title))}@tijaratk.com`,
    `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`,
    `DTSTART;VALUE=DATE:${compact(day)}`,
    `DTEND;VALUE=DATE:${compact(addDays(day, 1))}`,
    `SUMMARY:${esc(opts.title)}`,
    `DESCRIPTION:${esc(opts.description)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

function hash(s: string) {
  let h = 0;
  for (const ch of s) h = (h * 31 + ch.charCodeAt(0)) | 0;
  return h;
}
