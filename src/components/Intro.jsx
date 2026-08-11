import React from "react";
import "./Intro.css";

const Intro = () => {
  return (
    <section className="intro">
      <p className="intro-label">
        ABOUT <span className="highlight">UNREAL ARCHITECTURE</span>
      </p>

      <div className="intro-grid">
        {/* Left column */}
        <div className="intro-text">
          <h2>we turn ideas into works of art.</h2>
          <p>
            For each project we establish relationships with partners who we
            know will help us create added value for your project. As well as
            bringing together the public and private sectors, we make
            sector-overarching links to gather knowledge and to learn from
            each other. The way we undertake projects is based on permanently
            applying values that reinforce each other: socio-cultural value,
            experiential value, building-technical value and economical
            value. This way of working allows us to raise your project to a
            higher level.
          </p>
        </div>

        {/* Middle column */}
        <div className="intro-specialization">
          <h3>our specialization:</h3>

          <div className="spec-item">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 21h18M4 21V9l8-6 8 6v12M9 21v-6h6v6" stroke="currentColor" strokeWidth="1.2" />
            </svg>
            <span>Architecture</span>
          </div>

          <div className="spec-item">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 11l9-7 9 7M5 10v10h14V10" stroke="currentColor" strokeWidth="1.2" />
            </svg>
            <span>Interiors</span>
          </div>

          <div className="spec-item">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 21h18M4 21V10h16v11M4 10l8-6 8 6" stroke="currentColor" strokeWidth="1.2" />
            </svg>
            <span>Planing</span>
          </div>
        </div>

        {/* Right column */}
        <div className="intro-image">
          <img
            src="https://images.unsplash.com/photo-1511818966892-d7d671e672a2?q=80&w=1200&auto=format&fit=crop"
            alt="Architecture detail"
          />
        </div>
      </div>
    </section>
  );
};

export default Intro;