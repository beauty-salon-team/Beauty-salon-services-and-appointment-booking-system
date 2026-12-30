Class Diagram Details – Beauty Salon Appointment System

این مستند ساختار کلاس‌ها و ارتباط میان موجودیت‌های اصلی سیستم رزرو نوبت سالن زیبایی را بر اساس پیاده‌سازی فعلی پروژه توضیح می‌دهد.

۱. کلاس‌ها (Classes)

۱.۱ User (کاربر)

اطلاعات کاربران ثبت‌نام‌شده در سیستم را نگهداری می‌کند.

Attribute	Type
id	Integer
full_name	String
email	String (Optional)
phone	String
password_hash	String

۱.۲ Specialist (متخصص)

اطلاعات متخصصان و زمینه تخصصی آن‌ها را نگهداری می‌کند.

Attribute	Type
id	Integer
full_name	String
specialty	String

۱.۳ Service (خدمات)

اطلاعات خدمات قابل ارائه در سالن را نگهداری می‌کند.

Attribute	Type
id	Integer
name	String
price	Numeric
duration_minutes	Integer

۱.۴ Appointment (نوبت)

اطلاعات نوبت‌های ثبت‌شده توسط کاربران را نگهداری می‌کند.

Attribute	Type
id	Integer
user_id	Integer (Foreign Key)
service_id	Integer (Foreign Key)
specialist_id	Integer (Foreign Key)
appointment_date	Date
appointment_time	Time
status	String

وضعیت‌های مورد استفاده در پیاده‌سازی فعلی شامل pending و cancelled هستند.

۲. روابط (Relationships)

* User 1:N Appointment: هر کاربر می‌تواند چندین نوبت ثبت کند.
* Specialist 1:N Appointment: هر متخصص می‌تواند در چندین نوبت انتخاب شود.
* Service 1:N Appointment: هر خدمت می‌تواند در چندین نوبت رزرو شود.

ارتباط میان این موجودیت‌ها از طریق کلیدهای خارجی موجود در جدول appointments برقرار می‌شود.

۳. نکات طراحی

* اطلاعات مشتری در جدول users ذخیره می‌شود و کلاس جداگانه‌ای به نام Customer در ساختار فعلی دیتابیس وجود ندارد.
* اطلاعات متخصصان در جدول specialists نگهداری می‌شود.
* در نسخه فعلی، جدول مستقلی برای ثبت نظرات و امتیازدهی (Review) وجود ندارد.
* اطلاعات تاریخ و ساعت نوبت در دو فیلد جداگانه ذخیره می‌شوند.
* ساختار این مستند بر اساس جداول و فیلدهای پیاده‌سازی‌شده در PostgreSQL تنظیم شده است.