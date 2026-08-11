import React, { useState } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);

  const toggleDropdown = (menu) => {
    setActiveDropdown(activeDropdown === menu ? null : menu);
  };

  return (
    <header className="navbar">
      <div className="navbar-logo">
        <div className="logo-icon">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3 10.5L12 3L21 10.5" stroke="currentColor" strokeWidth="1.5" />
            <path d="M5 9V21H19V9" stroke="currentColor" strokeWidth="1.5" />
          </svg>
        </div>
        <div className="logo-text">
          <span className="logo-title">UNREAL</span>
          <span className="logo-subtitle">ARCHITECTURE</span>
        </div>
      </div>

      <nav className="navbar-links">
        <a href="#home" className="active">Home</a>
        <a href="#about">About</a>

        <div
          className="nav-dropdown"
          onMouseEnter={() => toggleDropdown("services")}
          onMouseLeave={() => toggleDropdown(null)}
        >
          <a href="#services">Services <span className="caret">▾</span></a>
          {activeDropdown === "services" && (
            <ul className="dropdown-menu">
              <li><a href="#residential">Residential</a></li>
              <li><a href="#commercial">Commercial</a></li>
              <li><a href="#interior">Interior Design</a></li>
            </ul>
          )}
        </div>

        <div
          className="nav-dropdown"
          onMouseEnter={() => toggleDropdown("portfolio")}
          onMouseLeave={() => toggleDropdown(null)}
        >
          <a href="#portfolio">Portfolio <span className="caret">▾</span></a>
          {activeDropdown === "portfolio" && (
            <ul className="dropdown-menu">
              <li><a href="#projects">Projects</a></li>
              <li><a href="#case-studies">Case Studies</a></li>
            </ul>
          )}
        </div>

        <div
          className="nav-dropdown"
          onMouseEnter={() => toggleDropdown("gallery")}
          onMouseLeave={() => toggleDropdown(null)}
        >
          <a href="#gallery">Gallery <span className="caret">▾</span></a>
          {activeDropdown === "gallery" && (
            <ul className="dropdown-menu">
              <li><a href="#photos">Photos</a></li>
              <li><a href="#renders">3D Renders</a></li>
            </ul>
          )}
        </div>

        <div
          className="nav-dropdown"
          onMouseEnter={() => toggleDropdown("pages")}
          onMouseLeave={() => toggleDropdown(null)}
        >
          <a href="#pages">Pages <span className="caret">▾</span></a>
          {activeDropdown === "pages" && (
            <ul className="dropdown-menu">
              <li><a href="#team">Team</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          )}
        </div>

        <div
          className="nav-dropdown"
          onMouseEnter={() => toggleDropdown("blog")}
          onMouseLeave={() => toggleDropdown(null)}
        >
          <a href="#blog">Blog <span className="caret">▾</span></a>
          {activeDropdown === "blog" && (
            <ul className="dropdown-menu">
              <li><a href="#news">News</a></li>
              <li><a href="#articles">Articles</a></li>
            </ul>
          )}
        </div>

        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
};

export default Navbar;