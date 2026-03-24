import { useLanguage } from '@/i18n/LanguageContext';
import { languages } from '@/i18n/translations';
import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X, ChevronDown } from 'lucide-react';

const Header = () => {
  const { language, setLanguage, t, langPrefix } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { label: t.nav.home, path: '/' },
    { label: t.nav.puppies, path: '/puppies' },
    { label: t.nav.ourDogs, path: '/our-dogs' },
    { label: t.nav.about, path: '/about' },
    { label: t.nav.testimonials, path: '/testimonials' },
    { label: t.nav.faq, path: '/faq' },
    { label: t.nav.blog, path: '/blog' },
    { label: t.nav.contact, path: '/contact' },
  ];

  const currentLang = languages.find(l => l.code === language);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container-wide flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="font-display text-2xl md:text-3xl font-medium text-foreground tracking-tight">
          Yorkie Heritage
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-6">
          {navItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={`text-ui transition-colors hover:text-primary ${
                location.pathname === item.path ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {/* Language switcher */}
          <div className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-1.5 text-ui text-muted-foreground hover:text-foreground transition-colors px-2 py-1"
            >
              {currentLang?.code.toUpperCase()}
              <ChevronDown className="w-3 h-3" />
            </button>
            {langOpen && (
              <div className="absolute right-0 top-full mt-2 bg-card border border-border shadow-warm-lg rounded-sm py-1 min-w-[140px]">
                {languages.map(lang => (
                  <button
                    key={lang.code}
                    onClick={() => { setLanguage(lang.code); setLangOpen(false); }}
                    className={`block w-full text-left px-4 py-2 text-sm font-body hover:bg-muted transition-colors ${
                      language === lang.code ? 'text-primary font-medium' : 'text-foreground'
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Reserve CTA */}
          <Link
            to="/reservation"
            className="hidden md:inline-flex items-center px-5 py-2.5 bg-foreground text-background text-ui hover:bg-primary hover:text-primary-foreground transition-all"
          >
            {t.nav.reservation}
          </Link>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-foreground"
            aria-label="Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      {mobileOpen && (
        <nav className="lg:hidden bg-card border-t border-border px-6 py-6 space-y-4">
          {navItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={`block text-ui py-1 ${
                location.pathname === item.path ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/reservation"
            onClick={() => setMobileOpen(false)}
            className="block text-center px-5 py-3 bg-foreground text-background text-ui mt-4"
          >
            {t.nav.reservation}
          </Link>
        </nav>
      )}
    </header>
  );
};

export default Header;
