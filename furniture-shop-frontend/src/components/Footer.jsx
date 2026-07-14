import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Sparkles, ArrowRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative bg-gray-950 text-gray-400 overflow-hidden border-t border-white/10">
      {/* Scope scoping custom animations */}
      <style>{`
        @keyframes float-slow {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-10px) scale(1.02); }
        }
        .animate-float-slow {
          animation: float-slow 10s ease-in-out infinite;
        }
      `}</style>

      {/* Decorative ambient gradient leaks */}
      <div className="absolute top-[-100px] left-[-100px] w-80 h-80 bg-wood-600/5 rounded-full blur-[100px] animate-float-slow"></div>
      <div className="absolute bottom-[-100px] right-[-100px] w-96 h-96 bg-primary-600/5 rounded-full blur-[120px] animate-float-slow delay-1000"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Company Info */}
          <div className="col-span-1 md:col-span-5 space-y-6">
            <Link to="/" className="flex items-center space-x-2.5 group">
              <div className="bg-gradient-to-br from-wood-500 to-primary-600 w-8 h-8 rounded-xl flex items-center justify-center border border-wood-400/20 text-white shadow-lg group-hover:scale-105 transition-transform duration-300">
                <Sparkles className="w-4.5 h-4.5" />
              </div>
              <span className="text-2xl font-bold text-white font-furniture tracking-wide">
                FurnitureShop
              </span>
            </Link>
            
            <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
              Your trusted partner for premium furniture solutions. We blend traditional craftsmanship with modern ergonomics to transform houses into curated homes.
            </p>
            
            {/* Dynamic Social Icons */}
            <div className="flex items-center space-x-3.5">
              <a 
                href="#" 
                className="group/social relative p-3 rounded-full border border-white/10 bg-white/5 text-gray-400 hover:text-white hover:border-wood-500/40 hover:bg-wood-500/10 transition-all duration-500 hover:-translate-y-1 hover:scale-110"
              >
                <Facebook size={18} className="transition-transform duration-500 group-hover/social:rotate-[360deg]" />
              </a>
              <a 
                href="#" 
                className="group/social relative p-3 rounded-full border border-white/10 bg-white/5 text-gray-400 hover:text-white hover:border-wood-500/40 hover:bg-wood-500/10 transition-all duration-500 hover:-translate-y-1 hover:scale-110"
              >
                <Instagram size={18} className="transition-transform duration-500 group-hover/social:rotate-[360deg]" />
              </a>
              <a 
                href="#" 
                className="group/social relative p-3 rounded-full border border-white/10 bg-white/5 text-gray-400 hover:text-white hover:border-wood-500/40 hover:bg-wood-500/10 transition-all duration-500 hover:-translate-y-1 hover:scale-110"
              >
                <Twitter size={18} className="transition-transform duration-500 group-hover/social:rotate-[360deg]" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-span-1 md:col-span-3 space-y-6">
            <h4 className="text-white text-base font-bold tracking-wider uppercase flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-wood-450"></span>
              <span>Quick Links</span>
            </h4>
            
            <ul className="space-y-3.5">
              {['About', 'Home', 'Products', 'Gallery', 'Contact'].map((link) => {
                const path = link === 'About' ? '/' : `/${link.toLowerCase()}`;
                return (
                  <li key={link} className="group/link">
                    <Link 
                      to={path} 
                      className="inline-flex items-center text-sm text-gray-400 hover:text-white transition-all duration-300 transform group-hover/link:translate-x-1.5"
                    >
                      <ArrowRight size={12} className="text-wood-500 mr-2 opacity-0 -ml-4 group-hover/link:opacity-100 group-hover/link:ml-0 transition-all duration-300" />
                      {link}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-span-1 md:col-span-4 space-y-6">
            <h4 className="text-white text-base font-bold tracking-wider uppercase flex items-center space-x-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary-450"></span>
              <span>Contact Info</span>
            </h4>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3.5 group/item cursor-pointer">
                <div className="bg-white/5 border border-white/10 p-2.5 rounded-xl text-wood-400 group-hover/item:bg-wood-500/10 group-hover/item:border-wood-500/30 group-hover/item:text-white transition-all duration-300">
                  <Phone size={16} />
                </div>
                <span className="text-sm text-gray-300 hover:text-white transition-colors duration-300">+91 98765 43210</span>
              </div>
              
              <div className="flex items-center space-x-3.5 group/item cursor-pointer">
                <div className="bg-white/5 border border-white/10 p-2.5 rounded-xl text-wood-400 group-hover/item:bg-wood-500/10 group-hover/item:border-wood-500/30 group-hover/item:text-white transition-all duration-300">
                  <Mail size={16} />
                </div>
                <span className="text-sm text-gray-300 hover:text-white transition-colors duration-300">info@furnitureshop.com</span>
              </div>
              
              <div className="flex items-start space-x-3.5 group/item cursor-pointer">
                <div className="bg-white/5 border border-white/10 p-2.5 rounded-xl text-wood-400 group-hover/item:bg-wood-500/10 group-hover/item:border-wood-500/30 group-hover/item:text-white transition-all duration-300 mt-0.5">
                  <MapPin size={16} />
                </div>
                <span className="text-sm text-gray-300 leading-relaxed group-hover/item:text-white transition-colors duration-300">
                  123 Furniture Street,<br />
                  Design District,<br />
                  Mumbai, Maharashtra 400001
                </span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between text-center sm:text-left gap-4">
          <p className="text-xs text-gray-500">
            © 2024 FurnitureShop. All rights reserved. Built with premium architectural standards.
          </p>
          <div className="flex items-center space-x-6 text-xs text-gray-500">
            <a href="#" className="hover:text-white transition-colors duration-300 relative group">
              <span>Privacy Policy</span>
              <span className="absolute bottom-[-2px] left-0 w-0 h-[1px] bg-wood-450 group-hover:w-full transition-all duration-300" />
            </a>
            <a href="#" className="hover:text-white transition-colors duration-300 relative group">
              <span>Terms of Service</span>
              <span className="absolute bottom-[-2px] left-0 w-0 h-[1px] bg-wood-450 group-hover:w-full transition-all duration-300" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
