import { useEffect, useState } from 'react'
import './MyAppointments.css'

function MyAppointments() {
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const response = await fetch(
          'http://localhost:3000/api/appointments',
          {
            headers: {
              Authorization: 'Bearer ' + localStorage.getItem('token')
            }
          }
        )

        const data = await response.json()

        if (!response.ok) {
          alert(data.message || 'دریافت نوبت‌ها انجام نشد.')
          return
        }

        const list = Array.isArray(data)
          ? data
          : Array.isArray(data.appointments)
            ? data.appointments
            : Array.isArray(data.data)
              ? data.data
              : []

        setAppointments(list)
      } catch (error) {
        alert('ارتباط با سرور برقرار نشد.')
      } finally {
        setLoading(false)
      }
    }

    fetchAppointments()
  }, [])

  const handleCancel = async (id) => {
    const confirmCancel = window.confirm(
      'آیا از لغو این نوبت مطمئن هستید؟'
    )

    if (!confirmCancel) return

    try {
      const url =
        'http://localhost:3000/api/appointments/' + id + '/cancel'

      const response = await fetch(url, {
        method: 'PATCH',
        headers: {
          Authorization: 'Bearer ' + localStorage.getItem('token')
        }
      })

      const data = await response.json()

      if (!response.ok) {
        alert(data.message || 'لغو نوبت انجام نشد.')
        return
      }

      setAppointments((previous) =>
        previous.map((item) =>
          item.id === id
            ? { ...item, status: 'cancelled' }
            : item
        )
      )

      alert('نوبت با موفقیت لغو شد.')
    } catch (error) {
      alert('ارتباط با سرور برقرار نشد.')
    }
  }

  return (
    <main className="my-appointments-page" dir="rtl">

      <button
        className="back-btn"
        onClick={() => window.location.href = '/'}
      >
        بازگشت به صفحه اصلی
      </button>

      <h1>نوبت‌های من</h1>
      <p>در این بخش می‌توانید نوبت‌های ثبت‌شده خود را مشاهده کنید.</p>

      {loading ? (
        <p>در حال دریافت نوبت‌ها...</p>
      ) : appointments.length === 0 ? (
        <p>هنوز نوبتی ثبت نکرده‌اید.</p>
      ) : (
        <div className="appointments-list">
          {appointments.map((appointment) => (
            <article className="appointment-card" key={appointment.id}>
              <h3>نوبت شماره {appointment.id}</h3>
              <p>تاریخ: {appointment.appointment_date}</p>
              <p>ساعت: {appointment.appointment_time}</p>
              <p>وضعیت: {appointment.status}</p>

              {appointment.status !== 'cancelled' && (
                <button
                  className="cancel-appointment-btn"
                  onClick={() => handleCancel(appointment.id)}
                >
                  لغو نوبت
                </button>
              )}
            </article>
          ))}
        </div>
      )}
    </main>
  )
}

export default MyAppointments