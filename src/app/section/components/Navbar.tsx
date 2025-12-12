'use client';

import { useState, useRef, useEffect } from 'react';
import { Search, ChevronDown, LogOut } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';

interface NavbarProps {
  onCategorySelect?: (category: string) => void;
}

export default function Navbar({ onCategorySelect }: NavbarProps) {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [openCategory, setOpenCategory] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('All Category');

  const dropdownRef = useRef<HTMLDivElement>(null);

  const categories = [
    'All Category',
    'Music',
    'Technology',
    'Sport',
    'Gaming',
    'Art & culture',
    'Business',
    'Food & Beverage',
  ];

  const categoryIcons: Record<string, string> = {
    'All Category': '/category-icon.png',
    Music: '/musik.png',
    Technology: '/technology.png',
    Sport: '/olahraga.png',
    Gaming: '/gaming.png',
    'Art & culture': '/art.png',
    Business: '/business.png',
    'Food & Beverage': '/food.png',
  };

  // Close dropdown when click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpenCategory(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCategoryClick = (cat: string) => {
    setSelectedCategory(cat);
    setOpenCategory(false);
    document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' });
    if (onCategorySelect) onCategorySelect(cat);
  };

  const handleSearch = () => {
    if (!search.trim()) return;
    console.log('Searching for:', search);
    document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSearch();
  };

  const scrollToEvents = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById('events')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleLogout = () => {
    // Hapus token user dari localStorage
    localStorage.removeItem('userToken');
    router.push('/login');
  };

  const currentIcon = categoryIcons[selectedCategory] || '/category-icon.png';

  return (
    <nav className="w-full bg-black border-b border-blue-900 sticky top-0 z-50 backdrop-blur-sm bg-black/95">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">

        {/* Logo */}
        <Link href="/section" className="flex-shrink-0">
          <h1 className="text-2xl font-bold text-blue-500 hover:text-blue-400 transition-colors cursor-pointer">
            EventHub
          </h1>
        </Link>

        {/* Search & Category */}
        <div className="flex items-center bg-zinc-900 rounded-lg border border-blue-800 w-full max-w-2xl mx-6 hover:border-blue-600 transition-colors">
          <input
            type="text"
            placeholder="Cari event..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 px-4 py-2 bg-transparent text-white outline-none placeholder:text-zinc-500"
          />

          <div ref={dropdownRef} className="relative border-l border-blue-800 flex items-center">
            <button
              type="button"
              onClick={() => setOpenCategory((prev) => !prev)}
              className="flex items-center gap-2 px-3 py-2 text-sm text-white hover:bg-zinc-800 transition-colors min-w-[160px] justify-between"
            >
              <div className="flex items-center gap-2">
                <Image src={currentIcon} alt="Category" width={18} height={18} className="flex-shrink-0" />
                <span className="truncate">{selectedCategory}</span>
              </div>
              <ChevronDown size={16} className={`transition-transform ${openCategory ? 'rotate-180' : ''}`} />
            </button>

            {openCategory && (
              <div className="absolute right-0 top-full mt-1 w-56 bg-black border border-blue-800 rounded-md shadow-xl z-50 max-h-80 overflow-y-auto">
                <ul className="text-sm text-white py-1">
                  {categories.map((cat) => (
                    <li
                      key={cat}
                      onClick={() => handleCategoryClick(cat)}
                      className={`px-4 py-2.5 hover:bg-blue-900/50 cursor-pointer flex items-center gap-2 transition-colors ${
                        selectedCategory === cat ? 'bg-blue-900/30 text-blue-400' : ''
                      }`}
                    >
                      <Image
                        src={categoryIcons[cat] || '/category-icon.png'}
                        alt={cat}
                        width={18}
                        height={18}
                        className="flex-shrink-0"
                      />
                      <span>{cat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleSearch}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center transition-colors rounded-r-lg"
          >
            <Search size={20} />
          </button>
        </div>

        {/* Right links */}
        <div className="flex items-center gap-4 flex-shrink-0">
          <a
            href="#events"
            onClick={scrollToEvents}
            className="text-sm font-semibold text-white transition-all duration-200 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-blue-400 hover:to-purple-300 whitespace-nowrap"
          >
            Find events
          </a>

          <Link
            href="/my-events"
            className="text-sm font-semibold text-white transition-all duration-200 hover:text-transparent hover:bg-clip-text hover:bg-gradient-to-r hover:from-blue-400 hover:to-purple-300 whitespace-nowrap"
          >
            My events
          </Link>

          <Link href="/create-event">
            <button className="px-4 py-2 rounded-lg text-white text-sm font-semibold transition-all duration-200 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-400 hover:to-purple-400 hover:shadow-lg hover:shadow-blue-500/30 hover:scale-105 whitespace-nowrap">
              Create event
            </button>
          </Link>

          {/* Logout button */}
          <button
            onClick={handleLogout}
            className="px-4 py-2 rounded-lg text-white text-sm font-semibold transition-all duration-200 bg-red-600 hover:bg-red-700 flex items-center gap-2 hover:shadow-lg hover:scale-105"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
