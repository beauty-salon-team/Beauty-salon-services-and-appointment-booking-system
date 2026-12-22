import './Specialists.css'

function Specialists({ onBook }) {
  const specialists = [
    {
      id: 1,
      name: 'سارا محمدی',
      specialty: 'اصلاح و کوتاهی مو',
      image: '/src/assets/cut m.jpg',
      icon: '✂️',
    },
    {
      id: 2,
      name: 'مریم احمدی',
      specialty: 'رنگ مو',
      image: '/src/assets/color m.jpg',
      icon: '🎨',
    },
    {
      id: 3,
      name: 'نرگس کریمی',
      specialty: 'مانیکور',
      image: '/src/assets/nails m.jpg',
      icon: '💅',
    },
    {
      id: 4,
      name: 'الهام رضایی',
      specialty: 'پاکسازی پوست',
      image: '/src/assets/facial m.jpg',
      icon: '✨',
    },
  ]

  return (
    <main className="specialists-page" dir="rtl">
      <button
        className="back-btn"
        onClick={() => window.location.reload()}
      >
        بازگشت به صفحه اصلی
      </button>

      <section className="specialists-header">
        <span>OUR SPECIALISTS</span>
        <h1>متخصصان سالن</h1>
        <p>با تیم متخصصان زیبایی ما آشنا شوید.</p>
      </section>

      <section className="specialists-grid">
        {specialists.map((specialist) => (
          <article className="specialist-card" key={specialist.id}>
            <div className="specialist-image">
              <img src={specialist.image} alt={specialist.specialty} />
            </div>

            <h2>{specialist.name}</h2>
            <p>{specialist.specialty}</p>

            <button className="service-btn" onClick={onBook}>
              رزرو نوبت
            </button>
          </article>
        ))}
      </section>
    </main>
  )
}

export default Specialists