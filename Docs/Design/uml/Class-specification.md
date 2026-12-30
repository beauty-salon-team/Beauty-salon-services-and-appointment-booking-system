Class Specification — سیستم سالن زیبایی ELEGANCE

User (کاربر)

بخش	توضیح
مسئولیت	نگهداری اطلاعات کاربران سیستم و مدیریت اطلاعات ورود
ویژگی‌ها	id, full_name, email (اختیاری), phone, password_hash
متدها	register(), login()
روابط	User 1:N Appointment

Specialist (متخصص)

بخش	توضیح
مسئولیت	نگهداری اطلاعات متخصصان و حوزه تخصصی آن‌ها
ویژگی‌ها	id, full_name, specialty
متدها	getAllSpecialists(), getSpecialistById()
روابط	Specialist 1:N Appointment

Service (خدمات)

بخش	توضیح
مسئولیت	نگهداری اطلاعات خدمات قابل ارائه در سالن
ویژگی‌ها	id, name, price, duration_minutes
متدها	getAllServices(), getServiceById()
روابط	Service 1:N Appointment

Appointment (نوبت)

بخش	توضیح
مسئولیت	مدیریت ثبت، مشاهده و لغو نوبت‌ها
ویژگی‌ها	id, user_id, specialist_id, service_id, appointment_date, appointment_time, status
متدها	createAppointment(), getUserAppointments(), cancelAppointment()
روابط	User 1:N Appointment, Specialist 1:N Appointment, Service 1:N Appointment

توضیحات تکمیلی

* اطلاعات مشتری در کلاس User نگهداری می‌شود و کلاس جداگانه‌ای به نام Customer وجود ندارد.
* ایمیل کاربر اختیاری است و ورود می‌تواند با شماره تلفن یا ایمیل انجام شود.
* در نسخه فعلی، وضعیت‌های نوبت شامل pending و cancelled هستند.
* کلاس یا جدول مستقلی برای Review در نسخه فعلی پیاده‌سازی نشده است.
* اطلاعات ساعات کاری متخصصان نیز در ساختار فعلی پایگاه داده وجود ندارد.
* تاریخ و ساعت نوبت در دو ویژگی جداگانه ذخیره می‌شوند.