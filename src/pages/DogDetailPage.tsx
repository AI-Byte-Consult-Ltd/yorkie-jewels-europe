import { useParams, Link } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import { useLanguage } from '@/i18n/LanguageContext';
import { getDogBySlug, getDogById, getSiblings } from '@/data/dogs';
import DogCard from '@/components/dogs/DogCard';

const DogDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useLanguage();
  const dog = getDogBySlug(slug || '');

  if (!dog) return <Layout><div className="section-padding container-wide text-center"><h1>Dog not found</h1></div></Layout>;

  const mother = dog.motherId ? getDogById(dog.motherId) : null;
  const father = dog.fatherId ? getDogById(dog.fatherId) : null;
  const siblings = getSiblings(dog);

  return (
    <Layout
      title={`${dog.name} - Yorkshire Terrier ${dog.role === 'puppy' ? 'Puppy' : 'Breeding Dog'}`}
      description={dog.description}
    >
      <section className="section-padding">
        <div className="container-wide">
          {/* Breadcrumb */}
          <nav className="text-ui text-xs text-muted-foreground mb-8">
            <Link to="/" className="hover:text-primary">{t.nav.home}</Link>
            <span className="mx-2">/</span>
            <Link to={dog.role === 'puppy' ? '/puppies' : '/our-dogs'} className="hover:text-primary">
              {dog.role === 'puppy' ? t.nav.puppies : t.nav.ourDogs}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-foreground">{dog.name}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Image */}
            <div className="aspect-square bg-muted overflow-hidden">
              <img src={dog.mainImage} alt={`${dog.name} Yorkshire Terrier`} className="w-full h-full object-cover" />
            </div>

            {/* Details */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className={`px-3 py-1 text-ui text-[10px] ${
                  dog.status === 'available' ? 'bg-green-100 text-green-800'
                  : dog.status === 'reserved' ? 'bg-amber-100 text-amber-800'
                  : dog.status === 'sold' ? 'bg-muted text-muted-foreground'
                  : 'bg-primary/10 text-primary'
                }`}>
                  {dog.status === 'parent' ? (dog.role === 'mother' ? t.dog.mother : t.dog.father) : dog.status.toUpperCase()}
                </span>
              </div>

              <h1 className="text-foreground mb-2">{dog.name}</h1>
              <p className="font-body text-muted-foreground mb-8 leading-relaxed">{dog.description}</p>

              {dog.price && (
                <div className="mb-8 pb-8 border-b border-border">
                  <span className="text-ui text-xs text-muted-foreground">{t.dog.price}</span>
                  <p className="font-display text-3xl text-primary font-medium mt-1">&euro;{dog.price.toLocaleString()}</p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4 mb-8">
                {[
                  [t.dog.gender, dog.gender === 'male' ? t.puppies.male : t.puppies.female],
                  [t.dog.dob, new Date(dog.dateOfBirth).toLocaleDateString()],
                  [t.dog.color, dog.color],
                  [t.dog.weight, dog.weight],
                  [t.dog.health, t.dog.excellent],
                  [t.dog.vaccinations, dog.vaccinated ? t.dog.upToDate : t.dog.no],
                  [t.dog.microchip, dog.microchipped ? t.dog.yes : t.dog.no],
                  [t.dog.passport, dog.passport ? t.dog.yes : t.dog.no],
                ].map(([label, value], i) => (
                  <div key={i}>
                    <span className="text-ui text-[10px] text-muted-foreground">{label}</span>
                    <p className="font-body text-sm text-foreground mt-0.5">{value}</p>
                  </div>
                ))}
              </div>

              <div className="mb-8">
                <span className="text-ui text-[10px] text-muted-foreground">{t.dog.pedigree}</span>
                <p className="font-body text-sm text-foreground mt-1">{dog.pedigree}</p>
              </div>

              <div className="mb-8">
                <span className="text-ui text-[10px] text-muted-foreground">{t.dog.personality}</span>
                <div className="flex gap-2 mt-2 flex-wrap">
                  {dog.personality.map(trait => (
                    <span key={trait} className="text-ui text-[10px] border border-warm-border px-3 py-1 text-taupe">{trait}</span>
                  ))}
                </div>
              </div>

              {/* Parents */}
              {(mother || father) && (
                <div className="mb-8 pb-8 border-t border-border pt-8">
                  <span className="text-ui text-xs text-muted-foreground mb-4 block">{t.dog.parents}</span>
                  <div className="flex gap-4">
                    {mother && (
                      <Link to={`/dog/${mother.slug}`} className="flex items-center gap-3 border border-border p-3 hover:shadow-warm transition-all flex-1">
                        <div className="w-12 h-12 bg-muted overflow-hidden flex-shrink-0">
                          <img src={mother.mainImage} alt={mother.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="text-[10px] text-ui text-muted-foreground">{t.dog.mother}</p>
                          <p className="font-display text-sm font-medium">{mother.name}</p>
                        </div>
                      </Link>
                    )}
                    {father && (
                      <Link to={`/dog/${father.slug}`} className="flex items-center gap-3 border border-border p-3 hover:shadow-warm transition-all flex-1">
                        <div className="w-12 h-12 bg-muted overflow-hidden flex-shrink-0">
                          <img src={father.mainImage} alt={father.name} className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="text-[10px] text-ui text-muted-foreground">{t.dog.father}</p>
                          <p className="font-display text-sm font-medium">{father.name}</p>
                        </div>
                      </Link>
                    )}
                  </div>
                </div>
              )}

              {/* CTA */}
              {dog.role === 'puppy' && dog.status === 'available' && (
                <div className="space-y-3">
                  <Link to="/reservation" className="block w-full text-center px-8 py-4 bg-foreground text-background text-ui hover:bg-primary hover:text-primary-foreground transition-all">
                    {t.dog.reserve}
                  </Link>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => window.open('https://buy.stripe.com/CHANGE_ME', '_blank')}
                      className="flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground text-ui hover:bg-primary/90 transition-all"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>
                      Pay by Card
                    </button>
                    <a
                      href="https://revolut.me/CHANGE_ME"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 px-6 py-3 border border-border text-foreground text-ui hover:bg-accent hover:text-accent-foreground transition-all"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"/><path d="M12 18V6"/></svg>
                      Pay by Revolut
                    </a>
                  </div>
                </div>
              )}
              {dog.role !== 'puppy' && (
                <Link to="/contact" className="block w-full text-center px-8 py-4 border border-foreground text-foreground text-ui hover:bg-foreground hover:text-background transition-all">
                  {t.dog.inquire}
                </Link>
              )}
            </div>
          </div>

          {/* Siblings */}
          {siblings.length > 0 && (
            <div className="mt-20">
              <h2 className="text-foreground mb-8">{t.dog.relatedPuppies}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {siblings.map(s => <DogCard key={s.id} dog={s} />)}
              </div>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default DogDetailPage;
