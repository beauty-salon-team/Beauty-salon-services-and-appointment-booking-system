const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// ثبت‌نام کاربر
async function registerUser(full_name, email, password, phone) {
    const hashedPassword = await bcrypt.hash(password, 10);

    const normalizedEmail = email
        ? email.toLowerCase().trim()
        : null;

    return User.createUser(
        full_name,
        normalizedEmail,
        hashedPassword,
        phone
    );
}

// ورود کاربر با ایمیل یا شماره تلفن
async function loginUser(identifier, password) {
    const normalizedIdentifier = identifier.trim();

    const user = await User.findUserByEmailOrPhone(
        normalizedIdentifier.includes('@')
            ? normalizedIdentifier.toLowerCase()
            : normalizedIdentifier
    );

    if (!user) {
        return null;
    }

    const validPassword = await bcrypt.compare(
        password,
        user.password_hash
    );

    if (!validPassword) {
        return null;
    }

    const { password_hash, ...safeUser } = user;

    const token = jwt.sign(
        {
            id: safeUser.id,
            email: safeUser.email
        },
        process.env.JWT_SECRET,
        { expiresIn: '1d' }
    );

    return { user: safeUser, token };
}

module.exports = {
    registerUser,
    loginUser
};