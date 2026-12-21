const { AppError } = require('../utils/http');
const v = require('./common');

// تبدیل ارقام فارسی و عربی به انگلیسی
const normalizePhone = (p) =>
    String(p).trim().replace(/[۰-۹٠-٩]/g, (d) => d.charCodeAt(0) & 0xf);

function validateRegister(req, res, next) {
    const b = req.body || {};
    const full_name = v.text(b.full_name, 150, 'نام کامل الزامی است.');
    const email = v.text(b.email, 150, 'ایمیل الزامی است.').toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new AppError(400, 'فرمت ایمیل معتبر نیست.');

    const phone = normalizePhone(b.phone || '');
    if (!/^09\d{9}$/.test(phone)) throw new AppError(400, 'شماره تماس معتبر نیست.');

    if (typeof b.password !== 'string' || b.password.length < 8) {
        throw new AppError(400, 'رمز عبور باید حداقل ۸ کاراکتر باشد.');
    }
    // role عمداً از ورودی خوانده نمی‌شود
    req.body = { full_name, email, phone, password: b.password };
    next();
}

function validateLogin(req, res, next) {
    const b = req.body || {};
    const identifier = b.phone ? normalizePhone(b.phone) : b.email;
    if (typeof identifier !== 'string' || !identifier || typeof b.password !== 'string' || !b.password) {
        throw new AppError(400, 'شماره تماس یا ایمیل و رمز عبور الزامی هستند.');
    }
    req.body = { identifier: identifier.toLowerCase().trim(), password: b.password };
    next();
}

module.exports = { validateRegister, validateLogin, normalizePhone };
