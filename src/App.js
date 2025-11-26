import React from "react";

export default function App() {
  return (
    <div className="page">
      <header className="header">
        <div className="brand">MyLanding</div>
        <nav className="nav">
          <a href="#about">About</a>
          <a href="#features">Features</a>
          <a href="#contact">Contact</a>
        </nav>
        <button className="mobile-btn" aria-label="open menu">☰</button>
      </header>

      <main>
        <section className="hero">
          <div className="hero-left">
            <h1>A Modern, Responsive Landing Page</h1>
            <p>
              Clean, simple and built with React. Deploy it instantly to Vercel.
              Works great on mobile and desktop.
            </p>
            <div className="cta-row">
              <a className="btn primary" href="#features">Get Started</a>
              <a className="btn ghost" href="#about">Learn More</a>
            </div>
          </div>

          <div className="hero-right">
            <img
              src="https://images.unsplash.com/photo-1522199710521-72d69614c702?w=900&q=80&auto=format&fit=crop"
              alt="illustration"
            />
          </div>
        </section>

        <section id="features" className="features">
          <div className="feature">
            <h3>Fast</h3>
            <p>Optimized for quick deployment and performance.</p>
          </div>
          <div className="feature">
            <h3>Responsive</h3>
            <p>Looks great on phones, tablets and desktops.</p>
          </div>
          <div className="feature">
            <h3>Easy</h3>
            <p>Simple structure, plain CSS, and ready to go.</p>
          </div>
        </section>

        <section id="about" className="about">
          <h2>About This Template</h2>
          <p>
            This template uses plain CSS and React (JavaScript). You can modify
            content, swap images, or add sections quickly.
          </p>
        </section>

        <section id="contact" className="contact">
          <h2>Contact</h2>
          <p>demo@example.com</p>
        </section>
      </main>

      <footer className="footer">
        © {new Date().getFullYear()} MyLanding — Built with React
      </footer>
    </div>
  );
}
