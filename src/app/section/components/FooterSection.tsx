// section/FooterSection.tsx

import Link from 'next/link';
import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export default function FooterSection() {
  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
  ];

  return (
    <footer className="bg-zinc-950 border-t border-blue-900 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12">
   <div className="container mx-auto flex justify-center">
  <a href="#contactus" className="hover:text-blue-400 transition-colors">
    <h1 className="text-2xl">Contact us</h1>
  </a>
</div>


        {/* Social Media Links */}
        <div className="flex items-center justify-center gap-4 py-6">
          {socialLinks.map((social, index) => (
            <Link
              key={index}
              href={social.href}
              aria-label={social.label}
              className="p-2 text-zinc-400 hover:text-blue-400 hover:bg-blue-900/20 rounded-lg transition-all"
            >
              <social.icon size={20} />
            </Link>
          ))}
        </div>

        {/* Copyright */}
        <div className="text-center pt-6">
          <p className="text-xs text-zinc-500">
            © 2025 EventHub. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
