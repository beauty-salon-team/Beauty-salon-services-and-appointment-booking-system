class AppError extends Error {
    constructor(status, message) {
        super(message);
        this.status = status;
    }
}

// شناسه باید عدد صحیح مثبت در محدوده INTEGER دیتابیس باشد
function parseId(value) {
    const n = Number(value);
    if (!/^[1-9]\d*$/.test(String(value)) || n > 2147483647) {
        throw new AppError(400, 'شناسه معتبر نیست.');
    }
    return n;
}

const handle = (fn) => async (req, res, next) => {
    try {
        await fn(req, res, next);
    } catch (error) {
        next(error);
    }
};

function errorHandler(error, req, res, next) {
    let status = error.status || 500;
    let message = error.message;
    if (error.code === '23505') {
        status = 409;
        message = 'این اطلاعات قبلاً ثبت شده است.';
    } else if (error.type === 'entity.parse.failed') {
        message = 'ساختار JSON معتبر نیست.';
    } else if (status === 500) {
        console.error(error);
        message = 'خطای داخلی سرور.';
    }
    res.status(status).json({ success: false, message });
}

module.exports = { AppError, parseId, handle, errorHandler };
