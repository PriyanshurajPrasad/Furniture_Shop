import React, { useState, useEffect, useRef } from 'react';
import { Award, Users, Clock, Shield, Heart, ArrowRight, TrendingUp, Target, Zap, CheckCircle, Star, Truck, Sparkles, ChevronLeft, ChevronRight, Info } from 'lucide-react';
import { Link } from 'react-router-dom';

// Custom lightweight Intersection Observer Hook
const useIntersectionObserver = (options = {}) => {
  const [hasIntersected, setHasIntersected] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    // Fail-safe fallback timer (e.g. 1.2 seconds) to reveal content if viewport observers fail inside frames
    const fallbackTimer = setTimeout(() => {
      setHasIntersected(true);
    }, 1200);

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setHasIntersected(true);
        clearTimeout(fallbackTimer);
        if (options.triggerOnce) {
          observer.unobserve(entry.target);
        }
      } else if (!options.triggerOnce) {
        setHasIntersected(false);
      }
    }, options);

    const currentElement = elementRef.current;
    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      clearTimeout(fallbackTimer);
      if (currentElement && !options.triggerOnce) {
        observer.unobserve(currentElement);
      }
    };
  }, [options.triggerOnce, options.rootMargin, options.threshold]);

  return [elementRef, hasIntersected];
};

