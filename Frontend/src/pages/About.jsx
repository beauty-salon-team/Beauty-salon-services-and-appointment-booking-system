import './About.css'
function About() {
    return (
      <main className="about-page" dir="rtl">
  
        <button
          className="back-btn"
          onClick={() => window.location.reload()}
        >
          بازگشت به صفحه اصلی
        </button>
  
        <section className="about-header">
          <span>ABOUT ELEGANCE</span>
          <h1>درباره سالن ما</h1>
          <p>
            جایی برای درخشش زیبایی، آرامش و اعتماد به نفس شما
          </p>
        </section>
  
        <section className="about-content">
  
          <div className="about-decoration">
            <span> ELEGANCE </span>
            <h2>زیبایی تو، هنر ماست.</h2>
            <div className="about-line"></div>
            <p>
              در سالن زیبایی ELEGANCE باور داریم که زیبایی
              در جزئیات معنا پیدا می‌کند.
              هدف ما ارائه خدماتی حرفه‌ای در محیطی آرام،
              دلنشین و متفاوت است تا هر لحظه حضور شما
              تجربه‌ای خاص و لذت‌بخش باشد.
            </p>
          </div>
  
          <div className="about-features">
  
            <div className="about-feature">
              <span>✦</span>
              <h3>تخصص و تجربه</h3>
              <p>
                ارائه خدمات زیبایی با دقت و مهارت متخصصان ما
              </p>
            </div>
  
            <div className="about-feature">
              <span>❀</span>
              <h3>آرامش و زیبایی</h3>
              <p>
                فضایی دلنشین برای تجربه لحظاتی آرامش‌بخش
              </p>
            </div>
  
            <div className="about-feature">
              <span>♡</span>
              <h3>توجه به شما</h3>
              <p>
                اهمیت به سلیقه و رضایت تک‌تک مشتریان
              </p>
            </div>
  
          </div>
  
        </section>
  
        <section className="about-footer">
          <h2>زیبایی شما، افتخار ماست.</h2>
          <p>خوشحالیم که ELEGANCE را برای مراقبت از زیبایی خود انتخاب کرده‌اید.</p>
        </section>
  
      </main>
    )
  }
  
  export default About