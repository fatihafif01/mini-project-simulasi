'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { motion, AnimatePresence } from 'framer-motion';

const Spline = dynamic(() => import('@splinetool/react-spline'), { ssr: false });

export default function HeroSection() {
  const [isLoading, setIsLoading] = useState(true);

  const handleExploreClick = () => {
    const section = document.getElementById('events');
    section?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <div className="flex flex-col md:flex-row items-center justify-between gap-12">

        {/* TEXT */}
        <motion.div
          className="max-w-xl"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl font-bold text-blue-500 leading-tight">
            Discover Amazing <br />
            Events Near You
          </h1>

          <p className="mt-6 text-lg text-gray-400">
            Find and join the best events in your city. Connect with people who share your interests.
          </p>

          <motion.button
            onClick={handleExploreClick} // ✅ scroll ke EventSection
            className="mt-8 px-7 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl text-white font-semibold transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Explore Events
          </motion.button>
        </motion.div>

        {/* 3D ROBOT */}
        <motion.div
          className="relative w-[420px] h-[420px] rounded-xl overflow-hidden bg-black mr-25 -mt-10"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {/* Loading */}
          <AnimatePresence>
            {isLoading && (
              <motion.div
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

          {/* REAL Spline Viewer */}
          <Spline
            scene="https://prod.spline.design/1lW5gPtT5hY7QHGg/scene.splinecode"
            onLoad={() => setIsLoading(false)}
          />
        </motion.div>

      </div>
    </section>
  );
}
