import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { newsData } from '../data/news';

const Blog = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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
          <div className="grid-cols-2" style={{ gap: '40px' }}>
            {posts.map((post) => (
              <article key={post.id} className="blog-card img-card" style={{ display: 'flex', flexDirection: 'column', backgroundImage: 'url(/images/bg_blog.png)' }}>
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
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Blog;
