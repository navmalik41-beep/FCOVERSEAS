import { useEffect } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Calendar, User, ArrowLeft } from 'lucide-react';
import { newsData } from '../data/news';

const BlogDetails = () => {
  const { id } = useParams();
  const post = newsData.find(p => p.id === id);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [id]);

  if (!post) {
    return <Navigate to="/news" replace />;
  }

  return (
    <div style={{ backgroundColor: 'var(--color-bg)', minHeight: '100vh' }}>
      <Helmet>
        <title>{post.title} | Chem Overseas News</title>
        <meta name="description" content={post.excerpt} />
      </Helmet>

      <style>{`
        .bd-hero { padding: 160px 0 100px; }
        .bd-title { font-size: 3rem; font-weight: 700; color: white; margin-bottom: 24px; line-height: 1.2; }
        .bd-meta { display: flex; align-items: center; gap: 24px; flex-wrap: wrap; }
        .bd-article-text { font-size: 1.2rem; line-height: 1.8; }
        .bd-cta-box { padding: 32px; }
        .bd-cta-title { font-size: 1.8rem; }
        @media (max-width: 768px) {
          .bd-hero { padding: 120px 0 60px; }
          .bd-title { font-size: 2rem; }
          .bd-meta { gap: 12px; font-size: 0.9rem; }
          .bd-article-text { font-size: 1.05rem; }
          .bd-cta-box { padding: 24px 16px; }
          .bd-cta-title { font-size: 1.4rem; }
        }
        @media (max-width: 480px) {
          .bd-hero { padding: 100px 0 40px; }
          .bd-title { font-size: 1.6rem; }
          .bd-article-text { font-size: 1rem; }
        }
      `}</style>

      {/* Hero Section */}
      <div 
        className="bd-hero"
        style={{ 
          width: '100%',
          position: 'relative',
          backgroundImage: `url(${post.bgImage})`, 
          backgroundSize: 'cover', 
          backgroundPosition: 'center'
        }}
      >
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(10, 25, 47, 0.8)' }}></div>
        <div className="container" style={{ position: 'relative', zIndex: 10 }}>
          <Link to="/news" className="text-gold flex-center" style={{ width: 'fit-content', gap: '8px', textTransform: 'uppercase', fontSize: '0.9rem', fontWeight: 600, marginBottom: '32px' }}>
            <ArrowLeft size={16} /> Back to News
          </Link>
          <div style={{ maxWidth: '800px' }}>
            <span style={{ backgroundColor: 'var(--color-gold)', color: 'var(--color-navy-dark)', padding: '6px 12px', borderRadius: '4px', fontSize: '0.9rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '24px', display: 'inline-block' }}>
              {post.category}
            </span>
            <h1 className="bd-title">
              {post.title}
            </h1>
            <div className="bd-meta" style={{ color: 'rgba(255,255,255,0.8)', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '24px' }}>
              <span className="flex-center" style={{ gap: '8px' }}><Calendar size={18} className="text-gold" /> {post.date}</span>
              <span className="flex-center" style={{ gap: '8px' }}><User size={18} className="text-gold" /> {post.author}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <section className="section-padding" style={{ backgroundColor: 'white' }}>
        <div className="container">
          <article style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div className="bd-article-text" style={{ color: '#334155', whiteSpace: 'pre-line', fontFamily: 'var(--font-main)' }}>
              {post.content}
            </div>
            
            <div style={{ marginTop: '48px', paddingTop: '32px', borderTop: '1px solid #e2e8f0' }}>
              <h3 className="bd-cta-title" style={{ fontWeight: 700, color: 'var(--color-navy-dark)', marginBottom: '24px' }}>Need help with this?</h3>
              <div className="bd-cta-box" style={{ backgroundColor: '#f8fafc', borderRadius: '12px', border: '1px solid #f1f5f9' }}>
                <p style={{ color: '#475569', marginBottom: '24px', fontSize: '1.1rem' }}>Our immigration experts are ready to assist you. Get in touch for a free consultation.</p>
                <Link to="/contact" className="btn-primary">
                  Speak to an Expert
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
};

export default BlogDetails;
