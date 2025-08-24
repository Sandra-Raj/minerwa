import React from 'react';
import '../styles/Footer.css';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-section left">
        <p className="footer-company">Minerwa Aluminium & Glass LLC</p>
        <p className="footer-tagline">Your Trusted Partner in Glass & Aluminium</p>
      </div>

      <div className="footer-section center">
        <p className="footer-contact">+971 50 123 4567</p>
        <p className="footer-contact">info@mysite.com</p>
        <p className="footer-contact">Shop 4, 5, 6 Maleha Street, Industrial Area, Sharjah</p>
        <div className="footer-socials">
          <a href="#"><i className="fab fa-facebook-f"></i></a>
          <a href="#"><i className="fab fa-instagram"></i></a>
          <a href="#"><i className="fab fa-twitter"></i></a>
          <a href="#"><i className="fab fa-tiktok"></i></a>
        </div>
      </div>

      <div className="footer-section right">
        <a href="#">Privacy Policy</a>
        <a href="#">Accessibility Statement</a>
        <a href="#">Shipping Policy</a>
        <a href="#">Terms & Conditions</a>
        <a href="#">Refund Policy</a>
      </div>

      <div className="footer-bottom">
        © 2035 by Minerwa Aluminium & Glass LLC.
      </div>
    </footer>
  );
}

export default Footer;