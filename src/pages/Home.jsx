import { useEffect, useRef, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  CheckCircle, Globe, GraduationCap, Briefcase, 
  Building, FileText, Users, ArrowRight, Star,
  Award, HeartHandshake
} from 'lucide-react';
import Tilt3DCard from '../effects/Tilt3DCard';
import { useParallax } from '../effects/useParallax';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const heroParallaxRef = useParallax({ intensity: 12 });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Scroll reveal observer for staggered card entrance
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

  const services = [
    { id: "tourist", icon: <Globe size={32} />, title: "Tourist Visa Assistance", desc: "Hassle-free tourist visas to explore your favorite destinations.", bgImage: "/images/bg_tourist.png" },
    { id: "student", icon: <GraduationCap size={32} />, title: "Student Visa Counseling", desc: "Expert guidance for your international academic journey.", bgImage: "/images/bg_student.png" },
    { id: "work", icon: <Briefcase size={32} />, title: "Work Visa Processing", desc: "Fast-track solutions for global employment opportunities.", bgImage: "/images/bg_work.png" },
    { id: "business", icon: <Building size={32} />, title: "Business Visa Services", desc: "Seamless visa processing for your corporate travel needs.", bgImage: "/images/bg_business.png" },
    { id: "documentation", icon: <FileText size={32} />, title: "Documentation", desc: "Complete file preparation and document verification.", bgImage: "/images/bg_documentation.png" },
    { id: "interview", icon: <Users size={32} />, title: "Interview Guidance", desc: "Prepare confidently with our mock interview sessions.", bgImage: "/images/bg_interview.png" }
  ];

  const partners = [
    { name: "Air India", logo: "https://pics.avs.io/200/200/AI.png" },
    { name: "Emirates", logo: "https://pics.avs.io/200/200/EK.png" },
    { name: "Indigo", logo: "https://pics.avs.io/200/200/6E.png" },
    { name: "Qatar Airways", logo: "https://pics.avs.io/200/200/QR.png" },
    { name: "Lufthansa", logo: "https://pics.avs.io/200/200/LH.png" },
    { name: "British Airways", logo: "https://pics.avs.io/200/200/BA.png" },
    { name: "Singapore Airlines", logo: "https://pics.avs.io/200/200/SQ.png" },
    { name: "Etihad", logo: "https://pics.avs.io/200/200/EY.png" },
    { name: "Virgin Atlantic", logo: "https://pics.avs.io/200/200/VS.png" },
    { name: "Cathay Pacific", logo: "https://pics.avs.io/200/200/CX.png" },
    { name: "Turkish Airlines", logo: "https://pics.avs.io/200/200/TK.png" },
    { name: "Korean Air", logo: "https://pics.avs.io/200/200/KE.png" },
    { name: "Japan Airlines", logo: "https://pics.avs.io/200/200/JL.png" }
  ];

  const processes = [
    { num: "01", title: "Consultation", desc: "Initial profile assessment and requirement gathering." },
    { num: "02", title: "Documentation", desc: "Complete verification and file preparation." },
    { num: "03", title: "Submission", desc: "Filing your application with the relevant embassy." },
    { num: "04", title: "Approval", desc: "Get your visa and get ready to fly!" }
  ];

  const testimonials = [
    {
      name: "Rahul Sharma",
      text: "\"I was struggling with my UK student visa after a previous rejection. The team at Chem Overseas guided me perfectly, reviewed my SOP, and my visa was approved in just 15 days!\"",
      rating: 5,
      bgImage: "/images/bg_student.png"
    },
    {
      name: "Priya Desai",
      text: "\"Extremely professional and transparent service. They handled my entire family's Schengen tourist visa effortlessly. They organized all the paperwork without us breaking a sweat.\"",
      rating: 5,
      bgImage: "/images/bg_tourist.png"
    },
    {
      name: "Vikas Singh",
      text: "\"Got my Canada work permit processed through them. They were honest about the timelines and kept me updated at every stage. Highly recommended for work visas.\"",
      rating: 4,
      bgImage: "/images/bg_work.png"
    },
    {
      name: "Neha Gupta",
      text: "\"The mock interview sessions for my US B1/B2 visa were a game changer! It built my confidence, and my visa was approved on the spot by the embassy officer.\"",
      rating: 5,
      bgImage: "/images/bg_interview.png"
    },
    {
      name: "Amit Patel",
      text: "\"Very reliable visa consultants. I applied for an Australian business visa and the documentation was handled flawlessly. Minor delays from the embassy, but great support overall.\"",
      rating: 4,
      bgImage: "/images/bg_business.png"
    },
    {
      name: "Anjali Verma",
      text: "\"They are absolute experts! They helped me secure my admission and visa for a Canadian university within record time. I couldn't thank them enough.\"",
      rating: 5,
      bgImage: "/images/bg_testimonial.png"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Chem Overseas | Trusted Visa Consultant in India</title>
        <meta name="description" content="Chem Overseas is a trusted visa & immigration consultancy in India. We specialize in student, work, and tourist visas with a 98% success rate." />
      </Helmet>

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="container hero-content">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-text-box hero-3d-layer"
            ref={heroParallaxRef}
          >
            <span className="hero-subtitle">Trusted Visa Consultancy Services</span>
            <h1 className="hero-title">Navigate the World <br/>With <span className="text-gold">Confidence</span></h1>
            <p className="hero-desc">Your gateway to global opportunities. We simplify visa processes with expert guidance and a proven track record.</p>
            
            <div className="hero-actions">
              <Link to="/services" className="btn-primary">Explore Services</Link>
              <Link to="/contact" className="btn-outline">Free Consultation</Link>
            </div>

            <div className="hero-stats">
              <div className="stat-item">
                <Award size={48} className="text-gold" />
                <div>
                  <h3>98%</h3>
                  <p>Success Rate</p>
                </div>
              </div>
              <div className="stat-divider"></div>
              <div className="stat-item">
                <HeartHandshake size={48} className="text-gold" />
                <div>
                  <h3>5000+</h3>
                  <p>Happy Clients</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="section-padding bg-white">
        <div className="container grid-cols-2 flex-center-mobile">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="about-image-wrapper"
          >
            <img src="/images/bg_office.png" alt="Chem Overseas Office" className="about-preview-img" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="about-preview-content"
          >
            <h2 className="about-preview-title">More Than Consultants.</h2>
            <h2 className="about-preview-subtitle">We Are Your Guides.</h2>
            
            <p className="about-preview-text">
              At Chem Overseas, we understand that a visa is not just a stamp on a passport; it is the key to a new chapter in your life. Whether you are a student aspiring for global education, a professional seeking international growth, or a traveler chasing new horizons, we stand by your side.
            </p>
            <p className="about-preview-text">
              Our approach is rooted in transparency, ethics, and meticulous attention to detail. We navigate the complexities of immigration laws so you can focus on your destination.
            </p>

            <div className="about-stats-row">
              <div className="about-stat">
                <h3>10+</h3>
                <p>YEARS EXPERIENCE</p>
              </div>
              <div className="about-stat">
                <h3>24/7</h3>
                <p>SUPPORT</p>
              </div>
            </div>

            <Link to="/about" className="about-read-more">
              Read Our Story <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="section-padding services-section bg-light-navy">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="section-title">Our <span className="text-gold">Visa Services</span></h2>
            <p className="text-muted mt-2">Comprehensive solutions for all your travel and immigration needs.</p>
          </div>
          
          <div className="grid-cols-3 perspective-container">
            {services.map((srv, index) => (
              <Tilt3DCard
                key={index}
                className="service-card img-card reveal-3d"
                style={{
                  backgroundImage: `url(${srv.bgImage})`,
                  opacity: 0,
                  transform: 'translateY(40px) rotateX(8deg)',
                  transition: 'opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1), transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
                  transitionDelay: `${index * 0.08}s`,
                }}
                maxTilt={8}
                scale={1.04}
                glowColor="rgba(212, 175, 55, 0.2)"
              >
                <div className="service-icon">{srv.icon}</div>
                <h3 className="service-title">{srv.title}</h3>
                <p className="service-desc">{srv.desc}</p>
                <Link to={`/services/${srv.id}`} className="service-link">Read More <ArrowRight size={16} /></Link>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </section>

      {/* AIRLINE PARTNERS */}
      <section className="section-padding partners-section">
        <div className="container overflow-hidden">
          <p className="text-center text-muted mb-8 text-sm uppercase tracking-wider">Our Airline Partners</p>
          <div className="partners-grid">
            {partners.map((partner, i) => (
              <div 
                key={i} 
                className="partner-logo"
                style={{ '--logo-url': `url(${partner.logo})` }}
              >
                {partner.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section className="section-padding process-section section-bg" style={{ backgroundImage: "url('/images/bg_worldmap.png')" }}>
        <div className="container">
          <h2 className="section-title text-center mb-12">Our Proven <span className="text-gold">Process</span></h2>
          <div className="grid-cols-4 process-grid perspective-container">
            {processes.map((proc, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30, rotateX: 10 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="process-step"
              >
                <div className="process-num">{proc.num}</div>
                <h3 className="process-title">{proc.title}</h3>
                <p className="process-desc">{proc.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BUSINESS OPPORTUNITY */}
      <section className="section-padding business-section text-center">
        <div className="container">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="business-card img-card text-center"
            style={{ backgroundImage: 'url(/images/bg_business.png)' }}
          >
            <h2 className="text-white" style={{ position: 'relative', zIndex: 2 }}>Start Your Own Travel Business with <span className="text-gold">Chem Overseas</span></h2>
            <p className="mt-4 mb-8 max-w-2xl mx-auto text-white" style={{ position: 'relative', zIndex: 2, opacity: 0.9 }}>
              Join our network and build a profitable travel agency. We provide end-to-end support, technology, and unbeatable incentives.
            </p>
            
            <div className="benefits-grid grid-cols-3 mb-8 text-left">
              <div className="benefit-item"><CheckCircle size={20} className="text-gold"/> Expert Training (GDS & API)</div>
              <div className="benefit-item"><CheckCircle size={20} className="text-gold"/> Your Own Brand Website</div>
              <div className="benefit-item"><CheckCircle size={20} className="text-gold"/> Credit Facility Available</div>
              <div className="benefit-item"><CheckCircle size={20} className="text-gold"/> Distributor & Agent IDs</div>
              <div className="benefit-item"><CheckCircle size={20} className="text-gold"/> High Commissions</div>
              <div className="benefit-item"><CheckCircle size={20} className="text-gold"/> Rewards & Car Incentives</div>
            </div>

            <button onClick={() => navigate('/contact')} className="btn-primary">Get Started Today</button>
          </motion.div>
        </div>
      </section>

      {/* BLOG PREVIEW */}
      <section className="section-padding bg-light-navy">
        <div className="container">
          <div className="flex-between mb-10">
            <h2 className="section-title">Latest <span className="text-gold">News</span></h2>
            <Link to="/news" className="text-gold flex items-center gap-2 hover:underline">View All <ArrowRight size={16}/></Link>
          </div>
          
          <div className="grid-cols-2">
            <Tilt3DCard
              className="blog-card img-card"
              style={{ backgroundImage: `url(/images/bg_blog.png)` }}
              maxTilt={6}
              scale={1.02}
              glowColor="rgba(212, 175, 55, 0.15)"
            >
              <div className="blog-content">
                <span className="blog-date">Featured</span>
                <h3>Work in Europe: Fast-track Schengen Work Permit</h3>
                <p>Learn how to bypass the 4-5 months standard processing time and acquire your visa and work permit within 1 month through our exclusive channels.</p>
                <Link to="/news" className="btn-outline mt-4 text-gold" style={{ borderColor: 'var(--color-gold)' }}>Read Article</Link>
              </div>
            </Tilt3DCard>
            {/* Add more cards in real app */}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-padding">
        <div className="container text-center">
          <h2 className="section-title mb-12">Client <span className="text-gold">Testimonials</span></h2>
          <div className="grid-cols-3 text-left perspective-container">
            {testimonials.map((t, i) => (
              <Tilt3DCard
                key={i}
                className="testimonial-card img-card reveal-3d"
                style={{
                  backgroundImage: `url('${t.bgImage}')`,
                  opacity: 0,
                  transform: 'translateY(40px) rotateX(8deg)',
                  transition: 'opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1), transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
                  transitionDelay: `${i * 0.08}s`,
                }}
                maxTilt={6}
                scale={1.03}
                glowColor="rgba(212, 175, 55, 0.15)"
              >
                <div className="flex text-gold mb-4" style={{ gap: '4px' }}>
                  {[...Array(5)].map((_, j) => (
                    <Star 
                      key={j} 
                      size={16} 
                      fill={j < t.rating ? "#d4af37" : "transparent"} 
                      color={j < t.rating ? "#d4af37" : "rgba(212, 175, 55, 0.4)"} 
                    />
                  ))}
                </div>
                <p className="italic text-white leading-relaxed">{t.text}</p>
                <h4 className="mt-4 font-bold text-gold">- {t.name}</h4>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="final-cta section-padding section-bg" style={{ backgroundImage: "url('/images/bg_takeoff.png')", backgroundSize: '110%' }}>
        <div className="container text-center">
          <h2>Ready to <span className="text-gold">Take Flight?</span></h2>
          <p className="mt-4 mb-8">Get in touch with our experts today for a free evaluation of your profile.</p>
          <div className="flex-center gap-4">
            <Link to="/contact" className="btn-primary">Book Consultation</Link>
            <a href="https://wa.link/yr7wek" target="_blank" rel="noreferrer" className="btn-outline">Chat on WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
