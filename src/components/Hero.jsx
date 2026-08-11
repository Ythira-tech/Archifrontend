import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-overlay"></div>

      <aside className="hero-sidebar">
        <div className="sidebar-icons">
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
            </svg>
          </a>
          <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.36 5.07L2 22l5.06-1.33A9.94 9.94 0 0012 22c5.52 0 10-4.48 10-10S17.52 2 12 2z"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M8.5 8.7c.15-.5.6-.5.9-.5h.5c.2 0 .45.05.6.4.2.5.65 1.7.7 1.85.05.15.1.3-.02.5-.35.6-.7.85-.5 1.15.9 1.4 1.85 1.95 3.25 2.65.25.1.4.1.55-.05.15-.15.6-.7.75-.95.15-.25.3-.2.5-.1.2.1 1.3.65 1.55.75.25.1.4.15.45.25.05.15.05.75-.2 1.4-.25.6-1.4 1.15-1.9 1.2-.5.05-1 .25-3.4-.75-2.9-1.15-4.6-3.9-4.75-4.1-.15-.2-1.1-1.45-1.1-2.75 0-1.3.7-1.95.95-2.2z"
                fill="currentColor"
              />
            </svg>
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M22 5.9c-.75.33-1.55.55-2.4.65a4.2 4.2 0 001.85-2.32 8.4 8.4 0 01-2.66 1.02 4.18 4.18 0 00-7.13 3.81A11.87 11.87 0 013 4.9a4.17 4.17 0 001.3 5.58 4.15 4.15 0 01-1.9-.52v.05a4.19 4.19 0 003.36 4.1 4.2 4.2 0 01-1.89.07 4.19 4.19 0 003.91 2.91A8.39 8.39 0 012 18.57 11.83 11.83 0 008.29 20.4c7.55 0 11.68-6.26 11.68-11.68 0-.18 0-.36-.01-.53A8.35 8.35 0 0022 5.9z"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>
      </aside>

      <div className="hero-content">
        <h1 className="hero-title">
          INNOVATE DESIGN IN <br /> 
          AFRICA
        </h1>
        <p className="hero-text">
          Architecture where structure meets nature, and design becomes
          the space in between.
        </p>
        <button className="hero-btn">BOOK NOW</button>
      </div>
    </section>
  );
};

export default Hero;