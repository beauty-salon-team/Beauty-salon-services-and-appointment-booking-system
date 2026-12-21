SET client_encoding = 'UTF8';
BEGIN;

-- ============================================================
-- Beauty Salon Appointment Booking System - Database Schema
-- PostgreSQL
-- این فایل با کد فعلی بک‌اند هماهنگ است
-- ============================================================

-- کاربران
CREATE TABLE IF NOT EXISTS users (
    id              SERIAL PRIMARY KEY,
    full_name       VARCHAR(150) NOT NULL,
    email           VARCHAR(150) NOT NULL UNIQUE,
    password_hash   VARCHAR(255) NOT NULL,
    phone           VARCHAR(20),
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- خدمات سالن
CREATE TABLE IF NOT EXISTS services (
    id                  SERIAL PRIMARY KEY,
    name                VARCHAR(100) NOT NULL,
    description         TEXT,
    price               DECIMAL(10, 2) NOT NULL CHECK (price >= 0),
    duration_minutes    INTEGER NOT NULL CHECK (duration_minutes > 0),
    is_active           BOOLEAN DEFAULT TRUE,
    created_at          TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- متخصصان
CREATE TABLE IF NOT EXISTS specialists (
    id              SERIAL PRIMARY KEY,
    full_name       VARCHAR(150) NOT NULL,
    specialty       VARCHAR(100) NOT NULL,  -- باید با name خدمت مطابقت داشته باشد
    phone           VARCHAR(20),
    is_active       BOOLEAN DEFAULT TRUE,
    created_at      TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- نوبت‌ها
CREATE TABLE IF NOT EXISTS appointments (
    id                  SERIAL PRIMARY KEY,
    user_id             INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    service_id          INTEGER NOT NULL REFERENCES services(id),
    specialist_id       INTEGER NOT NULL REFERENCES specialists(id),
    appointment_date    DATE NOT NULL,
    appointment_time    TIME NOT NULL,
    status              VARCHAR(20) NOT NULL DEFAULT 'pending'
                        CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
    created_at          TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ایندکس‌های کمکی برای جستجوی سریع‌تر
CREATE INDEX IF NOT EXISTS idx_appointments_user_id ON appointments(user_id);
CREATE INDEX IF NOT EXISTS idx_appointments_specialist_date ON appointments(specialist_id, appointment_date);
CREATE INDEX IF NOT EXISTS idx_appointments_status ON appointments(status);

-- ارتقای دیتابیس قبلی (اجرای دوباره این فایل امن است)
-- ستون‌هایی که در دیتابیس قدیمی وجود ندارند
ALTER TABLE services ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT TRUE;
ALTER TABLE services ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP;
ALTER TABLE specialists ADD COLUMN IF NOT EXISTS phone VARCHAR(20);
ALTER TABLE specialists ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT TRUE;
ALTER TABLE specialists ADD COLUMN IF NOT EXISTS created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP;
UPDATE services SET duration_minutes = 30 WHERE duration_minutes IS NULL;
ALTER TABLE services ALTER COLUMN duration_minutes SET NOT NULL;
ALTER TABLE users ALTER COLUMN full_name TYPE VARCHAR(150);
DROP INDEX IF EXISTS unique_specialist_appointment;
ALTER TABLE users ADD COLUMN IF NOT EXISTS role VARCHAR(20) NOT NULL DEFAULT 'customer'
    CHECK (role IN ('customer', 'admin'));
CREATE UNIQUE INDEX IF NOT EXISTS uq_users_phone ON users(phone) WHERE phone IS NOT NULL;

-- حذف قید یکتای قدیمی که نوبت لغوشده را هم حساب می‌کرد
DO $$
DECLARE c RECORD;
BEGIN
    FOR c IN SELECT conname FROM pg_constraint
             WHERE conrelid = 'appointments'::regclass AND contype = 'u' LOOP
        EXECUTE format('ALTER TABLE appointments DROP CONSTRAINT %I', c.conname);
    END LOOP;
END $$;
CREATE UNIQUE INDEX IF NOT EXISTS uq_appointments_active_slot
    ON appointments(specialist_id, appointment_date, appointment_time) WHERE status <> 'cancelled';

-- خدمات هر متخصص
CREATE TABLE IF NOT EXISTS specialist_services (
    specialist_id INTEGER NOT NULL REFERENCES specialists(id) ON DELETE CASCADE,
    service_id    INTEGER NOT NULL REFERENCES services(id) ON DELETE CASCADE,
    PRIMARY KEY (specialist_id, service_id)
);

-- برنامه کاری هفتگی (0 = یکشنبه ... 6 = شنبه)
CREATE TABLE IF NOT EXISTS working_hours (
    specialist_id INTEGER NOT NULL REFERENCES specialists(id) ON DELETE CASCADE,
    weekday       SMALLINT NOT NULL CHECK (weekday BETWEEN 0 AND 6),
    start_time    TIME NOT NULL,
    end_time      TIME NOT NULL CHECK (end_time > start_time),
    PRIMARY KEY (specialist_id, weekday)
);

-- زمان‌های غیرقابل رزرو
CREATE TABLE IF NOT EXISTS time_off (
    id            SERIAL PRIMARY KEY,
    specialist_id INTEGER NOT NULL REFERENCES specialists(id) ON DELETE CASCADE,
    off_date      DATE NOT NULL,
    start_time    TIME NOT NULL,
    end_time      TIME NOT NULL CHECK (end_time > start_time)
);

-- داده نمونه (اختیاری)
INSERT INTO services (name, description, price, duration_minutes)
SELECT * FROM (VALUES
    ('کوتاهی مو', 'کوتاهی و اصلاح مو', 250000, 30),
    ('رنگ مو', 'رنگ و مش مو', 800000, 90),
    ('مانیکور', 'خدمات ناخن دست', 350000, 45),
    ('پدیکور', 'خدمات ناخن پا', 400000, 50),
    ('آرایش صورت', 'آرایش کامل صورت', 600000, 60)
) AS v(name, description, price, duration_minutes)
WHERE NOT EXISTS (SELECT 1 FROM services);

INSERT INTO specialists (full_name, specialty, phone)
SELECT * FROM (VALUES
    ('سارا محمدی', 'کوتاهی مو', '09121234567'),
    ('مریم احمدی', 'رنگ مو', '09129876543'),
    ('نازنین رضایی', 'مانیکور', '09121112233'),
    ('الهام کریمی', 'پدیکور', '09124445566'),
    ('زهرا حسینی', 'آرایش صورت', '09127778899')
) AS v(full_name, specialty, phone)
WHERE NOT EXISTS (SELECT 1 FROM specialists);

-- فقط وقتی جدول خالی است پر می‌شود
INSERT INTO specialist_services (specialist_id, service_id)
SELECT sp.id, s.id FROM specialists sp JOIN services s ON s.name = sp.specialty
WHERE NOT EXISTS (SELECT 1 FROM specialist_services);

INSERT INTO working_hours (specialist_id, weekday, start_time, end_time)
SELECT sp.id, d, '09:00'::time, '18:00'::time FROM specialists sp CROSS JOIN generate_series(0, 6) d
WHERE NOT EXISTS (SELECT 1 FROM working_hours);

COMMIT;
