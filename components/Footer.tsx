import React from 'react';
import { Instagram, Twitter, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="footer" className="bg-slate-950 border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-2xl font-tech font-bold text-white mb-4">NEXUS TECH FEST</h2>
            <p className="text-gray-400 max-w-sm mb-6">
              The premier technical festival bringing together the brightest minds to compete, collaborate, and create the future.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-tech-primary hover:text-black transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-tech-primary hover:text-black transition-all">
                <Twitter size={20} />
              </a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-tech-primary hover:text-black transition-all">
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-tech-primary transition-colors">Home</a></li>
              <li><a href="#events" className="hover:text-tech-primary transition-colors">Events</a></li>
              <li><a href="#about" className="hover:text-tech-primary transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-tech-primary transition-colors">Sponsors</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Contact Us</h3>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-tech-primary mt-1" />
                <span>123 Tech Avenue, Innovation Campus, Bangalore, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-tech-primary" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-tech-primary" />
                <span>contact@nexusfest.com</span>
              </li>
            </ul>
          </div>

        </div>
        
        <div className="border-t border-white/5 pt-8 text-center">
          <p className="text-gray-600 text-sm">
            © 2025 Nexus Tech Fest. All rights reserved. Designed with <span className="text-red-500">♥</span> by Tech Team.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;