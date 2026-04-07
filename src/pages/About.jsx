import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Shield, Award, Users, Globe2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Helmet>
        <title>About Us | Chem Overseas</title>
        <meta name="description" content="Learn more about Chem Overseas. We are more than consultants, we are your guides with a proven 98% success rate." />
      </Helmet>

      <div className="page-header">
        <div className="container">
          <h1>About <span className="text-gold">Chem Overseas</span></h1>
          <p>More Than Consultants. We Are Your Guides.</p>
        </div>
      </div>

      <section className="section-padding">
        <div className="container">
          <div className="grid-cols-2" style={{ alignItems: 'center' }}>
            <div>
              <h2 className="mb-6 font-bold text-3xl">Trusted Visa Consultant in <span className="text-gold">India</span></h2>
              <p className="text-muted mb-4">
                Operating with a core philosophy of transparency, integrity, and client success, Chem Overseas has grown into one of the most trusted visa and immigration consultancies. We understand that applying for a visa can be a complex and stressful process. That's why our expert team is dedicated to providing personalized guidance to individuals, families, and businesses.
              </p>
              <p className="text-muted mb-8">
                Whether you're looking to study abroad, work internationally, travel for leisure, or establish a business, we ensure that your documentation is flawless and your application stands the maximum chance of approval.
              </p>
              
              <div className="grid-cols-2" style={{ gap: '20px', marginBottom: '40px' }}>
                <div className="flex items-center gap-3">
                  <Shield className="text-gold" size={24} />
                  <span className="font-semibold text-lg">100% Secure & Transparent</span>
                </div>
                <div className="flex items-center gap-3">
                  <Award className="text-gold" size={24} />
                  <span className="font-semibold text-lg">Govt. Approved</span>
                </div>
              </div>

              <Link to="/contact" className="btn-primary">Talk to an Expert</Link>
            </div>
            
            <div className="img-card" style={{ position: 'relative', height: '100%', minHeight: '400px', borderRadius: '12px', overflow: 'hidden', backgroundImage: 'url(/images/bg_office.png)' }}>
              {/* Optional text or entirely image */}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-light-navy">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="section-title">Why Choose <span className="text-gold">Us?</span></h2>
          </div>
          
          <div className="grid-cols-3">
            <div className="service-card img-card text-center" style={{ backgroundImage: 'url(/images/bg_business.png)' }}>
              <Users className="text-gold mx-auto mb-4" size={40} />
              <h3 className="mb-4 text-xl">5000+ Happy Clients</h3>
              <p className="text-white" style={{ opacity: 0.9 }}>Our track record speaks for itself. We've helped thousands achieve their travel dreams.</p>
            </div>
            <div className="service-card img-card text-center" style={{ backgroundImage: 'url(/images/bg_interview.png)' }}>
              <Shield className="text-gold mx-auto mb-4" size={40} />
              <h3 className="mb-4 text-xl">98% Success Rate</h3>
              <p className="text-white" style={{ opacity: 0.9 }}>Rigorous profile assessment ensures high approval rates for our clients.</p>
            </div>
            <div className="service-card img-card text-center" style={{ backgroundImage: 'url(/images/bg_tourist.png)' }}>
              <Globe2 className="text-gold mx-auto mb-4" size={40} />
              <h3 className="mb-4 text-xl">Global Reach</h3>
              <p className="text-white" style={{ opacity: 0.9 }}>Expertise in visas for USA, UK, Canada, Europe, Australia, and numerous other countries.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
