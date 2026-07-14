import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Star, 
  Phone, 
  Mail, 
  MapPin, 
  Shield, 
  Truck, 
  Heart,
  Share2,
  ArrowLeft,
  MessageCircle,
  Send
} from 'lucide-react';
import Loader from '../components/Loader.jsx';
import api from '../api/axios.js';
import toast from 'react-hot-toast';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showInquiryForm, setShowInquiryForm] = useState(false);
  const [inquiryData, setInquiryData] = useState({
    customerName: '',
    phone: '',
    email: '',
    message: ''
  });

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const response = await api.get(`/products/${id}`);
      if (response.data.success) {
        setProduct(response.data.data.product);
      }
    } catch (error) {
      toast.error('Failed to load product details');
    } finally {
      setLoading(false);
    }
  };

  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    
    if (!inquiryData.customerName || !inquiryData.phone || !inquiryData.email || !inquiryData.message) {
      toast.error('Please fill all required fields');
      return;
    }

    try {
      const response = await api.post('/inquiries', {
        ...inquiryData,
        productId: product._id,
        productName: product.name
      });

      if (response.data.success) {
        toast.success('Inquiry submitted successfully! We will contact you soon.');
        setInquiryData({
          customerName: '',
          phone: '',
          email: '',
          message: ''
        });
        setShowInquiryForm(false);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to submit inquiry');
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const handleWhatsAppInquiry = () => {
    const message = `Hi! I'm interested in ${product.name}. Price: ${formatPrice(product.price)}. Please provide more details.`;
    const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader size="large" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h2>
          <Link to="/products" className="text-wood-600 hover:text-wood-700">
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const imageUrl = product.image 
    ? `${import.meta.env.VITE_UPLOADS_URL}/${product.image}`
    : `https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop`;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <ol className="flex items-center space-x-2 text-sm text-gray-600">
            <li>
              <Link to="/home" className="hover:text-wood-600">Home</Link>
            </li>
            <li>/</li>
            <li>
              <Link to="/products" className="hover:text-wood-600">Products</Link>
            </li>
            <li>/</li>
            <li className="text-gray-900">{product.name}</li>
          </ol>
        </nav>

        {/* Product Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Product Images */}
          <div>
            <div className="bg-white rounded-lg overflow-hidden shadow-lg">
              <img
                src={imageUrl}
                alt={product.name}
                className="w-full h-[500px] object-cover"
                onError={(e) => {
                  e.target.src = 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&h=600&fit=crop';
                }}
              />
            </div>
            
            {/* Action Buttons */}
            <div className="flex gap-4 mt-6">
              <button
                onClick={handleWhatsAppInquiry}
                className="flex-1 bg-green-500 text-white py-3 rounded-lg hover:bg-green-600 transition-colors font-medium flex items-center justify-center"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp Inquiry
              </button>
              <button
                onClick={() => setShowInquiryForm(!showInquiryForm)}
                className="flex-1 bg-wood-600 text-white py-3 rounded-lg hover:bg-wood-700 transition-colors font-medium flex items-center justify-center"
              >
                <Send className="w-5 h-5 mr-2" />
                Send Inquiry
              </button>
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="bg-white rounded-lg p-6 shadow-lg">
              {/* Category Badge */}
              <div className="mb-4">
                <span className="inline-block bg-wood-100 text-wood-700 px-3 py-1 rounded-md text-sm font-medium">
                  {product.category}
                </span>
                {product.isFeatured && (
                  <span className="ml-2 inline-block bg-yellow-100 text-yellow-700 px-3 py-1 rounded-md text-sm font-medium">
                    Featured
                  </span>
                )}
              </div>

              {/* Product Name */}
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>

              {/* Rating */}
              <div className="flex items-center mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <span className="ml-2 text-gray-600">(4.5 out of 5)</span>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="text-3xl font-bold text-wood-700">
                  {formatPrice(product.price)}
                </div>
                <p className="text-gray-600 text-sm mt-1">
                  {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
                </p>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
                <p className="text-gray-600">{product.description}</p>
              </div>

              {/* Product Details */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Product Details</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center">
                    <span className="text-gray-600 mr-2">Material:</span>
                    <span className="font-medium">{product.material}</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-gray-600 mr-2">Size:</span>
                    <span className="font-medium">{product.size}</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-gray-600 mr-2">Color:</span>
                    <span className="font-medium">{product.color}</span>
                  </div>
                  <div className="flex items-center">
                    <span className="text-gray-600 mr-2">Category:</span>
                    <span className="font-medium">{product.category}</span>
                  </div>
                </div>
              </div>

              {/* Warranty & Delivery */}
              <div className="border-t pt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center">
                    <Shield className="w-5 h-5 text-wood-600 mr-3" />
                    <div>
                      <p className="font-medium text-gray-900">Warranty</p>
                      <p className="text-sm text-gray-600">{product.warranty}</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Truck className="w-5 h-5 text-wood-600 mr-3" />
                    <div>
                      <p className="font-medium text-gray-900">Delivery</p>
                      <p className="text-sm text-gray-600">{product.deliveryInfo}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Inquiry Form */}
        {showInquiryForm && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Send Inquiry for {product.name}</h3>
            <form onSubmit={handleInquirySubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    value={inquiryData.customerName}
                    onChange={(e) => setInquiryData({...inquiryData, customerName: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wood-500 focus:border-wood-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    value={inquiryData.phone}
                    onChange={(e) => setInquiryData({...inquiryData, phone: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wood-500 focus:border-wood-500"
                    required
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={inquiryData.email}
                  onChange={(e) => setInquiryData({...inquiryData, email: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wood-500 focus:border-wood-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Message *
                </label>
                <textarea
                  value={inquiryData.message}
                  onChange={(e) => setInquiryData({...inquiryData, message: e.target.value})}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-wood-500 focus:border-wood-500"
                  placeholder="Please let us know your requirements..."
                  required
                />
              </div>
              <div className="flex gap-4">
                <button
                  type="submit"
                  className="bg-wood-600 text-white px-6 py-2 rounded-lg hover:bg-wood-700 transition-colors font-medium"
                >
                  Submit Inquiry
                </button>
                <button
                  type="button"
                  onClick={() => setShowInquiryForm(false)}
                  className="bg-gray-200 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-300 transition-colors font-medium"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Contact Info */}
        <div className="bg-wood-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Need More Information?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center">
              <Phone className="w-5 h-5 text-wood-600 mr-3" />
              <div>
                <p className="font-medium text-gray-900">Call Us</p>
                <p className="text-gray-600">+91 98765 43210</p>
              </div>
            </div>
            <div className="flex items-center">
              <Mail className="w-5 h-5 text-wood-600 mr-3" />
              <div>
                <p className="font-medium text-gray-900">Email Us</p>
                <p className="text-gray-600">info@furnitureshop.com</p>
              </div>
            </div>
            <div className="flex items-center">
              <MapPin className="w-5 h-5 text-wood-600 mr-3" />
              <div>
                <p className="font-medium text-gray-900">Visit Us</p>
                <p className="text-gray-600">Mumbai, Maharashtra</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
