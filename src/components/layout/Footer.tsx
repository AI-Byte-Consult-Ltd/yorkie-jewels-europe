import { Link } from 'react-router-dom';
import { useLanguage } from '@/i18n/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-foreground text-background section-padding">
      <div className="container-wide">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16">
          {/* Brand */}
          <div>
            <h2 className="font-display text-3xl font-medium mb-4">Yorkie Heritage</h2>
            <p className="text-background/70 font-body text-sm leading-relaxed mb-4">
              {t.footer.tagline}
            </p>
            <p className="text-ui text-background/50">{t.footer.byAppointment}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-ui text-background/50 mb-6 text-xs">{t.footer.quickLinks}</h3>
            <div className="space-y-3">
              {[
                { label: t.nav.puppies, path: '/puppies' },
                { label: t.nav.ourDogs, path: '/our-dogs' },
                { label: t.nav.about, path: '/about' },
                { label: t.nav.testimonials, path: '/testimonials' },
                { label: t.nav.contact, path: '/contact' },
              ].map(item => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="block text-background/70 hover:text-primary transition-colors text-sm font-body"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-ui text-background/50 mb-6 text-xs">{t.footer.legal}</h3>
            <div className="space-y-3">
              {[
                { label: t.nav.privacy, path: '/privacy' },
                { label: t.nav.terms, path: '/terms' },
                { label: t.nav.cookies, path: '/cookies' },
              ].map(item => (
                <Link
                  key={item.path}
                  to={item.path}
                  className="block text-background/70 hover:text-primary transition-colors text-sm font-body"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="mt-8">
              <p className="text-background/40 text-xs font-body">
                Kostin Brod, Sofia, Bulgaria
              </p>
              <p className="text-background/40 text-xs font-body mt-1">
                info@yorkieheritage.com
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 mt-12 pt-8 text-center">
          <p className="text-background/40 text-xs font-body">
            &copy; {new Date().getFullYear()} Yorkie Heritage. {t.footer.rights}.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
