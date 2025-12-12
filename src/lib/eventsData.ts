// lib/eventsData.ts

export interface Event {
  id: number;
  slug: string;
  title: string;
  location: string;
  date: string;
  time: string;
  category: string;
  price: string;
  image: string;
  description: string;
  organizer: string;
  capacity: string;
}

export const events: Event[] = [
  {
    id: 1,
    slug: 'indie-music-festival',
    title: 'Indie Music Festival',
    location: 'Jakarta Convention Center',
    date: '20 Jan 2026',
    time: '19:00',
    category: 'Music',
    price: 'Rp 150.000',
    image: '/music-festival.jpg',
    description: 'Join us for an unforgettable night of indie music featuring local and international artists. Experience the best of alternative rock, indie pop, and experimental sounds. This festival brings together the finest independent musicians to create a unique atmosphere filled with creativity and passion.',
    organizer: 'Jakarta Music Events',
    capacity: '2000 people'
  },
  {
    id: 2,
    slug: 'startup-meetup',
    title: 'Startup Meetup',
    location: 'Bandung Digital Valley',
    date: '25 Jan 2026',
    time: '10:00',
    category: 'Business',
    price: 'Free',
    image: '/business.jpg',
    description: 'Network with fellow entrepreneurs and learn from successful startup founders. This event features panel discussions, networking sessions, and insights into the latest trends in the startup ecosystem. Perfect for aspiring entrepreneurs and business enthusiasts.',
    organizer: 'Startup Bandung',
    capacity: '150 people'
  },
  {
    id: 3,
    slug: 'gaming-tournament',
    title: 'Gaming Tournament',
    location: 'Surabaya Esports Arena',
    date: '1 Feb 2026',
    time: '13:00',
    category: 'Gaming',
    price: 'Rp 75.000',
    image: '/event-5.jpg',
    description: 'Compete in the ultimate gaming championship with prizes worth millions. Multiple game categories including MOBA, FPS, and fighting games. Whether you\'re a pro player or casual gamer, this tournament offers exciting competition and entertainment.',
    organizer: 'Esports Indonesia',
    capacity: '500 people'
  },
  {
    id: 4,
    slug: 'art-exhibition',
    title: 'Art Exhibition',
    location: 'Yogyakarta Art Gallery',
    date: '5 Feb 2026',
    time: '09:00',
    category: 'Art',
    price: 'Rp 50.000',
    image: '/art.jpg',
    description: 'Explore contemporary art from emerging Indonesian artists. The exhibition features paintings, sculptures, and digital art installations that push the boundaries of traditional art forms. A must-visit for art enthusiasts and collectors.',
    organizer: 'Yogya Art Foundation',
    capacity: '300 people'
  },
  {
    id: 5,
    slug: 'tech-conference',
    title: 'Tech Conference',
    location: 'Jakarta International Expo',
    date: '10 Feb 2026',
    time: '08:00',
    category: 'Technology',
    price: 'Rp 300.000',
    image: '/event-7.jpg',
    description: 'The largest tech conference in Southeast Asia. Learn about the latest trends in software development, cloud computing, and digital transformation. Features keynote speakers from leading tech companies and hands-on workshops.',
    organizer: 'Tech Indonesia',
    capacity: '5000 people'
  },
  {
    id: 6,
    slug: 'ai-tech-conference',
    title: 'AI Tech Conference',
    location: 'Jakarta Tech Hub',
    date: '10 Feb 2026',
    time: '14:00',
    category: 'Technology',
    price: 'Free',
    image: '/event-3.1.jpg',
    description: 'Discover the future of artificial intelligence and machine learning. Features workshops, demos, and talks from AI experts covering topics like deep learning, natural language processing, and computer vision. Free entry for all tech enthusiasts.',
    organizer: 'AI Indonesia',
    capacity: '800 people'
  },
  {
    id: 7,
    slug: 'cyber-security-tournament',
    title: 'Cyber Security Tournament',
    location: 'Jakarta Cyber Center',
    date: '10 Feb 2026',
    time: '16:00',
    category: 'Technology',
    price: 'Rp 400.000',
    image: '/event-2.jpg',
    description: 'Test your hacking skills in this CTF competition. Challenges include web security, cryptography, and penetration testing. Perfect for security professionals and enthusiasts looking to sharpen their skills in a competitive environment.',
    organizer: 'CyberSec Indonesia',
    capacity: '200 people'
  },
];