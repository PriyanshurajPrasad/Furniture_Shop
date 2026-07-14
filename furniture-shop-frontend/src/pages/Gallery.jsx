import React, { useState, useEffect, useRef } from 'react';
import { Search, Filter, Grid, List, Sparkles, SlidersHorizontal, ChevronDown, Award, Layers, Box, PackageOpen } from 'lucide-react';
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

const Gallery = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Intersection hooks for scroll animations
  const [headerVisible, setHeaderVisible] = useState(false);
  const [filterCardRef, filterCardVisible] = useIntersectionObserver({ threshold: 0.1, triggerOnce: true });
  const [itemsRef, itemsVisible] = useIntersectionObserver({ threshold: 0.05, triggerOnce: true });
  const [statsRef, statsVisible] = useIntersectionObserver({ threshold: 0.1, triggerOnce: true });

  const filterRef = useRef(null);
  const [filterCoords, setFilterCoords] = useState({ x: 0, y: 0 });

  const categories = [
    'All', 'Sofa', 'Bed', 'Dining Table', 'Wardrobe', 'Office Chair', 'Center Table', 'Custom Furniture'
  ];

  useEffect(() => {
    // Mount animation for Header block
    const timer = setTimeout(() => setHeaderVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await api.get('/products');
      if (response.data.success) {
        setProducts(response.data.data.products);
      }
    } catch (error) {
      console.error('Failed to load gallery:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getImageUrl = (image) => {
    return image 
      ? `${import.meta.env.VITE_UPLOADS_URL}/${image}`
      : `https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=650&h=450&fit=crop`;
  };

  const handleFilterMouseMove = (e) => {
    if (!filterRef.current) return;
    const rect = filterRef.current.getBoundingClientRect();
    setFilterCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <Loader size="large" />
      </div>
    );
  }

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
        <div className={`mb-12 transition-all duration-[1000ms] ease-out transform
          ${headerVisible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'}
        `}>
          <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-5 py-2 mb-4">
            <Sparkles className="w-4 h-4 text-wood-400" />
            <span className="text-white/80 font-semibold text-xs tracking-wider uppercase">DESIGN SHOWCASE</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-furniture text-white leading-tight">
            Furniture Gallery
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-wood-300 via-wood-400 to-primary-300">
              Exquisite Craft Collections
            </span>
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mt-4 leading-relaxed">
            Explore our complete portfolio of handcrafted timber pieces, detailing bespoke joints and colors.
          </p>
        </div>

        {/* 2. Redesigned Search & Filter Dashboard with Mouse Spotlight */}
        <div
          ref={filterRef}
          onMouseMove={handleFilterMouseMove}
          className={`relative p-[1.5px] rounded-[32px] overflow-hidden bg-white/5 border border-white/10 shadow-[0_25px_80px_-15px_rgba(0,0,0,0.8)] transition-all duration-[1000ms] delay-200 transform mb-10 group
            ${filterCardVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95'}
          `}
          style={{
            '--mouse-x': `${filterCoords.x}px`,
            '--mouse-y': `${filterCoords.y}px`
          }}
        >
          {/* Spotlight border glow */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-0"
            style={{
              background: `radial-gradient(220px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), rgba(212, 160, 88, 0.65), transparent 80%)`
            }}
          />

          {/* Inner Content Panel */}
          <div className="relative rounded-[30px] bg-gray-900/70 backdrop-blur-2xl p-6 sm:p-8 z-10">
            {/* Spotlight backdrop reflection */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none z-0"
              style={{
                background: `radial-gradient(400px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), rgba(212, 160, 88, 0.08), transparent 80%)`
              }}
            />

            {/* Header info */}
            <div className="relative z-10 flex items-center justify-between mb-8 border-b border-white/5 pb-4">
              <div className="flex items-center space-x-3.5">
                <div className="relative">
                  <div className="absolute inset-0 bg-wood-500 rounded-xl blur-md opacity-0 group-hover:opacity-30 group-hover:scale-110 transition-all duration-500" />
                  <div className="relative bg-wood-500/10 border border-wood-500/30 text-wood-400 p-2.5 rounded-xl group-hover:rotate-6 transition-transform duration-300">
                    <SlidersHorizontal className="w-5 h-5" />
                  </div>
                </div>
                <div>
                  <h2 className="text-2xl font-bold font-furniture text-white leading-tight">Gallery Filter Console</h2>
                  <p className="text-xs text-gray-400 mt-1">Search models, select wood categories, and toggle view styles</p>
                </div>
              </div>
            </div>

            {/* Inputs Grid */}
            <div className="relative z-10 flex flex-col lg:flex-row gap-5 items-center">
              
              {/* Search */}
              <div className="w-full lg:flex-1 space-y-2.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-400">Search Gallery</label>
                <div className="relative group/input">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5 transition-colors duration-300 group-focus-within/input:text-wood-400" />
                  <input
                    type="text"
                    placeholder="Search furniture details, materials, descriptions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full h-13 pl-12 pr-4 bg-white/5 border border-white/10 rounded-2xl focus:border-wood-500/55 focus:ring-2 focus:ring-wood-500/10 focus:shadow-[0_0_15px_rgba(212,160,88,0.15)] text-white placeholder-gray-500 text-sm transition-all duration-300 outline-none"
                  />
                </div>
              </div>

              {/* Category selector */}
              <div className="w-full lg:w-60 space-y-2.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-400">Category</label>
                <div className="relative group/select">
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full h-13 pl-4 pr-10 bg-white/5 border border-white/10 rounded-2xl focus:border-wood-500/55 focus:ring-2 focus:ring-wood-500/10 focus:shadow-[0_0_15px_rgba(212,160,88,0.15)] text-white text-sm cursor-pointer transition-all duration-300 appearance-none outline-none"
                  >
                    {categories.map(category => (
                      <option key={category} value={category} className="bg-gray-950 text-white">
                        {category === 'All' ? 'All Categories' : category}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4 pointer-events-none transition-transform duration-300 group-hover:text-wood-400" />
                </div>
              </div>

              {/* View Mode Toggle */}
              <div className="w-full lg:w-auto space-y-2.5 flex flex-col items-start">
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-400">Layout Mode</label>
                <div className="flex items-center bg-white/5 border border-white/10 p-1 rounded-2xl h-13 w-full lg:w-auto">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`flex-1 lg:flex-none px-5 py-2.5 rounded-xl transition-all duration-300 flex items-center justify-center space-x-2
                      ${viewMode === 'grid' 
                        ? 'bg-gradient-to-br from-wood-500 to-wood-650 text-white shadow-md shadow-wood-600/20' 
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                      }`}
                  >
                    <Grid className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-wider">Grid</span>
                  </button>
                  
                  <button
                    onClick={() => setViewMode('list')}
                    className={`flex-1 lg:flex-none px-5 py-2.5 rounded-xl transition-all duration-300 flex items-center justify-center space-x-2
                      ${viewMode === 'list' 
                        ? 'bg-gradient-to-br from-wood-500 to-wood-650 text-white shadow-md shadow-wood-600/20' 
                        : 'text-gray-400 hover:text-white hover:bg-white/5'
                      }`}
                  >
                    <List className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-wider">List</span>
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* 3. Results Count */}
        <div className="mb-6 flex justify-between items-center text-sm font-semibold tracking-wide text-gray-400 border-b border-white/5 pb-4">
          <p>
            Showing {filteredProducts.length} of {products.length} cataloged products
          </p>
          <span className="w-2 h-2 rounded-full bg-wood-400 animate-ping"></span>
        </div>

        {/* 4. Gallery Grid/List */}
        {filteredProducts.length > 0 ? (
          <div ref={itemsRef} className={`transition-all duration-[1200ms] transform
            ${itemsVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-98'}
          `}>
            
            <div className={viewMode === 'grid' 
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' 
              : 'space-y-6'
            }>
              {filteredProducts.map((product) => (
                <div
                  key={product._id}
                  className={`group relative flex bg-gray-900/40 border border-white/10 hover:border-wood-500/25 rounded-3xl overflow-hidden shadow-xl transition-all duration-500
                    ${viewMode === 'list' ? 'flex-col md:flex-row h-auto md:h-52' : 'flex-col'}
                  `}
                >
                  {/* Ambient hover gradient inside card */}
                  <div className="absolute inset-0 bg-gradient-to-br from-wood-600/5 via-transparent to-primary-650/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                  {/* Product Image */}
                  <div className={`relative overflow-hidden ${viewMode === 'list' ? 'w-full md:w-64 h-52 flex-shrink-0' : 'h-52'}`}>
                    <img
                      src={getImageUrl(product.image)}
                      alt={product.name}
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=450&fit=crop';
                      }}
                    />
                    
                    {/* Badge Layer */}
                    <div className="absolute top-4 left-4 flex flex-col gap-1.5 z-20">
                      <span className="bg-gray-950/80 backdrop-blur-md border border-white/10 text-wood-300 text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-full">
                        {product.category}
                      </span>
                      {product.isFeatured && (
                        <span className="bg-wood-500 text-white text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-full shadow-md">
                          Featured
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className={`flex flex-col flex-1 p-5 justify-between relative z-10 ${viewMode === 'list' ? 'md:pl-6' : ''}`}>
                    <div className="space-y-2">
                      {/* Title & Price row */}
                      <div className="flex justify-between items-start gap-4">
                        <h3 className={`font-bold text-white group-hover:text-wood-300 transition-colors duration-300 line-clamp-2 leading-tight ${
                          viewMode === 'list' ? 'text-lg' : 'text-base'
                        }`}>
                          {product.name}
                        </h3>
                        <div className={`font-mono font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-wood-300 to-wood-500 flex-shrink-0 ${
                          viewMode === 'list' ? 'text-xl' : 'text-lg'
                        }`}>
                          ₹{product.price.toLocaleString('en-IN')}
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-gray-400 text-xs leading-relaxed line-clamp-2">
                        {product.description}
                      </p>
                    </div>

                    {/* Meta Specs Grid */}
                    <div className="mt-4 pt-3 border-t border-white/5 space-y-1.5 text-[11px] text-gray-400">
                      <div className="flex justify-between">
                        <span className="text-gray-500 uppercase tracking-wider font-bold">Material</span>
                        <span className="font-semibold text-white">{product.material || 'Solid Wood'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500 uppercase tracking-wider font-bold">Finish / Color</span>
                        <span className="font-semibold text-white">{product.color || 'Natural'}</span>
                      </div>
                    </div>

                    {/* Stock & Size footer */}
                    <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-gray-500">
                      <span>Stock: <strong className="text-gray-300">{product.stock} units</strong></span>
                      <span>Size: <strong className="text-gray-300">{product.size || 'Custom'}</strong></span>
                      {viewMode === 'list' && (
                        <span>Warranty: <strong className="text-gray-300">{product.warranty || '5 Years'}</strong></span>
                      )}
                    </div>

                  </div>
                </div>
              ))}
            </div>

          </div>
        ) : (
          <div className="text-center py-24">
            <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-[32px] p-12 max-w-md mx-auto shadow-2xl space-y-6">
              <div className="bg-white/5 border border-white/10 w-16 h-16 rounded-2xl flex items-center justify-center text-gray-400 mb-2 mx-auto">
                <PackageOpen className="w-8 h-8 text-wood-500 animate-pulse" />
              </div>
              <h3 className="text-xl font-bold text-white">Database Empty</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Could not pull gallery products from database. Verify connection port 5000 is active.
              </p>
            </div>
          </div>
        )}

        {/* 5. Stats Counters Console */}
        <div
          ref={statsRef}
          className={`mt-20 bg-gradient-to-br from-gray-900/60 to-gray-950/60 border border-white/10 rounded-[40px] p-8 sm:p-10 shadow-2xl relative overflow-hidden transition-all duration-[1000ms] delay-100 transform
            ${statsVisible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-98'}
          `}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-wood-600/5 via-transparent to-primary-650/5 opacity-40 z-0"></div>
          
          <div className="relative z-10 text-center mb-10">
            <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-3">
              <span className="text-wood-400 font-bold text-[10px] tracking-wider uppercase">METRIC MONITOR</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white font-furniture">Collection by Numbers</h2>
            <p className="text-sm text-gray-450 mt-1">A real-time structural lookup of our active directory inventory</p>
          </div>
          
          {/* Counters Grid */}
          <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-6 items-stretch">
            
            {/* Stat 1 */}
            <div className="bg-white/5 border border-white/5 hover:border-wood-500/20 p-6 rounded-3xl text-center flex flex-col justify-center transition-all duration-350 transform hover:-translate-y-1">
              <div className="flex justify-center mb-3 text-wood-500/70">
                <Box className="w-6 h-6 animate-pulse" />
              </div>
              <div className="text-3xl sm:text-4xl font-mono font-extrabold text-white mb-2 leading-none">
                {products.length}
              </div>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">Total Styles</p>
            </div>

            {/* Stat 2 */}
            <div className="bg-white/5 border border-white/5 hover:border-wood-500/20 p-6 rounded-3xl text-center flex flex-col justify-center transition-all duration-350 transform hover:-translate-y-1">
              <div className="flex justify-center mb-3 text-wood-500/70">
                <Award className="w-6 h-6 animate-pulse" />
              </div>
              <div className="text-3xl sm:text-4xl font-mono font-extrabold text-white mb-2 leading-none">
                {products.filter(p => p.isFeatured).length}
              </div>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">Featured Items</p>
            </div>

            {/* Stat 3 */}
            <div className="bg-white/5 border border-white/5 hover:border-wood-500/20 p-6 rounded-3xl text-center flex flex-col justify-center transition-all duration-350 transform hover:-translate-y-1">
              <div className="flex justify-center mb-3 text-wood-500/70">
                <Layers className="w-6 h-6 animate-pulse" />
              </div>
              <div className="text-3xl sm:text-4xl font-mono font-extrabold text-white mb-2 leading-none">
                {[...new Set(products.map(p => p.category))].length}
              </div>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">Categories</p>
            </div>

            {/* Stat 4 */}
            <div className="bg-white/5 border border-white/5 hover:border-wood-500/20 p-6 rounded-3xl text-center flex flex-col justify-center transition-all duration-350 transform hover:-translate-y-1">
              <div className="flex justify-center mb-3 text-wood-500/70">
                <PackageOpen className="w-6 h-6 animate-pulse" />
              </div>
              <div className="text-3xl sm:text-4xl font-mono font-extrabold text-white mb-2 leading-none">
                {products.reduce((sum, p) => sum + (p.stock || 0), 0)}
              </div>
              <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">In Stock</p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Gallery;
