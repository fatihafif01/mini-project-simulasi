// src/app/my-events/page.tsx

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent } from '@/components/ui/card';
import {
  Calendar,
  Clock,
  Heart,
  Bookmark,
  ArrowLeft,
  MapPin,
  Tag,
} from 'lucide-react';
import Navbar from '@/app/section/components/Navbar';

interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  category: string;
  price?: string;
  image?: string;
  slug: string;
}

// ─── Safe localStorage helper ───────────────────────────────
const safeLocalStorage = {
  getItem(key: string): string | null {
    if (typeof window === 'undefined') return null;
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },
};

// ─── Main Component ─────────────────────────────────────────
export default function MyEventPage() {
  const router = useRouter();
  const [activeMenu, setActiveMenu] = useState('events');
  const [likedEvents, setLikedEvents] = useState<Event[]>([]);
  const [bookmarkedEvents, setBookmarkedEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  const sidebarMenus = [
    { id: 'events', label: 'My Events', icon: <Calendar size={18} /> },
    { id: 'likes', label: 'Liked Events', icon: <Heart size={18} /> },
    { id: 'bookmarks', label: 'Bookmarked Events', icon: <Bookmark size={18} /> },
  ];

  // ─── Load data from localStorage by scanning ALL keys ─────
  const loadData = () => {
    setLoading(true);
    const liked: Event[] = [];
    const bookmarked: Event[] = [];
    const seenEventIds = new Set<string>();

    try {
      // Scan semua key di localStorage
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (!key) continue;

        // Cek status like
        if (key.startsWith('liked:')) {
          const eventId = key.replace('liked:', '');
          const eventKey = `event:${eventId}`;
          const eventStr = safeLocalStorage.getItem(eventKey);
          if (eventStr) {
            try {
              const event = JSON.parse(eventStr) as Event;
              liked.push(event);
              seenEventIds.add(eventId);
            } catch (e) {
              console.warn('Invalid event data for liked:', eventId);
            }
          }
        }

        // Cek status bookmark
        if (key.startsWith('bookmarked:')) {
          const eventId = key.replace('bookmarked:', '');
          if (!seenEventIds.has(eventId)) {
            const eventKey = `event:${eventId}`;
            const eventStr = safeLocalStorage.getItem(eventKey);
            if (eventStr) {
              try {
                const event = JSON.parse(eventStr) as Event;
                bookmarked.push(event);
              } catch (e) {
                console.warn('Invalid event data for bookmarked:', eventId);
              }
            }
          }
        }
      }

      setLikedEvents(liked);
      setBookmarkedEvents(bookmarked);
    } catch (error) {
      console.error('Error loading events:', error);
    } finally {
      setLoading(false);
    }
  };

  // ─── Muat data saat komponen mount ─────────────────────────
  useEffect(() => {
    loadData();
  }, []);

  // ─── Handlers untuk hapus status ───────────────────────────
  const handleRemoveLike = (eventId: string) => {
    try {
      localStorage.removeItem(`liked:${eventId}`);
      setLikedEvents(prev => prev.filter(e => e.id !== eventId));
    } catch (e) {
      console.error('Error removing like:', e);
    }
  };

  const handleRemoveBookmark = (eventId: string) => {
    try {
      localStorage.removeItem(`bookmarked:${eventId}`);
      setBookmarkedEvents(prev => prev.filter(e => e.id !== eventId));
    } catch (e) {
      console.error('Error removing bookmark:', e);
    }
  };

  // ─── Render Event Card ─────────────────────────────────────
  const renderEventCard = (
    event: Event,
    showRemoveButton: boolean,
    onRemove?: () => void,
    badgeLabel?: string,
    badgeColor?: string
  ) => (
    <Card className="bg-zinc-950 border-blue-900 text-white hover:border-blue-700 transition-all">
      <CardContent className="p-0">
        {event.image && (
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-32 object-cover rounded-t-lg"
          />
        )}
        <div className="p-5 space-y-3">
          <h3 className="text-lg font-semibold">{event.title}</h3>

          <div className="flex items-center gap-2 text-purple-400 uppercase font-medium text-xs">
            <Tag size={14} />
            <span>{event.category}</span>
          </div>

          <div className="flex items-center gap-2 text-zinc-400 text-sm">
            <Calendar size={16} />
            {event.date}
          </div>

          <div className="flex items-center gap-2 text-zinc-400 text-sm">
            <Clock size={16} />
            {event.time}
          </div>

          <div className="flex items-center gap-2 text-zinc-400 text-sm">
            <MapPin size={16} />
            {event.location}
          </div>

          {event.price && (
            <p className="text-blue-400 font-semibold">{event.price}</p>
          )}

          {badgeLabel && (
            <span
              className={`text-xs px-3 py-1 rounded-full w-fit block ${badgeColor}`}
            >
              {badgeLabel}
            </span>
          )}

          {showRemoveButton && onRemove && (
            <button
              onClick={onRemove}
              className="w-full mt-2 px-4 py-2 bg-red-600/20 text-red-400 rounded-lg hover:bg-red-600/30 transition text-sm"
            >
              Remove
            </button>
          )}
        </div>
      </CardContent>
    </Card>
  );

  // ─── Render ───────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="flex pt-[72px]">
        {/* Sidebar */}
        <aside className="w-64 min-h-[calc(100vh-72px)] bg-zinc-950 border-r border-blue-900 fixed left-0 top-[72px] flex flex-col">
          <h2 className="px-4 py-4 text-lg font-semibold text-blue-500">
            My Dashboard
          </h2>

          <ul className="flex-1 px-2 space-y-2 overflow-y-auto">
            {sidebarMenus.map((menu) => (
              <li key={menu.id}>
                <button
                  onClick={() => setActiveMenu(menu.id)}
                  className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg text-sm transition-all ${
                    activeMenu === menu.id
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                      : 'text-zinc-400 hover:bg-blue-900/40 hover:text-white'
                  }`}
                >
                  {menu.icon}
                  {menu.label}
                </button>
              </li>
            ))}
          </ul>

          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 px-4 py-4 text-sm text-zinc-400 hover:text-white hover:bg-blue-900/40 transition"
          >
            <ArrowLeft size={18} />
            Back
          </button>
        </aside>

        {/* Main Content */}
        <main className="flex-1 ml-64 px-6 pb-12">
          <h1 className="text-2xl font-bold text-blue-500 mb-7 -mt-7">
            {activeMenu === 'events' && 'My Events'}
            {activeMenu === 'likes' && 'Liked Events'}
            {activeMenu === 'bookmarks' && 'Bookmarked Events'}
          </h1>

          {loading ? (
            <div className="text-center text-zinc-400 py-12">Loading...</div>
          ) : (
            <>
              {/* My Events — Gabungan Like + Bookmark */}
              {activeMenu === 'events' && (
                <>
                  {likedEvents.length === 0 && bookmarkedEvents.length === 0 ? (
                    <div className="text-center text-zinc-400 py-12">
                      <Heart size={48} className="mx-auto mb-4 opacity-50" />
                      <Bookmark size={48} className="mx-auto mb-4 opacity-50" />
                      <p>No liked or bookmarked events yet</p>
                      <p className="text-sm mt-2">
                        Like or bookmark events to see them here!
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-6">
                      {/* Liked Events */}
                      {likedEvents.map((event) => (
                        <div key={`liked-${event.id}`}>
                          {renderEventCard(
                            event,
                            true,
                            () => handleRemoveLike(event.id),
                            'Liked',
                            'bg-pink-600/20 text-pink-400'
                          )}
                        </div>
                      ))}

                      {/* Bookmarked Events (tanpa duplikat) */}
                      {bookmarkedEvents
                        .filter(event => !likedEvents.some(liked => liked.id === event.id))
                        .map((event) => (
                          <div key={`bookmarked-${event.id}`}>
                            {renderEventCard(
                              event,
                              true,
                              () => handleRemoveBookmark(event.id),
                              'Bookmarked',
                              'bg-blue-600/20 text-blue-400'
                            )}
                          </div>
                        ))}
                    </div>
                  )}
                </>
              )}

              {/* Liked Events */}
              {activeMenu === 'likes' && (
                <>
                  {likedEvents.length === 0 ? (
                    <div className="text-center text-zinc-400 py-12">
                      <Heart size={48} className="mx-auto mb-4 opacity-50" />
                      <p>No liked events yet</p>
                      <p className="text-sm mt-2">
                        Start liking events to see them here!
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-6">
                      {likedEvents.map((event) => (
                        <div key={event.id}>
                          {renderEventCard(
                            event,
                            true,
                            () => handleRemoveLike(event.id),
                            'Liked',
                            'bg-pink-600/20 text-pink-400'
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}

              {/* Bookmarked Events */}
              {activeMenu === 'bookmarks' && (
                <>
                  {bookmarkedEvents.length === 0 ? (
                    <div className="text-center text-zinc-400 py-12">
                      <Bookmark size={48} className="mx-auto mb-4 opacity-50" />
                      <p>No bookmarked events yet</p>
                      <p className="text-sm mt-2">
                        Start bookmarking events to see them here!
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5 gap-6">
                      {bookmarkedEvents.map((event) => (
                        <div key={event.id}>
                          {renderEventCard(
                            event,
                            true,
                            () => handleRemoveBookmark(event.id),
                            'Bookmarked',
                            'bg-blue-600/20 text-blue-400'
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}