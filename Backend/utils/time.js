const SALON_TZ = process.env.SALON_TZ || 'Asia/Tehran';
const SLOT_STEP = 15;

const toMinutes = (t) => {
    const [h, m] = String(t).split(':').map(Number);
    return h * 60 + m;
};
const toTime = (min) =>
    `${String(Math.floor(min / 60)).padStart(2, '0')}:${String(min % 60).padStart(2, '0')}`;

const isValidDate = (s) => {
    if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
    const d = new Date(`${s}T00:00:00Z`);
    return !isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
};
const isValidTime = (s) => typeof s === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(s);
const weekdayOf = (date) => new Date(`${date}T00:00:00Z`).getUTCDay(); // 0 = یکشنبه

// تاریخ و ساعت فعلی به وقت سالن
function salonNow(now = new Date()) {
    const p = Object.fromEntries(
        new Intl.DateTimeFormat('en-CA', {
            timeZone: SALON_TZ, year: 'numeric', month: '2-digit', day: '2-digit',
            hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
        }).formatToParts(now).map((x) => [x.type, x.value])
    );
    return { date: `${p.year}-${p.month}-${p.day}`, minutes: Number(p.hour) * 60 + Number(p.minute) };
}
const isPast = (date, minutes, now = salonNow()) =>
    date < now.date || (date === now.date && minutes <= now.minutes);

const overlaps = (aStart, aEnd, bStart, bEnd) => aStart < bEnd && bStart < aEnd;

// busy: [{ start, end }] بر حسب دقیقه
const isFree = (start, end, busy) => !busy.some((b) => overlaps(start, end, b.start, b.end));

function freeSlots({ open, close, duration, busy, date, now }) {
    const slots = [];
    for (let s = open; s + duration <= close; s += SLOT_STEP) {
        if (!isPast(date, s, now) && isFree(s, s + duration, busy)) slots.push(toTime(s));
    }
    return slots;
}

module.exports = { toMinutes, toTime, isValidDate, isValidTime, weekdayOf, salonNow, isPast, overlaps, isFree, freeSlots };
