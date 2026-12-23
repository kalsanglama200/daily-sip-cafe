import './App.css'

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo">
          DAILY <span>SIP.</span>
        </div>

        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#menu">Menu</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        <a href="#menu" className="nav-button">
          Explore Menu
        </a>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="subtitle">
            WELCOME TO THE DAILY SIP CAFE
          </p>

          <h1>
            Your Daily Dose<br />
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

      <footer>
        <p>© 2026 The Daily Sip Cafe. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App