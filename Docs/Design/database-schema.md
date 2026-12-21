# طراحی دیتابیس (Database Schema) – Beauty Salon Appointment System

## ۱. مقدمه

این سند ساختار پایگاه داده سیستم رزرو نوبت سالن زیبایی را شرح می‌دهد. ساختار زیر **با کد فعلی بک‌اند هماهنگ** است.

## ۲. جداول

### ۲.۱. جدول کاربران (`users`)

| ستون | نوع | توضیح |
|------|-----|-------|
| `id` | SERIAL PK | شناسه یکتا |
| `full_name` | VARCHAR(150) | نام و نام خانوادگی |
| `email` | VARCHAR(150) UNIQUE | ایمیل (ورود) |
| `password_hash` | VARCHAR(255) | رمز عبور هش‌شده با bcrypt |
| `phone` | VARCHAR(20) | شماره تماس (اختیاری) |
| `created_at` | TIMESTAMP | زمان ثبت‌نام |

### ۲.۲. جدول خدمات (`services`)

| ستون | نوع | توضیح |
|------|-----|-------|
| `id` | SERIAL PK | شناسه یکتا |
| `name` | VARCHAR(100) | نام خدمت (مثلاً کوتاهی مو) |
| `description` | TEXT | توضیحات |
| `price` | DECIMAL(10,2) | قیمت (نباید منفی باشد) |
| `duration_minutes` | INTEGER | مدت‌زمان به دقیقه |
| `is_active` | BOOLEAN | فعال/غیرفعال |
| `created_at` | TIMESTAMP | زمان ایجاد |

### ۲.۳. جدول متخصصان (`specialists`)

| ستون | نوع | توضیح |
|------|-----|-------|
| `id` | SERIAL PK | شناسه یکتا |
| `full_name` | VARCHAR(150) | نام متخصص |
| `specialty` | VARCHAR(100) | تخصص (باید با `services.name` مطابقت داشته باشد) |
| `phone` | VARCHAR(20) | شماره تماس |
| `is_active` | BOOLEAN | فعال/غیرفعال |
| `created_at` | TIMESTAMP | زمان ایجاد |

> **نکته طراحی:** در نسخه فعلی، تطابق متخصص با خدمت از طریق برابر بودن `specialty` و `name` خدمت انجام می‌شود. در نسخه‌های بعدی می‌توان جدول واسط `specialist_services` اضافه کرد.

### ۲.۴. جدول نوبت‌ها (`appointments`)

| ستون | نوع | توضیح |
|------|-----|-------|
| `id` | SERIAL PK | شناسه یکتا |
| `user_id` | INTEGER FK → users | مشتری |
| `service_id` | INTEGER FK → services | خدمت انتخاب‌شده |
| `specialist_id` | INTEGER FK → specialists | متخصص |
| `appointment_date` | DATE | تاریخ نوبت |
| `appointment_time` | TIME | ساعت شروع |
| `status` | VARCHAR(20) | `pending` / `confirmed` / `completed` / `cancelled` |
| `created_at` | TIMESTAMP | زمان ثبت |

**محدودیت یکتایی:** `(specialist_id, appointment_date, appointment_time)` یکتا است تا از رزرو تکراری جلوگیری شود.

## ۳. روابط

```
USERS        ||--o{ APPOINTMENTS : books
SERVICES     ||--o{ APPOINTMENTS : includes
SPECIALISTS  ||--o{ APPOINTMENTS : handles
```

- هر کاربر می‌تواند چندین نوبت داشته باشد.
- هر خدمت و هر متخصص می‌توانند در چندین نوبت ظاهر شوند.
- هر نوبت دقیقاً به یک کاربر، یک خدمت و یک متخصص تعلق دارد.

## ۴. قواعد کسب‌وکار پیاده‌سازی‌شده در کد

- ساعات کاری: ۰۹:۰۰ تا ۱۸:۰۰
- نوبت نباید از ساعات کاری خارج شود (با توجه به `duration_minutes`)
- تاریخ گذشته قابل رزرو نیست
- تداخل زمانی یک متخصص بررسی می‌شود
- فقط صاحب نوبت می‌تواند آن را لغو کند (وضعیت `pending` → `cancelled`)
- رمز عبور با bcrypt هش می‌شود

## ۵. فایل ساخت جداول

اسکریپت کامل ساخت جداول و داده نمونه در مسیر زیر قرار دارد:

```
Backend/schema.sql
```

اجرا:

```bash
psql -U postgres -d beauty_salon -f Backend/schema.sql
```
