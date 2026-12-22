import './Booking.css'
import { useState } from 'react'
import {
  toGregorian,
  toJalaali,
  isValidJalaaliDate,
  jalaaliMonthLength
} from 'jalaali-js'
function Booking() {
  const today = toJalaali(new Date())

  const [calendarYear, setCalendarYear] = useState(today.jy)
  const [calendarMonth, setCalendarMonth] = useState(today.jm)
  const [showCalendar, setShowCalendar] = useState(false)
  const [selectedJalaliDate, setSelectedJalaliDate] = useState('')

  const [formData, setFormData] = useState({
    service_id: '',
    specialist_id: '',
    appointment_date: '',
    appointment_time: '',
    name: '',
    phone: '',
  })

  const persianMonths = [
    'فروردین', 'اردیبهشت', 'خرداد',
    'تیر', 'مرداد', 'شهریور',
    'مهر', 'آبان', 'آذر',
    'دی', 'بهمن', 'اسفند'
  ]

  const daysInMonth = jalaaliMonthLength(calendarYear, calendarMonth)

  const firstDay = toGregorian(calendarYear, calendarMonth, 1)

  const startDay = (
    new Date(firstDay.gy, firstDay.gm - 1, firstDay.gd).getDay() + 1
  ) % 7

  const changeMonth = (amount) => {
    let newMonth = calendarMonth + amount
    let newYear = calendarYear

    if (newMonth < 1) {
      newMonth = 12
      newYear -= 1
    } else if (newMonth > 12) {
      newMonth = 1
      newYear += 1
    }

    setCalendarMonth(newMonth)
    setCalendarYear(newYear)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (
      !formData.service_id ||
      !formData.specialist_id ||
      !formData.appointment_date ||
      !formData.appointment_time
    ) {
      alert('لطفاً تمام اطلاعات رزرو را تکمیل کنید.')
      return
    }

    try {
      const response = await fetch('http://localhost:3000/api/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer ' + localStorage.getItem('token')
        },
        body: JSON.stringify({
          service_id: Number(formData.service_id),
          specialist_id: Number(formData.specialist_id),
          appointment_date: formData.appointment_date,
          appointment_time: formData.appointment_time
        })
      })

      const data = await response.json()

      if (!response.ok) {
        alert(data.message || 'ثبت رزرو انجام نشد.')
        return
      }

      alert('نوبت شما با موفقیت ثبت شد.')
    } catch (error) {
      alert('ارتباط با سرور برقرار نشد.')
    }
  }

  return (
    <main className="booking-page" dir="rtl">

      <button
        className="back-btn"
        onClick={() => window.location.reload()}
      >
        بازگشت به صفحه اصلی
      </button>

      <section className="booking-header">
        <span>BOOK YOUR APPOINTMENT</span>
        <h1>رزرو نوبت</h1>
        <p>زیبایی و آرامش را به زمان دلخواه خود دعوت کنید.</p>
      </section>

      <section className="booking-form">

        <div className="booking-field">
          <label>انتخاب خدمت</label>
          <select
            value={formData.service_id}
            onChange={(e) =>
              setFormData({ ...formData, service_id: e.target.value })
            }
          >
            <option value="" disabled>خدمت موردنظر را انتخاب کنید</option>
            <option value="1">اصلاح و کوتاهی مو</option>
            <option value="2">رنگ مو</option>
            <option value="3">مانیکور</option>
            <option value="4">پاکسازی پوست</option>
          </select>
        </div>

        <div className="booking-field">
          <label>انتخاب متخصص</label>
          <select
            value={formData.specialist_id}
            onChange={(e) =>
              setFormData({ ...formData, specialist_id: e.target.value })
            }
          >
            <option value="" disabled>متخصص موردنظر را انتخاب کنید</option>
            <option value="1">سارا محمدی</option>
            <option value="2">مریم احمدی</option>
            <option value="3">نرگس کریمی</option>
            <option value="4">الهام رضایی</option>
          </select>
        </div>

        <div className="booking-field">
  <label>تاریخ مراجعه</label>

  <div className="jalali-calendar-wrapper">
  <input
  type="text"
  className="booking-date-input"
  placeholder="مثلاً ۱۴۰۵/۱۰/۰۱"
  value={selectedJalaliDate}
  onChange={(e) => {
    const value = e.target.value
    setSelectedJalaliDate(value)
  
    const match = value.match(/^(\d{4})\/(\d{1,2})\/(\d{1,2})$/)
  
    if (
      match &&
      isValidJalaaliDate(
        Number(match[1]),
        Number(match[2]),
        Number(match[3])
      )
    ) {
      const gy = Number(match[1])
      const gm = Number(match[2])
      const gd = Number(match[3])
  
      const result = toGregorian(gy, gm, gd)
  
      const isoDate =
        String(result.gy) + '-' +
        String(result.gm).padStart(2, '0') + '-' +
        String(result.gd).padStart(2, '0')
  
      setFormData({
        ...formData,
        appointment_date: isoDate
      })
    } else {
      setFormData({
        ...formData,
        appointment_date: ''
      })
    }
  }}
  onClick={() => setShowCalendar(!showCalendar)}
/>

    {showCalendar && (
      <div className="jalali-calendar">
        <div className="jalali-calendar-header">
          <button type="button" onClick={() => changeMonth(-1)}>‹</button>
          <div className="calendar-selects">
  <select
    value={calendarMonth}
    onChange={(e) => setCalendarMonth(Number(e.target.value))}
  >
    {persianMonths.map((month, index) => (
      <option key={index} value={index + 1}>
        {month}
      </option>
    ))}
  </select>

  <select
    value={calendarYear}
    onChange={(e) => setCalendarYear(Number(e.target.value))}
  >
    {Array.from({ length: 31 }, (_, i) => today.jy - 10 + i).map(year => (
      <option key={year} value={year}>
        {year}
      </option>
    ))}
  </select>
</div>
          <button type="button" onClick={() => changeMonth(1)}>›</button>
        </div>

        <div className="jalali-calendar-weekdays">
          {['ش', 'ی', 'د', 'س', 'چ', 'پ', 'ج'].map(day => (
            <span key={day}>{day}</span>
          ))}
        </div>

        <div className="jalali-calendar-days">
          {Array.from({ length: startDay }, (_, i) => (
            <span key={'empty-' + i}></span>
          ))}

          {Array.from({ length: daysInMonth }, (_, i) => {
            const day = i + 1

            return (
              <button
                type="button"
                key={day}
                onClick={() => {
                  const { gy, gm, gd } = toGregorian(
                    calendarYear,
                    calendarMonth,
                    day
                  )

                  const isoDate =
                    String(gy) + '-' +
                    String(gm).padStart(2, '0') + '-' +
                    String(gd).padStart(2, '0')

                  const jalaliText =
                    String(calendarYear) + '/' +
                    String(calendarMonth).padStart(2, '0') + '/' +
                    String(day).padStart(2, '0')

                  setSelectedJalaliDate(jalaliText)
                  setFormData({
                    ...formData,
                    appointment_date: isoDate
                  })
                  setShowCalendar(false)
                }}
              >
                {day}
              </button>
            )
          })}
        </div>
      </div>
    )}
  </div>
</div>
        <div className="booking-field">
          <label>ساعت مراجعه</label>
          <select
            value={formData.appointment_time}
            onChange={(e) =>
              setFormData({ ...formData, appointment_time: e.target.value })
            }
          >
            <option value="" disabled>ساعت را انتخاب کنید</option>
            <option value="09:00">09:00</option>
            <option value="10:00">10:00</option>
            <option value="11:00">11:00</option>
            <option value="12:00">12:00</option>
            <option value="13:00">13:00</option>
            <option value="14:00">14:00</option>
            <option value="15:00">15:00</option>
            <option value="16:00">16:00</option>
            <option value="17:00">17:00</option>
            <option value="18:00">18:00</option>
          </select>
        </div>

        <div className="booking-field">
          <label>نام و نام خانوادگی</label>
          <input
            type="text"
            placeholder="نام خود را وارد کنید"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
          />
        </div>

        <div className="booking-field">
          <label>شماره تماس</label>
          <input
            type="tel"
            placeholder="شماره تماس خود را وارد کنید"
            value={formData.phone}
            onChange={(e) =>
              setFormData({ ...formData, phone: e.target.value })
            }
          />
        </div>

        <button
          className="booking-submit"
          onClick={handleSubmit}
        >
          ثبت درخواست رزرو
        </button>

      </section>
    </main>
  )
}

export default Booking