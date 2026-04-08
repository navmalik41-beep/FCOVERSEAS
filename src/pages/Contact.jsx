import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    visaType: 'Tourist Visa',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const { name, phone, email, visaType, message } = formData;

    const waMessage = `Hello Chem Overseas, my name is ${name}. My phone number is ${phone}. I am interested in ${visaType}. Message: ${message}. Please guide me.`;
    const encodedMessage = encodeURIComponent(waMessage);
    const waUrl = `https://wa.me/919996059974?text=${encodedMessage}`;

    // Simulate short processing time for UX, then redirect
    setTimeout(() => {
      setIsSubmitting(false);
      window.open(waUrl, '_blank');
      // Optional: reset form
      setFormData({
        name: '', phone: '', email: '', visaType: 'Tourist Visa', message: ''
      });
    }, 1200);
  };

  return (
    <>
      <Helmet>
        <title>Contact Us | Chem Overseas</title>
        <meta name="description" content="Get in touch with Chem Overseas. Contact us for your visa profile evaluation today." />
      </Helmet>

      <div className="page-header">
        <div className="container">
          <h1>Contact <span className="text-gold">Us</span></h1>
          <p>We're here to help you navigate your visa process.</p>
        </div>
      </div>

      <section className="section-padding section-bg" style={{ backgroundImage: "url('/images/bg_office.png')" }}>
        <div className="container">
          <div className="contact-grid">
            
            {/* Contact Information & Branches */}
            <div className="contact-info">
              <h2 className="mb-6 text-2xl font-bold">Get In Touch</h2>
              <p className="text-muted mb-8">Reach out to us via phone, email, or visit one of our branch offices.</p>

              <div className="info-block">
                <div className="info-icon"><Phone size={24} /></div>
                <div className="info-content">
                  <h4>Phone Number</h4>
                  <a href="tel:+919996059974" className="text-muted hover-gold">+91 9996059974</a>
                </div>
              </div>

              <div className="info-block">
                <div className="info-icon"><Mail size={24} /></div>
                <div className="info-content">
                  <h4>Email Address</h4>
                  <a href="mailto:info.chemoverseas@gmail.com" className="text-muted hover-gold">info.chemoverseas@gmail.com</a><br />
                  <a href="mailto:chemoverseas9@gmail.com" className="text-muted hover-gold">chemoverseas9@gmail.com</a>
                </div>
              </div>

              <div className="info-block">
                <div className="info-icon"><MapPin size={24} /></div>
                <div className="info-content">
                  <h4>Delhi Branch</h4>
                  <p className="text-muted">A-383, NH-8, Mahipalpur, New Delhi</p>
                </div>
              </div>

              <div className="info-block border-none">
                <div className="info-icon"><MapPin size={24} /></div>
                <div className="info-content">
                  <h4>Safidon Branch</h4>
                  <p className="text-muted">Near Maa Bhago Devi Hospital, Safidon, Haryana</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="contact-form-container">
              <h3 className="mb-6 text-xl font-bold">Drop us a message</h3>
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-group grid-2">
                  <div>
                    <label>Your Name *</label>
                    <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="John Doe" />
                  </div>
                  <div>
                    <label>Phone Number *</label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required placeholder="+91 XXXXX XXXXX" />
                  </div>
                </div>

                <div className="form-group grid-2">
                  <div>
                    <label>Email Address</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" />
                  </div>
                  <div>
                    <label>Visa Type *</label>
                    <select name="visaType" value={formData.visaType} onChange={handleChange} required>
                      <option>Tourist Visa</option>
                      <option>Student Visa</option>
                      <option>Work Visa</option>
                      <option>Business Visa</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label>Your Message *</label>
                  <textarea name="message" value={formData.message} onChange={handleChange} required rows="5" placeholder="Tell us about your requirements..."></textarea>
                </div>

                <button type="submit" className="submit-btn" disabled={isSubmitting}>
                  {isSubmitting ? 'Processing...' : <><Send size={18} /> Send to WhatsApp</>}
                </button>
              </form>
            </div>

          </div>

          {/* Map Embed */}
          <div className="map-container mt-16">
            <iframe 
              title="Delhi Branch Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112111.45934575!2d77.0504144!3d28.5355161!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1c6fb6ea8db1%3A0x6bba847c2fa2dbfe!2sMahipalpur%2C%20New%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1689000000000!5m2!1sen!2sin" 
              width="100%" 
              height="450" 
              style={{ border: 0, borderRadius: '8px' }}
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>
    </>
  );
};

export default Contact;
