import React from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin } from 'lucide-react';

const ProductCard = ({ product }) => {
  const imageUrl = product.image 
    ? `${import.meta.env.VITE_UPLOADS_URL}/${product.image}`
    : `https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop`;

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="h-full flex flex-col bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group border border-gray-100">
      {/* Product Image - Fixed Aspect Ratio */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-50">
        <img
          src={imageUrl}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop';
          }}
        />
        
        {/* Featured Badge */}
        {product.isFeatured && (
          <div className="absolute top-3 left-3 bg-wood-600 text-white px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg">
            Featured
          </div>
        )}

        {/* Stock Badge */}
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-medium shadow-md">
          {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
        </div>
      </div>

      {/* Product Info - Flex Column for Equal Height */}
      <div className="flex flex-col flex-1 p-5">
        {/* Category Badge */}
        <div className="mb-3">
          <span className="inline-block bg-wood-100 text-wood-700 text-xs px-3 py-1.5 rounded-full font-medium">
            {product.category}
          </span>
        </div>
        
        {/* Product Name */}
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 leading-tight">
          {product.name}
        </h3>
        
        {/* Description */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed flex-shrink">
          {product.description}
        </p>
        
        {/* Price and Rating */}
        <div className="flex items-center justify-between mb-4">
          <div className="text-2xl font-bold text-wood-700">
            {formatPrice(product.price)}
          </div>
          
          {/* Rating */}
          <div className="flex items-center text-sm text-gray-600">
            <Star size={16} className="text-yellow-400 fill-current mr-1" />
            <span>4.5</span>
          </div>
        </div>

        {/* Quick Info */}
        <div className="flex items-center text-xs text-gray-500 space-x-4 mb-4">
          <span className="flex items-center">
            <MapPin size={12} className="mr-1 text-wood-600" />
            {product.material}
          </span>
          <span className="flex items-center">
            <div className="w-2 h-2 rounded-full bg-gray-400 mr-2"></div>
            {product.color}
          </span>
        </div>

        {/* Action Button - Push to Bottom */}
        <div className="mt-auto">
          <Link
            to={`/products/${product._id}`}
            className="block w-full bg-wood-600 text-white text-center py-3 rounded-xl hover:bg-wood-700 transition-all duration-300 font-medium shadow-sm hover:shadow-md transform hover:scale-[1.02]"
          >
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
