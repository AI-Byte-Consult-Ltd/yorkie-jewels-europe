import Layout from '@/components/layout/Layout';
import { useLanguage } from '@/i18n/LanguageContext';
import { useState } from 'react';

const ContactPage = () => {
  const { t } = useLanguage();
  const [sent, setSent] = useState(false);

  return (
    <Layout title={t.meta.contactTitle} description={t.meta.contactDesc}>
      <section className="section-padding">
        <div className="container-wide">
          <div className="text-center mb-16">
            <h1 className="text-foreground mb-4">{t.contact.title}</h1>
            <p className="font-body text-muted-foreground">{t.contact.subtitle}</p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              {sent ? (
                <div className="p-8 bg-linen text-center">
                  <h2 className="font-display text-2xl text-foreground mb-2">Thank you</h2>
                  <p className="font-body text-muted-foreground">We will respond within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-6">
                  {[
                    { label: t.contact.name, type: 'text', name: 'name' },
                    { label: t.contact.email, type: 'email', name: 'email' },
                    { label: t.contact.phone, type: 'tel', name: 'phone' },
                  ].map(field => (
                    <div key={field.name}>
                      <label className="text-ui text-xs text-muted-foreground block mb-2">{field.label}</label>
                      <input type={field.type} name={field.name} required={field.name !== 'phone'} className="w-full border border-border bg-card px-4 py-3 font-body text-sm text-foreground focus:outline-none focus:border-primary transition-colors" />
                    </div>
                  ))}
                  <div>
                    <label className="text-ui text-xs text-muted-foreground block mb-2">{t.contact.message}</label>
                    <textarea name="message" rows={5} required className="w-full border border-border bg-card px-4 py-3 font-body text-sm text-foreground focus:outline-none focus:border-primary transition-colors resize-none" />
                  </div>
                  <button type="submit" className="w-full px-8 py-4 bg-foreground text-background text-ui hover:bg-primary hover:text-primary-foreground transition-all">
                    {t.contact.send}
                  </button>
                </form>
              )}
            </div>
            <div className="space-y-8">
              <div>
                <h3 className="text-xs text-muted-foreground mb-3">{t.contact.location}</h3>
                <p className="font-body text-foreground">{t.contact.address}</p>
                <p className="font-body text-sm text-muted-foreground mt-1">{t.contact.visitNote}</p>
              </div>
              <div>
                <h3 className="text-xs text-muted-foreground mb-3">{t.contact.hours}</h3>
                <p className="font-body text-foreground">{t.contact.hoursText}</p>
              </div>
              <div className="bg-muted aspect-video flex items-center justify-center">
                <p className="text-muted-foreground font-body text-sm">Map - Kostin Brod, Bulgaria</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};
export default ContactPage;
