const {
    registerUser,
    loginUser
} = require('../services/authService');

// ثبت‌نام کاربر
async function registerController(req, res) {
    try {
        const { full_name, email, password, phone } = req.body;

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
                message: 'این ایمیل یا شماره تماس قبلاً ثبت شده است.'
            });
        }

        res.status(500).json({
            success: false,
            message: 'خطا در ثبت‌نام.'
        });
    }
}

// ورود کاربر
async function loginController(req, res) {
    try {
        const { identifier, password } = req.body;

        const result = await loginUser(identifier, password);

        if (!result) {
            return res.status(401).json({
                success: false,
                message: 'اطلاعات ورود اشتباه است.'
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