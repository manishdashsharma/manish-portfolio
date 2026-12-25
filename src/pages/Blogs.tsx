import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { getBlogs } from '../lib/blog';
import { ArrowRight, Search } from 'lucide-react';
import MainLayout from '../layouts/MainLayout';
import { Helmet } from 'react-helmet-async';

const cardColors = ['#BFD4FF', '#FFE45C', '#A9F0DF', '#FFC58A', '#8FDBFF', '#7DEB9B'];

const Blogs = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const allBlogs = getBlogs();

  const filteredBlogs = useMemo(() => {
    if (!searchQuery.trim()) return allBlogs;
    
    const query = searchQuery.toLowerCase();
    return allBlogs.filter(blog => 
      blog.title.toLowerCase().includes(query) ||
      blog.description.toLowerCase().includes(query) ||
      blog.tags.some(tag => tag.toLowerCase().includes(query))
    );
  }, [searchQuery, allBlogs]);

  return (
    <MainLayout
      title="Blog"
      intro={
        <>
          <p className="mt-4 mb-6 max-w-[34em] text-base font-semibold">
            Exploring the frontiers of AI, software engineering, and the future of tech.
          </p>
          <div className="relative max-w-md">
            <Search size={20} className="absolute left-5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              aria-label="Search articles"
              className="field !bg-white !pl-14"
              placeholder="Search articles, topics, or tags"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </>
      }
    >
      <Helmet>
        <title>Blog | Manish Dash Sharma - AI, Software Engineering & Tech</title>
        <meta name="description" content="Exploring the frontiers of AI, software engineering, and the future of tech. Read tutorials on GenAI, Node.js, Python, cloud infrastructure, and more." />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://manishdashsharma.com/blogs" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://manishdashsharma.com/blogs" />
        <meta property="og:title" content="Blog | Manish Dash Sharma" />
        <meta property="og:description" content="Exploring the frontiers of AI, software engineering, and the future of tech." />
        <meta property="og:image" content="https://manishdashsharma.com/share-mixi.jpg" />
        <meta property="og:site_name" content="Manish Dash Sharma" />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content="https://manishdashsharma.com/blogs" />
        <meta name="twitter:title" content="Blog | Manish Dash Sharma" />
        <meta name="twitter:description" content="Exploring the frontiers of AI, software engineering, and the future of tech." />
        <meta name="twitter:image" content="https://manishdashsharma.com/share-mixi.jpg" />
        <meta name="twitter:creator" content="@manishdsharma08" />

        {/* JSON-LD Blog Schema */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Blog",
            "name": "Manish Dash Sharma's Blog",
            "description": "Exploring the frontiers of AI, software engineering, and the future of tech",
            "url": "https://manishdashsharma.com/blogs",
            "author": {
              "@type": "Person",
              "name": "Manish Dash Sharma",
              "url": "https://manishdashsharma.com"
            }
          })}
        </script>
      </Helmet>

      <div className="page-gutter pt-2 pb-14 lg:pb-[72px]">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredBlogs.map((blog, index) => (
            <Link
              key={blog.slug}
              to={`/blogs/${blog.slug}`}
              className="blog-card group"
              style={{ backgroundColor: cardColors[index % cardColors.length] }}
            >
              <p className="text-[13px] font-semibold">
                {blog.date}, {blog.readTime}
              </p>
              <h2 className="text-xl !leading-[1.1] line-clamp-3">{blog.title}</h2>
              <p className="text-[15px] line-clamp-3">{blog.description}</p>
              <p className="mt-auto pt-2 flex items-center gap-2 text-sm font-bold">
                Read article
                <ArrowRight
                  size={18}
                  strokeWidth={2.5}
                  className="transition-transform group-hover:translate-x-1.5"
                />
              </p>
            </Link>
          ))}
        </div>

        {filteredBlogs.length === 0 && (
          <div className="py-16 text-center">
            <p className="text-xl font-semibold">No articles match "{searchQuery}".</p>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="btn bg-ink text-white mt-5"
            >
              Clear search
            </button>
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default Blogs;
