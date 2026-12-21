const jwt = require('jsonwebtoken');
const pool = require('../config/db');
const { AppError, handle } = require('../utils/http');

function authenticateToken(req, res, next) {
    const [scheme, token] = (req.headers.authorization || '').split(' ');
    if (scheme !== 'Bearer' || !token) {
        return next(new AppError(401, 'برای دسترسی ابتدا وارد حساب کاربری شوید.'));
    }
    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) return next(new AppError(403, 'توکن نامعتبر یا منقضی شده است.'));
        req.user = user;
        next();
    });
}

// نقش از دیتابیس خوانده می‌شود تا تغییر آن فوراً اعمال شود
const requireAdmin = handle(async (req, res, next) => {
    const { rows } = await pool.query('SELECT role FROM users WHERE id = $1', [req.user.id]);
    if (rows[0]?.role !== 'admin') throw new AppError(403, 'این عملیات فقط برای مدیر مجاز است.');
    next();
});

module.exports = { authenticateToken, requireAdmin };
