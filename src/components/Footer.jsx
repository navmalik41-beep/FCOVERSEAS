import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer section-bg" style={{ backgroundImage: "url('/images/bg_footer.png')" }}>
      <div className="container">
        <div className="footer-grid">
          
          {/* Brand Info */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <img src="/logo.png" alt="Chem Overseas Logo" className="logo-image" />
            </Link>
            <p className="footer-desc">
              Trusted Visa Consultant in India. We help you navigate the world with confidence and expertise in visa & immigration services.
            </p>
            <div className="social-links">
              <a href="https://facebook.com/profile.php?id=61579590608860" target="_blank" rel="noreferrer" aria-label="Facebook">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="https://instagram.com/chem.overseas" target="_blank" rel="noreferrer" aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="https://www.youtube.com/channel/UCnfBV6A9Z01LeqTohfrRBIA" target="_blank" rel="noreferrer" aria-label="YouTube">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33 2.78 2.78 0 0 0 1.94 2c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.33 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-links">
            <h3 className="footer-title">Quick Links</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/news">News & Offers</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="footer-links">
            <h3 className="footer-title">Our Services</h3>
            <ul>
              <li><Link to="/services">Tourist Visa Assistance</Link></li>
              <li><Link to="/services">Student Visa Counseling</Link></li>
              <li><Link to="/services">Work Visa Processing</Link></li>
              <li><Link to="/services">Business Visa Services</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-contact">
            <h3 className="footer-title">Contact Us</h3>
            <div className="contact-item">
              <Phone size={18} className="text-gold" />
              <a href="tel:+919996059974">+91 9996059974</a>
            </div>
            <div className="contact-item">
              <Mail size={18} className="text-gold" />
              <div>
                <a href="mailto:info.chemoverseas@gmail.com">info.chemoverseas@gmail.com</a><br />
                <a href="mailto:chemoverseas9@gmail.com">chemoverseas9@gmail.com</a>
              </div>
            </div>
            <div className="contact-item mt-4">
              <MapPin size={18} className="text-gold flex-shrink" />
              <div>
                <strong>Delhi Branch:</strong><br />
                A-383, NH-8, Mahipalpur, New Delhi
              </div>
            </div>
            <div className="contact-item mt-2">
              <MapPin size={18} className="text-gold flex-shrink" />
              <div>
                <strong>Safidon Branch:</strong><br />
                Near Maa Bhago Devi Hospital, Haryana
              </div>
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Chem Overseas. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
