export interface Testimonial {
  id: string;
  name: string;
  location: string;
  text: string;
  dogName: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Maria & Stefan',
    location: 'Munich, Germany',
    text: 'We are beyond grateful for our little Sir Theodore. From the first contact, the breeder was professional, transparent, and genuinely caring. Theodore arrived healthy, well-socialized, and already trained for basic commands. The whole experience was exceptional.',
    dogName: 'Sir Theodore',
    rating: 5,
  },
  {
    id: '2',
    name: 'Giulia Rossi',
    location: 'Milan, Italy',
    text: 'Lady Rosalind has brought so much joy to our family. The breeder provided detailed guidance on care, nutrition, and training. The puppy arrived with full documentation and in perfect health. I recommend this kennel without hesitation.',
    dogName: 'Lady Rosalind',
    rating: 5,
  },
  {
    id: '3',
    name: 'Pierre & Camille',
    location: 'Lyon, France',
    text: 'The attention to detail and genuine love for their dogs is evident in everything. Our puppy was beautifully prepared, and the ongoing support we receive is remarkable. A truly premium experience from start to finish.',
    dogName: 'Arabella',
    rating: 5,
  },
  {
    id: '4',
    name: 'Elena Petrova',
    location: 'Sofia, Bulgaria',
    text: 'As a local buyer, I was able to visit the kennel multiple times before making my decision. The facilities are immaculate, and the dogs are clearly raised with genuine love and care. Our Yorkshire Terrier is healthy, beautiful, and has the sweetest temperament.',
    dogName: 'Previous litter',
    rating: 5,
  },
  {
    id: '5',
    name: 'Carlos & Ana',
    location: 'Barcelona, Spain',
    text: 'We researched breeders across Europe and this kennel stood out for their transparency and commitment to health testing. Prince Arthur is everything we hoped for and more. The transport to Spain was handled perfectly.',
    dogName: 'Prince Arthur',
    rating: 5,
  },
  {
    id: '6',
    name: 'Thomas Weber',
    location: 'Vienna, Austria',
    text: 'Exceptional breeding program. The health documentation was thorough, the pedigree information was transparent, and the puppy was clearly well-socialized. Communication throughout the process was prompt and professional.',
    dogName: 'Previous litter',
    rating: 5,
  },
];
