import { Link, useParams } from 'react-router-dom';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { getBlogBySlug } from '../lib/blog';
import { ArrowLeft, Share2 } from 'lucide-react';
import MainLayout from '../layouts/MainLayout';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import Mermaid from '../components/Mermaid';
import { Helmet } from 'react-helmet-async';
import { toast } from 'sonner';

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const blog = slug ? getBlogBySlug(slug) : undefined;

  if (!blog) {
    return (
      <MainLayout title="Post not found">
        <div className="page-gutter section-gap">
          <Link to="/blogs" className="btn bg-ink text-white">
            Back to the blog
          </Link>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout
      title={blog.title}
      isArticle
      intro={
        <>
          <p className="mt-4 max-w-3xl text-base font-medium">{blog.description}</p>
          <p className="mt-4 text-sm font-bold">
            {blog.author}, {blog.date}, {blog.readTime}
          </p>
        </>
      }
    >
        <Helmet>
          <title>{blog.title} | Manish Dash Sharma</title>
          <meta name="description" content={blog.description} />
          <meta name="author" content={blog.author} />
          <meta name="robots" content="index, follow" />
          <link rel="canonical" href={`https://manishdashsharma.com/blogs/${slug}`} />

          <meta property="og:type" content="article" />
          <meta property="og:url" content={`https://manishdashsharma.com/blogs/${slug}`} />
          <meta property="og:title" content={blog.title} />
          <meta property="og:description" content={blog.description} />
          <meta property="og:image" content="https://manishdashsharma.com/share-mixi.jpg" />
          <meta property="og:site_name" content="Manish Dash Sharma" />
          <meta property="article:author" content={blog.author} />
          <meta property="article:published_time" content={blog.date} />
          {blog.tags.map(tag => <meta key={tag} property="article:tag" content={tag} />)}

          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:url" content={`https://manishdashsharma.com/blogs/${slug}`} />
          <meta name="twitter:title" content={blog.title} />
          <meta name="twitter:description" content={blog.description} />
          <meta name="twitter:image" content="https://manishdashsharma.com/share-mixi.jpg" />
          <meta name="twitter:creator" content="@manishdsharma08" />

          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Article",
              "headline": blog.title,
              "description": blog.description,
              "author": {
                "@type": "Person",
                "name": blog.author,
                "url": "https://manishdashsharma.com"
              },
              "publisher": {
                "@type": "Person",
                "name": "Manish Dash Sharma",
                "url": "https://manishdashsharma.com"
              },
              "datePublished": blog.date,
              "dateModified": blog.date,
              "mainEntityOfPage": {
                "@type": "WebPage",
                "@id": `https://manishdashsharma.com/blogs/${slug}`
              },
              "keywords": blog.tags.join(", "),
              "image": "https://manishdashsharma.com/manish.jpeg"
            })}
          </script>
        </Helmet>
      <div className="page-gutter pt-2 pb-20">
        <article className="mx-auto max-w-4xl">
          <Link to="/blogs" className="row-action font-bold text-cobalt mb-4">
            <ArrowLeft size={18} strokeWidth={2.5} />
            Back to all posts
          </Link>
          <div className="prose prose-neutral max-w-none
            prose-headings:font-sans prose-headings:font-extrabold prose-headings:tracking-tight prose-headings:text-foreground
            prose-h1:hidden
            prose-h2:text-2xl prose-h2:mt-14 prose-h2:mb-6 prose-h2:border-b prose-h2:border-border/40 prose-h2:pb-4
            prose-h3:text-xl prose-h3:mt-10 prose-h3:mb-5
            prose-h4:text-lg prose-h4:mt-10 prose-h4:mb-4
            prose-p:leading-[1.75] prose-p:text-muted-foreground prose-p:mb-6
            prose-li:text-muted-foreground prose-li:my-3 prose-li:leading-[1.8]
            prose-ul:my-8 prose-ol:my-8 prose-ul:pl-6 prose-ol:pl-6
            prose-a:text-primary prose-a:font-medium prose-a:no-underline hover:prose-a:underline
            prose-blockquote:border-l-4 prose-blockquote:border-primary/50 prose-blockquote:bg-secondary/30 prose-blockquote:py-4 prose-blockquote:px-6 prose-blockquote:rounded-r-lg prose-blockquote:not-italic prose-blockquote:text-muted-foreground prose-blockquote:my-10
            prose-strong:text-foreground prose-strong:font-bold
            prose-code:text-primary prose-code:bg-secondary/60 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-[0.9em] prose-code:font-mono prose-code:before:content-none prose-code:after:content-none
            prose-img:rounded-xl prose-img:shadow-lg prose-img:my-12
            prose-hr:border-border/50 prose-hr:my-16
            prose-table:my-10 prose-th:bg-secondary/50 prose-th:px-4 prose-th:py-3 prose-td:px-4 prose-td:py-3 prose-td:border-border/30
            prose-pre:my-8 prose-pre:p-0 prose-pre:bg-transparent">
            <Markdown
              remarkPlugins={[remarkGfm]}
              components={{
                code(props) {
                  const {children, className, node, ref, ...rest} = props;
                  const match = /language-(\w+)/.exec(className || '');

                  if (match && match[1] === 'mermaid') {
                    return <Mermaid chart={String(children).replace(/\n$/, '')} />;
                  }

                  return match ? (
                    <div className="not-prose rounded-3xl overflow-hidden my-8">
                      <div className="bg-[#1d1f21] px-4 py-2 border-b border-border/20 flex items-center gap-2">
                        <div className="flex gap-1.5">
                          <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
                          <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
                          <span className="w-3 h-3 rounded-full bg-green-500/80"></span>
                        </div>
                        <span className="text-xs text-white/80 ml-2 font-mono">{match[1]}</span>
                      </div>
                      <SyntaxHighlighter
                        {...rest}
                        PreTag="div"
                        children={String(children).replace(/\n$/, '')}
                        language={match[1]}
                        style={atomDark}
                        customStyle={{
                          margin: 0,
                          padding: '1.25rem',
                          background: '#1d1f21',
                          fontSize: '0.9rem',
                          lineHeight: '1.7',
                        }}
                      />
                    </div>
                  ) : (
                    <code {...rest} className={className}>
                      {children}
                    </code>
                  );
                }
              }}
            >
              {blog.content}
            </Markdown>
          </div>
          
          <footer className="mt-20 pt-10 border-t border-border/40">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="flex flex-wrap gap-2">
                {blog.tags.map(tag => (
                  <span key={tag} className="text-sm font-bold px-4 py-2 bg-secondary rounded-full">
                    #{tag}
                  </span>
                ))}
              </div>

              <button
                className="btn gap-2 bg-ink text-white"
                onClick={async () => {
                  const shareData = {
                    title: blog.title,
                    text: blog.description,
                    url: window.location.href,
                  };

                  if (navigator.share && /mobile|android|iphone/i.test(navigator.userAgent)) {
                    await navigator.share(shareData).catch(() => undefined);
                  } else {
                    await navigator.clipboard.writeText(window.location.href);
                    toast.success('Link copied to clipboard!', {
                      description: 'Share this article with your friends.',
                      duration: 3000,
                    });
                  }
                }}
              >
                <Share2 size={16} />
                Share this post
              </button>
            </div>
          </footer>
        </article>
      </div>
    </MainLayout>
  );
};

export default BlogPost;
