import { useEffect } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';
import { languages } from '@/i18n/translations';

interface SEOHeadProps {
  title?: string;
  description?: string;
  ogImage?: string;
  canonical?: string;
  type?: string;
  jsonLd?: object;
}

const SEOHead: React.FC<SEOHeadProps> = ({ title, description, ogImage, canonical, type = 'website', jsonLd }) => {
  const { language } = useLanguage();
  const baseUrl = 'https://yorkieheritage.com';
  const fullTitle = title ? `${title} | Yorkie Heritage` : 'Yorkie Heritage - Premium Yorkshire Terrier Breeder in Bulgaria';
  const desc = description || 'Premium Yorkshire Terrier breeder in Kostin Brod, near Sofia, Bulgaria. Health-tested, pedigreed, family-raised Yorkie puppies for sale across Europe.';

  useEffect(() => {
    document.title = fullTitle;

    const setMeta = (name: string, content: string, attr = 'name') => {
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMeta('description', desc);
    setMeta('og:title', fullTitle, 'property');
    setMeta('og:description', desc, 'property');
    setMeta('og:type', type, 'property');
    setMeta('og:url', canonical || baseUrl, 'property');
    if (ogImage) setMeta('og:image', ogImage, 'property');
    setMeta('twitter:card', 'summary_large_image', 'name');
    setMeta('twitter:title', fullTitle, 'name');
    setMeta('twitter:description', desc, 'name');
    if (ogImage) setMeta('twitter:image', ogImage, 'name');

    // hreflang
    document.querySelectorAll('link[hreflang]').forEach(el => el.remove());
    languages.forEach(lang => {
      const link = document.createElement('link');
      link.rel = 'alternate';
      link.hreflang = lang.code;
      link.href = lang.code === 'en' ? baseUrl : `${baseUrl}/${lang.code}`;
      document.head.appendChild(link);
    });
    const xDefault = document.createElement('link');
    xDefault.rel = 'alternate';
    xDefault.hreflang = 'x-default';
    xDefault.href = baseUrl;
    document.head.appendChild(xDefault);

    // canonical
    let canonicalEl = document.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonical || baseUrl);

    // JSON-LD
    const existingScript = document.querySelector('script[data-seo-jsonld]');
    if (existingScript) existingScript.remove();

    const localBusinessSchema = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      name: 'Yorkie Heritage',
      description: desc,
      url: baseUrl,
      telephone: '+359888123456',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Kostin Brod',
        addressRegion: 'Sofia Province',
        addressCountry: 'BG',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 42.8167,
        longitude: 23.2167,
      },
      priceRange: '€900 - €3500',
    };

    const scriptEl = document.createElement('script');
    scriptEl.type = 'application/ld+json';
    scriptEl.setAttribute('data-seo-jsonld', 'true');
    scriptEl.textContent = JSON.stringify(jsonLd || localBusinessSchema);
    document.head.appendChild(scriptEl);

    return () => {
      document.querySelectorAll('link[hreflang]').forEach(el => el.remove());
      const s = document.querySelector('script[data-seo-jsonld]');
      if (s) s.remove();
    };
  }, [fullTitle, desc, ogImage, canonical, type, language, jsonLd]);

  return null;
};

export default SEOHead;
