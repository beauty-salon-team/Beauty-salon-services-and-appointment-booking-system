const { AppError, parseId } = require('../utils/http');
const v = require('./common');

function validateService(req, res, next) {
    const b = req.body || {};
    const price = b.price;
    const duration = b.duration_minutes;
    const active = b.is_active === undefined ? true : b.is_active;

    if (typeof price !== 'number' || !(price >= 0 && price < 1e8)) throw new AppError(400, 'قیمت معتبر نیست.');
    if (!Number.isInteger(duration) || duration <= 0 || duration > 720) throw new AppError(400, 'مدت خدمت معتبر نیست.');
    if (typeof active !== 'boolean') throw new AppError(400, 'مقدار is_active معتبر نیست.');

    req.body = {
        name: v.text(b.name, 100, 'نام خدمت الزامی است.'),
        description: typeof b.description === 'string' ? b.description : null,
        price,
        duration_minutes: duration,
        is_active: active
    };
    next();
}

function validateServiceIds(req, res, next) {
    const ids = req.body && req.body.service_ids;
    if (!Array.isArray(ids)) throw new AppError(400, 'service_ids باید آرایه باشد.');
    req.body = { service_ids: [...new Set(ids.map(parseId))] };
    next();
}

function validateWorkingHours(req, res, next) {
    const days = req.body && req.body.days;
    if (!Array.isArray(days)) throw new AppError(400, 'days باید آرایه باشد.');
    const seen = new Set();
    for (const d of days) {
        if (!d || !Number.isInteger(d.weekday) || d.weekday < 0 || d.weekday > 6 || seen.has(d.weekday)) {
            throw new AppError(400, 'روز هفته نامعتبر یا تکراری است.');
        }
        seen.add(d.weekday);
        v.range(d.start_time, d.end_time);
    }
    next();
}

function validateTimeOff(req, res, next) {
    const b = req.body || {};
    v.date(b.date);
    v.range(b.start_time, b.end_time);
    next();
}

module.exports = { validateService, validateServiceIds, validateWorkingHours, validateTimeOff };
