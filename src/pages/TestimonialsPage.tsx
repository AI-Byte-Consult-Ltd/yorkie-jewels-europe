import Layout from '@/components/layout/Layout';
import { useLanguage } from '@/i18n/LanguageContext';

const TestimonialsPage = () => {
  const { t } = useLanguage();
  const reviews = t.testimonials.reviews as readonly { name: string; location: string; text: string; dogName: string }[];

  return (
    <Layout title="Testimonials" description="Read what families across Europe say about their Yorkshire Terrier puppies from our kennel.">
      <section className="section-padding">
        <div className="container-wide">
          <div className="text-center mb-16">
            <h1 className="text-foreground mb-4">{t.testimonials.title}</h1>
            <p className="font-body text-muted-foreground">{t.testimonials.subtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((review, i) => (
              <div key={i} className="border border-border p-8">
                <p className="font-body text-sm text-muted-foreground leading-relaxed mb-6 italic">"{review.text}"</p>
                <p className="text-ui text-foreground text-xs">{review.name}</p>
                <p className="font-body text-xs text-taupe mt-1">{review.location}</p>
                <p className="font-body text-xs text-muted-foreground mt-1">{review.dogName}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default TestimonialsPage;
