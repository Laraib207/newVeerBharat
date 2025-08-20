'use client';
import React, { useState } from 'react';
import './Navnar.css';
import Script from "next/script";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
     <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
      {/* <nav className="navbar">
        <div className="navbar-logo">
          <img src="/assets/img/logo/logo.png" alt="Logo" />s
        </div>
        <button type='button'
          className="navbar-toggle"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="navbar-hamburger">&#9776;</span>
        </button>
        <ul className={`navbar-links ${menuOpen ? 'active' : ''}`}>
          <li><a href="/">Home</a></li>
          <li><a href="/products">Product</a></li>
          <li><a href="/about">About</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>
      </nav> */}
      <header className="premium-header">
        <div className="logo">
          <a href="#">
            <img src="/assets/img/logo/logo.png" alt="Logo" />
          </a>
        </div>

        <nav className="navbar">
          <ul className="nav-links">
            <li><a href="#">Home</a></li>
            <li><a href="#">Products <i className="fas fa-chevron-down"></i></a></li>
            <li><a href="#">Services</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </nav>

        <div className="header-actions">
          <div className="search-box">
            <input type="text" placeholder="Search..." />
            <button><i className="fas fa-search"></i></button>
          </div>
          <div className="user-actions">
            <a href="#"><i className="far fa-heart"></i></a>
            <a href="#"><i className="fas fa-shopping-cart"></i></a>
            <a href="#" className="user-profile"><i className="far fa-user"></i></a>
          </div>
          <button className="menu-toggle" id="menu-toggle">
            <i className="fas fa-bars"></i>
          </button>
        </div>
      </header>
      <Script src="/assets/js/script.js" strategy="afterInteractive" />
      <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/2.1.3/jquery.min.js"></script>
      <script src="https://cdnjs.cloudflare.com/ajax/libs/slick-carousel/1.5.8/slick.min.js"></script>
    </>
  );
};

export default Navbar;