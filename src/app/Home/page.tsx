// app/Home/page.tsx
'use client';

import Link from 'next/link';
import { useState } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';

// Dynamically import Spline to disable SSR
const Spline = dynamic(() => import('@splinetool/react-spline'), { ssr: false });

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const router = useRouter();

  // tombol Explore Events sekarang mengarah ke login
  const handleExploreClick = () => {
    router.push('/login');
  };

  // Daftar navigation
  const navItems = [
    { name: "Events", href: "/login" },
    { name: "Dashboard", href: "/login" },
  ];

  return (
    <div className="min-h-screen bg-black text-white flex flex-col">
      {/* NAVBAR */}
      <header className="fixed top-0 w-full z-50 bg-black/70 backdrop-blur-md border-b border-blue-700 shadow-md py-4 px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/home"
          className="text-2xl md:text-3xl font-bold text-blue-400 hover:text-blue-300 transition-colors duration-300"
        >
          EventHub
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="relative group text-gray-300 hover:text-white transition-colors duration-300"
            >
              {item.name}
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          ))}

          {/* Buttons */}
          <Link
            href="/login"
            className="px-4 py-2 text-white rounded-lg bg-linear-to-r from-purple-600 to-purple-500 hover:scale-105 hover:shadow-lg transition-transform duration-300"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="px-4 py-2 text-white rounded-lg bg-linear-to-r from-blue-600 to-blue-500 hover:scale-105 hover:shadow-lg transition-transform duration-300"
          >
            Register
          </Link>
        </nav>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-gray-300 hover:text-white transition-colors duration-300"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-black/90 backdrop-blur-md flex flex-col items-center py-4 space-y-4 md:hidden border-b border-blue-700">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-300 hover:text-white transition-colors duration-300"
              >
                {item.name}
              </Link>
            ))}

            <Link
              href="/login"
              className="px-4 py-2 text-white rounded-lg bg-linear-to-r from-purple-600 to-purple-500 hover:scale-105 hover:shadow-lg transition-transform duration-300"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 text-white rounded-lg bg-linear-to-r from-blue-600 to-blue-500 hover:scale-105 hover:shadow-lg transition-transform duration-300"
            >
              Register
            </Link>
          </div>
        )}
      </header>

      {/* HERO SECTION */}
      <main className="flex-1 flex items-center pt-24">
        <div className="max-w-7xl mx-auto px-6 py-24 w-full">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            {/* TEXT */}
            <motion.div
              className="max-w-xl"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-5xl font-bold text-blue-500 leading-tight">
                Discover Amazing <br />
                Events Near You
              </h1>

              <p className="mt-6 text-lg text-gray-400">
                Find and join the best events in your city. Connect with people who share your interests.
              </p>

              <motion.button
                onClick={handleExploreClick}
                className="mt-8 px-7 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl text-white font-semibold transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Explore Events
              </motion.button>
            </motion.div>

            {/* 3D ROBOT */}
            <motion.div
              className="relative w-105 h-105 rounded-xl overflow-hidden bg-black"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              {/* Loading Overlay */}
              <AnimatePresence>
                {isLoading && (
                  <motion.div
                    key="loading"
                    className="absolute inset-0 flex flex-col items-center justify-center bg-black/70 backdrop-blur-sm z-10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                    <p className="mt-4 text-blue-400 font-medium">Loading 3D Robot...</p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Spline Scene */}
              <Spline
                scene="https://prod.spline.design/1lW5gPtT5hY7QHGg/scene.splinecode"
                onLoad={() => setIsLoading(false)}
                className="w-full h-full"
              />
            </motion.div>
          </div>
        </div>
      </main>
    </div>
  );
}