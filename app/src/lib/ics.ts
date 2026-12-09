/** A calendar file for an all-day follow-up. It holds no symptom details, so it is safe to leave on a shared calendar. */
export function followUpIcs(id: string, date: string): Blob {
  const d = date.replace(/-/g, "");
  const stamp = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Trace//EN", "BEGIN:VEVENT",
    `UID:${id}@trace`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${d}`,
    "SUMMARY:Health follow-up (Trace)", "DESCRIPTION:A follow-up you noted in Trace.",
    "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:Health follow-up", "TRIGGER:-P1D", "END:VALARM",
    "END:VEVENT", "END:VCALENDAR",
  ];
  return new Blob([lines.join("\r\n")], { type: "text/calendar" });
}
