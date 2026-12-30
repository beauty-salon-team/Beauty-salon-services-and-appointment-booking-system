💅 سیستم خدمات و رزرو نوبت سالن زیبایی ELEGANCE

Beauty Salon Services and Appointment Booking System

پروژه درس مهندسی نرم‌افزار – ترم ۱۴۰۵

📖 معرفی پروژه

این پروژه یک سامانه آنلاین برای مشاهده خدمات سالن زیبایی و رزرو نوبت است. کاربران می‌توانند خدمات و متخصصان سالن را مشاهده کنند، قیمت و مدت‌زمان خدمات را بررسی کنند و نوبت موردنظر خود را ثبت یا لغو کنند.

🎯 اهداف پروژه

* مشاهده خدمات سالن به همراه قیمت و مدت‌زمان انجام آن‌ها
* مشاهده متخصصان و زمینه تخصصی هرکدام
* ثبت‌نام و ورود کاربران
* رزرو نوبت با انتخاب خدمت، متخصص، تاریخ و ساعت
* مشاهده نوبت‌های ثبت‌شده و لغو نوبت

👥 نقش‌های کاربری

* Customer: ثبت‌نام، ورود، مشاهده خدمات و متخصصان، رزرو و لغو نوبت

قابلیت‌های مدیریتی مانند مدیریت خدمات و تقویم کاری در محدوده توسعه‌های آینده قرار دارند.

🛠 تکنولوژی‌های پروژه

* Frontend: React.js
* Backend: Node.js و Express.js
* Database: PostgreSQL
* Authentication: JWT
* Password Hashing: bcryptjs

🏗 معماری پروژه

معماری انتخاب‌شده برای پروژه، Layered Monolith است. بخش Backend با تفکیک مسئولیت‌ها در لایه‌های مختلف سازمان‌دهی شده است:

* Config
* Controllers
* Middleware
* Models
* Routes
* Services
* Validators

📂 مستندات پروژه

مستندات طراحی، نیازمندی‌ها، معماری، دیتابیس و برنامه‌ریزی اسپرینت‌ها در پوشه Docs قرار دارند.

* Docs/Design/Architecture.md
* Docs/Design/Software-Architecture.md
* Docs/Design/database-schema.md
* Docs/Design/class-specification.md
* Docs/Design/Design-Document.md
* Docs/Design/use-case-specification.md
* Docs/Requirments/user-stories.md
* Docs/Requirments/vision.md
* Docs/Sprints/Backlog.md
* Docs/Sprints/Scrum-Process.md
* Docs/Sprints/Sprint-1.md
* Docs/Sprints/Sprint-2.md

📊 نمودارها

فایل‌های منبع PlantUML و تصاویر نمودارها در پوشه Docs/Diagrams قرار دارند.

* Class Diagram
* ERD Diagram
* Use Case Diagram
* Activity Diagrams

🔌 APIهای اصلی

Method	Endpoint	توضیح
GET	/api/services	دریافت خدمات
GET	/api/services/:id	دریافت خدمت بر اساس شناسه
GET	/api/specialists	دریافت متخصصان
POST	/api/auth/register	ثبت‌نام
POST	/api/auth/login	ورود
POST	/api/appointments	ثبت نوبت
GET	/api/appointments	مشاهده نوبت‌ها
PATCH	/api/appointments/:id/cancel	لغو نوبت

💻 ساختار کلی پروژه

* Frontend/: کدهای رابط کاربری با React
* Backend/: کدهای سمت سرور با Node.js و Express
* Docs/: مستندات و نمودارهای پروژه

🚀 وضعیت پروژه

* [x]	انتخاب موضوع و تشکیل تیم
* [x]	تحلیل نیازمندی‌ها و تدوین User Stories
* [x]	طراحی معماری و دیتابیس
* [x]	پیاده‌سازی Backend و APIها
* [x]	پیاده‌سازی Frontend
* [x]	اتصال به پایگاه داده PostgreSQL
* [x]	پیاده‌سازی ثبت‌نام و ورود
* [x]	پیاده‌سازی مشاهده خدمات و متخصصان
* [x]	پیاده‌سازی رزرو، مشاهده و لغو نوبت
* [x]	تهیه مستندات فنی پروژه
* [ ]	تکمیل و بازبینی نهایی نمودارها و مستندات

⸻

این پروژه با رویکرد Agile و چارچوب Scrum توسعه داده شده و کدهای آن در GitHub نگهداری می‌شوند.