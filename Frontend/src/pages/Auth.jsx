import { useState } from 'react'
import './Auth.css'

function Auth({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true)
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()

    const endpoint = isLogin ? 'login' : 'register'

    const userData = isLogin
    ? { identifier: email, password }
      : {
          full_name: fullName,
          email,
          password,
          phone
        }

    try {
      const response = await fetch(
        'http://localhost:3000/api/auth/' + endpoint,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(userData)
        }
      )

      const data = await response.json()

      if (!response.ok) {
        alert(data.message || 'خطایی رخ داده است.')
        return
      }

      if (isLogin) {
        localStorage.setItem('token', data.token)
        alert('ورود با موفقیت انجام شد.')
        onLogin()
      } else {
        alert('ثبت نام با موفقیت انجام شد. حالا وارد حساب شوید.')
        setIsLogin(true)
      }
    } catch (error) {
      alert('ارتباط با سرور برقرار نشد. وضعیت بک‌اند را بررسی کنید.')
    }
  }

  return (
    <main className="auth-page" dir="rtl">
      <section className="auth-card">
        <h1>ELEGANCE</h1>
        <h2>{isLogin ? 'ورود به حساب کاربری' : 'ثبت نام'}</h2>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <>
              <label>نام و نام خانوادگی</label>
              <input
                type="text"
                placeholder="نام کامل"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />

              <label>شماره تماس</label>
              <input
                type="tel"
                placeholder="شماره تماس"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </>
          )}

<label>{isLogin ? 'ایمیل یا شماره تلفن' : 'ایمیل (اختیاری)'}</label>
<input
  type={isLogin ? 'text' : 'email'}
  placeholder={isLogin ? 'ایمیل یا شماره تلفن' : 'ایمیل'}
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  required={isLogin}
/>
          <label>رمز عبور</label>
          <input
            type="password"
            placeholder="رمز عبور"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">
            {isLogin ? 'ورود' : 'ثبت نام'}
          </button>
        </form>

        <p>
          {isLogin ? 'حساب کاربری ندارید؟' : 'حساب دارید؟'}
          <span onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? ' ثبت نام کنید' : ' وارد شوید'}
          </span>
        </p>
      </section>
    </main>
  )
}

export default Auth