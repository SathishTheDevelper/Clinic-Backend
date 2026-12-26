import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc.js';
import timezone from 'dayjs/plugin/timezone.js';
dayjs.extend(utc); dayjs.extend(timezone);
export { dayjs };
export const TZ = 'Asia/Kolkata';
/** Start and end instants of a clinic-local date range, defaulting to the current month. */
export function range(query, tz = TZ) {
  const valid = (v) => typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) && dayjs(v).isValid();
  const from = valid(query.from) ? dayjs.tz(query.from, tz).startOf('day') : dayjs().tz(tz).startOf('month');
  let to = valid(query.to) ? dayjs.tz(query.to, tz).endOf('day') : dayjs().tz(tz).endOf('day');
  if (to.isBefore(from)) to = from.endOf('day');
  return { from: from.toDate(), to: to.toDate() };
}
