// app/events/page.tsx

'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Tag, Heart, Bookmark } from 'lucide-react';
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import Link from 'next/link';
import { events } from '@/lib/eventsData';

export default function EventsPage() {
  const categories = [
    'All',
    'Music',
    'Sports',
    'Technology',
    'Gaming',
    'Art & Culture',
    'Business',
    'Food & Beverage'
  ];

  const [activeCategory, setActiveCategory] = useState('All');

  const filteredEvents = activeCategory === 'All'
    ? events
    : events.filter((event) =>
        event.category.toLowerCase().includes(activeCategory.toLowerCase())
      );

  // ✅ Variants tanpa fungsi — hanya objek statis
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    hover: { scale: 1.03 }
  };

  const titleVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <section id="events" className="max-w-7xl mx-auto px-6 pt-28 pb-12">
      <motion.h2
        className="text-xl font-semibold mb-4 text-blue-500"
        initial="hidden"
        animate="visible"
        variants={titleVariants}
      >
        Upcoming Events
      </motion.h2>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-3 mb-8">
        {categories.map((cat, i) => (
          <button
            key={i}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-xl border text-sm font-medium transition ${
              activeCategory === cat
                ? 'bg-linear-to-r from-purple-600 to-blue-600 text-white border-transparent' // ✅ bg-linear-to-r
                : 'border-blue-900 text-blue-400 hover:bg-blue-900/40'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Event Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {filteredEvents.map((event, i) => (
          <Link href={`/events/${event.slug}`} key={event.id || i}> {/* ✅ Gunakan event.id jika ada */}
            <motion.div
              initial="hidden"
              animate="visible"
              whileHover="hover"
              variants={cardVariants}
              transition={{ 
                delay: i * 0.1, // ✅ Delay dinamis di sini!
                type: 'spring', 
                stiffness: 100 
              }}
              className="bg-zinc-950 border border-blue-900 rounded-xl overflow-hidden cursor-pointer"
            >
              {event.image && (
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-32 object-cover"
                />
              )}
              <div className="p-5 text-white">
                <h3 className="text-lg font-semibold">{event.title}</h3>
                <div className="flex items-center gap-2 text-purple-400 uppercase font-medium mt-1 text-xs">
                  <Tag size={14} />
                  <span>{event.category}</span>
                </div>
                <div className="flex flex-col gap-1 mt-2 text-sm text-zinc-400">
                  <div className="flex items-center gap-2">
                    <Calendar size={14} />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={14} />
                    <span>{event.time}</span>
                  </div>
                  <div className="text-xs text-zinc-500">
                    {event.location}
                  </div>
                </div>
                <p className="text-blue-400 font-semibold mt-3">
                  {event.price}
                </p>
                <div className="mt-4" onClick={(e) => e.preventDefault()}>
                  <ToggleGroup type="multiple" className="flex gap-3">
                    <ToggleGroupItem
                      value="like"
                      aria-label="Like"
                      className="group bg-transparent hover:bg-transparent data-[state=on]:bg-transparent p-1"
                    >
                      <Heart
                        size={20}
                        className="text-zinc-400 transition-colors group-data-[state=on]:text-pink-500 group-data-[state=on]:fill-pink-500"
                      />
                    </ToggleGroupItem>
                    <ToggleGroupItem
                      value="bookmark"
                      aria-label="Bookmark"
                      className="group bg-transparent hover:bg-transparent data-[state=on]:bg-transparent p-1"
                    >
                      <Bookmark
                        size={20}
                        className="text-zinc-400 transition-colors group-data-[state=on]:text-blue-500 group-data-[state=on]:fill-blue-500"
                      />
                    </ToggleGroupItem>
                  </ToggleGroup>
                </div>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </section>
  );
}