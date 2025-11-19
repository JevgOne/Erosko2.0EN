'use client';

import { Heart, Mail, Phone, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center space-x-2 mb-4 group">
              <Heart className="w-8 h-8 text-primary-400" fill="currentColor" />
              <span className="text-2xl font-bold gradient-text">EROSKO.CZ</span>
            </Link>
            <p className="text-gray-400 mb-6">
              Premium platform for erotic services in the Czech Republic. Safe, discreet, and professional.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="glass w-10 h-10 rounded-full flex items-center justify-center glass-hover">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="glass w-10 h-10 rounded-full flex items-center justify-center glass-hover">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="glass w-10 h-10 rounded-full flex items-center justify-center glass-hover">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-bold mb-4">Categories</h3>
            <ul className="space-y-3">
              <li><Link href="/masaze" className="text-gray-400 hover:text-primary-400 transition-colors">Erotic Massage</Link></li>
              <li><Link href="/escort" className="text-gray-400 hover:text-primary-400 transition-colors">Escort & Sex</Link></li>
              <li><Link href="/privaty" className="text-gray-400 hover:text-primary-400 transition-colors">Private</Link></li>
              <li><Link href="/podniky" className="text-gray-400 hover:text-primary-400 transition-colors">Venues & Clubs</Link></li>
              <li><Link href="/bdsm" className="text-gray-400 hover:text-primary-400 transition-colors">BDSM & Special</Link></li>
              <li><Link href="/digital" className="text-gray-400 hover:text-primary-400 transition-colors">Digital Services</Link></li>
            </ul>
          </div>

          {/* For Providers */}
          <div>
            <h3 className="text-lg font-bold mb-4">For Providers</h3>
            <ul className="space-y-3">
              <li><Link href="/pridat-inzerat" className="text-gray-400 hover:text-primary-400 transition-colors">Add Listing</Link></li>
              <li><Link href="/ceniky" className="text-gray-400 hover:text-primary-400 transition-colors">Pricing</Link></li>
              <li><Link href="/vip" className="text-gray-400 hover:text-primary-400 transition-colors">VIP Membership</Link></li>
              <li><Link href="/napoveda" className="text-gray-400 hover:text-primary-400 transition-colors">Help</Link></li>
              <li><Link href="/blog" className="text-gray-400 hover:text-primary-400 transition-colors">Blog</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3 text-gray-400">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <a href="mailto:info@erosko.cz" className="hover:text-primary-400 transition-colors">
                  info@erosko.cz
                </a>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <a href="tel:+420123456789" className="hover:text-primary-400 transition-colors">
                  +420 123 456 789
                </a>
              </li>
              <li className="flex items-start space-x-3 text-gray-400">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-1" />
                <span>Prague, Czech Republic</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="border-t border-white/5 pt-8 pb-8">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-xs text-gray-500 leading-relaxed">
              EROSKO.CZ operates as an advertising platform where the accuracy and currency of individual listings is the sole responsibility of their author.
              Our website serves only to present advertising messages and we do not provide escort or other services.
              If you encounter suspicious or inappropriate content, please report it.
              We are not responsible for the content of external websites or the actions of third parties that may be referenced from our portal.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © 2025 EROSKO.CZ. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <Link href="/podminky" className="text-gray-400 hover:text-primary-400 transition-colors">
                Terms of Service
              </Link>
              <Link href="/soukromi" className="text-gray-400 hover:text-primary-400 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/cookies" className="text-gray-400 hover:text-primary-400 transition-colors">
                Cookie Policy
              </Link>
              <Link href="/gdpr" className="text-gray-400 hover:text-primary-400 transition-colors">
                GDPR
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
