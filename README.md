# 💅 سیستم خدمات و رزرو نوبت سالن زیبایی (Beauty Salon Booking System)

پروژه درس **مهندسی نرم‌افزار** - ترم ۱۴۰۵

## 📖 معرفی پروژه
این سیستم یک پلتفرم آنلاین برای مدیریت و رزرو نوبت در یک سالن زیبایی است. مشتریان می‌توانند خدمات سالن را مشاهده کرده و در زمان‌های خالی نوبت رزرو کنند.

## 🎯 چشم‌انداز و اهداف
- **مشتریان:** مشاهده لیست خدمات، بررسی قیمت‌ها و زمان‌بندی، و رزرو آنلاین نوبت.
- **مدیر سالن (ادمین):** مدیریت خدمات و نوبت‌ها *(در نسخه‌های بعدی)*.

## 👥 نقش‌های کاربری (Actors)
1. **مشتری (Customer):** مشاهده خدمات و رزرو نوبت.
2. **مدیر سیستم / ادمین (Admin):** مدیریت خدمات و نوبت‌ها *(برنامه‌ریزی‌شده)*.

## 🛠 تکنولوژی‌های پروژه
- **Frontend:** React.js *(در حال توسعه)*
- **Backend:** Node.js + Express
- **Database:** PostgreSQL

## 📂 مستندات پروژه
تمامی مستندات و نمودارهای طراحی در پوشه `Docs` قرار دارند:

- [نیازمندی‌ها و داستان‌های کاربری](./Docs/Requirments/user-stories.md)
- [چشم‌انداز پروژه](./Docs/Requirments/vision.md)
- [پرسوناها](./Docs/Requirments/personas.md)
- [طراحی دیتابیس و ERD](./Docs/Design/database-schema.md)
- [معماری نرم‌افزار](./Docs/Design/Software-Architecture.md)
- [اسپرینت‌ها و بک‌لاگ](./Docs/Sprints/)

**نمودارهای UML:**
- [نمودار Use Case](./Docs/Diagrams/use-case-diagram.jpg)
- [نمودار Class](./Docs/Diagrams/class-diagram.jpg)
- [نمودار ERD](./Docs/Diagrams/erd-diagram.jpg)

## 💻 ساختار کدها
```
Backend/
├── app.js                 # تنظیمات Express و مسیرها
├── server.js              # راه‌اندازی سرور
├── schema.sql             # اسکریپت ساخت جداول PostgreSQL
├── .env.example           # نمونه متغیرهای محیطی
├── config/db.js           # اتصال به دیتابیس
├── models/                # لایه داده
├── services/              # منطق کسب‌وکار
├── controllers/           # کنترلرها
├── routes/                # مسیرهای API
├── middleware/            # احراز هویت JWT
└── validators/            # اعتبارسنجی ورودی
```

## 🚀 راه‌اندازی بک‌اند

### پیش‌نیازها
- Node.js 18+
- PostgreSQL

### مراحل
```bash
cd Backend

# نصب وابستگی‌ها
npm install

# ساخت فایل محیط
cp .env.example .env
# سپس مقادیر DB_* و JWT_SECRET را در .env تنظیم کنید

# ساخت جداول دیتابیس
psql -U postgres -d beauty_salon -f schema.sql

# اجرای سرور (حالت توسعه)
npm run dev

# یا حالت عادی
npm start
```

سرور روی `http://localhost:3000` اجرا می‌شود.

## 📡 APIهای موجود

| متد | مسیر | توضیح | احراز هویت |
|-----|------|-------|------------|
| POST | `/api/auth/register` | ثبت‌نام | خیر |
| POST | `/api/auth/login` | ورود | خیر |
| GET | `/api/services` | لیست خدمات | خیر |
| GET | `/api/services/:id` | جزئیات یک خدمت | خیر |
| GET | `/api/specialists` | لیست متخصصان | خیر |
| POST | `/api/appointments` | رزرو نوبت | بله (JWT) |
| GET | `/api/appointments` | نوبت‌های کاربر | بله (JWT) |
| PATCH | `/api/appointments/:id/cancel` | لغو نوبت | بله (JWT) |
| GET | `/api/specialists/:id/slots?date=&service_id=` | زمان‌های خالی | خیر |
| POST | `/api/admin/services` | افزودن خدمت | ادمین |
| PUT, DELETE | `/api/admin/services/:id` | ویرایش یا غیرفعال کردن خدمت | ادمین |
| PUT | `/api/admin/specialists/:id/services` | خدمات متخصص (`service_ids`) | ادمین |
| GET | `/api/admin/specialists/:id/schedule` | برنامه کاری | ادمین |
| PUT | `/api/admin/specialists/:id/working-hours` | ساعات هفتگی (`days`) | ادمین |
| POST | `/api/admin/specialists/:id/time-off` | مسدود کردن زمان | ادمین |
| DELETE | `/api/admin/specialists/:id/time-off/:offId` | حذف مسدودی | ادمین |

ثبت‌نام به `full_name`، `email`، `phone` و `password` نیاز دارد. ورود با `phone` یا `email` انجام می‌شود.

### ساخت ادمین
بعد از ثبت‌نام:
```sql
UPDATE users SET role = 'admin' WHERE email = 'you@example.com';
```

### تست
```bash
npm test
```

## 📌 وضعیت پروژه (Status)
- [x] تشکیل تیم و انتخاب موضوع
- [x] کشف نیازمندی‌ها و نوشتن User Stories (MoSCoW)
- [x] طراحی معماری و دیتابیس (UML Diagrams)
- [x] مدیریت پروژه با Scrum و تعریف Product Backlog
- [x] پیاده‌سازی Sprint 1 (راه‌اندازی بک‌اند و APIها)
- [ ] توسعه فرانت‌اند (React)
- [ ] تست و استقرار نهایی

---
*این پروژه در چارچوب متدولوژی Agile (Scrum) و با استفاده از GitHub Projects مدیریت می‌شود.*
