import { Link, useLocation } from 'react-router-dom';
import { FiInstagram, FiMail, FiPhone, FiMapPin, FiLinkedin, FiFacebook } from 'react-icons/fi';
import './Footer.css';

const Footer = () => {
  const location = useLocation();
  const isAmanParties = location.pathname === '/aman-parties';

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-grid">
          {/* Column 1: Brand */}
          <div className="footer-col-brand">
            <img 
              src={isAmanParties ? '/logo/logo2.png' : '/logo/logo.png'} 
              alt={isAmanParties ? 'Aman Parties' : 'AJC Group'} 
              className="footer-logo-img" 
            />
            <p className="footer-about">
              A diversified conglomerate delivering excellence in luxury events, 
              technical services, and premium catering solutions across the UAE.
            </p>
            <div className="footer-social-icons">
              <a href="#" aria-label="Instagram"><FiInstagram /></a>
              <a href="#" aria-label="LinkedIn"><FiLinkedin /></a>
              <a href="#" aria-label="Facebook"><FiFacebook /></a>
            </div>
          </div>

          {/* Column 2: Divisions */}
          <div className="footer-col">
            <h4 className="footer-title">Divisions</h4>
            <ul className="footer-links-list">
              <li><Link to="/aman-parties">Aman Parties</Link></li>
              <li><Link to="/catering-solutions">Catering Solutions</Link></li>
              <li><Link to="/afruja-technical">Afruja Technical</Link></li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="footer-col">
            <h4 className="footer-title">Navigation</h4>
            <ul className="footer-links-list">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/contact">Inquire</Link></li>
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div className="footer-col">
            <h4 className="footer-title">Connect</h4>
            <ul className="footer-contact-list">
              <li>
                <FiMapPin className="contact-icon" />
                <span>Satwa Star Building,<br/>Al Satwa, Dubai, UAE</span>
              </li>
              <li>
                <FiPhone className="contact-icon" />
                <a href="tel:+971507652384">+971 50 765 2384</a>
              </li>
              <li>
                <FiMail className="contact-icon" />
                <a href="mailto:info@amanparties.ae">info@amanparties.ae</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-divider-thin"></div>

        <div className="footer-bottom-legal">
          <p className="copyright">&copy; {new Date().getFullYear()} AJC GROUP. All rights reserved.</p>
          <div className="legal-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
