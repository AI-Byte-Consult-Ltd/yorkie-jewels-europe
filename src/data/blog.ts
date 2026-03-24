export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    slug: 'how-to-choose-yorkshire-terrier-puppy',
    title: 'How to Choose a Yorkshire Terrier Puppy: A Complete Guide',
    excerpt: 'Selecting the right Yorkshire Terrier puppy involves understanding temperament, health indicators, and breeder quality. Learn what to look for when choosing your future companion.',
    category: 'Buying Guide',
    date: '2026-02-15',
    readTime: '8 min',
    image: '/blog/choosing-puppy.jpg',
  },
  {
    id: '2',
    slug: 'yorkshire-terrier-care-guide',
    title: 'The Complete Yorkshire Terrier Care Guide for New Owners',
    excerpt: 'Everything you need to know about caring for your Yorkshire Terrier, from nutrition and grooming to exercise and health maintenance.',
    category: 'Care',
    date: '2026-01-28',
    readTime: '12 min',
    image: '/blog/care-guide.jpg',
  },
  {
    id: '3',
    slug: 'yorkshire-terrier-grooming-guide',
    title: 'Yorkshire Terrier Grooming: Professional Tips for a Beautiful Coat',
    excerpt: 'Maintain your Yorkshire Terrier\'s stunning coat with our professional grooming guide. Learn about daily brushing, bathing schedules, and coat care products.',
    category: 'Grooming',
    date: '2026-01-10',
    readTime: '10 min',
    image: '/blog/grooming-guide.jpg',
  },
  {
    id: '4',
    slug: 'yorkshire-terrier-temperament-family-life',
    title: 'Yorkshire Terrier Temperament: The Perfect Family Companion',
    excerpt: 'Discover why Yorkshire Terriers make exceptional family pets. Learn about their loyal nature, intelligence, and adaptability to different living situations.',
    category: 'Breed Info',
    date: '2025-12-20',
    readTime: '7 min',
    image: '/blog/family-life.jpg',
  },
  {
    id: '5',
    slug: 'preparing-home-for-yorkshire-terrier-puppy',
    title: 'What to Prepare Before Bringing Home a Yorkshire Terrier Puppy',
    excerpt: 'A comprehensive checklist for new Yorkshire Terrier owners. From essential supplies to puppy-proofing your home, ensure a smooth transition for your new family member.',
    category: 'New Owners',
    date: '2025-12-05',
    readTime: '9 min',
    image: '/blog/prepare-home.jpg',
  },
  {
    id: '6',
    slug: 'buying-yorkshire-terrier-europe',
    title: 'Buying a Yorkshire Terrier in Europe: What You Need to Know',
    excerpt: 'Navigate the process of purchasing a Yorkshire Terrier from a European breeder. Learn about regulations, transport options, documentation, and what to expect.',
    category: 'Buying Guide',
    date: '2025-11-15',
    readTime: '11 min',
    image: '/blog/buying-europe.jpg',
  },
];
