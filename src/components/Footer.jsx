import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>LuxeGlow</h3>
            <p>Premium skincare for radiant, youthful skin</p>
            <div className="social-links">
              <a href="#" aria-label="Facebook">📘</a>
              <a href="#" aria-label="Instagram">📷</a>
              <a href="#" aria-label="Twitter">🐦</a>
              <a href="#" aria-label="Pinterest">📌</a>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#products">Products</a></li>
              <li><a href="#about">About Us</a></li>
              <li><a href="#testimonials">Reviews</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Customer Service</h4>
            <ul>
              <li><a href="#contact">Contact Us</a></li>
              <li><a href="#shipping">Shipping Info</a></li>
              <li><a href="#returns">Returns & Refunds</a></li>
              <li><a href="#privacy">Privacy Policy</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Contact</h4>
            <p>📧 hello@luxeglow.com</p>
            <p>📞 +91 98765 43210</p>
            <p>⏰ Mon-Sat: 10AM-7PM IST</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2026 LuxeGlow Skincare. All rights reserved.</p>
          <p>Made with ❤️ for beautiful skin</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
