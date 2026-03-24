import { Link } from 'react-router-dom';
import { Dog } from '@/data/dogs';
import { useLanguage } from '@/i18n/LanguageContext';

interface DogCardProps {
  dog: Dog;
  showPrice?: boolean;
}

const statusColors: Record<string, string> = {
  available: 'bg-green-100 text-green-800',
  reserved: 'bg-amber-100 text-amber-800',
  sold: 'bg-muted text-muted-foreground',
  parent: 'bg-primary/10 text-primary',
};

const DogCard: React.FC<DogCardProps> = ({ dog, showPrice = true }) => {
  const { t } = useLanguage();

  const statusLabel = dog.status === 'available' ? t.puppies.available
    : dog.status === 'reserved' ? t.puppies.reserved
    : dog.status === 'sold' ? t.puppies.sold
    : dog.role === 'mother' ? t.dog.mother
    : t.dog.father;

  return (
    <Link
      to={`/dog/${dog.slug}`}
      className="group block bg-card border border-border hover:shadow-warm-lg transition-all duration-500"
    >
      <div className="aspect-square overflow-hidden bg-muted relative">
        <img
          src={dog.mainImage}
          alt={`${dog.name} - Yorkshire Terrier ${dog.role}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          loading="lazy"
        />
        <span className={`absolute top-3 right-3 px-3 py-1 text-ui text-[10px] ${statusColors[dog.status]}`}>
          {statusLabel}
        </span>
      </div>
      <div className="p-5">
        <h3 className="font-display text-xl font-medium text-foreground mb-1">{dog.name}</h3>
        <p className="text-xs text-muted-foreground font-body mb-2">{dog.color}</p>
        <div className="flex items-center justify-between">
          <div className="flex gap-2 flex-wrap">
            {dog.personality.slice(0, 2).map(trait => (
              <span key={trait} className="text-[10px] text-ui text-taupe border border-warm-border px-2 py-0.5">
                {trait}
              </span>
            ))}
          </div>
          {showPrice && dog.price && (
            <span className="font-display text-lg text-primary font-medium">
              &euro;{dog.price.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
};

export default DogCard;
