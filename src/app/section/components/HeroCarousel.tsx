'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const carouselData = [
  {
    image: '/carousel-7.jpg',
    title: 'Event Terpopuler',
    desc: 'Temukan berbagai event menarik di sekitar kamu'
  },
  {
    image: '/carousel-8.jpg',
    title: 'Konser & Festival',
    desc: 'Nikmati pengalaman hiburan terbaik'
  },
  {
    image: '/carousel-5.jpg',
    title: 'Temukan Komunitas di tempat yang nyaman',
    desc: 'Tempat Belajar dan berkembang yang nyaman bersama komunitas'
  }
];

export default function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevImage = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? carouselData.length - 1 : prev - 1
    );
  };

  const nextImage = () => {
    setCurrentIndex((prev) =>
      prev === carouselData.length - 1 ? 0 : prev + 1
    );
  };

  useEffect(() => {
    const interval = setInterval(() => {
      nextImage();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="w-full">
      {/* Carousel */}
      <div className="relative w-full h-[200px] md:h-[300px] overflow-hidden rounded-2xl">
        <Image
          src={carouselData[currentIndex].image}
          alt={`Carousel ${currentIndex}`}
          fill
          className="object-cover rounded-2xl transition-all duration-700 ease-in-out"
          priority
        />

        {/* Overlay tulisan di bawah */}
        <div className="absolute bottom-0 left-0 w-full bg-black/60 text-white p-4">
          <h3 className="text-lg font-semibold">
            {carouselData[currentIndex].title}
          </h3>
          <p className="text-sm opacity-90">
            {carouselData[currentIndex].desc}
          </p>
        </div>

        {/* Tombol kiri */}
        <button
          onClick={prevImage}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 p-2 rounded-full text-white hover:bg-black/70 transition"
        >
          <ChevronLeft size={28} />
        </button>

        {/* Tombol kanan */}
        <button
          onClick={nextImage}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 p-2 rounded-full text-white hover:bg-black/70 transition"
        >
          <ChevronRight size={28} />
        </button>
      </div>
    </section>
  );
}
