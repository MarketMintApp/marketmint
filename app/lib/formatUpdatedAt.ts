// app/lib/formatUpdatedAt.ts
// Formats a price timestamp the same way on the server and in the browser.
// Prices are now server-rendered, so a locale/time-zone-dependent format
// (toLocaleString()) would differ between the two and cause a hydration mismatch.
const FORMATTER = new Intl.DateTimeFormat("en-US", {
  timeZone: "America/New_York",
  month: "short",
  day: "numeric",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  timeZoneName: "short",
});

export function formatUpdatedAt(iso: string | null | undefined): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return FORMATTER.format(d); // e.g. "Dec 8, 2026, 10:11 PM EST"
}
