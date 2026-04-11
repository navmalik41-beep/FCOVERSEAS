import { useEffect, useRef, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import { Shield, Award, Users, Globe2, TrendingUp, BookOpen, CreditCard, LayoutTemplate, Phone, Gift, Rocket, Handshake, Target, Heart } from 'lucide-react';
import Tilt3DCard from '../effects/Tilt3DCard';
import './About.css';

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Scroll reveal observer
  const observerRef = useRef(null);
  const revealCallback = useCallback((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0) rotateX(0deg)';
        observerRef.current?.unobserve(entry.target);
      }
    });
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    observerRef.current = new IntersectionObserver(revealCallback, {
      threshold: 0.08,
      rootMargin: '0px 0px -30px 0px',
    });

    document.querySelectorAll('.reveal-3d').forEach((el) => {
      observerRef.current.observe(el);
    });

    return () => observerRef.current?.disconnect();
  }, [revealCallback]);

  return (
    <>
      <Helmet>
        <title>About Us | Chem Overseas</title>
        <meta name="description" content="Learn more about Chem Overseas. The principles that guide everything we do with a proven track record of visa success." />
      </Helmet>

      {/* DARK BANNER */}
      <section className="about-dark-banner">
        <div className="container text-center">
          <h2 className="about-banner-text">
            Your trusted partner in visa consultation and immigration services. We turn travel dreams into reality with expertise, integrity, and personalized care.
          </h2>
        </div>
      </section>

      {/* OUR MISSION */}
      <section className="section-padding bg-white">
        <div className="container grid-cols-2" style={{ alignItems: 'center', gap: '60px' }}>
          <div className="mission-image-wrapper">
            <img src="/images/bg_interview.png" alt="Our Mission" className="mission-img" />
          </div>
          <div className="mission-content" style={{ textAlign: 'left' }}>
            <h2 className="why-choose-title" style={{ color: 'var(--color-navy-dark)', marginBottom: '24px', textAlign: 'left' }}>Our Mission</h2>
            <p className="about-preview-text" style={{ marginBottom: '24px', fontSize: '1.05rem', lineHeight: 1.7, color: '#475569' }}>
              At Chem Overseas, our mission is to provide exceptional visa consultation and immigration services that empower individuals to achieve their travel and career aspirations. We are committed to delivering transparent, ethical, and personalized guidance throughout every step of the visa application process.
            </p>
            <p className="about-preview-text" style={{ marginBottom: '40px', fontSize: '1.05rem', lineHeight: 1.7, color: '#475569' }}>
              We believe that every journey begins with trust. That's why we prioritize building strong relationships with our clients, understanding their unique needs, and providing tailored solutions that ensure the highest success rates.
            </p>

            <div style={{ display: 'flex', gap: '30px', alignItems: 'center', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: 40, height: 40, borderRadius: '50%', backgroundColor: '#fdfbf7', border: '1px solid #d4af37', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Target size={20} className="text-gold" />
                </div>
                <span style={{ color: '#475569', fontWeight: 500 }}>Goal-Oriented</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: 40, height: 40, borderRadius: '50%', backgroundColor: '#fdfbf7', border: '1px solid #d4af37', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Heart size={20} className="text-gold" />
                </div>
                <span style={{ color: '#475569', fontWeight: 500 }}>Client-Focused</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: 40, height: 40, borderRadius: '50%', backgroundColor: '#fdfbf7', border: '1px solid #d4af37', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Shield size={20} className="text-gold" />
                </div>
                <span style={{ color: '#475569', fontWeight: 500 }}>Ethical Practices</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="about-core-values">
        <div className="container">
          <h2 className="why-choose-title">Our Core Values</h2>
          <p className="why-choose-subtitle">The principles that guide everything we do at Chem Overseas.</p>
          
          <div className="core-values-grid perspective-container">
            <Tilt3DCard className="core-value-card reveal-3d" style={{ opacity: 0, transform: 'translateY(40px) rotateX(8deg)', transition: 'opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1), transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)', transitionDelay: '0s' }} maxTilt={10} scale={1.04} glowColor="rgba(212, 175, 55, 0.12)">
              <div className="core-value-icon"><Shield size={28} /></div>
              <h3 className="core-value-title">Integrity</h3>
              <p className="core-value-desc">We operate with complete transparency and honesty in all our dealings.</p>
            </Tilt3DCard>
            <Tilt3DCard className="core-value-card reveal-3d" style={{ opacity: 0, transform: 'translateY(40px) rotateX(8deg)', transition: 'opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1), transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)', transitionDelay: '0.08s' }} maxTilt={10} scale={1.04} glowColor="rgba(212, 175, 55, 0.12)">
              <div className="core-value-icon"><Award size={28} /></div>
              <h3 className="core-value-title">Excellence</h3>
              <p className="core-value-desc">We strive for the highest standards in every service we provide.</p>
            </Tilt3DCard>
            <Tilt3DCard className="core-value-card reveal-3d" style={{ opacity: 0, transform: 'translateY(40px) rotateX(8deg)', transition: 'opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1), transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)', transitionDelay: '0.16s' }} maxTilt={10} scale={1.04} glowColor="rgba(212, 175, 55, 0.12)">
              <div className="core-value-icon"><Users size={28} /></div>
              <h3 className="core-value-title">Dedication</h3>
              <p className="core-value-desc">We are committed to your success with personalized attention and support.</p>
            </Tilt3DCard>
            <Tilt3DCard className="core-value-card reveal-3d" style={{ opacity: 0, transform: 'translateY(40px) rotateX(8deg)', transition: 'opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1), transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)', transitionDelay: '0.24s' }} maxTilt={10} scale={1.04} glowColor="rgba(212, 175, 55, 0.12)">
              <div className="core-value-icon"><Globe2 size={28} /></div>
              <h3 className="core-value-title">Expertise</h3>
              <p className="core-value-desc">Deep knowledge of visa regulations and immigration processes worldwide.</p>
            </Tilt3DCard>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="why-choose-us">
        <div className="container">
          <h2 className="why-choose-title">Why Choose Chem Overseas</h2>
          <p className="why-choose-subtitle">Discover what makes us the preferred choice for visa consultation in India.</p>
          
          <div className="why-choose-grid">
            <div className="why-reason">
              <div className="why-reason-icon"><TrendingUp size={24} /></div>
              <div>
                <h3 className="why-reason-title">High Visa Success Rate</h3>
                <p className="why-reason-desc">Our proven track record speaks for itself. Chem Overseas boasts an exceptional visa approval rate, thanks to our meticulous application preparation and deep understanding of immigration policies. We are committed to maximizing your chances of success.</p>
              </div>
            </div>
            
            <div className="why-reason">
              <div className="why-reason-icon"><Shield size={24} /></div>
              <div>
                <h3 className="why-reason-title">Transparent & Ethical Process</h3>
                <p className="why-reason-desc">We believe in complete transparency. From initial consultation to final visa approval, you'll be informed every step of the way. Our ethical practices ensure there are no hidden costs or surprises, building trust and peace of mind.</p>
              </div>
            </div>

            <div className="why-reason">
              <div className="why-reason-icon"><Handshake size={24} /></div>
              <div>
                <h3 className="why-reason-title">Personalized Case Guidance</h3>
                <p className="why-reason-desc">Every applicant is unique, and so is their case. You'll be assigned a dedicated case manager who provides one-on-one support, tailored advice, and constant communication, ensuring your specific needs are met.</p>
              </div>
            </div>
            
            <div className="why-reason">
              <div className="why-reason-icon"><Users size={24} /></div>
              <div>
                <h3 className="why-reason-title">Experienced Visa Consultants</h3>
                <p className="why-reason-desc">Our team comprises highly experienced and knowledgeable visa consultants who stay updated with the latest immigration laws and regulations. Their expertise is your advantage in navigating complex application processes.</p>
              </div>
            </div>

            <div className="why-reason">
              <div className="why-reason-icon"><BookOpen size={24} /></div>
              <div>
                <h3 className="why-reason-title">End-to-End Documentation Support</h3>
                <p className="why-reason-desc">Documentation can be daunting. We provide comprehensive support in gathering, preparing, and reviewing all necessary documents, ensuring accuracy and compliance to avoid common pitfalls and rejections.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE & EXPERTISE */}
      <section className="about-experience">
        <div className="container">
          <h2 className="why-choose-title">Our Experience & Expertise</h2>
          <p className="why-choose-subtitle mb-0" style={{ marginBottom: 0 }}>Years of dedicated service helping thousands of clients achieve their visa goals.</p>
          
          <div className="experience-stats-grid perspective-container">
            <Tilt3DCard className="exp-stat-box reveal-3d" style={{ opacity: 0, transform: 'translateY(40px) rotateX(8deg)', transition: 'opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1), transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)', transitionDelay: '0s' }} maxTilt={8} scale={1.03} glowColor="rgba(212, 175, 55, 0.1)">
              <div className="exp-stat-num">5000+</div>
              <p className="mt-2 font-semibold" style={{ color: '#475569' }}>Happy Clients</p>
            </Tilt3DCard>
            <Tilt3DCard className="exp-stat-box reveal-3d" style={{ opacity: 0, transform: 'translateY(40px) rotateX(8deg)', transition: 'opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1), transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)', transitionDelay: '0.08s' }} maxTilt={8} scale={1.03} glowColor="rgba(212, 175, 55, 0.1)">
              <div className="exp-stat-num">95%</div>
              <p className="mt-2 font-semibold" style={{ color: '#475569' }}>Success Rate</p>
            </Tilt3DCard>
            <Tilt3DCard className="exp-stat-box reveal-3d" style={{ opacity: 0, transform: 'translateY(40px) rotateX(8deg)', transition: 'opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1), transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)', transitionDelay: '0.16s' }} maxTilt={8} scale={1.03} glowColor="rgba(212, 175, 55, 0.1)">
              <div className="exp-stat-num">50+</div>
              <p className="mt-2 font-semibold" style={{ color: '#475569' }}>Destinations</p>
            </Tilt3DCard>
          </div>
        </div>
      </section>

      {/* TRAVEL BUSINESS CTA */}
      <section className="about-business">
        <div className="container">
          <h2 className="why-choose-title">Ready to Launch Your Own Travel Business? <Globe2 className="flex-center" style={{ display: 'inline', color: '#2563eb', marginLeft: '8px', verticalAlign: 'middle' }} size={36} /></h2>
          <p className="why-choose-subtitle mx-auto" style={{ maxWidth: '800px', lineHeight: 1.6, margin: '0 auto 60px' }}>
            Turn your passion for travel into a profitable business with Chem Overseas! Whether you are a beginner or looking to scale, we provide the ultimate toolkit to help you succeed in the tourism industry.
          </p>

          <div className="business-cards-grid perspective-container">
            <Tilt3DCard className="biz-card reveal-3d" style={{ opacity: 0, transform: 'translateY(40px) rotateX(8deg)', transition: 'opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1), transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)', transitionDelay: '0s' }} maxTilt={10} scale={1.04} glowColor="rgba(212, 175, 55, 0.1)">
              <div className="biz-icon"><BookOpen size={40} style={{ color: '#475569' }} /></div>
              <h3 className="biz-title">Expert Training</h3>
              <p className="biz-desc">Master GDS and API systems like a pro with our comprehensive training programs.</p>
            </Tilt3DCard>
            <Tilt3DCard className="biz-card reveal-3d" style={{ opacity: 0, transform: 'translateY(40px) rotateX(8deg)', transition: 'opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1), transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)', transitionDelay: '0.08s' }} maxTilt={10} scale={1.04} glowColor="rgba(212, 175, 55, 0.1)">
              <div className="biz-icon"><LayoutTemplate size={40} style={{ color: '#d4af37' }} /></div>
              <h3 className="biz-title">Your Own Brand</h3>
              <p className="biz-desc">Get a fully branded website and tickets with your company logo.</p>
            </Tilt3DCard>
            <Tilt3DCard className="biz-card reveal-3d" style={{ opacity: 0, transform: 'translateY(40px) rotateX(8deg)', transition: 'opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1), transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)', transitionDelay: '0.16s' }} maxTilt={10} scale={1.04} glowColor="rgba(212, 175, 55, 0.1)">
              <div className="biz-icon"><CreditCard size={40} style={{ color: '#2563eb' }} /></div>
              <h3 className="biz-title">Credit Facility</h3>
              <p className="biz-desc">Financial support to help your business run smoothly.</p>
            </Tilt3DCard>
            <Tilt3DCard className="biz-card reveal-3d" style={{ opacity: 0, transform: 'translateY(40px) rotateX(8deg)', transition: 'opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1), transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)', transitionDelay: '0.24s' }} maxTilt={10} scale={1.04} glowColor="rgba(212, 175, 55, 0.1)">
              <div className="biz-icon"><TrendingUp size={40} style={{ color: '#dc2626' }} /></div>
              <h3 className="biz-title">Growth Opportunities</h3>
              <p className="biz-desc">Distributor and Agent IDs to expand your network.</p>
            </Tilt3DCard>
            <Tilt3DCard className="biz-card reveal-3d" style={{ opacity: 0, transform: 'translateY(40px) rotateX(8deg)', transition: 'opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1), transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)', transitionDelay: '0.32s' }} maxTilt={10} scale={1.04} glowColor="rgba(212, 175, 55, 0.1)">
              <div className="biz-icon"><Gift size={40} style={{ color: '#eab308' }} /></div>
              <h3 className="biz-title">Big Rewards</h3>
              <p className="biz-desc">Earn amazing prizes, from exclusive awards to a brand-new car for top performers!</p>
            </Tilt3DCard>
            <Tilt3DCard className="biz-card reveal-3d" style={{ opacity: 0, transform: 'translateY(40px) rotateX(8deg)', transition: 'opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1), transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)', transitionDelay: '0.4s' }} maxTilt={10} scale={1.04} glowColor="rgba(212, 175, 55, 0.1)">
              <div className="biz-icon"><Rocket size={40} style={{ color: '#3b82f6' }} /></div>
              <h3 className="biz-title">6+ Years Experience</h3>
              <p className="biz-desc">With over 6 years of industry experience, we are here to help you fly high.</p>
            </Tilt3DCard>
          </div>

          <div className="business-cta">
            <h3 style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--color-navy-dark)', marginBottom: '32px' }}>Contact us today and start your journey in the travel industry!</h3>
            <a href="tel:+919996059974" className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '16px 32px', fontSize: '1.1rem', backgroundColor: 'var(--color-gold)', color: 'var(--color-navy-dark)', borderRadius: '8px', fontWeight: 700, textDecoration: 'none' }}>
              <Phone size={20} /> Call +91 9996059974
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
