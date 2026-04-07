import { MessageCircle } from 'lucide-react';
import './FloatingWhatsApp.css';

const FloatingWhatsApp = () => {
  return (
    <a 
      href="https://wa.link/yr7wek" 
      target="_blank" 
      rel="noopener noreferrer" 
      className="floating-wa"
      aria-label="Chat on WhatsApp"
    >
      <div className="wa-tooltip">
        <div className="wa-title">Chat on WhatsApp</div>
        <div className="wa-sub">Get Free Visa Consultation</div>
      </div>
      <div className="wa-icon-wrapper">
        <MessageCircle size={32} strokeWidth={2.5} />
      </div>
    </a>
  );
};

export default FloatingWhatsApp;
