import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sparkles, UserCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isAdmin } = useAuth();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', path: '/' },
    { name: 'Home', path: '/home' },
    { name: 'Products', path: '/products' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <div className="fixed top-0 left-0 w-full z-50 px-4 pt-4 pointer-events-none">
      {/* Scope scoping custom animations */}
      <style>{`
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-10px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-slide-down {
          animation: slideDown 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      <nav
        className={`pointer-events-auto max-w-7xl mx-auto rounded-full border transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
          ${scrolled 
            ? 'bg-gray-950/90 border-white/15 py-3 px-6 shadow-[0_25px_60px_rgba(0,0,0,0.5)] backdrop-blur-2xl' 
            : 'bg-gray-950/75 border-white/10 py-4.5 px-8 shadow-[0_15px_30px_rgba(0,0,0,0.3)] backdrop-blur-xl'
          }
        `}
      >
        <div className="flex items-center justify-between relative">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center group relative">
              {/* Soft glow circle behind logo */}
              <div className="absolute inset-[-6px] bg-gradient-to-r from-wood-500 to-primary-500 rounded-full blur-md opacity-0 group-hover:opacity-60 transition-opacity duration-500 pointer-events-none"></div>
              
              <div className="flex items-center space-x-2.5 relative z-10">
                <div className="bg-gradient-to-br from-wood-500 to-primary-600 w-8 h-8 rounded-xl flex items-center justify-center border border-wood-400/20 text-white shadow-lg group-hover:scale-105 group-hover:rotate-3 transition-transform duration-300">
                  <Sparkles className="w-4.5 h-4.5" />
                </div>
                <span className="text-xl font-bold text-white font-furniture tracking-wide group-hover:text-wood-300 transition-colors duration-300">
                  FurnitureShop
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-4 py-2 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 hover:scale-102
                  ${isActive(link.path) 
                    ? 'text-white font-bold' 
                    : 'text-gray-400 hover:text-white'
                  }
                `}
              >
                {isActive(link.path) && (
                  <span className="absolute inset-0 bg-white/5 rounded-full border border-white/10 pointer-events-none"></span>
                )}
                {isActive(link.path) && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-[3px] rounded-full bg-gradient-to-r from-wood-400 to-primary-400"></span>
                )}
                {link.name}
              </Link>
            ))}

            {isAdmin && (
              <Link
                to="/admin"
                className={`relative px-4 py-2 rounded-full text-sm font-semibold tracking-wide transition-all duration-300 hover:scale-102 flex items-center space-x-1.5
                  ${isActive('/admin') 
                    ? 'text-wood-300 font-bold' 
                    : 'text-wood-400 hover:text-wood-300'
                  }
                `}
              >
                {isActive('/admin') && (
                  <span className="absolute inset-0 bg-wood-500/10 rounded-full border border-wood-500/20 pointer-events-none"></span>
                )}
                <UserCheck className="w-4 h-4" />
                <span>Admin</span>
                <span className="w-1.5 h-1.5 rounded-full bg-wood-400 animate-pulse"></span>
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-400 hover:text-white p-2 rounded-full bg-white/5 border border-white/5 focus:outline-none transition-colors duration-300"
            >
              {isOpen ? <X size={20} className="text-white" /> : <Menu size={20} />}
            </button>
          </div>
          
          {/* Floating Dropdown Mobile Menu */}
          {isOpen && (
            <div className="absolute top-[calc(100%+14px)] left-0 w-full bg-gray-950/95 backdrop-blur-2xl border border-white/10 rounded-3xl p-5 shadow-2xl md:hidden space-y-2 z-50 animate-slide-down">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 rounded-2xl text-base font-semibold transition-all duration-300
                    ${isActive(link.path) 
                      ? 'text-white bg-white/10 border border-white/10 shadow-inner' 
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }
                  `}
                >
                  <div className="flex items-center justify-between">
                    <span>{link.name}</span>
                    {isActive(link.path) && <Sparkles className="w-4 h-4 text-wood-400" />}
                  </div>
                </Link>
              ))}

              {isAdmin && (
                <Link
                  to="/admin"
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 rounded-2xl text-base font-semibold transition-all duration-300 flex items-center justify-between
                    ${isActive('/admin') 
                      ? 'text-white bg-wood-500/20 border border-wood-500/30' 
                      : 'text-wood-400 hover:text-wood-300 hover:bg-white/5'
                    }
                  `}
                >
                  <div className="flex items-center space-x-2">
                    <UserCheck className="w-4.5 h-4.5" />
                    <span>Admin Dashboard</span>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-wood-450 animate-ping"></span>
                </Link>
              )}
            </div>
          )}
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
