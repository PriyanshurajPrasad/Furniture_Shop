import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, X, Sparkles, SlidersHorizontal, ChevronLeft, ChevronRight, PackageOpen, ChevronDown } from 'lucide-react';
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

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    page: parseInt(searchParams.get('page')) || 1,
    limit: 12
  });
  const [pagination, setPagination] = useState(null);

  // Intersection hooks for scroll animations
  const [headerVisible, setHeaderVisible] = useState(false);
  const [filterCardRef, filterCardVisible] = useIntersectionObserver({ threshold: 0.1, triggerOnce: true });
  const [gridRef, gridVisible] = useIntersectionObserver({ threshold: 0.05, triggerOnce: true });

  const filterRef = useRef(null);
  const [filterCoords, setFilterCoords] = useState({ x: 0, y: 0 });

  const categories = [
    'All', 'Sofa', 'Bed', 'Dining Table', 'Wardrobe', 'Office Chair', 'Center Table', 'Custom Furniture'
  ];

  useEffect(() => {
    // Mount timer for Header block
    const timer = setTimeout(() => setHeaderVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [filters]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      
      if (filters.search) params.append('search', filters.search);
      if (filters.category && filters.category !== 'All') params.append('category', filters.category);
      if (filters.minPrice) params.append('minPrice', filters.minPrice);
      if (filters.maxPrice) params.append('maxPrice', filters.maxPrice);
      params.append('page', filters.page);
      params.append('limit', filters.limit);

      const response = await api.get(`/products?${params.toString()}`);
      
      if (response.data.success) {
        setProducts(response.data.data.products);
        setPagination(response.data.data.pagination);
        setSearchParams(params);
      }
    } catch (error) {
      console.error('Failed to load products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
      page: 1 // Reset to first page when filters change
    }));
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      category: '',
      minPrice: '',
      maxPrice: '',
      page: 1,
      limit: 12
    });
  };

  const handlePageChange = (newPage) => {
    setFilters(prev => ({ ...prev, page: newPage }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
      {/* Scope scoping custom loading animations */}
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
            <span className="text-white/80 font-semibold text-xs tracking-wider uppercase">ARCHITECTURAL DIRECTORY</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-furniture text-white leading-tight">
            Our Furniture
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-wood-300 via-wood-400 to-primary-300">
              Portfolio Catalog
            </span>
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mt-4 leading-relaxed">
            Filter and browse our comprehensive collection of sustainably-sourced luxury wood fittings.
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
          {/* Spotlight border glow - higher visibility */}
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
                  <h2 className="text-2xl font-bold font-furniture text-white leading-tight">Find Your Ideal Fit</h2>
                  <p className="text-xs text-gray-400 mt-1">Configure dimensions, categories, and price bands</p>
                </div>
              </div>
            </div>

            {/* Inputs Grid */}
            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 items-end">
              
              {/* Search */}
              <div className="lg:col-span-6 space-y-2.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-400">Search Products</label>
                <div className="relative group/input">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 w-5 h-5 transition-colors duration-300 group-focus-within/input:text-wood-400" />
                  <input
                    type="text"
                    placeholder="Search for sofas, beds, tables..."
                    value={filters.search}
                    onChange={(e) => handleFilterChange('search', e.target.value)}
                    className="w-full h-13 pl-12 pr-4 bg-white/5 border border-white/10 rounded-2xl focus:border-wood-500/55 focus:ring-2 focus:ring-wood-500/10 focus:shadow-[0_0_15px_rgba(212,160,88,0.15)] text-white placeholder-gray-500 text-sm transition-all duration-300 outline-none"
                  />
                </div>
              </div>

              {/* Category selector */}
              <div className="lg:col-span-2 space-y-2.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-400">Category</label>
                <div className="relative group/select">
                  <select
                    value={filters.category}
                    onChange={(e) => handleFilterChange('category', e.target.value)}
                    className="w-full h-13 pl-4 pr-10 bg-white/5 border border-white/10 rounded-2xl focus:border-wood-500/55 focus:ring-2 focus:ring-wood-500/10 focus:shadow-[0_0_15px_rgba(212,160,88,0.15)] text-white text-sm cursor-pointer transition-all duration-300 appearance-none outline-none"
                  >
                    <option value="" className="bg-gray-950 text-white">All Categories</option>
                    {categories.filter(c => c !== 'All').map(category => (
                      <option key={category} value={category} className="bg-gray-950 text-white">
                        {category}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500 w-4 h-4 pointer-events-none transition-transform duration-300 group-hover:text-wood-400" />
                </div>
              </div>

              {/* Min Price */}
              <div className="lg:col-span-2 space-y-2.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-400">Min Price</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 text-xs font-bold font-mono">₹</span>
                  <input
                    type="number"
                    placeholder="Min"
                    value={filters.minPrice}
                    onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                    className="w-full h-13 pl-8 pr-4 bg-white/5 border border-white/10 rounded-2xl focus:border-wood-500/55 focus:ring-2 focus:ring-wood-500/10 focus:shadow-[0_0_15px_rgba(212,160,88,0.15)] text-white placeholder-gray-650 text-sm transition-all duration-300 outline-none"
                  />
                </div>
              </div>

              {/* Max Price */}
              <div className="lg:col-span-2 space-y-2.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-400">Max Price</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 text-xs font-bold font-mono">₹</span>
                  <input
                    type="number"
                    placeholder="Max"
                    value={filters.maxPrice}
                    onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                    className="w-full h-13 pl-8 pr-4 bg-white/5 border border-white/10 rounded-2xl focus:border-wood-500/55 focus:ring-2 focus:ring-wood-500/10 focus:shadow-[0_0_15px_rgba(212,160,88,0.15)] text-white placeholder-gray-650 text-sm transition-all duration-300 outline-none"
                  />
                </div>
              </div>

            </div>

            {/* Clear Filters Panel */}
            {(filters.search || filters.category || filters.minPrice || filters.maxPrice) && (
              <div className="relative z-10 mt-6 pt-4 border-t border-white/5 flex justify-end">
                <button
                  onClick={clearFilters}
                  className="inline-flex items-center px-6 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-gray-300 hover:text-white transition-all duration-300 text-xs font-bold uppercase tracking-wider"
                >
                  <X className="w-4 h-4 mr-2 text-wood-500 animate-pulse" />
                  Clear All Filters
                </button>
              </div>
            )}

          </div>
        </div>

        {/* 3. Filter badges bar */}
        {(filters.category || filters.minPrice || filters.maxPrice) && (
          <div className="flex flex-wrap gap-2 mb-8 items-center animate-pulse">
            <span className="text-xs font-bold uppercase tracking-widest text-gray-500 mr-2">Active:</span>
            
            {filters.category && (
              <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-medium bg-wood-500/10 border border-wood-500/30 text-wood-300">
                Category: {filters.category}
                <button
                  onClick={() => handleFilterChange('category', '')}
                  className="ml-2 hover:text-white transition-colors duration-300"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            )}
            
            {filters.minPrice && (
              <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-medium bg-wood-500/10 border border-wood-500/30 text-wood-300">
                Min: ₹{filters.minPrice}
                <button
                  onClick={() => handleFilterChange('minPrice', '')}
                  className="ml-2 hover:text-white transition-colors duration-300"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            )}
            
            {filters.maxPrice && (
              <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-medium bg-wood-500/10 border border-wood-500/30 text-wood-300">
                Max: ₹{filters.maxPrice}
                <button
                  onClick={() => handleFilterChange('maxPrice', '')}
                  className="ml-2 hover:text-white transition-colors duration-300"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            )}
          </div>
        )}

        {/* 4. Results Count */}
        <div className="mb-6 flex justify-between items-center text-sm font-semibold tracking-wide text-gray-400 border-b border-white/5 pb-4">
          <p>
            {pagination ? (
              `Showing ${products.length} of ${pagination.total} luxury logs`
            ) : (
              `Showing ${products.length} catalog items`
            )}
          </p>
          <span className="w-2 h-2 rounded-full bg-wood-400 animate-ping"></span>
        </div>

        {/* 5. Products Grid & Pagination */}
        {products.length > 0 ? (
          <div ref={gridRef} className={`transition-all duration-[1200ms] transform
            ${gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}
          `}>
            
            {/* Catalog Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-8 mb-12">
              {products.map((product) => (
                <div key={product._id} className="group relative p-[1px] rounded-3xl overflow-hidden transition-all duration-300">
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-br from-wood-600/15 via-transparent to-primary-650/15 filter blur-xl transition-all duration-500 pointer-events-none" />
                  <div className="absolute inset-0 bg-white/5 border border-white/10 group-hover:border-wood-500/20 transition-colors duration-300 rounded-[24px] pointer-events-none" />
                  
                  <div className="relative z-10 p-2">
                    <ProductCard product={product} />
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Controls */}
            {pagination && pagination.pages > 1 && (
              <div className="flex justify-center mt-12">
                <div className="flex items-center space-x-2 bg-gray-900/60 backdrop-blur-md border border-white/10 p-1.5 rounded-2xl shadow-xl">
                  
                  {/* Previous Button */}
                  <button
                    onClick={() => handlePageChange(pagination.page - 1)}
                    disabled={pagination.page === 1}
                    className="px-4 py-2.5 bg-white/5 border border-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed text-gray-300 hover:text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300"
                  >
                    Prev
                  </button>
                  
                  {/* Page Numbers */}
                  {[...Array(pagination.pages)].map((_, idx) => {
                    const pageNum = idx + 1;
                    return (
                      <button
                        key={pageNum}
                        onClick={() => handlePageChange(pageNum)}
                        className={`w-10 h-10 rounded-xl text-xs font-bold border transition-all duration-300
                          ${pagination.page === pageNum
                            ? 'bg-gradient-to-br from-wood-500 to-wood-650 text-white border-wood-500 shadow-md shadow-wood-600/20 scale-105'
                            : 'bg-transparent border-transparent text-gray-400 hover:text-white hover:bg-white/5'
                          }
                        `}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                  
                  {/* Next Button */}
                  <button
                    onClick={() => handlePageChange(pagination.page + 1)}
                    disabled={pagination.page === pagination.pages}
                    className="px-4 py-2.5 bg-white/5 border border-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed text-gray-300 hover:text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300"
                  >
                    Next
                  </button>
                  
                </div>
              </div>
            )}

          </div>
        ) : (
          <div className="text-center py-24">
            <div className="bg-white/5 border border-white/10 backdrop-blur-md rounded-[32px] p-12 max-w-md mx-auto shadow-2xl space-y-6">
              <div className="bg-white/5 border border-white/10 w-16 h-16 rounded-2xl flex items-center justify-center text-gray-400 mb-2 mx-auto">
                <PackageOpen className="w-8 h-8 text-wood-500 animate-pulse" />
              </div>
              <h3 className="text-xl font-bold text-white">Database Unreachable</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Could not pull products data from port 5000 server. Make sure the backend daemon is live and listening.
              </p>
              <button
                onClick={clearFilters}
                className="inline-flex bg-white text-gray-900 px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-300 hover:bg-wood-50"
              >
                Reset Search Filters
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default Products;
