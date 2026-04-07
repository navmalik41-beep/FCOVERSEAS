import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Globe, GraduationCap, Briefcase, Building, FileText, Users, ArrowRight } from 'lucide-react';

const Services = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const allServices = [
    { 
      id: "tourist",
      icon: <Globe size={40} className="text-gold mb-6" />, 
      title: "Tourist Visa Assistance", 
      desc: "Explore the world without the administrative hassle. We handle tourist visa applications for major destinations including USA, UK, Schengen countries, Canada, and Australia. We ensure your itinerary and financials are presented flawlessly.",
      bgImage: "/images/bg_tourist.png"
    },
    { 
      id: "student",
      icon: <GraduationCap size={40} className="text-gold mb-6" />, 
      title: "Student Visa Counseling", 
      desc: "Secure your future with world-class education. We guide students through university selection, admission processes, financial documentation, and visa filing to ensure a smooth transition to your dream destination.",
      bgImage: "/images/bg_student.png"
    },
    { 
      id: "work",
      icon: <Briefcase size={40} className="text-gold mb-6" />, 
      title: "Work Visa Processing", 
      desc: "Accelerate your career globally. Our experts navigate complex immigration laws to process work permits effectively. Learn about fast-track options available for skilled professionals in Europe and the Americas.",
      bgImage: "/images/bg_work.png"
    },
    { 
      id: "business",
      icon: <Building size={40} className="text-gold mb-6" />, 
      title: "Business Visa Services", 
      desc: "Expand your enterprise internationally. We provide tailored visa solutions for entrepreneurs, investors, and corporate delegates needing swift and reliable processing to attend meetings and establish business operations.",
      bgImage: "/images/bg_business.png" 
    },
    { 
      id: "documentation",
      icon: <FileText size={40} className="text-gold mb-6" />, 
      title: "Documentation & File Preparation", 
      desc: "A single mistake can lead to rejection. Let our meticulous team handle your file compilation, ensuring every detail complies with embassy specifications before submission.",
      bgImage: "/images/bg_documentation.png"
    },
    { 
      id: "interview",
      icon: <Users size={40} className="text-gold mb-6" />, 
      title: "Visa Interview Guidance", 
      desc: "Walk into the embassy with absolute confidence. Our mock interview sessions simulate the real environment, equipping you with the right answers and the right posture to secure your visa.",
      bgImage: "/images/bg_interview.png"
    }
  ];

  return (
    <>
      <Helmet>
        <title>Our Services | Chem Overseas</title>
        <meta name="description" content="Explore our visa services including tourist, student, work, and business visas, along with documentation and interview guidance." />
      </Helmet>

      <div className="page-header">
        <div className="container">
          <h1>Visa <span className="text-gold">Services</span></h1>
          <p>Comprehensive solutions for all your travel and immigration needs.</p>
        </div>
      </div>

      <section className="section-padding">
        <div className="container">
          <div className="grid-cols-2" style={{ gap: '40px' }}>
            {allServices.map((srv) => (
              <div key={srv.id} id={srv.id} className="service-card img-card" style={{ display: 'flex', flexDirection: 'column', backgroundImage: `url('${srv.bgImage}')` }}>
                {srv.icon}
                <h2 className="mb-4 text-2xl font-bold text-white">{srv.title}</h2>
                <p className="text-white flex-grow leading-relaxed mb-6" style={{ opacity: 0.9 }}>
                  {srv.desc}
                </p>
                <div style={{ marginTop: 'auto' }}>
                  <Link to={`/contact?service=${srv.title}`} className="btn-outline text-gold border-gold">
                    Inquire Now <ArrowRight size={16} className="inline ml-2" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Embedded FAQ Section */}
      <section className="section-padding bg-light-navy">
        <div className="container max-w-3xl">
          <h2 className="section-title text-center mb-12">Frequently Asked <span className="text-gold">Questions</span></h2>
          
          <div className="space-y-6">
            <div className="bg-bg p-6 rounded-lg border border-white/5">
              <h3 className="text-lg font-bold text-white mb-2">How long does a visa process take?</h3>
              <p className="text-muted">It depends on the country and visa type. Tourist visas generally take 2-3 weeks, whereas work & student visas can take longer. However, we offer fast-track options for certain Schengen work permits.</p>
            </div>
            
            <div className="bg-bg p-6 rounded-lg border border-white/5 mt-4">
              <h3 className="text-lg font-bold text-white mb-2">Can you guarantee a visa approval?</h3>
              <p className="text-muted">While no consultant can legally guarantee a visa (decisions rest solely with the embassy), our 98% success rate shows that our thorough preparation significantly maximizes your chances of approval.</p>
            </div>

            <div className="bg-bg p-6 rounded-lg border border-white/5 mt-4">
              <h3 className="text-lg font-bold text-white mb-2">Do you provide assistance if my visa was previously rejected?</h3>
              <p className="text-muted">Yes, our experts analyze refusal letters to identify gaps, rectify documentation errors, and build a stronger case for your re-application.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
