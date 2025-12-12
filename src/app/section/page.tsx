'use client';

import EventSection from './components/EventSection';
import FooterSection from './components/FooterSection';
import HeroCarousel from './components/HeroCarousel';
import Navbar from './components/Navbar';


export default function Page() {
  return (
    <div className="bg-black text-white min-h-screen">
      <Navbar />
      <HeroCarousel />
      <EventSection/>
      <FooterSection/>
    </div>
  );
}
