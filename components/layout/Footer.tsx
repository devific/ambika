import React from 'react';
import { MapPin, Mail, Phone, Instagram, Facebook, Twitter } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-plum-950 text-white pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 mb-16">
        
        {/* Contact */}
        <div>
          <h3 className="text-2xl font-serif text-gold-400 mb-8">Contact Us</h3>
          <div className="space-y-6 text-gray-300 font-light">
            <div className="flex items-start space-x-4">
              <MapPin className="text-gold-500 mt-1" size={20} />
              <p>Near Ganesh Temple, Main Road,<br />Latur, Maharashtra</p>
            </div>
            <div className="flex items-center space-x-4">
              <Mail className="text-gold-500" size={20} />
              <p>ambikajewellers@gmail.com</p>
            </div>
            <div className="flex items-center space-x-4">
              <Phone className="text-gold-500" size={20} />
              <p>+91 9876543210</p>
            </div>
          </div>
          <div className="flex space-x-4 mt-8">
            <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-gold-500 hover:text-plum-950 transition-colors">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-gold-500 hover:text-plum-950 transition-colors">
              <Facebook size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-gold-500 hover:text-plum-950 transition-colors">
              <Twitter size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="text-center md:text-left md:pl-24">
          <h3 className="text-2xl font-serif text-gold-400 mb-8">Quick Links</h3>
          <ul className="space-y-4 text-gray-300 font-light">
            <li><a href="#" className="hover:text-gold-400 transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-gold-400 transition-colors">Gold Collection</a></li>
            <li><a href="#" className="hover:text-gold-400 transition-colors">Silver Collection</a></li>
            <li><a href="#" className="hover:text-gold-400 transition-colors">Diamond Collection</a></li>
            <li><a href="#" className="hover:text-gold-400 transition-colors">Blog</a></li>
            <li><a href="#" className="hover:text-gold-400 transition-colors">Contact</a></li>
          </ul>
        </div>
      </div>

      <div className="container mx-auto px-6 border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
        <p>&copy; 2026 Ambika Jewellers. All rights reserved.</p>
        <p className="mt-2 md:mt-0">
          Designed by <a href="https://devific.in" target="_blank" rel="noopener noreferrer" className="text-gold-400 hover:text-gold-300 transition-colors">Devific</a>
        </p>
      </div>
    </footer>
  );
};