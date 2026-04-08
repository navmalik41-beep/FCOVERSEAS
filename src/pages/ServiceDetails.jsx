import { useEffect } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { CheckCircle2 } from 'lucide-react';
import './ServiceDetails.css';

const serviceData = {
  tourist: {
    title: "Tourist Visa Assistance",
    shortDesc: "Explore the world without administrative hassle. Expert assistance for tourist visas and international vacations.",
    longDesc: "For travel enthusiasts and families, Chem Overseas offers specialized Tourist Visa Services. Whether you're planning a short holiday, a family visit, or exploring international destinations, we streamline your tourist visa application. Our consultants provide tailored advice on required documents, travel itineraries, and financial statements, ensuring your application meets all criteria for a successful outcome.",
    image: "/images/bg_tourist.png"
  },
  student: {
    title: "Student Visa Counseling",
    shortDesc: "Secure your future with world-class education. Expert guidance for student visas and university admissions.",
    longDesc: "For aspiring students, Chem Overseas offers specialized Student Visa Counselling. Whether you're applying for undergraduate, postgraduate, or research programs abroad, we streamline your student visa application. Our consultants provide tailored advice on admission letters, financial documentation, and visa interviews, ensuring your application meets all criteria for a successful outcome.",
    image: "/images/bg_student.png"
  },
  work: {
    title: "Work Visa Processing",
    shortDesc: "Accelerate your career globally. Swift and reliable processing for work permits and employment visas.",
    longDesc: "For skilled professionals and job seekers, Chem Overseas offers specialized Work Visa Processing. Whether you're relocating for a verified job offer or seeking employment opportunities abroad, we streamline your work visa application. Our consultants provide tailored advice on required employer documents, sponsorship letters, and compliance, ensuring your application meets all criteria for a successful outcome.",
    image: "/images/bg_work.png"
  },
  business: {
    title: "Business Visa Services",
    shortDesc: "Expand your global business horizons. Expert assistance for business visas and international trade visits.",
    longDesc: "For entrepreneurs and business professionals, Chem Overseas offers specialized Business Visa Services. Whether you're attending conferences, exploring investment opportunities, or establishing international partnerships, we streamline your business visa application. Our consultants provide tailored advice on required documents, invitation letters, and financial statements, ensuring your application meets all criteria for a successful outcome. Trust Chem Overseas, your dedicated business visa consultant, to facilitate your international business ventures.",
    image: "/images/bg_business.png"
  },
  documentation: {
    title: "Documentation & File Preparation",
    shortDesc: "Flawless file compilation. Expert assistance in preparing and verifying your visa documents.",
    longDesc: "For all visa applicants, Chem Overseas offers specialized Documentation and File Preparation services. Whether you're applying for your first visa or reapplying after a rejection, we streamline your documentation process. Our consultants provide tailored advice on required forms, notarizations, and supporting evidence, ensuring your application meets all criteria for a successful outcome.",
    image: "/images/bg_documentation.png"
  },
  interview: {
    title: "Visa Interview Guidance",
    shortDesc: "Walk into the embassy with absolute confidence. Expert mock interview sessions and preparation.",
    longDesc: "For applicants requiring embassy interviews, Chem Overseas offers specialized Visa Interview Guidance. Whether you're facing a rigorous student visa interview or a complex B1/B2 tourist visa interview, we streamline your preparation. Our consultants provide tailored advice on likely questions, posture, and confident responses, ensuring your interview meets all expectations for a successful outcome.",
    image: "/images/bg_interview.png"
  }
};

const features = [
  {
    title: "High Success Rate",
    desc: "Proven track record of successful visa applications with expert guidance."
  },
  {
    title: "Transparent Process",
    desc: "Clear communication and honest guidance throughout your visa journey."
  },
  {
    title: "Expert Consultants",
    desc: "Experienced professionals with in-depth knowledge of visa regulations."
  },
  {
    title: "Personalized Support",
    desc: "Dedicated case manager for your individual needs and requirements."
  }
];

const ServiceDetails = () => {
  const { id } = useParams();
  const service = serviceData[id];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [id]);

  if (!service) {
    return <Navigate to="/services" replace />;
  }

  return (
    <div className="service-details-page">
      <Helmet>
        <title>{service.title} | Chem Overseas</title>
        <meta name="description" content={service.shortDesc} />
      </Helmet>

      {/* Hero Section (Split Layout) */}
      <section className="sd-hero">
        <div className="sd-hero-container">
          <div className="sd-hero-content">
            <h1 className="sd-hero-title">{service.title}</h1>
            <p className="sd-hero-desc">{service.shortDesc}</p>
            <div className="sd-hero-actions">
              <Link to={`/contact?service=${service.title}`} className="sd-btn-primary">Apply Now</Link>
              <a href="tel:+919996059974" className="sd-btn-outline">Call Us</a>
            </div>
          </div>
          <div className="sd-hero-image-wrapper">
            <img src={service.image} alt={service.title} className="sd-hero-image" />
          </div>
        </div>
      </section>

      {/* About This Service */}
      <section className="sd-about">
        <div className="container sd-about-container">
          <h2 className="sd-section-title">About This Service</h2>
          <p className="sd-about-text">{service.longDesc}</p>
        </div>
      </section>

      {/* Why Choose Chem Overseas */}
      <section className="sd-features bg-light-navy">
        <div className="container">
          <h2 className="sd-section-title text-center">Why Choose Chem Overseas</h2>
          <div className="sd-features-grid">
            {features.map((feature, idx) => (
              <div key={idx} className="sd-feature-card">
                <div className="sd-feature-icon-wrapper">
                  <div className="sd-feature-icon-circle">
                    <CheckCircle2 size={24} className="text-gold" strokeWidth={2.5} />
                  </div>
                </div>
                <div className="sd-feature-content">
                  <h3 className="sd-feature-title">{feature.title}</h3>
                  <p className="sd-feature-desc">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global CTA Section */}
      <section className="sd-cta">
        <div className="container sd-cta-container">
          <h2 className="sd-cta-title">Ready to Get Started?</h2>
          <p className="sd-cta-desc">Contact us today for a free consultation. Our experts are ready to help you with your visa application.</p>
          
          <div className="sd-cta-actions">
             <Link to="/contact" className="sd-btn-primary sd-btn-large">Get Free Consultation</Link>
             <a href="https://wa.link/yr7wek" target="_blank" rel="noreferrer" className="sd-btn-outline sd-btn-large">Chat on WhatsApp</a>
          </div>

          <div className="sd-cta-contact">
            <a href="tel:+919996059974" className="sd-contact-link transition">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              +91 9996059974
            </a>
            <a href="mailto:info.chemoverseas@gmail.com" className="sd-contact-link transition">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              info.chemoverseas@gmail.com
            </a>
            <a href="mailto:chemoverseas9@gmail.com" className="sd-contact-link transition">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              chemoverseas9@gmail.com
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetails;
