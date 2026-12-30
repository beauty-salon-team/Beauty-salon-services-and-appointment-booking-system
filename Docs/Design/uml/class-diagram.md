Class Diagram – Beauty Salon Appointment System

۱. مقدمه

این دیاگرام ساختار موجودیت‌های اصلی سیستم رزرو نوبت سالن زیبایی و ارتباط میان آن‌ها را بر اساس پیاده‌سازی فعلی نشان می‌دهد.

۲. کلاس‌ها (Classes)

۲.۱ User (کاربر)

اطلاعات کاربران سیستم را نگهداری می‌کند.

Attribute	Type
id	Integer
full_name	String
email	String (Optional)
phone	String
password_hash	String

۲.۲ Specialist (متخصص)

اطلاعات متخصصان سالن را نگهداری می‌کند.

Attribute	Type
id	Integer
full_name	String
specialty	String

۲.۳ Service (خدمات)

اطلاعات خدمات قابل ارائه در سالن را نگهداری می‌کند.

Attribute	Type
id	Integer
name	String
price	Numeric
duration_minutes	Integer

۲.۴ Appointment (نوبت)

اطلاعات نوبت‌های ثبت‌شده را نگهداری می‌کند.

Attribute	Type
id	Integer
user_id	Integer (Foreign Key)
specialist_id	Integer (Foreign Key)
service_id	Integer (Foreign Key)
appointment_date	Date
appointment_time	Time
status	String

وضعیت‌های مورد استفاده در نسخه فعلی شامل pending و cancelled هستند.

۳. روابط (Relationships)

* User 1:N Appointment: هر کاربر می‌تواند چندین نوبت ثبت کند.
* Specialist 1:N Appointment: هر متخصص می‌تواند در چندین نوبت انتخاب شود.
* Service 1:N Appointment: هر خدمت می‌تواند در چندین نوبت رزرو شود.

این روابط از طریق کلیدهای خارجی در جدول appointments برقرار می‌شوند.

۴. نکات طراحی

* موجودیت Customer به‌صورت جدول جداگانه وجود ندارد و اطلاعات مشتری در جدول User ذخیره می‌شود.
* جدول مستقلی برای Review در نسخه فعلی وجود ندارد.
* اطلاعات ساعات کاری متخصصان در ساختار فعلی پایگاه داده ذخیره نمی‌شود.
* تاریخ و ساعت نوبت در دو فیلد مجزا نگهداری می‌شوند.