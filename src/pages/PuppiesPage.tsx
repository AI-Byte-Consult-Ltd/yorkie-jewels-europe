import { useState } from 'react';
import Layout from '@/components/layout/Layout';
import { useLanguage } from '@/i18n/LanguageContext';
import { getPuppies } from '@/data/dogs';
import DogCard from '@/components/dogs/DogCard';

const PuppiesPage = () => {
  const { t } = useLanguage();
  const allPuppies = getPuppies();
  const [gender, setGender] = useState('all');
  const [status, setStatus] = useState('all');

  const filtered = allPuppies.filter(d => {
    if (gender !== 'all' && d.gender !== gender) return false;
    if (status !== 'all' && d.status !== status) return false;
    return true;
  });

  const FilterBtn = ({ label, value, current, set }: { label: string; value: string; current: string; set: (v: string) => void }) => (
    <button
      onClick={() => set(value)}
      className={`px-4 py-2 text-ui text-xs transition-all ${current === value ? 'bg-foreground text-background' : 'border border-border text-muted-foreground hover:border-foreground'}`}
    >
      {label}
    </button>
  );

  return (
    <Layout title={t.meta.puppiesTitle} description={t.meta.puppiesDesc}>
      <section className="section-padding">
        <div className="container-wide">
          <div className="text-center mb-12">
            <h1 className="text-foreground mb-4">{t.puppies.title}</h1>
            <p className="font-body text-muted-foreground max-w-xl mx-auto">{t.puppies.subtitle}</p>
          </div>

          <div className="flex flex-wrap gap-3 justify-center mb-12">
            <FilterBtn label={t.puppies.filterAll} value="all" current={gender} set={setGender} />
            <FilterBtn label={t.puppies.male} value="male" current={gender} set={setGender} />
            <FilterBtn label={t.puppies.female} value="female" current={gender} set={setGender} />
            <span className="w-px bg-border mx-2" />
            <FilterBtn label={t.puppies.filterAll} value="all" current={status} set={setStatus} />
            <FilterBtn label={t.puppies.available} value="available" current={status} set={setStatus} />
            <FilterBtn label={t.puppies.reserved} value="reserved" current={status} set={setStatus} />
            <FilterBtn label={t.puppies.sold} value="sold" current={status} set={setStatus} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map(dog => <DogCard key={dog.id} dog={dog} />)}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-muted-foreground font-body py-20">No puppies match your filters.</p>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default PuppiesPage;