// ValueCard Component with Mouse-Tracking spotlight glow
const ValueCard = ({ feature, index, activeIndex, setActiveIndex, isMobile }) => {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCoords({ x, y });
  };

  const isActive = activeIndex === index;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => {
        if (!isMobile) setActiveIndex(index);
      }}
      onClick={() => {
        if (isMobile) {
          setActiveIndex(activeIndex === index ? null : index);
        }
      }}
      className={`relative p-[1.5px] rounded-3xl overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group cursor-pointer
        ${isMobile 
          ? 'w-full mb-4' 
          : isActive 
            ? 'flex-[2.5] bg-gradient-to-br from-wood-500/20 to-primary-600/20 shadow-[0_20px_50px_rgba(0,0,0,0.5)]' 
            : 'flex-[0.8] bg-white/5 border-white/10 hover:flex-[1.2]'
        }
      `}
      style={{
        '--mouse-x': `${coords.x}px`,
        '--mouse-y': `${coords.y}px`,
      }}
    >
      {/* Spotlight glowing border */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0"
        style={{
          background: `radial-gradient(180px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), rgba(212, 160, 88, 0.4), transparent 80%)`,
        }}
      />

      {/* Internal Content Container */}
      <div className={`relative rounded-[22px] p-6 md:p-8 h-full z-10 flex flex-col justify-between overflow-hidden transition-all duration-500 min-h-[350px]
        ${isActive 
          ? 'bg-gradient-to-b from-gray-900/95 via-gray-900/98 to-wood-950/95 backdrop-blur-2xl border border-wood-500/30' 
          : 'bg-gray-900/40 backdrop-blur-xl border border-white/5 hover:border-white/15'
        }
      `}>
        {/* Spotlight overlay behind text */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-0"
          style={{
            background: `radial-gradient(350px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), rgba(212, 160, 88, 0.08), transparent 80%)`,
          }}
        />

        {/* Card Header */}
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-wood-500/20 to-primary-500/20 rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className={`relative w-14 h-14 rounded-2xl flex items-center justify-center border transition-all duration-500
                ${isActive 
                  ? 'bg-gradient-to-br from-wood-500 to-primary-600 border-wood-400 text-white shadow-[0_0_20px_rgba(212,160,88,0.3)] scale-110' 
                  : 'bg-white/5 border-white/10 text-wood-400 group-hover:bg-white/10 group-hover:border-white/20 group-hover:scale-105'
                }
              `}>
                <div className="transition-transform duration-500 group-hover:scale-115 group-hover:rotate-6">
                  {feature.icon}
                </div>
              </div>
            </div>

            <div className={`text-sm font-mono transition-all duration-500 px-3 py-1 rounded-full border
              ${isActive
                ? 'text-wood-300 border-wood-500/30 bg-wood-500/10'
                : 'text-gray-500 border-white/5 bg-white/5'
              }
            `}>
              0{index + 1}
            </div>
          </div>

          <h3 className={`text-2xl font-bold font-furniture mb-3 transition-colors duration-500
            ${isActive ? 'text-white' : 'text-gray-300 group-hover:text-white'}
          `}>
            {feature.title}
          </h3>

          <p className={`text-sm leading-relaxed transition-colors duration-500
            ${isActive ? 'text-gray-300' : 'text-gray-400 group-hover:text-gray-300'}
            ${!isActive && !isMobile ? 'line-clamp-2 md:line-clamp-3' : ''}
          `}>
            {feature.description}
          </p>
        </div>

        {/* Expanded Info Section */}
        <div className={`relative z-10 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden
          ${isActive ? 'max-h-[220px] opacity-100 translate-y-0 mt-6' : 'max-h-0 opacity-0 translate-y-4 pointer-events-none'}
        `}>
          <div className="pt-4 border-t border-white/10 space-y-4">
            <div className="flex items-baseline space-x-3">
              <span className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-wood-400 to-primary-300">
                {feature.stat}
              </span>
              <span className="text-xs text-gray-400 uppercase tracking-widest font-semibold">
                {feature.statLabel}
              </span>
            </div>

            <ul className="space-y-2">
              {feature.highlights.map((highlight, idx) => (
                <li key={idx} className="flex items-center text-xs text-gray-300">
                  <span className="w-1.5 h-1.5 bg-wood-400 rounded-full mr-2.5 flex-shrink-0 animate-pulse" />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Hover Line Progress bar */}
        <div className="absolute bottom-0 left-0 w-full h-[3px] bg-white/5 overflow-hidden">
          <div className={`h-full bg-gradient-to-r from-wood-500 to-primary-500 transition-transform duration-700 origin-left
            ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-50'}
          `} />
        </div>
      </div>
    </div>
  );
};

const About = () => {
  // Intersection states for scroll reveals
  const [heroRef, heroVisible] = useIntersectionObserver({ threshold: 0.1, triggerOnce: true });
  const [storyRef, storyVisible] = useIntersectionObserver({ threshold: 0.1, triggerOnce: true });
  const [valuesRef, valuesVisible] = useIntersectionObserver({ threshold: 0.1, triggerOnce: true });
  const [customRef, customVisible] = useIntersectionObserver({ threshold: 0.1, triggerOnce: true });
  const [milestonesRef, milestonesVisible] = useIntersectionObserver({ threshold: 0.1, triggerOnce: true });
  const [teamRef, teamVisible] = useIntersectionObserver({ threshold: 0.1, triggerOnce: true });
  const [ctaRef, ctaVisible] = useIntersectionObserver({ threshold: 0.1, triggerOnce: true });

  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [activeMilestone, setActiveMilestone] = useState(0);
  const [hoveredHotspot, setHoveredHotspot] = useState(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const features = [
    {
      icon: <Award className="w-8 h-8 text-current" />,
      title: 'Premium Quality',
      description: 'We use only the finest materials and craftsmanship to create furniture that lasts for generations.',
      stat: '100%',
      statLabel: 'Italian Oak & Teak',
      highlights: ['Solid Wood Construction', 'Master Hand-Polishing', 'Premium Non-Toxic Varnishes']
    },
    {
      icon: <Users className="w-8 h-8 text-current" />,
      title: 'Expert Team',
      description: 'Our skilled craftsmen and designers bring decades of experience to every piece we create.',
      stat: '15+',
      statLabel: 'Master Artisans',
      highlights: ['Award-Winning Designers', 'Traditional Techniques', 'Ergonomic Experts']
    },
    {
      icon: <Clock className="w-8 h-8 text-current" />,
      title: 'Timely Delivery',
      description: 'We respect your time and ensure all orders are delivered on schedule with proper installation.',
      stat: '99.8%',
      statLabel: 'On-Time Dispatch',
      highlights: ['White-Glove Setup', 'Real-Time Tracking', 'Fully Insured Transport']
    },
    {
      icon: <Shield className="w-8 h-8 text-current" />,
      title: 'Warranty Protection',
      description: 'All our products come with comprehensive warranty coverage for your peace of mind.',
      stat: '10-Yr',
      statLabel: 'Full Coverage',
      highlights: ['Structural Warranty', 'Hassle-Free Claims', 'Lifetime Support Access']
    }
  ];

  const milestones = [
    { 
      year: '2010', 
      title: 'Humble Beginnings', 
      description: 'Started as a small, family-owned carpentry workshop in Mumbai with just 5 master artisans dedicated to solid wood joinery and custom bedroom frames.',
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&h=400&fit=crop',
      stat: '5 Artisans',
      detail: 'Focusing exclusively on handcrafted teak dining sets.'
    },
    { 
      year: '2015', 
      title: 'The Flagship Launch', 
      description: 'Opened our first experiential design gallery showroom in Bangalore, allowing clients to touch, feel, and customize our designs in real-time.',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop',
      stat: '1st Gallery',
      detail: 'Introduced virtual 3D room planning consultation.'
    },
    { 
      year: '2018', 
      title: 'Digital Bespoke Services', 
      description: 'Launched custom online configuration suites, allowing home owners to tailor wood stains, dimensions, and fabrics digitally.',
      image: 'https://images.unsplash.com/photo-1581428982868-e410dd047a90?w=600&h=400&fit=crop',
      stat: 'Bespoke Suite',
      detail: 'Coordinating with architectural firms nationwide.'
    },
    { 
      year: '2024', 
      title: 'Sustainable Excellence', 
      description: 'Celebrated serving over 10,000 happy families while pivoting to 100% sustainably-sourced certified wood and solar-powered kilns.',
      image: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=600&h=400&fit=crop',
      stat: '10,000+ Homes',
      detail: 'Awarded India\'s Green Design Crafts Certificate.'
    }
  ];

  const hotspots = [
    { id: 1, top: '22%', left: '42%', title: 'Mortise & Tenon', text: 'Classic interlocking wood joints crafted by hand for high structural resilience without metal fasteners.' },
    { id: 2, top: '46%', left: '76%', title: 'Hand-Polished Teak', text: 'Multiple layers of organic oil and beeswax to seal the natural wood fibers against moisture.' },
    { id: 3, top: '78%', left: '32%', title: 'Belgian Linen', text: 'Removable, washable premium upholstery linen rated at 50,000 Martindale rubs.' }
  ];

  const teamMembers = [
    {
      name: 'Rajesh Sharma',
      role: 'Master Craftsman',
      experience: '25+ Years',
      bio: 'Specializes in traditional joinery, timber selection, and restoration of heirloom antiques.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=faces',
      initials: 'RS'
    },
    {
      name: 'Ananya Roy',
      role: 'Chief Furniture Designer',
      experience: '12+ Years',
      bio: 'Alumna of NID. Blends Scandinavian ergonomics with organic curves and modern geometric styling.',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop&crop=faces',
      initials: 'AR'
    },
    {
      name: 'Vikram Mehta',
      role: 'Client Concierge Lead',
      experience: '8+ Years',
      bio: 'Supervises raw timber sourcing, bespoke design consultation, and white-glove inside setup.',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=faces',
      initials: 'VM'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 overflow-x-hidden selection:bg-wood-500 selection:text-white">
      {/* Scope scoping custom animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-12px) rotate(1deg); }
        }
        @keyframes float-reverse {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(12px) rotate(-1deg); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.15; transform: scale(1); }
          50% { opacity: 0.3; transform: scale(1.05); }
        }
        @keyframes ping-glow {
          0% { transform: scale(0.8); opacity: 0.5; box-shadow: 0 0 0 0 rgba(212, 160, 88, 0.7); }
          70% { transform: scale(1.2); opacity: 1; box-shadow: 0 0 0 10px rgba(212, 160, 88, 0); }
          100% { transform: scale(0.8); opacity: 0.5; box-shadow: 0 0 0 0 rgba(212, 160, 88, 0); }
        }
        .animate-float-card1 { animation: float 7s ease-in-out infinite; }
        .animate-float-card2 { animation: float-reverse 8s ease-in-out infinite; }
        .animate-float-card3 { animation: float 9s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 8s ease-in-out infinite; }
        .animate-ping-glow { animation: ping-glow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
      `}</style>

      {/* 1. Hero Section - Asymmetrical Split Layout with Masonry Showcase */}
      <section ref={heroRef} className="relative min-h-screen flex items-center bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 overflow-hidden pt-20">
        {/* Glow Spheres */}
        <div className="absolute top-20 left-10 w-80 h-80 bg-wood-600/10 rounded-full blur-[100px] animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-primary-600/10 rounded-full blur-[120px] animate-pulse-slow delay-1000"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className={`lg:col-span-6 space-y-8 transition-all duration-[1000ms] ease-out transform
              ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-12'}
            `}>
              <div className="inline-flex items-center space-x-2 bg-white/5 backdrop-blur-md border border-white/10 rounded-full px-5 py-2">
                <Sparkles className="w-4 h-4 text-wood-400 animate-spin" />
                <span className="text-white/80 font-semibold text-xs tracking-wider uppercase">✨ Crafting Luxury Furniture</span>
              </div>
              
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold font-furniture text-white leading-tight">
                Crafting
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-wood-300 via-wood-400 to-primary-300">
                  Excellence
                </span>
                For Modern Living
              </h1>
              
              <p className="text-lg text-gray-300 max-w-xl leading-relaxed">
                Since 2010, we have blended traditional Mortise-and-Tenon joint techniques with Scandinavian minimalism to craft timeless, sustainable wood pieces.
              </p>

              {/* Stats Panel */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 hover:border-wood-500/40 hover:bg-white/10 transition-all duration-300">
                  <div className="text-3xl font-extrabold text-white">14+</div>
                  <div className="text-gray-400 text-xs mt-1">Years Built</div>
                </div>
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 hover:border-wood-500/40 hover:bg-white/10 transition-all duration-300">
                  <div className="text-3xl font-extrabold text-white">10k+</div>
                  <div className="text-gray-400 text-xs mt-1">Happy Homes</div>
                </div>
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 hover:border-wood-500/40 hover:bg-white/10 transition-all duration-300">
                  <div className="text-3xl font-extrabold text-white">500+</div>
                  <div className="text-gray-400 text-xs mt-1">Unique Shapes</div>
                </div>
                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-4 hover:border-wood-500/40 hover:bg-white/10 transition-all duration-300">
                  <div className="text-3xl font-extrabold text-white">4.9★</div>
                  <div className="text-gray-400 text-xs mt-1">Avg Rating</div>
                </div>
              </div>

              {/* Action Link */}
              <div className="pt-4 flex items-center space-x-6">
                <Link
                  to="/products"
                  className="group inline-flex items-center bg-gradient-to-r from-wood-500 to-wood-650 text-white px-8 py-4 rounded-2xl font-bold text-base hover:shadow-[0_0_30px_rgba(212,160,88,0.3)] hover:scale-105 transition-all duration-300"
                >
                  Explore Collection
                  <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
                <Link to="/contact" className="text-gray-300 hover:text-white font-semibold text-base transition-colors duration-300 flex items-center group">
                  Book Consultation
                  <span className="block w-1.5 h-1.5 bg-wood-400 rounded-full ml-2 group-hover:scale-150 transition-transform duration-300" />
                </Link>
              </div>
            </div>

            {/* Right Masonry Layout */}
            <div className={`lg:col-span-6 relative h-[500px] sm:h-[600px] w-full transition-all duration-[1000ms] ease-out transform
              ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
            `}>
              {/* Back Glow grid */}
              <div className="absolute inset-0 bg-gradient-to-br from-wood-600/10 to-primary-600/10 rounded-[40px] filter blur-xl"></div>
              
              {/* Image 1 - Large Base */}
              <div className="absolute top-10 left-10 w-3/5 h-2/3 rounded-3xl overflow-hidden shadow-2xl animate-float-card1 z-10 border border-white/10">
                <img
                  src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=600&fit=crop"
                  alt="Living room"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                />
              </div>

              {/* Image 2 - Top Right Overlay */}
              <div className="absolute top-0 right-4 w-5/12 h-2/5 rounded-3xl overflow-hidden shadow-2xl animate-float-card2 z-20 border border-white/15">
                <img
                  src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop"
                  alt="Armchair"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                />
              </div>

              {/* Image 3 - Bottom Right Overlay */}
              <div className="absolute bottom-12 right-12 w-1/2 h-2/5 rounded-3xl overflow-hidden shadow-2xl animate-float-card3 z-20 border border-white/15">
                <img
                  src="https://images.unsplash.com/photo-1600121848594-d8644e57abab?w=400&h=300&fit=crop"
                  alt="Side table"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                />
              </div>

              {/* Floating Badge */}
              <div className="absolute bottom-4 left-6 bg-gray-900/90 backdrop-blur-md border border-white/10 rounded-2xl p-4 shadow-xl z-30 flex items-center space-x-3 transform hover:scale-105 transition-transform duration-300">
                <div className="bg-wood-500/10 p-2.5 rounded-xl border border-wood-500/30">
                  <CheckCircle className="w-5 h-5 text-wood-400" />
                </div>
                <div>
                  <div className="font-bold text-white text-sm">Certified Green</div>
                  <div className="text-gray-400 text-xs">100% Sustainably Sourced</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Interactive Chronology Timeline - "Our Journey" */}
      <section ref={milestonesRef} className="py-24 bg-gradient-to-b from-gray-950 to-gray-900 relative overflow-hidden">
        {/* Glow Orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-wood-600/5 rounded-full blur-[150px] animate-pulse-slow"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className={`text-center mb-16 transition-all duration-[800ms]
            ${milestonesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
          `}>
            <div className="inline-flex items-center bg-white/5 border border-white/10 rounded-full px-5 py-2 mb-4">
              <span className="text-wood-400 font-bold text-xs tracking-wider uppercase">OUR HISTORY</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white font-furniture mb-4">
              The Journey of Our Crafts
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Follow our evolution from a modest carpentry collective into a national design house.
            </p>
          </div>

          {/* Interactive Timeline Tabs */}
          <div className={`max-w-4xl mx-auto mb-12 transition-all duration-[1000ms] delay-200 transform
            ${milestonesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
          `}>
            <div className="relative p-1 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 flex items-center justify-between z-10">
              {milestones.map((milestone, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveMilestone(idx)}
                  className={`relative flex-1 py-4 text-center rounded-xl text-sm font-bold tracking-wider uppercase transition-all duration-500
                    ${activeMilestone === idx 
                      ? 'bg-gradient-to-r from-wood-500 to-wood-650 text-white shadow-lg shadow-wood-600/20 scale-105' 
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                    }
                  `}
                >
                  {milestone.year}
                </button>
              ))}
            </div>
          </div>

          {/* Selected Milestone Detail Card */}
          <div className={`max-w-5xl mx-auto transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] transform
            ${milestonesVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95'}
          `}>
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[32px] overflow-hidden p-6 sm:p-10 shadow-2xl relative">
              <div className="absolute inset-0 bg-gradient-to-br from-wood-600/5 via-transparent to-transparent pointer-events-none" />
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                
                {/* Milestone Text Details */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="inline-flex items-center space-x-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-wood-400 animate-ping"></span>
                    <span className="text-wood-400 font-mono font-bold tracking-widest text-sm uppercase">{milestones[activeMilestone].year} MILESTONE</span>
                  </div>

                  <h3 className="text-3xl font-furniture font-bold text-white">
                    {milestones[activeMilestone].title}
                  </h3>

                  <p className="text-gray-300 text-base leading-relaxed">
                    {milestones[activeMilestone].description}
                  </p>

                  <div className="grid grid-cols-2 gap-6 pt-4">
                    <div className="border-l-2 border-wood-500 pl-4">
                      <div className="text-2xl font-bold text-white">{milestones[activeMilestone].stat}</div>
                      <div className="text-gray-400 text-xs mt-1">Growth Benchmark</div>
                    </div>
                    <div className="border-l-2 border-primary-500 pl-4">
                      <div className="text-sm font-semibold text-gray-200">{milestones[activeMilestone].detail}</div>
                      <div className="text-gray-400 text-xs mt-1.5">Key Characteristic</div>
                    </div>
                  </div>
                </div>

                {/* Milestone Image */}
                <div className="lg:col-span-5 relative h-64 sm:h-80 w-full rounded-2xl overflow-hidden shadow-xl border border-white/10">
                  <img
                    src={milestones[activeMilestone].image}
                    alt={milestones[activeMilestone].title}
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950/40 via-transparent to-transparent"></div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Core Values Section */}
      <section ref={valuesRef} className="relative py-24 bg-gradient-to-b from-gray-900 via-wood-950 to-gray-900 overflow-hidden">
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-25">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M40 40c0 11.046-8.954 20-20 20s-20-8.954-20-20 8.954-20 20-20 20 8.954 20 20zm0-3c9.941 0 18-8.059 18-18s-8.059-18-18-18-18 8.059-18 18 8.059 18 18 18z'/%3E%3C/g%3E%3C/svg%3E")`,
            animation: 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite'
          }}></div>
        </div>

        {/* Floating Glow Orbs */}
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-wood-600/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-primary-600/10 rounded-full blur-[120px] animate-pulse delay-1000"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className={`text-center mb-20 transition-all duration-[1000ms] transform
            ${valuesVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95'}
          `}>
            <div className="inline-flex items-center bg-white/5 backdrop-blur-md border border-white/10 rounded-full px-6 py-2.5 mb-6">
              <span className="text-wood-400 font-bold text-xs tracking-wider uppercase">OUR CORE VALUES</span>
            </div>
            
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 font-furniture leading-tight">
              The Principles
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-wood-300 via-wood-400 to-primary-300">
                That Guide Us
              </span>
            </h2>
            
            <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
              The core values that drive our commitment to excellence, quality, and craftsmanship.
            </p>
          </div>

          {/* Interactive Values Accordion Grid */}
          <div className={`flex flex-col md:flex-row gap-5 w-full transition-all duration-[1200ms] transform
            ${valuesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}
          `}>
            {features.map((feature, index) => (
              <ValueCard
                key={index}
                feature={feature}
                index={index}
                activeIndex={activeIndex}
                setActiveIndex={setActiveIndex}
                isMobile={isMobile}
              />
            ))}
          </div>

          {/* Bottom Command Bar */}
          <div className={`text-center mt-20 transition-all duration-[1000ms] transform
            ${valuesVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
          `}>
            <div className="inline-flex items-center bg-gray-900/60 backdrop-blur-2xl border border-white/10 rounded-3xl p-1 shadow-[0_15px_30px_rgba(0,0,0,0.5)]">
              <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-8 px-6 py-4 md:py-3">
                
                <div className="flex items-center group/item cursor-pointer">
                  <div className="w-8 h-8 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mr-3 group-hover/item:scale-110 transition-transform duration-300">
                    <CheckCircle className="w-4 h-4 text-green-400" />
                  </div>
                  <span className="text-gray-300 font-medium text-sm group-hover/item:text-white transition-colors duration-300">100% Commitment</span>
                </div>
                
                <div className="hidden md:block w-px h-6 bg-white/10"></div>
                
                <div className="flex items-center group/item cursor-pointer">
                  <div className="w-8 h-8 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center mr-3 group-hover/item:scale-110 transition-transform duration-300">
                    <Heart className="w-4 h-4 text-red-400" />
                  </div>
                  <span className="text-gray-300 font-medium text-sm group-hover/item:text-white transition-colors duration-300">Passion Driven</span>
                </div>
                
                <div className="hidden md:block w-px h-6 bg-white/10"></div>
                
                <div className="flex items-center group/item cursor-pointer">
                  <div className="w-8 h-8 rounded-full bg-yellow-500/10 border border-yellow-500/30 flex items-center justify-center mr-3 group-hover/item:scale-110 transition-transform duration-300">
                    <Award className="w-4 h-4 text-yellow-400" />
                  </div>
                  <span className="text-gray-300 font-medium text-sm group-hover/item:text-white transition-colors duration-300">Excellence Focused</span>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Interactive Custom solutions with Image Hotspots */}
      <section ref={customRef} className="py-24 bg-gradient-to-b from-gray-900 to-gray-950 relative overflow-hidden">
        {/* Glow */}
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-primary-600/5 rounded-full blur-[100px] animate-pulse-slow"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Left Image with Interactive Hotspots */}
            <div className={`lg:col-span-6 relative w-full h-[500px] rounded-3xl overflow-hidden shadow-2xl border border-white/10 transition-all duration-[1000ms] transform
              ${customVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-x-12'}
            `}>
              <img
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&h=800&fit=crop"
                alt="Bespoke furniture detailing"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/40 via-transparent to-transparent"></div>

              {/* Hotspot Dots */}
              {hotspots.map((spot) => (
                <div
                  key={spot.id}
                  className="absolute"
                  style={{ top: spot.top, left: spot.left }}
                  onMouseEnter={() => setHoveredHotspot(spot.id)}
                  onMouseLeave={() => setHoveredHotspot(null)}
                >
                  {/* Pulsating Indicator */}
                  <button className="relative w-7 h-7 flex items-center justify-center focus:outline-none">
                    <span className="absolute inset-0 rounded-full bg-wood-500 animate-ping-glow"></span>
                    <span className="relative w-3.5 h-3.5 rounded-full bg-white border-2 border-wood-600 shadow-md"></span>
                  </button>

                  {/* Hotspot Floating Tooltip */}
                  <div className={`absolute bottom-8 left-1/2 transform -translate-x-1/2 w-64 bg-gray-900/95 backdrop-blur-2xl border border-wood-500/30 p-4 rounded-2xl shadow-2xl transition-all duration-300 z-50 pointer-events-none
                    ${hoveredHotspot === spot.id 
                      ? 'opacity-100 translate-y-0 scale-100' 
                      : 'opacity-0 translate-y-2 scale-95'
                    }
                  `}>
                    <div className="font-bold text-white text-sm mb-1.5 flex items-center">
                      <Info className="w-4 h-4 text-wood-400 mr-2 flex-shrink-0" />
                      {spot.title}
                    </div>
                    <p className="text-gray-300 text-xs leading-relaxed">{spot.text}</p>
                    <div className="absolute bottom-[-6px] left-1/2 transform -translate-x-1/2 w-3 h-3 bg-gray-900 border-r border-b border-wood-500/30 rotate-45"></div>
                  </div>
                </div>
              ))}

              <div className="absolute bottom-6 right-6 bg-gray-900/90 backdrop-blur-sm px-4 py-2 rounded-full border border-white/10 text-xs font-semibold text-gray-300">
                💡 Hover over indicators to explore detailing
              </div>
            </div>

            {/* Right Details */}
            <div className={`lg:col-span-6 space-y-8 transition-all duration-[1000ms] transform
              ${customVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
            `}>
              <div>
                <div className="inline-flex items-center bg-white/5 border border-white/10 rounded-full px-5 py-2 mb-4">
                  <span className="text-wood-400 font-bold text-xs tracking-wider uppercase">CUSTOM CREATIONS</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold font-furniture text-white leading-tight">
                  Your Vision,
                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-wood-300 to-primary-300">
                    Our Handcraft
                  </span>
                </h2>
                <p className="text-lg text-gray-400 mt-4 leading-relaxed">
                  Every living space is unique. Our bespoke customization services ensure your individual ideas are integrated mathematically and structurally.
                </p>
              </div>

              {/* Glowing List Cards */}
              <div className="space-y-4">
                <div className="bg-white/5 backdrop-blur-md border border-white/5 hover:border-wood-500/20 hover:bg-white/10 p-5 rounded-2xl transition-all duration-300 flex items-start space-x-4">
                  <div className="bg-wood-500/10 p-2.5 rounded-xl border border-wood-500/30 text-wood-400">
                    <Target className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base mb-1">Unique Layout Fitting</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">Tailored dimensions designed to align flawlessly with architectural alcoves or odd corners.</p>
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-md border border-white/5 hover:border-wood-500/20 hover:bg-white/10 p-5 rounded-2xl transition-all duration-300 flex items-start space-x-4">
                  <div className="bg-wood-500/10 p-2.5 rounded-xl border border-wood-500/30 text-wood-400">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base mb-1">Select Timber & Polish</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">Choose from premium Indian teak, rosewood, oak or walnut with customizable matte or gloss oil finish.</p>
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-md border border-white/5 hover:border-wood-500/20 hover:bg-white/10 p-5 rounded-2xl transition-all duration-300 flex items-start space-x-4">
                  <div className="bg-wood-500/10 p-2.5 rounded-xl border border-wood-500/30 text-wood-400">
                    <Shield className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base mb-1">Rigorous Load Testing</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">We digitally test structural weight capacities prior to handcrafting to guarantee safety.</p>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-2">
                <Link
                  to="/contact"
                  className="group inline-flex items-center bg-white text-gray-900 hover:bg-wood-50 hover:shadow-2xl px-8 py-4 rounded-2xl font-bold text-base transition-all duration-300 transform hover:-translate-y-1"
                >
                  Discuss Your Custom Project
                  <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300 text-gray-900" />
                </Link>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 5. Team Section - Modern Glassmorphic Cards */}
      <section ref={teamRef} className="py-24 bg-gradient-to-b from-gray-950 to-gray-900 relative overflow-hidden">
        {/* Glow */}
        <div className="absolute top-20 right-10 w-96 h-96 bg-wood-650/5 rounded-full blur-[130px] animate-pulse-slow"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className={`text-center mb-20 transition-all duration-[800ms]
            ${teamVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
          `}>
            <div className="inline-flex items-center bg-white/5 border border-white/10 rounded-full px-5 py-2 mb-4">
              <span className="text-wood-400 font-bold text-xs tracking-wider uppercase">OUR CRAFTSMEN</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white font-furniture mb-4">
              The Minds Behind the Masterpieces
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Meet our team of award-winning designers and master carpenters dedicating their life to wood crafts.
            </p>
          </div>

          {/* Profiles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, idx) => (
              <div
                key={idx}
                className={`group relative p-[1px] rounded-3xl overflow-hidden transition-all duration-[800ms] transform hover:-translate-y-2.5
                  ${teamVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'}
                `}
                style={{ transitionDelay: `${idx * 150}ms` }}
              >
                {/* Hover border shine */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-b from-wood-400/40 via-white/5 to-primary-500/40 transition-opacity duration-500 pointer-events-none" />

                {/* Profile Box */}
                <div className="relative bg-gray-900/60 backdrop-blur-2xl rounded-[23px] border border-white/5 p-8 flex flex-col items-center text-center h-full">
                  
                  {/* Photo with glowing borders */}
                  <div className="relative mb-6">
                    <div className="absolute inset-0 bg-gradient-to-r from-wood-500 to-primary-500 rounded-full blur-md opacity-0 group-hover:opacity-60 transition-all duration-500 group-hover:scale-110" />
                    
                    <div className="relative w-28 h-28 rounded-full border-2 border-white/10 overflow-hidden group-hover:border-wood-400 transition-colors duration-500">
                      <img
                        src={member.avatar}
                        alt={member.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    </div>
                  </div>

                  {/* Experience Badge */}
                  <div className="bg-wood-500/10 border border-wood-500/30 text-wood-300 text-[10px] font-mono tracking-widest font-bold uppercase px-3 py-1 rounded-full mb-4">
                    {member.experience} EXP
                  </div>

                  {/* Name */}
                  <h3 className="text-xl font-bold text-white font-furniture group-hover:text-wood-300 transition-colors duration-300">
                    {member.name}
                  </h3>

                  {/* Role */}
                  <div className="text-gray-400 text-sm font-semibold mt-1 mb-4">
                    {member.role}
                  </div>

                  {/* Bio */}
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. Immersive Footer CTA Block */}
      <section ref={ctaRef} className="relative py-24 bg-gradient-to-b from-gray-900 to-gray-950 overflow-hidden">
        {/* Glow Spheres */}
        <div className="absolute -top-20 left-1/4 w-80 h-80 bg-wood-500/10 rounded-full blur-[100px] animate-pulse-slow"></div>
        <div className="absolute -bottom-20 right-1/4 w-80 h-80 bg-primary-650/10 rounded-full blur-[100px] animate-pulse-slow delay-1000"></div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`relative rounded-[40px] overflow-hidden p-8 sm:p-16 border border-white/10 transition-all duration-[1000ms] transform
            ${ctaVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}
          `}>
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-wood-950 via-gray-900 to-wood-950 opacity-90 z-0"></div>
            
            {/* Immersive glow background */}
            <div className="absolute inset-0 bg-gradient-to-r from-wood-600/15 via-transparent to-primary-650/15 filter blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

            <div className="relative z-10 text-center space-y-8 max-w-3xl mx-auto">
              <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-5 py-2">
                <span className="text-white font-semibold text-xs tracking-wider uppercase">GET STARTED</span>
              </div>

              <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold font-furniture text-white leading-tight">
                Ready to
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-wood-300 via-wood-400 to-primary-300">
                  Transform Your Living Space?
                </span>
              </h2>

              <p className="text-lg text-gray-300 leading-relaxed">
                Connect with our design advisors today. We assist you with custom sketches, timber sizing, and layout planning to craft unique masterpieces.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
                <Link
                  to="/products"
                  className="group relative bg-white text-gray-900 hover:bg-wood-50 px-10 py-4 rounded-2xl font-bold text-base hover:shadow-[0_10px_30px_rgba(255,255,255,0.1)] transform hover:-translate-y-1 transition-all duration-300"
                >
                  Browse Collection
                </Link>
                
                <Link
                  to="/contact"
                  className="group relative bg-gradient-to-r from-wood-500 to-wood-650 text-white px-10 py-4 rounded-2xl font-bold text-base hover:shadow-[0_10px_30px_rgba(212,160,88,0.2)] transform hover:-translate-y-1 transition-all duration-300"
                >
                  Contact Design Lead
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center justify-center gap-8 pt-8 text-gray-400 border-t border-white/10">
                <div className="flex items-center">
                  <Shield className="w-5 h-5 mr-2.5 text-wood-400" />
                  <span className="text-sm font-medium">Free Consultations</span>
                </div>
                <div className="flex items-center">
                  <Truck className="w-5 h-5 mr-2.5 text-wood-400" />
                  <span className="text-sm font-medium">White-Glove Inside Setup</span>
                </div>
                <div className="flex items-center">
                  <Award className="w-5 h-5 mr-2.5 text-wood-400" />
                  <span className="text-sm font-medium">10-Yr Structural Warranty</span>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Dynamic Scroll to Top Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex flex-col items-center text-white/50 hover:text-white transition-colors duration-300"
          >
            <span className="text-xs tracking-widest uppercase mb-2">Back to Top</span>
            <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center cursor-pointer">
              <div className="w-1 h-3 bg-wood-400 rounded-full mt-2 animate-bounce"></div>
            </div>
          </button>
        </div>
      </section>

    </div>
  );
};

export default About;
