// section/EventSection.tsx

'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Tag, Heart, Bookmark, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { events } from '@/lib/eventsData';

// Helper untuk akses localStorage aman
const safeLocalStorage = {
  get(key: string): string | null {
    if (typeof window === 'undefined') return null;
    try {
      return window.localStorage.getItem(key);
    } catch (e) {
      return null;
    }
  },
};

interface EventItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  date: string;
  time: string;
  location: string;
  price: string;
  image?: string;
  description?: string;
  organizer?: string;
  capacity?: string;
}

export default function EventSection() {
  const categories = [
    'All',
    'Music',
    'Sports',
    'Technology',
    'Gaming',
    'Art & Culture',
    'Business',
    'Food & Beverage',
  ];

  const [activeCategory, setActiveCategory] = useState('All');
  const [likedEvents, setLikedEvents] = useState<string[]>([]);
  const [bookmarkedEvents, setBookmarkedEvents] = useState<string[]>([]);
  const [userCreatedEvents, setUserCreatedEvents] = useState<EventItem[]>([]);

  // Muat status like/bookmark dan event buatan user saat pertama kali
  useEffect(() => {
    const liked: string[] = [];
    const bookmarked: string[] = [];

    // Muat status like dari localStorage
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key?.startsWith('liked:')) {
          liked.push(key.replace('liked:', ''));
        } else if (key?.startsWith('bookmarked:')) {
          bookmarked.push(key.replace('bookmarked:', ''));
        }
      }
    } catch (e) {
      console.error('Error loading like/bookmark status:', e);
    }

    setLikedEvents(liked);
    setBookmarkedEvents(bookmarked);

    // Muat event buatan user
    const userEvents: EventItem[] = [];
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key?.startsWith('event:') && !key.includes(':liked') && !key.includes(':bookmarked')) {
          const value = safeLocalStorage.get(key);
          if (value) {
            const event = JSON.parse(value) as EventItem;
            // Hindari duplikat dengan event statis
            if (!events.some((e) => e.id === event.id)) {
              userEvents.push(event);
            }
          }
        }
      }
      setUserCreatedEvents(userEvents);
    } catch (e) {
      console.error('Error loading user events:', e);
    }
  }, []);

  // ✅ HANDLE LIKE — simpan status + data event jika perlu
  const handleLike = (eventId: string, eventData: EventItem) => {
    setLikedEvents((prev) => {
      const isLiked = prev.includes(eventId);
      const newLiked = isLiked
        ? prev.filter((id) => id !== eventId)
        : [...prev, eventId];

      try {
        if (isLiked) {
          // Hapus status like
          window.localStorage.removeItem(`liked:${eventId}`);
        } else {
          // Simpan status like
          window.localStorage.setItem(`liked:${eventId}`, 'true');
          // Simpan data event jika belum ada di localStorage
          const eventKey = `event:${eventId}`;
          if (!safeLocalStorage.get(eventKey)) {
            window.localStorage.setItem(eventKey, JSON.stringify(eventData));
          }
        }
      } catch (e) {
        console.warn('Gagal update like status:', e);
      }

      return newLiked;
    });
  };

  // ✅ HANDLE BOOKMARK — simpan status + data event jika perlu
  const handleBookmark = (eventId: string, eventData: EventItem) => {
    setBookmarkedEvents((prev) => {
      const isBookmarked = prev.includes(eventId);
      const newBookmarked = isBookmarked
        ? prev.filter((id) => id !== eventId)
        : [...prev, eventId];

      try {
        if (isBookmarked) {
          // Hapus status bookmark
          window.localStorage.removeItem(`bookmarked:${eventId}`);
        } else {
          // Simpan status bookmark
          window.localStorage.setItem(`bookmarked:${eventId}`, 'true');
          // Simpan data event jika belum ada di localStorage
          const eventKey = `event:${eventId}`;
          if (!safeLocalStorage.get(eventKey)) {
            window.localStorage.setItem(eventKey, JSON.stringify(eventData));
          }
        }
      } catch (e) {
        console.warn('Gagal update bookmark status:', e);
      }

      return newBookmarked;
    });
  };

  // ✅ HANDLE DELETE — hanya untuk event buatan user
  const handleDelete = (eventId: string) => {
    if (typeof window === 'undefined') return;

    try {
      // Hapus data event
      window.localStorage.removeItem(`event:${eventId}`);
      // Hapus status like/bookmark
      window.localStorage.removeItem(`liked:${eventId}`);
      window.localStorage.removeItem(`bookmarked:${eventId}`);
      // Update state
      setUserCreatedEvents((prev) => prev.filter((e) => e.id !== eventId));
      setLikedEvents((prev) => prev.filter((id) => id !== eventId));
      setBookmarkedEvents((prev) => prev.filter((id) => id !== eventId));
    } catch (e) {
      console.error('Gagal menghapus event:', e);
    }
  };

  // Gabungkan semua event: statis + buatan user
  const allEvents = [...events, ...userCreatedEvents];

  // Filter berdasarkan kategori
  const filteredEvents = activeCategory === 'All'
    ? allEvents
    : allEvents.filter((event) =>
        event.category.toLowerCase() === activeCategory.toLowerCase()
      );

  // Animasi
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, type: 'spring', stiffness: 100 },
    }),
    hover: { scale: 1.03 },
  };

  const titleVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="events" className="max-w-7xl mx-auto px-6 pt-28 pb-12 -mt-10">
      <motion.h2
        className="text-xl font-semibold mb-4 text-blue-500"
        initial="hidden"
        animate="visible"
        variants={titleVariants}
      >
        Upcoming Events
      </motion.h2>

      {/* Kategori */}
      <div className="flex flex-wrap gap-3 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-xl border text-sm font-medium transition ${
              activeCategory === cat
                ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white border-transparent'
                : 'border-blue-900 text-blue-400 hover:bg-blue-900/40'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Daftar Event */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {filteredEvents.map((event, i) => {
          const eventId = String(event.id);
          const isUserEvent = userCreatedEvents.some((e) => e.id === eventId);

          return (
            <Link href={`/events/${event.slug}`} key={eventId}>
              <motion.div
                custom={i}
                initial="hidden"
                animate="visible"
                whileHover="hover"
                variants={cardVariants}
                className="bg-zinc-950 border border-blue-900 rounded-xl overflow-hidden cursor-pointer"
              >
                {event.image && (
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-32 object-cover"
                  />
                )}

                <div className="p-5 text-white space-y-3">
                  {/* Kategori */}
                  <div className="flex items-center gap-2 text-purple-400 uppercase font-medium text-xs">
                    <Tag size={14} />
                    <span>{event.category}</span>
                  </div>

                  {/* Judul */}
                  <h3 className="text-lg font-semibold">{event.title}</h3>

                  {/* Detail */}
                  <div className="flex flex-col gap-2 text-sm text-zinc-400">
                    <div className="flex items-center gap-2">
                      <Calendar size={14} />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock size={14} />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="text-zinc-400"
                      >
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                      </svg>
                      <span>{event.location}</span>
                    </div>
                  </div>

                  {/* Harga */}
                  <p className="text-blue-400 font-semibold">{event.price}</p>

                  {/* Deskripsi */}
                  {event.description && (
                    <div className="text-sm text-zinc-400 mt-2 line-clamp-2">
                      {event.description}
                    </div>
                  )}

                  {/* Tombol */}
                  <button className="w-full mt-3 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg text-white font-medium text-sm hover:opacity-90 transition-opacity">
                    Buy Ticket
                  </button>

                  {/* Aksi: Like, Bookmark, Delete */}
                  <div className="mt-3" onClick={(e) => e.preventDefault()}>
                    <div className="flex items-center gap-3">
                      {/* Like */}
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleLike(eventId, event);
                        }}
                        className="group bg-transparent p-1"
                      >
                        <Heart
                          size={20}
                          className={`transition-colors ${
                            likedEvents.includes(eventId)
                              ? 'text-pink-500 fill-pink-500'
                              : 'text-zinc-400'
                          }`}
                        />
                      </button>

                      {/* Bookmark */}
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleBookmark(eventId, event);
                        }}
                        className="group bg-transparent p-1"
                      >
                        <Bookmark
                          size={20}
                          className={`transition-colors ${
                            bookmarkedEvents.includes(eventId)
                              ? 'text-blue-500 fill-blue-500'
                              : 'text-zinc-400'
                          }`}
                        />
                      </button>

                      {/* Delete — hanya untuk event buatan user */}
                      {isUserEvent && (
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            handleDelete(eventId);
                          }}
                          className="group bg-transparent p-1 hover:text-red-500 transition-colors"
                          title="Delete Event"
                        >
                          <Trash2 size={20} className="text-zinc-400 group-hover:text-red-500" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}