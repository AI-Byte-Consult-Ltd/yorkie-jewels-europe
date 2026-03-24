import Layout from '@/components/layout/Layout';
import { useLanguage } from '@/i18n/LanguageContext';
import { getMothers, getFathers, getPuppies } from '@/data/dogs';
import DogCard from '@/components/dogs/DogCard';

const OurDogsPage = () => {
  const { t } = useLanguage();
  const mothers = getMothers();
  const fathers = getFathers();
  const puppies = getPuppies();

  return (
    <Layout title={t.meta.dogsTitle} description={t.meta.dogsDesc}>
      <section className="section-padding">
        <div className="container-wide">
          <div className="text-center mb-16">
            <h1 className="text-foreground mb-4">{t.dogs.title}</h1>
            <p className="font-body text-muted-foreground">{t.dogs.subtitle}</p>
          </div>

          {/* Mothers */}
          <div className="mb-20">
            <h2 className="text-foreground mb-8">{t.dogs.mothers}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {mothers.map(dog => <DogCard key={dog.id} dog={dog} showPrice={false} />)}
            </div>
          </div>

          {/* Fathers */}
          <div className="mb-20">
            <h2 className="text-foreground mb-8">{t.dogs.fathers}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {fathers.map(dog => <DogCard key={dog.id} dog={dog} showPrice={false} />)}
            </div>
          </div>

          {/* Puppies */}
          <div>
            <h2 className="text-foreground mb-8">{t.dogs.puppiesSection}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {puppies.map(dog => <DogCard key={dog.id} dog={dog} />)}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default OurDogsPage;
