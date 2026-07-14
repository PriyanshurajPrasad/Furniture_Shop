import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Package, 
  MessageSquare, 
  Star, 
  Users, 
  TrendingUp,
  ArrowRight,
  ShoppingCart,
  Eye,
  Clock
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import api from '../api/axios.js';
import Loader from '../components/Loader.jsx';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalInquiries: 0,
    totalReviews: 0,
    pendingInquiries: 0
  });
  const [recentInquiries, setRecentInquiries] = useState([]);
  const [recentReviews, setRecentReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Fetch products count
      const productsResponse = await api.get('/products?limit=1');
      const productsCount = productsResponse.data.data.pagination?.total || 0;

      // Fetch inquiries
      const inquiriesResponse = await api.get('/inquiries?limit=5');
      const inquiries = inquiriesResponse.data.data.inquiries || [];
      const pendingCount = inquiries.filter(i => i.status === 'pending').length;

      // Fetch reviews
      const reviewsResponse = await api.get('/reviews?limit=5');
      const reviews = reviewsResponse.data.data.reviews || [];

      setStats({
        totalProducts: productsCount,
        totalInquiries: inquiriesResponse.data.data.pagination?.total || 0,
        totalReviews: reviewsResponse.data.data.pagination?.total || 0,
        pendingInquiries: pendingCount
      });

      setRecentInquiries(inquiries.slice(0, 3));
      setRecentReviews(reviews.slice(0, 3));
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader size="large" />
      </div>
    );
  }

  const statCards = [
    {
      title: 'Total Products',
      value: stats.totalProducts,
      icon: <Package className="w-8 h-8" />,
      color: 'bg-blue-500',
      link: '/admin/products'
    },
    {
      title: 'Total Inquiries',
      value: stats.totalInquiries,
      icon: <MessageSquare className="w-8 h-8" />,
      color: 'bg-green-500',
      link: '/admin/inquiries'
    },
    {
      title: 'Total Reviews',
      value: stats.totalReviews,
      icon: <Star className="w-8 h-8" />,
      color: 'bg-yellow-500',
      link: '/admin/reviews'
    },
    {
      title: 'Pending Inquiries',
      value: stats.pendingInquiries,
      icon: <Clock className="w-8 h-8" />,
      color: 'bg-red-500',
      link: '/admin/inquiries'
    }
  ];

  const quickActions = [
    {
      title: 'Add New Product',
      description: 'Create a new product listing',
      icon: <Package className="w-6 h-6" />,
      link: '/admin/products/add',
      color: 'bg-wood-600'
    },
    {
      title: 'View All Inquiries',
      description: 'Manage customer inquiries',
      icon: <MessageSquare className="w-6 h-6" />,
      link: '/admin/inquiries',
      color: 'bg-green-600'
    },
    {
      title: 'Manage Reviews',
      description: 'Review and moderate customer feedback',
      icon: <Star className="w-6 h-6" />,
      link: '/admin/reviews',
      color: 'bg-yellow-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">
            Welcome back, {user?.name}! Here's what's happening with your furniture shop today.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((stat, index) => (
            <Link
              key={index}
              to={stat.link}
              className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                </div>
                <div className={`${stat.color} text-white p-3 rounded-lg`}>
                  {stat.icon}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {quickActions.map((action, index) => (
              <Link
                key={index}
                to={action.link}
                className="border border-gray-200 rounded-lg p-4 hover:border-wood-300 hover:bg-wood-50 transition-colors"
              >
                <div className={`${action.color} text-white p-2 rounded-lg inline-block mb-3`}>
                  {action.icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">{action.title}</h3>
                <p className="text-sm text-gray-600">{action.description}</p>
              </Link>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Inquiries */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">Recent Inquiries</h2>
              <Link
                to="/admin/inquiries"
                className="text-wood-600 hover:text-wood-700 text-sm font-medium"
              >
                View All
              </Link>
            </div>
            
            {recentInquiries.length > 0 ? (
              <div className="space-y-4">
                {recentInquiries.map((inquiry) => (
                  <div key={inquiry._id} className="border-b pb-4 last:border-b-0">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{inquiry.customerName}</p>
                        <p className="text-sm text-gray-600">{inquiry.productName}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          {new Date(inquiry.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        inquiry.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                        inquiry.status === 'contacted' ? 'bg-blue-100 text-blue-700' :
                        'bg-green-100 text-green-700'
                      }`}>
                        {inquiry.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <MessageSquare className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p>No inquiries yet</p>
              </div>
            )}
          </div>

          {/* Recent Reviews */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">Recent Reviews</h2>
              <Link
                to="/admin/reviews"
                className="text-wood-600 hover:text-wood-700 text-sm font-medium"
              >
                View All
              </Link>
            </div>
            
            {recentReviews.length > 0 ? (
              <div className="space-y-4">
                {recentReviews.map((review) => (
                  <div key={review._id} className="border-b pb-4 last:border-b-0">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{review.customerName}</p>
                        <div className="flex items-center mt-1">
                          {[...Array(review.rating)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                          ))}
                        </div>
                        <p className="text-sm text-gray-600 mt-1 line-clamp-2">{review.comment}</p>
                        <p className="text-xs text-gray-500 mt-1">
                          {new Date(review.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Star className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                <p>No reviews yet</p>
              </div>
            )}
          </div>
        </div>

        {/* Performance Overview */}
        <div className="bg-white rounded-lg shadow-md p-6 mt-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Performance Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <TrendingUp className="w-8 h-8 text-green-500" />
              </div>
              <p className="text-2xl font-bold text-gray-900">Active</p>
              <p className="text-sm text-gray-600">System Status</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Users className="w-8 h-8 text-blue-500" />
              </div>
              <p className="text-2xl font-bold text-gray-900">24/7</p>
              <p className="text-sm text-gray-600">Support Available</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <ShoppingCart className="w-8 h-8 text-wood-600" />
              </div>
              <p className="text-2xl font-bold text-gray-900">Ready</p>
              <p className="text-sm text-gray-600">For Orders</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
