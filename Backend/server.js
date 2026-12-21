const app = require('./app');

if (!process.env.JWT_SECRET) {
    console.error('JWT_SECRET تنظیم نشده است.');
    process.exit(1);
}

const PORT = process.env.PORT || 3000;

// اجرای سرور
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});