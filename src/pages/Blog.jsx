import { useEffect, useRef, useCallback } from 'react';
import { Helmet } from 'react-helmet-async';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { newsData } from '../data/news';
import Tilt3DCard from '../effects/Tilt3DCard';

const Blog = () => {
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

  const posts = newsData;

  return (
    <>
      <Helmet>
        <title>News & Offers | Chem Overseas</title>
        <meta name="description" content="Stay updated with the latest visa news, travel offers, and immigration fast-track guides from Chem Overseas." />
      </Helmet>

      <div className="page-header">
        <div className="container">
          <h1>News & <span className="text-gold">Offers</span></h1>
          <p>Insights, updates, and expert immigration advice.</p>
        </div>
      </div>

      <section className="section-padding">
        <div className="container">
          <div className="grid-cols-2 perspective-container" style={{ gap: '40px' }}>
            {posts.map((post, index) => (
              <Tilt3DCard
                key={post.id}
                as="article"
                className="blog-card img-card reveal-3d"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  backgroundImage: 'url(/images/bg_blog.png)',
                  opacity: 0,
                  transform: 'translateY(40px) rotateX(8deg)',
                  transition: 'opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1), transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
                  transitionDelay: `${index * 0.1}s`,
                }}
                maxTilt={6}
                scale={1.02}
                glowColor="rgba(212, 175, 55, 0.15)"
              >
                <div style={{ padding: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span className="text-gold font-bold text-xl uppercase tracking-widest">{post.category}</span>
                </div>
                <div className="blog-content flex-grow" style={{ display: 'flex', flexDirection: 'column', background: 'rgba(10, 25, 47, 0.4)' }}>
                  <div className="flex items-center gap-4 text-muted mb-4 text-sm" style={{ color: 'white' }}>
                    <span className="flex items-center gap-1"><Calendar size={14} /> {post.date}</span>
                    <span className="flex items-center gap-1"><User size={14} /> {post.author}</span>
                  </div>
                  <h3 className="mb-3 text-2xl font-bold hover:text-gold transition-colors text-white">
                    <Link to={`/news/${post.id}`}>{post.title}</Link>
                  </h3>
                  <p className="mb-6 flex-grow" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>{post.excerpt}</p>
                  <Link to={`/news/${post.id}`} className="text-gold font-semibold flex items-center gap-2 hover:underline w-fit">
                    Read Full Article <ArrowRight size={16} />
                  </Link>
                </div>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Blog;
