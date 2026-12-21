const { AppError } = require('../utils/http');
const time = require('../utils/time');

const text = (v, max, message) => {
    if (typeof v !== 'string' || !v.trim() || v.trim().length > max) throw new AppError(400, message);
    return v.trim();
};
const date = (v) => {
    if (!time.isValidDate(v)) throw new AppError(400, 'تاریخ وارد شده معتبر نیست.');
    return v;
};
const clock = (v) => {
    if (!time.isValidTime(v)) throw new AppError(400, 'فرمت ساعت وارد شده معتبر نیست.');
    return v;
};
const range = (start, end) => {
    clock(start);
    clock(end);
    if (end <= start) throw new AppError(400, 'ساعت پایان باید بعد از شروع باشد.');
};

module.exports = { text, date, clock, range };
