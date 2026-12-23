import './App.css'

function App() {
  return (
    <div className="app">

      {/* Navigation */}
      <nav className="navbar">
        <a href="#home" className="logo">
          DAILY <span>SIP.</span>
        </a>

        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#menu">Menu</a></li>
          <li><a href="#gallery">Gallery</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <a href="#menu" className="nav-button">
          Explore Menu ↗
        </a>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="subtitle">WELCOME TO THE DAILY SIP CAFE</p>

          <h1>
            Your Daily Dose
            <br />
            Of <span>Happiness.</span>
          </h1>

          <p className="description">
            Good food, great coffee, and beautiful moments.
            Make every day special with us.
          </p>

          <div className="hero-buttons">
            <a href="#menu" className="primary-btn">
              Explore Our Menu →
            </a>

            <a href="#about" className="secondary-btn">
              Discover More
            </a>
          </div>

          <div className="hero-note">
            <span>☕</span>
            <p>Freshly brewed. Made with love.</p>
          </div>
        </div>

        <div className="hero-image">
          <div className="image-label">
            <span>☕</span>
            <div>
              <strong>Made with Love</strong>
              <p>Fresh Every Day</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about section-padding" id="about">
        <div className="about-image"></div>

        <div className="about-content">
          <p className="subtitle">OUR STORY</p>

          <h2>
            More Than Just
            <br />
            A Cup Of <span>Coffee.</span>
          </h2>

          <p>
            At The Daily Sip Cafe, we believe every cup tells a story.
            We bring together great coffee, delicious food, and a warm
            atmosphere where every moment feels special.
          </p>

          <p>
            Whether you are meeting friends, working, or simply taking
            a break, we welcome you to make yourself at home.
          </p>

          <a href="#contact" className="text-link">
            Get to Know Us →
          </a>
        </div>
      </section>

      {/* Menu Section */}
      <section className="menu-section section-padding" id="menu">
        <div className="section-heading">
          <p className="subtitle">TASTE THE DIFFERENCE</p>
          <h2>Our <span>Favorites.</span></h2>
          <p>A little something for every coffee lover.</p>
        </div>

        <div className="menu-grid">

          <div className="menu-card">
            <div className="menu-image coffee-one"></div>
            <div className="menu-info">
              <h3>Classic Cappuccino</h3>
              <p>Rich espresso with smooth steamed milk.</p>
              <span>Explore at Cafe</span>
            </div>
          </div>

          <div className="menu-card">
            <div className="menu-image coffee-two"></div>
            <div className="menu-info">
              <h3>Freshly Brewed Coffee</h3>
              <p>Fresh coffee made for your everyday moments.</p>
              <span>Explore at Cafe</span>
            </div>
          </div>

          <div className="menu-card">
            <div className="menu-image coffee-three"></div>
            <div className="menu-info">
              <h3>Delicious Desserts</h3>
              <p>A sweet little treat to brighten your day.</p>
              <span>Explore at Cafe</span>
            </div>
          </div>

        </div>

        <div className="menu-action">
          <p>Want to discover everything we serve?</p>
          <a href="#contact" className="primary-btn">
            Visit Our Cafe →
          </a>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="features section-padding">
        <div className="section-heading">
          <p className="subtitle">THE DAILY SIP EXPERIENCE</p>
          <h2>Made For Your <span>Moments.</span></h2>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <span>☕</span>
            <h3>Fresh Coffee</h3>
            <p>Every cup is prepared with care and attention.</p>
          </div>

          <div className="feature-card">
            <span>♡</span>
            <h3>Made With Love</h3>
            <p>Good food and warm hospitality in every visit.</p>
          </div>

          <div className="feature-card">
            <span>✦</span>
            <h3>Cozy Atmosphere</h3>
            <p>A comfortable place to relax and enjoy your day.</p>
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="gallery section-padding" id="gallery">
        <div className="section-heading">
          <p className="subtitle">A GLIMPSE OF OUR WORLD</p>
          <h2>Little Moments, <span>Big Memories.</span></h2>
        </div>

        <div className="gallery-grid">
          <div className="gallery-item gallery-one"></div>
          <div className="gallery-item gallery-two"></div>
          <div className="gallery-item gallery-three"></div>
        </div>
      </section>

      {/* Contact */}
      <section className="contact section-padding" id="contact">
        <p className="subtitle">COME SAY HELLO</p>
        <h2>Your Next Favorite <span>Coffee Spot.</span></h2>
        <p>
          Great coffee and good moments are waiting for you.
          Visit The Daily Sip Cafe.
        </p>

        <a href="mailto:hello@thedailysipcafe.com" className="primary-btn">
          Get in Touch →
        </a>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div>
            <a href="#home" className="logo">
              DAILY <span>SIP.</span>
            </a>
            <p>Good coffee. Great moments. Every day.</p>
          </div>

          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#menu">Menu</a>
            <a href="#gallery">Gallery</a>
            <a href="#contact">Contact</a>
          </div>
        </div>

        <div className="copyright">
          © 2026 The Daily Sip Cafe. All rights reserved.
        </div>
      </footer>

    </div>
  )
}

export default App
