function Services({ onBook }) {
  const services = [
    {
      id: 1,
      name: 'اصلاح و کوتاهی مو',
      description: 'زیبایی و فرم‌دهی مو متناسب با چهره شما',
      price: '۳۰',
      unit: 'دقیقه',
      image: '/src/assets/hair cut.jpg',
    },
    {
      id: 2,
      name: 'رنگ مو',
      description: 'تجربه رنگ‌هایی جذاب و متناسب با سلیقه شما',
      price: '۱۲۰',
      unit: 'دقیقه',
      image: '/src/assets/hair color.jpg',
    },
    {
      id: 3,
      name: 'مانیکور',
      description: 'مراقبت و زیبایی ناخن‌های شما',
      price: '۴۵',
      unit: 'دقیقه',
      image: '/src/assets/nail.jpg',
    },
    {
      id: 4,
      name: 'پاکسازی پوست',
      description: 'تجربه‌ای آرامش‌بخش برای شادابی پوست',
      price: '۶۰',
      unit: 'دقیقه',
      image: '/src/assets/facial.jpg',
    },
  ]

  return (
    <main className="services-page">
      <button
        className="back-btn"
        onClick={() => window.location.reload()}
      >
        بازگشت به صفحه اصلی
      </button>

      <section className="services-header">
        <span>OUR SERVICES</span>
        <h1>خدمات زیبایی ما</h1>
        <p>زیبایی شما، با دقت و ظرافت در جزئیات</p>
      </section>

      <section className="services-grid">
        {services.map((service) => (
          <article className="service-card" key={service.id}>
            <div className="service-image">
            <img
  src={service.image}
  alt={service.name}
  style={{
    width: '100%',
    height: '200px',
    objectFit: 'contain',
    objectPosition: 'center',
    borderRadius: '12px',
  }}
/>
            </div>

            <div className="service-icon">{service.icon}</div>
            <h2>{service.name}</h2>
            <p>{service.description}</p>

            <div className="service-info">
              <span>{service.price} {service.unit}</span>
              <span>مدت زمان</span>
            </div>

            <button className="service-btn" onClick={onBook}>
              رزرو نوبت
            </button>
          </article>
        ))}
      </section>
    </main>
  )
}

export default Services