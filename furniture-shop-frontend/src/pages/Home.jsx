import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Star, Phone, Mail, Truck, Shield, Award, ArrowRight, CheckCircle, Clock, Users, Heart, TrendingUp, MessageCircle, Package, Sparkles, MessageSquare } from 'lucide-react';
import ProductCard from '../components/ProductCard.jsx';
import Loader from '../components/Loader.jsx';
import api from '../api/axios.js';
import toast from 'react-hot-toast';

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

// Spotlight TestimonialCard Component
const TestimonialCard = ({ testimonial, index }) => {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCoords({ x, y });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className="relative p-[1.5px] rounded-3xl overflow-hidden bg-white/5 border-white/10 hover:border-wood-500/20 transition-all duration-500 group cursor-default"
      style={{
        '--mouse-x': `${coords.x}px`,
        '--mouse-y': `${coords.y}px`
      }}
    >
      {/* Spotlight border */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0"
        style={{
          background: `radial-gradient(150px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), rgba(212, 160, 88, 0.35), transparent 80%)`
        }}
      />
      {/* Inner container */}
      <div className="relative rounded-[22px] bg-gray-900/40 backdrop-blur-xl border border-white/5 p-8 h-full z-10 flex flex-col justify-between overflow-hidden">
        {/* Spotlight backglow */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-0"
          style={{
            background: `radial-gradient(300px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), rgba(212, 160, 88, 0.05), transparent 80%)`
          }}
        />
        <div className="relative z-10">
          <div className="flex items-center justify-center mb-6">
            <div className="flex space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className={`w-5 h-5 ${i < testimonial.rating ? 'text-yellow-450 fill-yellow-400' : 'text-gray-600'}`} 
                />
              ))}
            </div>
          </div>
          
          <div className="relative mb-6">
            <span className="absolute top-[-24px] left-0 text-7xl text-wood-500/10 font-serif leading-none select-none">“</span>
            <p className="text-gray-300 italic text-sm leading-relaxed pl-6 relative z-10">
              {testimonial.comment}
            </p>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-4 mt-6">
          <div>
            <p className="font-bold text-white text-base group-hover:text-wood-300 transition-colors duration-300">{testimonial.name}</p>
            <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider mt-0.5">{testimonial.location}</p>
          </div>
          <div className="text-wood-500/20 group-hover:text-wood-500/45 transition-colors duration-500">
            <MessageSquare className="w-8 h-8" />
          </div>
        </div>
      </div>
    </div>
  );
};

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mount animation for Hero to prevent iframe render blocks
  const [heroVisible, setHeroVisible] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => setHeroVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Intersection hooks for scroll animations
  const [featuresRef, featuresVisible] = useIntersectionObserver({ threshold: 0.1, triggerOnce: true });
  const [aboutRef, aboutVisible] = useIntersectionObserver({ threshold: 0.1, triggerOnce: true });
  const [categoryRef, categoryVisible] = useIntersectionObserver({ threshold: 0.1, triggerOnce: true });
  const [featuredRef, featuredVisible] = useIntersectionObserver({ threshold: 0.1, triggerOnce: true });
  const [testimonialsRef, testimonialsVisible] = useIntersectionObserver({ threshold: 0.1, triggerOnce: true });
  const [ctaRef, ctaVisible] = useIntersectionObserver({ threshold: 0.1, triggerOnce: true });

  useEffect(() => {
    fetchFeaturedProducts();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      const response = await api.get('/products/featured/list');
      if (response.data.success) {
        setFeaturedProducts(response.data.data.products);
      }
    } catch (error) {
      console.error('Failed to load featured products:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    { name: 'Sofa', icon: '🛋️', count: 12 },
    { name: 'Bed', icon: '🛏️', count: 8 },
    { name: 'Dining Table', icon: '🍽️', count: 6 },
    { name: 'Wardrobe', icon: '🚪', count: 10 },
    { name: 'Office Chair', icon: '🪑', count: 15 },
    { name: 'Center Table', icon: '🪜', count: 7 },
    { name: 'Custom Furniture', icon: '🔨', count: 4 }
  ];

  const features = [
    {
      icon: <Truck className="w-8 h-8 text-current" />,
      title: 'Free Delivery',
      description: 'Free logistics dispatch on all custom orders above ₹10,000.'
    },
    {
      icon: <Shield className="w-8 h-8 text-current" />,
      title: 'Warranty Protection',
      description: 'Up to 5 years comprehensive structural wood warranty protection.'
    },
    {
      icon: <Award className="w-8 h-8 text-current" />,
      title: 'Premium Quality',
      description: '100% genuine certified teak, rosewood, and walnut logs.'
    }
  ];

  const testimonials = [
    {
      name: 'Rahul Sharma',
      rating: 5,
      comment: 'Excellent quality furniture and great customer service. The solid teak sofa set I bought exceeded my structural expectations!',
      location: 'Mumbai'
    },
    {
      name: 'Priya Patel',
      rating: 5,
      comment: 'Beautiful designs and reasonable pricing structures. The custom dining table set is now the main centerpiece of my home.',
      location: 'Delhi'
    },
    {
      name: 'Amit Kumar',
      rating: 5,
      comment: 'Premium materials used and timely white-glove setup. The custom configuration wardrobe fits perfectly in our master bedroom.',
      location: 'Bangalore'
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <Loader size="large" />
      </div>
    );
  }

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
        .animate-float-hero1 { animation: float 8s ease-in-out infinite; }
        .animate-float-hero2 { animation: float-reverse 7s ease-in-out infinite; }
        .animate-float-hero3 { animation: float 9s ease-in-out infinite; }
        .animate-pulse-slow { animation: pulse-slow 8s ease-in-out infinite; }
      `}</style>

      {/* 1. Hero Section - Asymmetrical Split Layout */}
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
                <span className="text-white/80 font-semibold text-xs tracking-wider uppercase">✨ Crafting Luxury Furniture Since 2010</span>
              </div>
              
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold font-furniture text-white leading-tight">
                Transform Your
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-wood-300 via-wood-400 to-primary-300">
                  Living Space
                </span>
                With Artistry
              </h1>
              
              <p className="text-lg text-gray-300 max-w-xl leading-relaxed">
                Discover our exquisite collection of handcrafted furniture that blends timeless elegance with modern comfort structures.
              </p>

              {/* Stats Panel */}
              <div className="grid grid-cols-3 gap-6 pt-4 border-t border-white/5">
                <div>
                  <div className="text-3xl font-extrabold text-white">10k+</div>
                  <div className="text-gray-400 text-xs mt-1">Happy Homes</div>
                </div>
                <div>
                  <div className="text-3xl font-extrabold text-white">500+</div>
                  <div className="text-gray-400 text-xs mt-1">Unique Styles</div>
                </div>
                <div>
                  <div className="text-3xl font-extrabold text-white">4.9★</div>
                  <div className="text-gray-400 text-xs mt-1">Average Review</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  to="/products"
                  className="group relative bg-gradient-to-r from-wood-500 to-wood-650 text-white px-8 py-4 rounded-2xl font-bold text-base hover:shadow-[0_0_30px_rgba(212,160,88,0.3)] hover:scale-105 transition-all duration-300 flex items-center justify-center"
                >
                  Shop Now
                  <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </Link>
                
                <Link
                  to="/contact"
                  className="group bg-white/5 backdrop-blur-sm border border-white/10 text-white px-8 py-4 rounded-2xl font-bold text-base hover:bg-white/10 hover:border-white/20 hover:shadow-xl transform hover:scale-105 transition-all duration-300 flex items-center justify-center"
                >
                  Get Free Quote
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 text-gray-400">
                <div className="flex items-center">
                  <Shield className="w-5 h-5 mr-2 text-wood-400 animate-pulse" />
                  <span className="text-sm">5 Year Structural Warranty</span>
                </div>
                <div className="flex items-center">
                  <Truck className="w-5 h-5 mr-2 text-wood-400 animate-pulse" />
                  <span className="text-sm">Free Delivery & Setup</span>
                </div>
                <div className="flex items-center">
                  <Award className="w-5 h-5 mr-2 text-wood-400 animate-pulse" />
                  <span className="text-sm">100% Genuine Timber</span>
                </div>
              </div>
            </div>

            {/* Right Masonry Layout */}
            <div className={`lg:col-span-6 relative h-[500px] sm:h-[600px] w-full transition-all duration-[1000ms] ease-out transform lg:mt-0 mt-12
              ${heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
            `}>
              <div className="absolute inset-0 bg-gradient-to-br from-wood-600/10 to-primary-600/10 rounded-[40px] filter blur-xl"></div>
              
              {/* Image 1 - Large Base */}
              <div className="absolute top-10 left-10 w-3/5 h-2/3 rounded-3xl overflow-hidden shadow-2xl animate-float-hero1 z-10 border border-white/10">
                <img
                  src="https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&h=600&fit=crop"
                  alt="Sofa Layout"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                />
              </div>

              {/* Image 2 - Top Right Overlay */}
              <div className="absolute top-0 right-4 w-5/12 h-2/5 rounded-3xl overflow-hidden shadow-2xl animate-float-hero2 z-20 border border-white/15">
                <img
                  src="https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=400&fit=crop"
                  alt="Chair Detailing"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                />
              </div>

              {/* Image 3 - Bottom Right Overlay */}
              <div className="absolute bottom-12 right-12 w-1/2 h-2/5 rounded-3xl overflow-hidden shadow-2xl animate-float-hero3 z-20 border border-white/15">
                <img
                  src="https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=400&h=300&fit=crop"
                  alt="Coffee Table Design"
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                />
              </div>

              {/* Floating Badges */}
              <div className="absolute top-1/3 right-0 bg-gray-900/90 backdrop-blur-md rounded-2xl p-4 shadow-xl z-30 flex items-center space-x-3 border border-white/10 transform hover:scale-105 transition-transform duration-300">
                <div className="bg-green-500/10 p-2.5 rounded-xl border border-green-500/30">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <div className="font-bold text-white text-sm">Ready to Ship</div>
                  <div className="text-gray-400 text-xs">Immediate Dispatch</div>
                </div>
              </div>

              <div className="absolute bottom-4 left-6 bg-gray-900/90 backdrop-blur-md rounded-2xl p-4 shadow-xl z-30 flex items-center space-x-3 border border-white/10 transform hover:scale-105 transition-transform duration-300">
                <div className="bg-blue-500/10 p-2.5 rounded-xl border border-blue-500/30">
                  <Clock className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <div className="font-bold text-white text-sm">Fast Delivery</div>
                  <div className="text-gray-400 text-xs">5-7 Working Days</div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. Features Docks Bar */}
      <section ref={featuresRef} className="py-16 bg-gray-900 border-y border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feat, index) => (
              <div
                key={index}
                className={`flex flex-col items-center text-center p-6 rounded-3xl border border-white/5 hover:border-wood-500/30 hover:bg-white/5 transition-all duration-500 transform hover:-translate-y-1.5
                  ${featuresVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
                `}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {/* Icon Wrapper */}
                <div className="bg-wood-500/10 border border-wood-500/30 text-wood-400 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-inner transition-all duration-500 hover:scale-110 hover:rotate-3">
                  {feat.icon}
                </div>
                
                {/* Text content */}
                <h3 className="text-xl font-bold text-white mb-2">{feat.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed max-w-xs">{feat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. About & Narrative Split Block */}
      <section ref={aboutRef} className="py-24 bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-wood-600/5 rounded-full blur-[100px] animate-pulse-slow"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <div className={`text-center mb-20 transition-all duration-[800ms]
            ${aboutVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
          `}>
            <div className="inline-flex items-center bg-white/5 border border-white/10 rounded-full px-5 py-2 mb-4">
              <span className="text-wood-400 font-bold text-xs tracking-wider uppercase">CRAFTING DETAILS</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white font-furniture mb-4">
              Our Dedication to Craftsmanship
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              We construct custom structural wood frameworks designed to deliver comfort for a lifetime.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            
            {/* Left Story Card */}
            <div className={`lg:col-span-6 flex flex-col justify-between transition-all duration-[1000ms] transform
              ${aboutVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-12'}
            `}>
              <div className="bg-white/5 border border-white/10 rounded-[32px] overflow-hidden p-8 sm:p-10 shadow-2xl relative flex-1 flex flex-col justify-between">
                <div className="absolute top-0 right-0 w-32 h-32 bg-wood-650/5 rounded-full blur-2xl"></div>

                <div className="space-y-6">
                  <div className="inline-flex items-center bg-wood-500/10 border border-wood-500/30 text-wood-300 text-xs font-mono font-bold tracking-widest uppercase px-4 py-1.5 rounded-full">
                    ✨ ESTABLISHED 2010
                  </div>

                  <h3 className="text-3xl font-furniture font-bold text-white">Our Story & Ethos</h3>

                  <div className="space-y-6">
                    <div className="flex items-start space-x-4">
                      <div className="bg-wood-500/10 border border-wood-500/30 text-wood-400 p-2.5 rounded-xl mt-0.5">
                        <Heart className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-white font-bold text-base mb-1">Passionate Artistry</h4>
                        <p className="text-gray-400 text-sm leading-relaxed">Each frame begins as hand-sketched diagrams mapped directly to premium logs.</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="bg-wood-500/10 border border-wood-500/30 text-wood-400 p-2.5 rounded-xl mt-0.5">
                        <TrendingUp className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-white font-bold text-base mb-1">Sustained Growth</h4>
                        <p className="text-gray-400 text-sm leading-relaxed">Expanded from a micro carpentry shop in Mumbai to serving families nationwide.</p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-4">
                      <div className="bg-wood-500/10 border border-wood-500/30 text-wood-400 p-2.5 rounded-xl mt-0.5">
                        <Award className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-white font-bold text-base mb-1">Awarded Excellence</h4>
                        <p className="text-gray-400 text-sm leading-relaxed">Voted premium eco-crafts furniture house for four consecutive years.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-8 mt-8 border-t border-white/5">
                  <Link
                    to="/products"
                    className="group inline-flex items-center bg-gradient-to-r from-wood-500 to-wood-650 text-white px-8 py-4 rounded-2xl font-bold text-base hover:shadow-[0_0_30px_rgba(212,160,88,0.2)] hover:scale-103 transition-all duration-300"
                  >
                    Explore Complete Collection
                    <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Right Values and Action Cards */}
            <div className={`lg:col-span-6 space-y-6 flex flex-col justify-between transition-all duration-[1000ms] transform
              ${aboutVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
            `}>
              {/* Core Values Badge Card */}
              <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 shadow-2xl space-y-6 flex-1 flex flex-col justify-center">
                <h3 className="text-2xl font-bold text-white font-furniture border-b border-white/5 pb-4">Brand Benchmarks</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex items-start space-x-3.5 group/value cursor-pointer">
                    <div className="bg-white/5 border border-white/10 p-2.5 rounded-xl text-wood-450 group-hover/value:bg-wood-500/10 group-hover/value:text-white transition-all duration-300">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white group-hover/value:text-wood-300 transition-colors duration-300">Premium Quality</h4>
                      <p className="text-gray-400 text-xs leading-relaxed mt-0.5">Finest certified teak and rosewood logs.</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3.5 group/value cursor-pointer">
                    <div className="bg-white/5 border border-white/10 p-2.5 rounded-xl text-wood-450 group-hover/value:bg-wood-500/10 group-hover/value:text-white transition-all duration-300">
                      <Users className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white group-hover/value:text-wood-300 transition-colors duration-300">Expert Collective</h4>
                      <p className="text-gray-400 text-xs leading-relaxed mt-0.5">Master artisans with generations of experience.</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3.5 group/value cursor-pointer">
                    <div className="bg-white/5 border border-white/10 p-2.5 rounded-xl text-wood-450 group-hover/value:bg-wood-500/10 group-hover/value:text-white transition-all duration-300">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white group-hover/value:text-wood-300 transition-colors duration-300">Timely Dispatch</h4>
                      <p className="text-gray-400 text-xs leading-relaxed mt-0.5">We track and honor logistics commitments.</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3.5 group/value cursor-pointer">
                    <div className="bg-white/5 border border-white/10 p-2.5 rounded-xl text-wood-450 group-hover/value:bg-wood-500/10 group-hover/value:text-white transition-all duration-300">
                      <Shield className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white group-hover/value:text-wood-300 transition-colors duration-300">Warranty Assured</h4>
                      <p className="text-gray-400 text-xs leading-relaxed mt-0.5">Direct direct claims for structural joints.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Redesigned CTA Card */}
              <div className="bg-gradient-to-br from-wood-950 via-gray-900 to-wood-950 border border-white/10 rounded-[32px] p-8 shadow-2xl relative overflow-hidden flex-shrink-0">
                <div className="absolute inset-0 bg-gradient-to-r from-wood-600/15 via-transparent to-primary-650/15 opacity-50 filter blur-xl"></div>
                <div className="relative z-10 space-y-4">
                  <h3 className="text-2xl font-bold text-white font-furniture">Transmute Your Home Concept</h3>
                  <p className="text-sm text-gray-300 leading-relaxed max-w-md">Let our architectural designers support your room layouts with detailed 3D design files.</p>
                  
                  <div className="flex flex-col sm:flex-row gap-4 pt-2">
                    <Link
                      to="/products"
                      className="bg-white text-gray-900 hover:bg-wood-50 px-6 py-3.5 rounded-xl font-bold text-sm text-center transition-all duration-300 transform hover:-translate-y-0.5"
                    >
                      Browse Products
                    </Link>
                    <Link
                      to="/about"
                      className="border border-white/20 text-white hover:bg-white/10 px-6 py-3.5 rounded-xl font-bold text-sm text-center transition-all duration-300 transform hover:-translate-y-0.5"
                    >
                      Explore Ethics
                    </Link>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Bottom Stats Metrics */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 pt-10 border-t border-white/5 text-center">
            <div>
              <div className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-wood-400 to-primary-300">10,000+</div>
              <div className="text-gray-400 text-sm mt-2">Delighted Families</div>
            </div>
            <div>
              <div className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-wood-400 to-primary-300">500+</div>
              <div className="text-gray-400 text-sm mt-2">Exclusive Patterns</div>
            </div>
            <div>
              <div className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-wood-400 to-primary-300">15+</div>
              <div className="text-gray-400 text-sm mt-2">Metropolitans Served</div>
            </div>
            <div>
              <div className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-wood-400 to-primary-300">4.9★</div>
              <div className="text-gray-400 text-sm mt-2">Certified Rating</div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. Shop by Category Section - Glowing Glass Cards */}
      <section ref={categoryRef} className="py-24 bg-gradient-to-b from-gray-950 to-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M40 40c0 11.046-8.954 20-20 20s-20-8.954-20-20 8.954-20 20-20 20 8.954 20 20zm0-3c9.941 0 18-8.059 18-18s-8.059-18-18-18-18 8.059-18 18 8.059 18 18 18z'/%3E%3C/g%3E%3C/svg%3E")`,
          }}></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className={`text-center mb-16 transition-all duration-[800ms]
            ${categoryVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
          `}>
            <div className="inline-flex items-center bg-white/5 border border-white/10 rounded-full px-5 py-2 mb-4">
              <span className="text-wood-400 font-bold text-xs tracking-wider uppercase">CATEGORIES</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white font-furniture mb-4">
              Shop by Category
            </h2>
            <p className="text-lg text-gray-400 max-w-xl mx-auto">
              Locate specific styles from our structured and curated shapes index.
            </p>
          </div>

          {/* Categories Grid */}
          <div className={`grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-5 transition-all duration-[1000ms] delay-200 transform
            ${categoryVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95'}
          `}>
            {categories.map((cat, index) => (
              <Link
                key={cat.name}
                to={`/products?category=${encodeURIComponent(cat.name)}`}
                className="group relative bg-white/5 border border-white/5 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:border-wood-500/35 hover:bg-white/10 transition-all duration-500 transform hover:scale-105"
              >
                {/* Background glow overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-wood-600/10 to-primary-700/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="p-6 text-center relative z-10 flex flex-col items-center justify-between h-full">
                  {/* Icon with glow background */}
                  <div className="relative mb-5 flex justify-center">
                    <div className="absolute inset-0 bg-wood-500 rounded-full opacity-0 group-hover:opacity-15 blur-md group-hover:scale-150 transition-all duration-500"></div>
                    <div className="relative bg-white/5 border border-white/10 text-white w-14 h-14 rounded-2xl flex items-center justify-center text-2xl group-hover:scale-110 group-hover:-rotate-3 transition-all duration-300">
                      {cat.icon}
                    </div>
                  </div>

                  {/* Name & Count */}
                  <div>
                    <h3 className="font-bold text-white text-base group-hover:text-wood-300 transition-colors duration-300 mb-2">
                      {cat.name}
                    </h3>
                    <div className="inline-flex items-center bg-white/5 text-gray-400 text-xs px-2.5 py-1 rounded-full border border-white/5 group-hover:text-white group-hover:bg-wood-500/10 group-hover:border-wood-500/20 transition-all duration-300">
                      <span className="font-bold mr-0.5">{cat.count}</span> items
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/products"
              className="inline-flex items-center text-wood-400 hover:text-white font-bold text-base transition-colors duration-300 group"
            >
              View Full Directory
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
            </Link>
          </div>

        </div>
      </section>

      {/* 5. Featured Products Section - Modern Glow Cards */}
      <section ref={featuredRef} className="py-24 bg-gradient-to-b from-gray-900 to-gray-950 relative overflow-hidden">
        <div className="absolute top-20 right-10 w-90 h-90 bg-wood-650/5 rounded-full blur-[100px] animate-pulse-slow"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className={`text-center mb-20 transition-all duration-[800ms]
            ${featuredVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
          `}>
            <div className="inline-flex items-center bg-white/5 border border-white/10 rounded-full px-5 py-2 mb-4">
              <span className="text-wood-400 font-bold text-xs tracking-wider uppercase">HANDPICKED</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white font-furniture mb-4">
              Featured Masterpieces
            </h2>
            <p className="text-lg text-gray-400 max-w-xl mx-auto">
              A select representation of our highest requested solid-wood designs.
            </p>
          </div>

          {/* Featured Grid */}
          {featuredProducts.length > 0 ? (
            <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12 transition-all duration-[1000ms] delay-200 transform
              ${featuredVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
            `}>
              {featuredProducts.map((prod) => (
                <div key={prod._id} className="group relative p-[1px] rounded-3xl overflow-hidden transition-all duration-300">
                  {/* Ambient backglow on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-wood-600/20 via-transparent to-primary-650/20 filter blur-xl transition-all duration-500 pointer-events-none" />
                  
                  {/* Outer wrapper border */}
                  <div className="absolute inset-0 bg-white/5 border border-white/10 group-hover:border-wood-500/20 transition-colors duration-300 rounded-[24px] pointer-events-none" />
                  
                  {/* Main Product Card */}
                  <div className="relative z-10 p-2">
                    <ProductCard product={prod} />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-[32px] p-12 max-w-md mx-auto shadow-2xl">
                <div className="bg-white/5 border border-white/10 w-16 h-16 rounded-2xl flex items-center justify-center text-gray-400 mb-6 mx-auto">
                  <Package className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Service Offline</h3>
                <p className="text-gray-450 text-sm leading-relaxed mb-6">
                  Featured lists could not query successfully. Ensure the server is listening correctly on port 5000.
                </p>
                <Link to="/products" className="inline-flex bg-white text-gray-900 px-6 py-2.5 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-300 hover:bg-wood-50">
                  Search All Products
                </Link>
              </div>
            </div>
          )}

          {featuredProducts.length > 0 && (
            <div className="text-center">
              <Link
                to="/products"
                className="group inline-flex items-center bg-white/5 border border-white/10 text-white hover:bg-white/10 px-8 py-4 rounded-2xl font-bold text-base transition-all duration-300 transform hover:-translate-y-0.5"
              >
                Browse Full Portfolio
                <ArrowRight className="ml-3 w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-300" />
              </Link>
            </div>
          )}

        </div>
      </section>

      {/* 6. Testimonials Section - Mouse-Spotlight Cards */}
      <section ref={testimonialsRef} className="py-24 bg-gradient-to-b from-gray-950 to-gray-900 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-650/5 rounded-full blur-[150px] animate-pulse-slow"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className={`text-center mb-20 transition-all duration-[800ms]
            ${testimonialsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
          `}>
            <div className="inline-flex items-center bg-white/5 border border-white/10 rounded-full px-5 py-2 mb-4">
              <span className="text-wood-400 font-bold text-xs tracking-wider uppercase">REVIEWS</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white font-furniture mb-4">
              Client Conversations
            </h2>
            <p className="text-lg text-gray-400 max-w-xl mx-auto">
              Read real perspectives from home owners who customized their space with us.
            </p>
          </div>

          {/* Testimonial Cards Grid */}
          <div className={`grid grid-cols-1 md:grid-cols-3 gap-8 transition-all duration-[1000ms] delay-200 transform
            ${testimonialsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
          `}>
            {testimonials.map((test, index) => (
              <TestimonialCard 
                key={index}
                testimonial={test}
                index={index}
              />
            ))}
          </div>

        </div>
      </section>

      {/* 7. Immersive WhatsApp / Call to Action Console */}
      <section ref={ctaRef} className="relative py-24 bg-gradient-to-b from-gray-900 to-gray-950 overflow-hidden">
        <div className="absolute top-10 left-10 w-80 h-80 bg-wood-500/10 rounded-full blur-[100px] animate-pulse-slow"></div>
        <div className="absolute bottom-10 right-10 w-90 h-90 bg-green-500/5 rounded-full blur-[120px] animate-pulse-slow delay-1000"></div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`relative rounded-[40px] overflow-hidden p-8 sm:p-16 border border-white/10 transition-all duration-[1000ms] transform
            ${ctaVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}
          `}>
            {/* Background Grid */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-900/95 via-gray-950 to-gray-900/95 opacity-90 z-0"></div>

            <div className="relative z-10 text-center space-y-8 max-w-3xl mx-auto">
              <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-5 py-2">
                <span className="text-white font-semibold text-xs tracking-wider uppercase">DISCUSS DESIGNS</span>
              </div>

              <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold font-furniture text-white leading-tight">
                Ready to Configure
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-wood-300 via-wood-400 to-green-400">
                  Your Custom Layout?
                </span>
              </h2>

              <p className="text-lg text-gray-300 leading-relaxed">
                Connect with our design leaders via call or text to finalize wood options, custom cushions, or sizing requirements.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
                <Link
                  to="/contact"
                  className="group relative bg-white text-gray-900 hover:bg-wood-50 px-10 py-4 rounded-2xl font-bold text-base hover:shadow-[0_10px_30px_rgba(255,255,255,0.1)] transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center"
                >
                  <Phone className="w-5 h-5 mr-2.5 text-gray-900" />
                  Call Support
                </Link>
                
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative bg-gradient-to-r from-green-500 to-green-600 text-white px-10 py-4 rounded-2xl font-bold text-base hover:shadow-[0_10px_30px_rgba(34,197,94,0.3)] transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center"
                >
                  <MessageCircle className="w-5 h-5 mr-2.5 text-white animate-pulse" />
                  Chat on WhatsApp
                </a>
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center justify-center gap-8 pt-8 text-gray-400 border-t border-white/10">
                <div className="flex items-center">
                  <Shield className="w-5 h-5 mr-2.5 text-wood-400" />
                  <span className="text-sm font-medium">Free Consultation</span>
                </div>
                <div className="flex items-center">
                  <Truck className="w-5 h-5 mr-2.5 text-wood-400" />
                  <span className="text-sm font-medium">Fast Insured Delivery</span>
                </div>
                <div className="flex items-center">
                  <Award className="w-5 h-5 mr-2.5 text-wood-400" />
                  <span className="text-sm font-medium">Certified Carpentry Logs</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
