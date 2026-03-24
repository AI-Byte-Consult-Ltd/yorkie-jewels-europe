import Layout from '@/components/layout/Layout';
import { useLanguage } from '@/i18n/LanguageContext';

const AboutPage = () => {
  const { t } = useLanguage();

  return (
    <Layout title={t.meta.aboutTitle} description={t.meta.aboutDesc}>
      <section className="section-padding">
        <div className="container-narrow">
          <div className="text-center mb-16">
            <h1 className="text-foreground mb-4">{t.about.title}</h1>
            <p className="font-body text-muted-foreground">{t.about.subtitle}</p>
          </div>

          <div className="space-y-16">
            {[
              { title: t.about.philosophy, text: t.about.philosophyText },
              { title: t.about.care, text: t.about.careText },
              { title: t.about.nutrition, text: t.about.nutritionText },
              { title: t.about.values, text: t.about.valuesText },
            ].map((section, i) => (
              <div key={i}>
                <h2 className="text-foreground mb-4">{section.title}</h2>
                <p className="font-body text-muted-foreground leading-relaxed">{section.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 p-8 bg-linen text-center">
            <p className="text-ui text-taupe">{t.about.location}</p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default AboutPage;
