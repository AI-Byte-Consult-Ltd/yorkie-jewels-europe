import Layout from '@/components/layout/Layout';
import { useLanguage } from '@/i18n/LanguageContext';
import { Link } from 'react-router-dom';

const ReservationPage = () => {
  const { t } = useLanguage();
  return (
    <Layout title={t.reservation.title} description="Learn how to reserve a Yorkshire Terrier puppy from our kennel. Stripe and Revolut payment options available.">
      <section className="section-padding">
        <div className="container-narrow">
          <div className="text-center mb-16">
            <h1 className="text-foreground mb-4">{t.reservation.title}</h1>
            <p className="font-body text-muted-foreground">{t.reservation.subtitle}</p>
          </div>
          <div className="space-y-12">
            {[
              { num: '01', title: t.reservation.step1Title, text: t.reservation.step1Text },
              { num: '02', title: t.reservation.step2Title, text: t.reservation.step2Text },
              { num: '03', title: t.reservation.step3Title, text: t.reservation.step3Text },
              { num: '04', title: t.reservation.step4Title, text: t.reservation.step4Text },
            ].map((step, i) => (
              <div key={i} className="flex gap-6">
                <span className="font-display text-3xl text-primary/30 font-medium flex-shrink-0">{step.num}</span>
                <div>
                  <h2 className="font-display text-xl font-medium text-foreground mb-2">{step.title}</h2>
                  <p className="font-body text-muted-foreground leading-relaxed">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-16 p-8 bg-linen">
            <h2 className="font-display text-xl font-medium text-foreground mb-4">{t.reservation.paymentTitle}</h2>
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-3"><div className="w-2 h-2 bg-primary" /><p className="font-body text-sm text-foreground">{t.reservation.paymentStripe}</p></div>
              <div className="flex items-center gap-3"><div className="w-2 h-2 bg-primary" /><p className="font-body text-sm text-foreground">{t.reservation.paymentRevolut}</p></div>
            </div>
            <p className="font-body text-sm text-muted-foreground">{t.reservation.depositNote}</p>
          </div>
          <div className="mt-8 p-8 border border-border">
            <h2 className="font-display text-xl font-medium text-foreground mb-2">{t.reservation.transportTitle}</h2>
            <p className="font-body text-muted-foreground leading-relaxed">{t.reservation.transportText}</p>
          </div>
          <div className="mt-12 text-center">
            <Link to="/contact" className="inline-flex items-center px-10 py-4 bg-foreground text-background text-ui hover:bg-primary hover:text-primary-foreground transition-all">
              {t.home.contactCta}
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};
export default ReservationPage;
