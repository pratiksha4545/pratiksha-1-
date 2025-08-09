export function daysSinceUtc(dateInput) {
  if (!dateInput) return '';
  const given = new Date(dateInput);
  if (isNaN(given.getTime())) return '';

  const givenUtcMs = Date.UTC(
    given.getUTCFullYear(),
    given.getUTCMonth(),
    given.getUTCDate()
  );

  const now = new Date();
  const nowUtcMs = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const MS_PER_DAY = 24 * 60 * 60 * 1000;
  const diff = Math.floor((nowUtcMs - givenUtcMs) / MS_PER_DAY);
  return diff >= 0 ? diff : 0;
}

export function formatDisplayDate(dateInput) {
  if (!dateInput) return '';
  const d = new Date(dateInput);
  if (isNaN(d.getTime())) return '';
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'UTC',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  return formatter.format(d);
} 