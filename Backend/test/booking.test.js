const test = require('node:test');
const assert = require('node:assert');

// دیتابیس ساختگی
let busy = [];
const log = [];
const query = async (sql) => {
    log.push(sql);
    if (sql.includes('FROM specialists')) return { rows: [{ id: 1 }] };
    if (sql.includes('JOIN specialist_services')) return { rows: [{ id: 1, duration_minutes: 30 }] };
    if (sql.includes('FROM working_hours')) return { rows: [{ start_time: '09:00:00', end_time: '11:00:00' }] };
    if (sql.includes('UNION ALL')) return { rows: busy };
    return { rows: [{ id: 7 }] };
};
const fake = { query, connect: async () => ({ query, release() {} }) };
const dbPath = require.resolve('../config/db');
require.cache[dbPath] = { id: dbPath, filename: dbPath, loaded: true, exports: fake };

const { bookAppointment, getFreeSlots } = require('../services/appointmentService');
const time = require('../utils/time');

const request = { user_id: 1, service_id: 1, specialist_id: 1, date: '2099-01-05', time: '10:00' };
const taken = { start_time: '10:00:00', duration_minutes: 30, end_time: null };

test('رزرو زمان آزاد: قفل و COMMIT', async () => {
    busy = [];
    log.length = 0;
    assert.strictEqual((await bookAppointment(request)).id, 7);
    assert.ok(log.some((q) => q.includes('FOR UPDATE')));
    assert.strictEqual(log.at(-1), 'COMMIT');
});

test('تداخل زمانی رد می‌شود و ROLLBACK', async () => {
    busy = [taken];
    await assert.rejects(bookAppointment({ ...request, time: '10:15' }), { status: 409 });
    assert.strictEqual(log.at(-1), 'ROLLBACK');
});

test('خارج از ساعت کاری و گذشته رد می‌شود', async () => {
    busy = [];
    await assert.rejects(bookAppointment({ ...request, time: '10:45' }), { status: 400 });
    await assert.rejects(bookAppointment({ ...request, date: '2000-01-01' }), { status: 400 });
});

test('زمان‌های خالی، نوبت‌ها و مسدودی را حذف می‌کند', async () => {
    busy = [taken, { start_time: '09:00:00', duration_minutes: null, end_time: '09:30:00' }];
    assert.deepStrictEqual(await getFreeSlots(request), ['09:30', '10:30']);
});

test('ساعت سالن و گذشته بودن', () => {
    const now = time.salonNow(new Date('2026-12-20T21:00:00Z'));
    assert.deepStrictEqual(now, { date: '2026-12-21', minutes: 30 });
    assert.ok(time.isPast('2026-12-21', 30, now));
    assert.ok(!time.isPast('2026-12-21', 31, now));
});

test('اعتبارسنجی تاریخ و شماره', () => {
    assert.ok(!time.isValidDate('2026-02-30'));
    const { normalizePhone } = require('../validators/authValidator');
    assert.strictEqual(normalizePhone('۰۹۱۲۱۲۳۴۵۶۷'), '09121234567');
});
