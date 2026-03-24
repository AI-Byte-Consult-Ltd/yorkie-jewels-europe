import Layout from '@/components/layout/Layout';
import { useLanguage } from '@/i18n/LanguageContext';
import heroImage from '@/assets/hero-yorkie.jpg';
import { Link } from 'react-router-dom';
import { getAvailablePuppies, getMothers, getFathers } from '@/data/dogs';
import DogCard from '@/components/dogs/DogCard';
import { Heart, Shield, Star, Users } from 'lucide-react';

const HomePage = () => {
  const { t } = useLanguage();
  const featured = getAvailablePuppies().slice(0, 4);
  const mothers = getMothers().slice(0, 3);
  const fathers = getFathers().slice(0, 2);

  return (
    <Layout title={t.meta.homeTitle} description={t.meta.homeDesc}>
      {/* Hero */}
      <section className="relative min-h-[80vh] flex items-center overflow-hidden">
        <img src={heroImage} alt="Yorkshire Terrier in elegant European interior" className="absolute inset-0 w-full h-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-transparent" />
        <div className="container-wide py-24 md:py-32 relative z-10">
          <p className="text-ui text-taupe mb-6">Kostin Brod, Bulgaria</p>
          <h1 className="text-foreground max-w-3xl mb-6">{t.hero.title}</h1>
          <p className="font-body text-muted-foreground text-lg max-w-xl mb-10 leading-relaxed">
            {t.hero.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/puppies" className="inline-flex items-center justify-center px-8 py-4 bg-foreground text-background text-ui hover:bg-primary hover:text-primary-foreground transition-all">
              {t.hero.cta}
            </Link>
            <Link to="/about" className="inline-flex items-center justify-center px-8 py-4 border border-foreground text-foreground text-ui hover:bg-foreground hover:text-background transition-all">
              {t.hero.secondary}
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Puppies */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="text-center mb-16">
            <h2 className="text-foreground mb-4">{t.home.featuredTitle}</h2>
            <p className="font-body text-muted-foreground max-w-2xl mx-auto">{t.home.featuredSubtitle}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map(dog => <DogCard key={dog.id} dog={dog} />)}
          </div>
          <div className="text-center mt-12">
            <Link to="/puppies" className="text-ui text-primary hover:text-foreground transition-colors border-b border-primary pb-1">
              {t.puppies.title} &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-linen">
        <div className="container-wide">
          <div className="text-center mb-16">
            <h2 className="text-foreground mb-4">{t.home.whyTitle}</h2>
            <p className="font-body text-muted-foreground italic font-display text-xl">{t.home.whySubtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Shield, title: t.home.why1Title, desc: t.home.why1Desc },
              { icon: Star, title: t.home.why2Title, desc: t.home.why2Desc },
              { icon: Heart, title: t.home.why3Title, desc: t.home.why3Desc },
              { icon: Users, title: t.home.why4Title, desc: t.home.why4Desc },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-12 h-12 mx-auto mb-5 flex items-center justify-center border border-primary/30 text-primary">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="text-xs mb-3">{item.title}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Parents */}
      <section className="section-padding">
        <div className="container-wide">
          <div className="text-center mb-16">
            <h2 className="text-foreground mb-4">{t.home.parentsTitle}</h2>
            <p className="font-body text-muted-foreground">{t.home.parentsSubtitle}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {[...mothers, ...fathers].map(dog => <DogCard key={dog.id} dog={dog} showPrice={false} />)}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding bg-linen">
        <div className="container-wide">
          <div className="text-center mb-16">
            <h2 className="text-foreground mb-4">{t.home.processTitle}</h2>
            <p className="font-body text-muted-foreground">{t.home.processSubtitle}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { num: '01', title: t.home.step1, desc: t.home.step1Desc },
              { num: '02', title: t.home.step2, desc: t.home.step2Desc },
              { num: '03', title: t.home.step3, desc: t.home.step3Desc },
              { num: '04', title: t.home.step4, desc: t.home.step4Desc },
            ].map((step, i) => (
              <div key={i} className="text-center">
                <span className="font-display text-4xl text-primary/30 font-medium">{step.num}</span>
                <h3 className="text-xs mt-3 mb-2">{step.title}</h3>
                <p className="font-body text-sm text-muted-foreground">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="section-padding">
        <div className="container-wide">
          <h2 className="text-foreground text-center mb-16">{t.home.testimonialsTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {(t.testimonials.reviews as readonly { name: string; location: string; text: string }[]).slice(0, 3).map((review, i) => (
              <div key={i} className="border border-border p-8">
                <p className="font-body text-sm text-muted-foreground leading-relaxed mb-6 italic">"{review.text}"</p>
                <p className="text-ui text-foreground text-xs">{review.name}</p>
                <p className="font-body text-xs text-taupe mt-1">{review.location}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-foreground text-background">
        <div className="container-narrow text-center">
          <h2 className="text-background mb-4">{t.home.contactTitle}</h2>
          <p className="font-body text-background/70 mb-10">{t.home.contactSubtitle}</p>
          <Link to="/contact" className="inline-flex items-center px-10 py-4 bg-primary text-primary-foreground text-ui hover:bg-gold-hover transition-all">
            {t.home.contactCta}
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default HomePage;
