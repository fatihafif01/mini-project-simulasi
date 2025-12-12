// app/events/[slug]/page.tsx

'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin } from 'lucide-react';
import Link from 'next/link';
import { events, Event } from '@/lib/eventsData'; // ✅ Import tipe Event
import { useParams } from 'next/navigation';
import Navbar from '@/app/section/components/Navbar';

export default function EventDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [event, setEvent] = useState<Event | null>(null);
  const [otherEvents, setOtherEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  // 🔥 State untuk pembayaran
  const [showPayment, setShowPayment] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30 * 60); // 30 menit
  const [proofImage, setProofImage] = useState<string | null>(null);
  const [proofFile, setProofFile] = useState<File | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Format waktu menjadi mm:ss
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Timer efek
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (showPayment && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setShowPayment(false);
      setProofImage(null);
      setProofFile(null);
      setIsSubmitted(false);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [showPayment, timeLeft]);

  // Load event dari localStorage + data statis
  useEffect(() => {
    const loadEvent = () => {
      let foundEvent: Event | null = null;

      try {
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key?.startsWith('event:') && !key.includes(':liked') && !key.includes(':bookmarked')) {
            const value = localStorage.getItem(key);
            if (value) {
              const storedEvent = JSON.parse(value) as Event;
              if (storedEvent.slug === slug) {
                foundEvent = storedEvent;
                break;
              }
            }
          }
        }
      } catch (e) {
        console.error('Error reading localStorage:', e);
      }

      if (!foundEvent) {
        foundEvent = events.find(e => e.slug === slug) || null;
      }

      // Load other events
      const allEvents = [...events];
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key?.startsWith('event:') && !key.includes(':liked') && !key.includes(':bookmarked')) {
            const value = localStorage.getItem(key);
            if (value) {
              const storedEvent = JSON.parse(value) as Event;
              if (!allEvents.some(e => e.id === storedEvent.id)) {
                allEvents.push(storedEvent);
              }
            }
          }
        }
      } catch (e) {
        console.error('Error loading other events:', e);
      }

      const others = allEvents.filter(e => e.slug !== slug).slice(0, 4);

      setEvent(foundEvent);
      setOtherEvents(others);
      setLoading(false);
    };

    if (slug) {
      loadEvent();
    }
  }, [slug]);

  // Handle upload bukti transfer
  const handleProofUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.match('image.*')) {
      alert('Please select an image file (jpg, png, gif, etc.)');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('Image size must be less than 5MB');
      return;
    }

    setProofFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      setProofImage(base64);

      // Simpan ke localStorage
      if (event) {
        try {
          const key = `proof:${event.id}`;
          localStorage.setItem(key, JSON.stringify({
            eventId: event.id,
            timestamp: Date.now(),
            image: base64,
          }));
        } catch (e) {
          console.warn('Gagal menyimpan bukti:', e);
        }
      }
    };
    reader.readAsDataURL(file);
  };

  // 🔥 Handle Submit Payment
  const handlePaymentSubmit = () => {
    if (!proofImage) {
      alert('Please upload proof of payment first');
      return;
    }
    if (!event) {
      alert('Event data not available');
      return;
    }

    try {
      const key = `payment-confirmed:${event.id}`;
      localStorage.setItem(key, JSON.stringify({
        eventId: event.id,
        timestamp: Date.now(),
        proof: proofImage,
        status: 'confirmed'
      }));
      setIsSubmitted(true);
      alert('Payment submitted successfully!');
    } catch (e) {
      console.error('Failed to submit payment:', e);
      alert('Failed to submit payment. Please try again.');
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-black flex items-center justify-center pt-18">
          <div className="text-white text-center">
            <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
            <p className="mt-4 text-blue-400">Loading event...</p>
          </div>
        </div>
      </>
    );
  }

  if (!event) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-black flex items-center justify-center pt-18">
          <div className="text-white text-center">
            <h1 className="text-4xl font-bold mb-4">Event Not Found</h1>
            <p className="text-zinc-400">The event you're looking for doesn't exist.</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-black pt-18">
        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="relative h-96 overflow-hidden"
        >
          {event.image ? (
            <img
              src={event.image}
              alt={event.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-linear-to-r from-blue-900 to-purple-900 flex items-center justify-center">
              <span className="text-white text-2xl font-bold">No Image</span>
            </div>
          )}
          <div className="absolute inset-0 bg-linear-to-t from-black via-black/50 to-transparent" />
        </motion.div>

        {/* Event Details */}
        <div className="max-w-6xl mx-auto px-6 pt-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-zinc-950 border border-blue-900 rounded-2xl p-8 mb-12"
          >
            <div className="flex items-center gap-2 text-purple-400 uppercase font-medium text-sm mb-2">
              <span>{event.category}</span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              {event.title}
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div className="flex items-center gap-3 text-zinc-300">
                <div className="p-3 bg-blue-900/30 rounded-lg">
                  <Calendar size={24} className="text-blue-400" />
                </div>
                <div>
                  <p className="text-xs text-zinc-500">Date</p>
                  <p className="font-semibold">{event.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-zinc-300">
                <div className="p-3 bg-blue-900/30 rounded-lg">
                  <Clock size={24} className="text-blue-400" />
                </div>
                <div>
                  <p className="text-xs text-zinc-500">Time</p>
                  <p className="font-semibold">{event.time}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-zinc-300">
                <div className="p-3 bg-blue-900/30 rounded-lg">
                  <MapPin size={24} className="text-blue-400" />
                </div>
                <div>
                  <p className="text-xs text-zinc-500">Location</p>
                  <p className="font-semibold">{event.location}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-3 bg-blue-900/30 rounded-lg">
                  <span className="text-2xl">💰</span>
                </div>
                <div>
                  <p className="text-xs text-zinc-500">Price</p>
                  <p className="text-2xl font-bold text-blue-400">{event.price}</p>
                </div>
              </div>
            </div>

            <div className="border-t border-zinc-800 pt-6 mb-6">
              <h3 className="text-2xl font-semibold text-white mb-4">About Event</h3>
              <p className="text-zinc-400 leading-relaxed mb-6">
                {event.description || "No description available."}
              </p>
              <div className="flex flex-wrap gap-6 text-sm">
                <div>
                  <span className="text-zinc-500">Organizer:</span>
                  <span className="text-white ml-2 font-medium">{event.organizer || "N/A"}</span>
                </div>
                <div>
                  <span className="text-zinc-500">Capacity:</span>
                  <span className="text-white ml-2 font-medium">{event.capacity || "N/A"}</span>
                </div>
              </div>
            </div>

            {/* 🔥 Tombol Buy Ticket */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setShowPayment(true);
                setTimeLeft(30 * 60);

                if (event) {
                  const eventId = event.id; // ✅ Aman karena sudah di dalam if

                  const proofStr = localStorage.getItem(`proof:${eventId}`);
                  const confirmedStr = localStorage.getItem(`payment-confirmed:${eventId}`);

                  if (proofStr && !confirmedStr) {
                    try {
                      const proof = JSON.parse(proofStr);
                      setProofImage(proof.image);
                      setIsSubmitted(false);
                    } catch (e) {
                      console.warn('Invalid proof data');
                    }
                  } else if (confirmedStr) {
                    setIsSubmitted(true);
                  }
                }
              }}
              className="w-full bg-linear-to-r from-purple-600 to-blue-600 text-white py-4 rounded-xl font-semibold text-lg hover:opacity-90 transition"
            >
              Buy Ticket
            </motion.button>
          </motion.div>

          {/* 🔥 PANEL PEMBAYARAN */}
          {showPayment && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="mb-12 p-6 bg-zinc-950 border border-blue-800 rounded-xl"
            >
              <div className="flex flex-col md:flex-row gap-6">
                {/* Kiri: Info Transfer */}
                <div className="flex-1">
                  <div className="text-center mb-4">
                    <div className="text-red-400 font-bold text-lg">
                      ⏳ Complete payment in:
                    </div>
                    <div className="text-3xl font-mono text-yellow-400 mt-1">
                      {formatTime(timeLeft)}
                    </div>
                    <p className="text-sm text-zinc-400 mt-2">
                      Your reservation will be canceled if not paid within this time.
                    </p>
                  </div>

                  <div className="bg-zinc-900/50 border border-blue-900 rounded-lg p-4 mt-4">
                    <h4 className="font-semibold text-blue-400 mb-2">Transfer Banking</h4>
                    <p className="text-zinc-300 text-sm mb-1">Bank: BCA</p>
                    <p className="text-lg font-mono text-white bg-black/30 p-2 rounded inline-block">
                      1234 5678 90
                    </p>
                    <p className="text-xs text-zinc-500 mt-2">a/n EventHub Indonesia</p>
                  </div>

                  <button
                    onClick={() => setShowPayment(false)}
                    className="mt-4 text-sm text-zinc-400 hover:text-white"
                  >
                    ← Back to event
                  </button>
                </div>

                {/* Kanan: Upload Bukti */}
                <div className="flex-1 flex flex-col items-center justify-center">
                  <div className="w-full max-w-md">
                    <div className="text-center mb-4">
                      <h4 className="text-white font-medium">Secure Payment</h4>
                      <p className="text-zinc-400 text-sm">Upload proof of transfer</p>
                    </div>

                    <div className="bg-white/5 border border-blue-800 rounded-xl p-4">
                      <label className="flex flex-col items-center justify-center w-full h-48 bg-gray-900/30 border border-gray-700 rounded-lg cursor-pointer hover:bg-gray-800/30 transition">
                        {proofImage ? (
                          <img
                            src={proofImage}
                            alt="Proof of payment"
                            className="w-full h-full object-cover rounded-lg"
                          />
                        ) : (
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="48"
                            height="48"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="text-blue-400 mb-2"
                          >
                            <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path>
                            <polyline points="16 6 12 2 8 6"></polyline>
                            <line x1="12" y1="2" x2="12" y2="14"></line>
                          </svg>
                        )}
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleProofUpload}
                          className="hidden"
                          disabled={isSubmitted}
                        />
                      </label>

                      {proofImage && !isSubmitted && (
                        <div className="mt-4">
                          <button
                            onClick={handlePaymentSubmit}
                            className="w-full py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium transition"
                          >
                            Submit Payment
                          </button>
                        </div>
                      )}

                      {isSubmitted && (
                        <div className="mt-3 text-center">
                          <div className="flex items-center justify-center gap-2 text-green-400">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              className="text-green-400"
                            >
                              <path d="M20 6L9 17l-5-5"></path>
                            </svg>
                            <span className="text-xs">Payment submitted</span>
                          </div>
                          <p className="text-xs text-zinc-400 mt-1">
                            Thank you! Your payment is being reviewed.
                          </p>
                        </div>
                      )}

                      {proofImage && !isSubmitted && (
                        <button
                          onClick={() => {
                            setProofImage(null);
                            setProofFile(null);
                            if (event) {
                              try {
                                localStorage.removeItem(`proof:${event.id}`);
                              } catch (e) {
                                console.warn('Gagal menghapus bukti:', e);
                              }
                            }
                          }}
                          className="mt-2 text-xs text-red-400 hover:text-red-300"
                        >
                          Remove
                        </button>
                      )}

                      <p className="text-xs text-zinc-500 mt-2 text-center">
                        Max 5MB • JPG/PNG/GIF
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Other Events */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="pb-12"
          >
            <h3 className="text-3xl font-bold text-white mb-6">Other Events</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {otherEvents.map((otherEvent) => (
                <Link href={`/events/${otherEvent.slug}`} key={otherEvent.id}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="bg-zinc-950 border border-blue-900 rounded-xl overflow-hidden cursor-pointer hover:border-blue-600 transition"
                  >
                    {otherEvent.image ? (
                      <img
                        src={otherEvent.image}
                        alt={otherEvent.title}
                        className="w-full h-32 object-cover"
                      />
                    ) : (
                      <div className="w-full h-32 bg-linear-to-r from-blue-900/30 to-purple-900/30" />
                    )}
                    <div className="p-4">
                      <h4 className="text-white font-semibold text-sm mb-2 line-clamp-2">
                        {otherEvent.title}
                      </h4>
                      <div className="flex items-center gap-2 text-xs text-zinc-400 mb-2">
                        <Calendar size={12} />
                        <span>{otherEvent.date}</span>
                      </div>
                      <p className="text-blue-400 font-semibold text-sm">
                        {otherEvent.price}
                      </p>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
}