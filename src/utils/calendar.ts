import type { WeddingEvent } from '../config/wedding';

function toUtcCompact(isoDate: string): string {
  const date = new Date(isoDate);
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    date.getUTCFullYear().toString() +
    pad(date.getUTCMonth() + 1) +
    pad(date.getUTCDate()) +
    'T' +
    pad(date.getUTCHours()) +
    pad(date.getUTCMinutes()) +
    pad(date.getUTCSeconds()) +
    'Z'
  );
}

export function buildGoogleCalendarUrl(event: WeddingEvent, coupleHeading: string): string {
  const start = toUtcCompact(event.calendarStartIso);
  const end = toUtcCompact(event.calendarEndIso);
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${event.title} — ${coupleHeading}`,
    dates: `${start}/${end}`,
    details: event.calendarDescription,
    location: `${event.venueName}, ${event.venueAddress}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function escapeIcsText(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
}

export function downloadIcsFile(event: WeddingEvent, coupleHeading: string): void {
  const start = toUtcCompact(event.calendarStartIso);
  const end = toUtcCompact(event.calendarEndIso);
  const stamp = toUtcCompact(new Date().toISOString());
  const uid = `${event.id}-${start}@wedding-invite`;

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Rajwada Darbar Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${escapeIcsText(`${event.title} — ${coupleHeading}`)}`,
    `DESCRIPTION:${escapeIcsText(event.calendarDescription)}`,
    `LOCATION:${escapeIcsText(`${event.venueName}, ${event.venueAddress}`)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  const slug = coupleHeading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  link.download = `${event.id}-${slug || 'wedding'}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
