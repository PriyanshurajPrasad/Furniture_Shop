import React, { useState, useEffect, useRef } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, Truck, Award, Shield, Sparkles, HelpCircle } from 'lucide-react';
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

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);

  // Intersection observer triggers
  const [headerVisible, setHeaderVisible] = useState(false);
  const [colsRef, colsVisible] = useIntersectionObserver({ threshold: 0.1, triggerOnce: true });
  const [faqRef, faqVisible] = useIntersectionObserver({ threshold: 0.1, triggerOnce: true });

  const formCardRef = useRef(null);
  const [formCoords, setFormCoords] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Reveal Header immediately on mount
    const timer = setTimeout(() => setHeaderVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Create a general inquiry (not product-specific)
      const response = await api.post('/inquiries', {
        customerName: formData.name,
        phone: formData.phone,
        email: formData.email,
        productId: '000000000000000000000000', // Dummy ID for general inquiry
        productName: 'General Inquiry',
        message: `Subject: ${formData.subject}\n\n${formData.message}`
      });

      if (response.data.success) {
        toast.success('Message sent successfully! We will contact you soon.');
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: ''
        });
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  const handleWhatsAppClick = () => {
    const message = `Hi! I have a question about your furniture products.`;
    const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleFormMouseMove = (e) => {
    if (!formCardRef.current) return;
    const rect = formCardRef.current.getBoundingClientRect();
    setFormCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 overflow-x-hidden selection:bg-wood-500 selection:text-white py-24">
      {/* Scope scoping custom animations */}
      <style>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.15; transform: scale(1); }
          50% { opacity: 0.3; transform: scale(1.05); }
        }
        .animate-pulse-slow { animation: pulse-slow 8s ease-in-out infinite; }
      `}</style>

      {/* Glow Spheres */}
      <div className="absolute top-10 left-1/4 w-80 h-80 bg-wood-600/10 rounded-full blur-[100px] animate-pulse-slow"></div>
      <div className="absolute bottom-20 right-1/4 w-90 h-90 bg-primary-650/10 rounded-full blur-[120px] animate-pulse-slow delay-1000"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* 1. Header Block */}
        <div className={`mb-16 text-center transition-all duration-[1000ms] ease-out transform
          ${headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'}
        `}>
          <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-5 py-2 mb-4">
            <Sparkles className="w-4 h-4 text-wood-400" />
            <span className="text-white/80 font-semibold text-xs tracking-wider uppercase">COMMUNICATION HUB</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-furniture text-white leading-tight">
            Get in
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-wood-300 via-wood-400 to-primary-300">
              Touch With Us
            </span>
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto mt-4 leading-relaxed">
            Have custom requirements? Send a message to our design desk to request material catalogs or timber details.
          </p>
        </div>

        {/* 2. Main Columns Layout */}
        <div ref={colsRef} className={`grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20 transition-all duration-[1200ms] transform
          ${colsVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-98'}
        `}>
          
          {/* Column 1: Contact Info & Showroom Details */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            {/* Contact Cards Grid */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-6 sm:p-8 backdrop-blur-md space-y-6">
              <h2 className="text-2xl font-bold text-white font-furniture border-b border-white/5 pb-4">Our Details</h2>
              
              <div className="space-y-4">
                {/* Phone */}
                <div className="flex items-start space-x-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-wood-500/20 hover:bg-white/10 transition-all duration-300">
                  <div className="bg-wood-500/10 border border-wood-500/30 text-wood-400 p-3 rounded-xl">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base">Call Support</h3>
                    <p className="text-gray-400 text-sm mt-0.5">+91 98765 43210</p>
                    <p className="text-xs text-gray-500 font-semibold uppercase mt-1">Mon-Sat: 9AM-7PM</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start space-x-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-wood-500/20 hover:bg-white/10 transition-all duration-300">
                  <div className="bg-wood-500/10 border border-wood-500/30 text-wood-400 p-3 rounded-xl">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base">Email Desk</h3>
                    <p className="text-gray-400 text-sm mt-0.5">info@furnitureshop.com</p>
                    <p className="text-xs text-gray-500 font-semibold uppercase mt-1">support@furnitureshop.com</p>
                  </div>
                </div>

                {/* Address */}
                <div className="flex items-start space-x-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-wood-500/20 hover:bg-white/10 transition-all duration-300">
                  <div className="bg-wood-500/10 border border-wood-500/30 text-wood-400 p-3 rounded-xl">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base">Showroom Address</h3>
                    <p className="text-gray-400 text-sm mt-0.5 leading-relaxed">
                      123 Furniture Street, Design District,<br />
                      Mumbai, Maharashtra 400001
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start space-x-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-wood-500/20 hover:bg-white/10 transition-all duration-300">
                  <div className="bg-wood-500/10 border border-wood-500/30 text-wood-400 p-3 rounded-xl">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base">Showroom Hours</h3>
                    <p className="text-gray-400 text-sm mt-0.5">Monday - Saturday: 9:00 AM - 7:00 PM</p>
                    <p className="text-gray-400 text-sm">Sunday: 10:00 AM - 6:00 PM</p>
                  </div>
                </div>
              </div>

              {/* WhatsApp Trigger */}
              <div className="pt-2">
                <button
                  onClick={handleWhatsAppClick}
                  className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-4 rounded-2xl font-bold text-base hover:shadow-[0_10px_30px_rgba(34,197,94,0.3)] hover:scale-103 transform transition-all duration-300 flex items-center justify-center"
                >
                  <MessageCircle className="w-6 h-6 mr-3 animate-pulse" />
                  Chat on WhatsApp
                </button>
              </div>
            </div>

            {/* Interactive Showroom Map Card */}
            <div className="bg-white/5 border border-white/10 rounded-[32px] p-6 sm:p-8 backdrop-blur-md mt-6 flex-1 flex flex-col justify-between">
              <div className="space-y-2 mb-6">
                <h2 className="text-2xl font-bold text-white font-furniture">Visit Showroom</h2>
                <p className="text-xs text-gray-400">Experience timber textures and structure cushions in person</p>
              </div>

              {/* Interactive map placeholder */}
              <div className="bg-gray-900/60 rounded-2xl h-56 flex items-center justify-center border border-white/5 relative overflow-hidden group/map select-none flex-1">
                <div className="absolute inset-0 opacity-15">
                  <div className="w-full h-full" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23d4a058' fill-opacity='0.25'%3E%3Cpath d='M20 20c0 5.523-4.477 10-10 10s-10-4.477-10-10 4.477-10 10-10 10 4.477 10 10zm0-1.5c4.971 0 9-4.029 9-9s-4.029-9-9-9-9 4.029-9 9 4.029 9 9 9z'/%3E%3C/g%3E%3C/svg%3E")`,
                  }}></div>
                </div>

                <div className="text-center relative z-10 p-4">
                  <MapPin className="w-12 h-12 text-wood-400 mx-auto mb-3 transform group-hover/map:scale-110 group-hover/map:rotate-3 transition-transform duration-300" />
                  <p className="text-base font-bold text-white">Mumbai Design District</p>
                  <p className="text-xs text-gray-500 mt-1 mb-5">123 Furniture Street, Mumbai 400001</p>
                  
                  <a 
                    href="https://www.google.com/maps/place/Om+Punamiya+Enterprises/@20.0869454,72.7252607,17z/data=!3m1!4b1!4m6!3m5!1s0x3be729105845d857:0x1b3b23a022e7a88b!8m2!3d20.0869455!4d72.7301316!16s%2Fg%2F11f62r2lp8?entry=ttu&g_ep=EgoyMDI2MDUwMi4wIKXMDSoASAFQAw%3D%3D"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center bg-white text-gray-900 px-6 py-2.5 rounded-xl hover:bg-wood-50 transition-all duration-300 font-bold text-xs uppercase tracking-wider"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Column 2: Missing Inquiry Message Form with spotlight border */}
          <div
            ref={formCardRef}
            onMouseMove={handleFormMouseMove}
            className="lg:col-span-7 relative p-[1.5px] rounded-[32px] overflow-hidden bg-white/5 border border-white/10 group shadow-2xl"
            style={{
              '--mouse-x': `${formCoords.x}px`,
              '--mouse-y': `${formCoords.y}px`
            }}
          >
            {/* Spotlight border glow */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0"
              style={{
                background: `radial-gradient(220px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), rgba(212, 160, 88, 0.65), transparent 80%)`
              }}
            />

            {/* Inner Form Card container */}
            <div className="relative rounded-[30px] bg-gray-900/60 backdrop-blur-2xl p-6 sm:p-8 z-10 flex flex-col justify-between h-full">
              {/* Spotlight backglow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-0"
                style={{
                  background: `radial-gradient(400px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), rgba(212, 160, 88, 0.08), transparent 80%)`
                }}
              />

              <div className="relative z-10 space-y-6">
                <div className="border-b border-white/5 pb-4">
                  <h2 className="text-2xl font-bold text-white font-furniture">Send Message</h2>
                  <p className="text-xs text-gray-450 mt-1">Submit inquiries directly to our workshop managers</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  {/* Name Input */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-450">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full h-12 px-4 bg-white/5 border border-white/10 rounded-xl focus:border-wood-500/55 focus:ring-2 focus:ring-wood-500/10 focus:shadow-[0_0_15px_rgba(212,160,88,0.12)] text-white placeholder-gray-600 text-sm outline-none transition-all duration-300"
                    />
                  </div>

                  {/* Email & Phone dual fields */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-450">Email Address</label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="jane@example.com"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full h-12 px-4 bg-white/5 border border-white/10 rounded-xl focus:border-wood-500/55 focus:ring-2 focus:ring-wood-500/10 focus:shadow-[0_0_15px_rgba(212,160,88,0.12)] text-white placeholder-gray-650 text-sm outline-none transition-all duration-300"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-450">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="+91 XXXXX XXXXX"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full h-12 px-4 bg-white/5 border border-white/10 rounded-xl focus:border-wood-500/55 focus:ring-2 focus:ring-wood-500/10 focus:shadow-[0_0_15px_rgba(212,160,88,0.12)] text-white placeholder-gray-650 text-sm outline-none transition-all duration-300"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-450">Subject</label>
                    <input
                      type="text"
                      name="subject"
                      required
                      placeholder="Bespoke Wardrobe Quote"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full h-12 px-4 bg-white/5 border border-white/10 rounded-xl focus:border-wood-500/55 focus:ring-2 focus:ring-wood-500/10 focus:shadow-[0_0_15px_rgba(212,160,88,0.12)] text-white placeholder-gray-650 text-sm outline-none transition-all duration-300"
                    />
                  </div>

                  {/* Message details */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-wider text-gray-450">Detailed Message</label>
                    <textarea
                      name="message"
                      required
                      rows="4"
                      placeholder="Please specify wood type (rosewood/teak) or cushion density requirements..."
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full p-4 bg-white/5 border border-white/10 rounded-xl focus:border-wood-500/55 focus:ring-2 focus:ring-wood-500/10 focus:shadow-[0_0_15px_rgba(212,160,88,0.12)] text-white placeholder-gray-650 text-sm outline-none transition-all duration-300 resize-none"
                    />
                  </div>

                  {/* Submit button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="group w-full relative bg-gradient-to-r from-wood-500 to-wood-650 text-white py-4 rounded-xl font-bold text-sm uppercase tracking-wider hover:shadow-[0_0_20px_rgba(212,160,88,0.25)] hover:scale-102 transform transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                    >
                      {loading ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      ) : (
                        <>
                          <Send className="w-4 h-4 mr-2 group-hover:translate-x-0.5 transition-transform duration-300" />
                          Send Inquiry Message
                        </>
                      )}
                    </button>
                  </div>

                </form>
              </div>

            </div>
          </div>

        </div>

        {/* 3. Redesigned FAQ Section */}
        <div
          ref={faqRef}
          className={`bg-white/5 border border-white/10 rounded-[40px] p-8 sm:p-10 shadow-2xl relative overflow-hidden transition-all duration-[1000ms] delay-100 transform
            ${faqVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-98'}
          `}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-wood-600/5 via-transparent to-primary-650/5 opacity-40 z-0"></div>

          <div className="relative z-10 text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-3">
              <HelpCircle className="w-4 h-4 text-wood-400 animate-pulse" />
              <span className="text-white font-bold text-[10px] tracking-wider uppercase">COMMON CONVERSATIONS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white font-furniture">Frequently Asked Questions</h2>
            <p className="text-sm text-gray-450 mt-1">Get immediate answers concerning log origins, delivery setup, or warranty scopes</p>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* FAQ 1 */}
            <div className="bg-white/5 border border-white/5 hover:border-wood-500/20 p-6 rounded-3xl space-y-4 transition-all duration-350 transform hover:-translate-y-1">
              <div className="bg-wood-500/10 border border-wood-500/30 text-wood-455 w-11 h-11 rounded-xl flex items-center justify-center shadow-inner">
                <Truck className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-white text-base">Free Logistics Shipping</h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                We offer free delivery and white-glove setup on all orders exceeding ₹10,000 within metropolitan limits.
              </p>
            </div>

            {/* FAQ 2 */}
            <div className="bg-white/5 border border-white/5 hover:border-wood-500/20 p-6 rounded-3xl space-y-4 transition-all duration-350 transform hover:-translate-y-1">
              <div className="bg-wood-500/10 border border-wood-500/30 text-wood-455 w-11 h-11 rounded-xl flex items-center justify-center shadow-inner">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-white text-base">Custom Configurations</h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                Absolutely. Each item can be adjusted in wood log selection (teak, walnut, rosewood) and custom coordinates.
              </p>
            </div>

            {/* FAQ 3 */}
            <div className="bg-white/5 border border-white/5 hover:border-wood-500/20 p-6 rounded-3xl space-y-4 transition-all duration-350 transform hover:-translate-y-1">
              <div className="bg-wood-500/10 border border-wood-500/30 text-wood-455 w-11 h-11 rounded-xl flex items-center justify-center shadow-inner">
                <Shield className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-white text-base">Flexible Payment Plans</h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                We accept all net banking routes, UPI, credit/debit options. Structural customizations require a 30% booking advance.
              </p>
            </div>

            {/* FAQ 4 */}
            <div className="bg-white/5 border border-white/5 hover:border-wood-500/20 p-6 rounded-3xl space-y-4 transition-all duration-350 transform hover:-translate-y-1">
              <div className="bg-wood-500/10 border border-wood-500/30 text-wood-455 w-11 h-11 rounded-xl flex items-center justify-center shadow-inner">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-white text-base">Bespoke Timber Warranties</h3>
              <p className="text-gray-400 text-xs leading-relaxed">
                All solid-wood products are covered by a 2-5 year comprehensive structural frame and pest-treatment warranty.
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Contact;
