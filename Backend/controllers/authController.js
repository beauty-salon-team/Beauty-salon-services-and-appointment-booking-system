const {
    registerUser,
    loginUser
} = require('../services/authService');

// ثبت‌نام کاربر
async function registerController(req, res) {
    try {
        const { full_name, email, password, phone } = req.body;
        console.log('REGISTER DATA:', req.body);

        if (!full_name || !password || (!email && !phone)) {
            return res.status(400).json({
                success: false,
                message: 'نام کامل، رمز عبور و حداقل یکی از ایمیل یا شماره تلفن الزامی هستند.'
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                success: false,
                message: 'رمز عبور باید حداقل ۸ کاراکتر باشد.'
            });
        }

        const user = await registerUser(
            full_name,
            email,
            password,
            phone
        );

        res.status(201).json({
            success: true,
            message: 'ثبت‌نام با موفقیت انجام شد.',
            data: user
        });

    } catch (error) {
        console.error(error);

        if (error.code === '23505') {
            return res.status(409).json({
                success: false,
                message: 'این ایمیل یا شماره تلفن قبلاً ثبت شده است.'
            });
        }

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

// ورود با ایمیل یا شماره تلفن
async function loginController(req, res) {
    try {
        const { identifier, password } = req.body;

        if (!identifier || !password) {
            return res.status(400).json({
                success: false,
                message: 'ایمیل یا شماره تلفن و رمز عبور الزامی هستند.'
            });
        }

        const result = await loginUser(identifier, password);

        if (!result) {
            return res.status(401).json({
                success: false,
                message: 'ایمیل، شماره تلفن یا رمز عبور اشتباه است.'
            });
        }

        res.status(200).json({
            success: true,
            message: 'ورود با موفقیت انجام شد.',
            token: result.token,
            data: result.user
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: 'خطا در ورود.'
        });
    }
}

module.exports = {
    registerController,
    loginController
};