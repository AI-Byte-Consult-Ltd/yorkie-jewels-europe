import Layout from '@/components/layout/Layout';
import { useLanguage } from '@/i18n/LanguageContext';
import { blogPosts } from '@/data/blog';
import { Link } from 'react-router-dom';

const BlogPage = () => {
  const { t } = useLanguage();
  return (
    <Layout title="Blog - Yorkshire Terrier Guides & Articles" description="Expert articles on Yorkshire Terrier care, grooming, temperament, and buying guides from our professional kennel in Bulgaria.">
      <section className="section-padding">
        <div className="container-wide">
          <div className="text-center mb-16">
            <h1 className="text-foreground mb-4">{t.blog.title}</h1>
            <p className="font-body text-muted-foreground">{t.blog.subtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map(post => (
              <article key={post.id} className="border border-border group hover:shadow-warm-lg transition-all">
                <div className="aspect-video bg-muted overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" loading="lazy" />
                </div>
                <div className="p-6">
                  <span className="text-ui text-[10px] text-primary">{post.category}</span>
                  <h2 className="font-display text-lg font-medium text-foreground mt-2 mb-3">{post.title}</h2>
                  <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground font-body">{post.date} &middot; {post.readTime}</span>
                    <span className="text-ui text-xs text-primary">{t.blog.readMore}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};
export default BlogPage;
