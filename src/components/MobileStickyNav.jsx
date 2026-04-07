import { Phone, MessageCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import './MobileStickyNav.css';

const MobileStickyNav = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // Show sticky bar after scrolling down 150px
      if (window.scrollY > 150) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <div className={`mobile-sticky-nav ${isVisible ? 'visible' : ''}`}>
      <a href="tel:+919996059974" className="sticky-btn call-btn">
        <Phone size={20} />
        <span>Call Now</span>
      </a>
      <a href="https://wa.link/yr7wek" target="_blank" rel="noreferrer" className="sticky-btn wa-btn">
        <MessageCircle size={20} />
        <span>WhatsApp</span>
      </a>
    </div>
  );
};

export default MobileStickyNav;
