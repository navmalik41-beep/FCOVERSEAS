import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Blog = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const posts = [
    {
      id: 1,
      title: "Work in Europe: Fast-track Schengen Work Permit",
      excerpt: "If you're seeking opportunities in Europe, learn how to bypass the standard 4-5 months processing time. We explore fast-track options that can secure your visa and work permit in just 1 month.",
      date: "Oct 24, 2026",
      author: "Immigration Team",
      category: "Work Visa"
    },
    {
      id: 2,
      title: "Top 5 Mistakes to Avoid During a US Visitor Visa Interview",
      excerpt: "The US B1/B2 visa interview can be daunting. We break down the most common pitfalls applicants make and how to answer the consular officer with confidence.",
      date: "Oct 18, 2026",
      author: "Visa Expert",
      category: "Tourist Visa"
    },
    {
      id: 3,
      title: "Canadian Student Visa: Post-Graduation Work Permit Rules 2026",
      excerpt: "Canada remains a top destination for students. Stay updated on the latest policy changes regarding the PGWP and how it affects your pathway to PR.",
      date: "Sep 30, 2026",
      author: "Education Counselor",
      category: "Student Visa"
    }
  ];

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
                    <Link to="#">{post.title}</Link>
                  </h3>
                  <p className="mb-6 flex-grow" style={{ color: 'rgba(255, 255, 255, 0.9)' }}>{post.excerpt}</p>
                  <Link to="#" className="text-gold font-semibold flex items-center gap-2 hover:underline w-fit">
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
