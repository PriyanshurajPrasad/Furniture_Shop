# Furniture Shop Frontend

A modern, responsive React frontend for the Furniture Shop Website, built with Vite, Tailwind CSS, and connected to a Node.js/Express backend.

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client for API requests
- **Lucide React** - Icon library
- **React Hot Toast** - Toast notifications

## Features

### 🏠 Public Pages
- **Home** - Hero section, featured products, categories, testimonials
- **Products** - Product listing with search, filtering, and pagination
- **Product Details** - Detailed product view with inquiry forms
- **About** - Company story and information
- **Gallery** - Visual showcase of furniture products
- **Contact** - Contact form and business information
- **Login** - User authentication

### 🛡️ Admin Panel
- **Dashboard** - Overview statistics and quick actions
- **Product Management** - CRUD operations for products
- **Add/Edit Products** - Form with image upload support
- **Inquiry Management** - View and manage customer inquiries
- **Review Management** - Moderate customer reviews

### 🎨 Design Features
- **Responsive Design** - Works on all device sizes
- **Modern UI** - Clean, professional furniture shop theme
- **Warm Color Scheme** - Brown, beige, cream, and wood tones
- **Interactive Elements** - Hover effects, transitions, and animations
- **Loading States** - Proper loading indicators
- **Error Handling** - User-friendly error messages

## Project Structure

```
furniture-shop-frontend/
├── src/
│   ├── api/
│   │   └── axios.js              # Axios configuration
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx            # Navigation component
│   │   ├── Footer.jsx            # Footer component
│   │   ├── ProductCard.jsx       # Product card component
│   │   ├── ProtectedRoute.jsx    # Route protection
│   │   └── Loader.jsx            # Loading spinner
│   ├── context/
│   │   └── AuthContext.jsx       # Authentication context
│   ├── pages/
│   │   ├── Home.jsx              # Home page
│   │   ├── Products.jsx          # Products listing
│   │   ├── ProductDetails.jsx    # Product details
│   │   ├── About.jsx             # About page
│   │   ├── Gallery.jsx           # Gallery page
│   │   ├── Contact.jsx           # Contact page
│   │   ├── Login.jsx             # Login page
│   │   ├── AdminDashboard.jsx    # Admin dashboard
│   │   ├── AdminProducts.jsx     # Admin products management
│   │   ├── AddProduct.jsx        # Add new product
│   │   ├── EditProduct.jsx       # Edit existing product
│   │   ├── AdminInquiries.jsx    # Admin inquiries management
│   │   └── AdminReviews.jsx      # Admin reviews management
│   ├── App.jsx                   # Main App component
│   ├── main.jsx                  # App entry point
│   └── index.css                 # Global styles
├── .env                          # Environment variables
├── .gitignore                    # Git ignore file
├── index.html                    # HTML template
├── package.json                  # Dependencies and scripts
├── postcss.config.js             # PostCSS configuration
├── tailwind.config.js            # Tailwind CSS configuration
├── vite.config.js                # Vite configuration
└── README.md                     # This file
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Backend server running on localhost:5000

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Environment Setup**
   
   Create a `.env` file in the root directory:
   ```env
   VITE_API_BASE_URL=http://localhost:5000/api
   VITE_UPLOADS_URL=http://localhost:5000/uploads
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Build for Production**
   ```bash
   npm run build
   ```

5. **Preview Production Build**
   ```bash
   npm run preview
   ```

## API Integration

The frontend is designed to work with the Furniture Shop Backend API:

### Authentication
- **Login**: `POST /api/auth/login`
- **Register**: `POST /api/auth/register`
- **Profile**: `GET /api/auth/profile`

### Products
- **Get Products**: `GET /api/products`
- **Get Product**: `GET /api/products/:id`
- **Create Product**: `POST /api/products` (Admin only)
- **Update Product**: `PUT /api/products/:id` (Admin only)
- **Delete Product**: `DELETE /api/products/:id` (Admin only)
- **Featured Products**: `GET /api/products/featured/list`

### Inquiries
- **Create Inquiry**: `POST /api/inquiries`
- **Get Inquiries**: `GET /api/inquiries` (Admin only)
- **Update Status**: `PUT /api/inquiries/:id/status` (Admin only)
- **Delete Inquiry**: `DELETE /api/inquiries/:id` (Admin only)

### Reviews
- **Create Review**: `POST /api/reviews`
- **Get Reviews**: `GET /api/reviews`
- **Delete Review**: `DELETE /api/reviews/:id` (Admin only)

## Key Features

### 🔐 Authentication
- JWT token-based authentication
- Protected routes for admin access
- Automatic token refresh
- Logout functionality

### 📦 Product Management
- Image upload with preview
- Form validation
- Search and filtering
- Pagination support
- Stock management
- Featured products

### 💬 Customer Interactions
- Inquiry submission forms
- WhatsApp integration
- Contact form
- Review system

### 🎨 UI/UX
- Responsive design
- Loading states
- Error handling
- Toast notifications
- Smooth transitions
- Professional furniture theme

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_BASE_URL` | Backend API base URL | `http://localhost:5000/api` |
| `VITE_UPLOADS_URL` | File uploads base URL | `http://localhost:5000/uploads` |

## Development Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Troubleshooting

### Common Issues

1. **API Connection Errors**
   - Ensure backend server is running on localhost:5000
   - Check environment variables in `.env` file
   - Verify CORS configuration in backend

2. **Image Upload Issues**
   - Check file size limits (5MB max)
   - Ensure uploads directory exists in backend
   - Verify multer configuration

3. **Authentication Problems**
   - Clear browser localStorage
   - Check JWT token expiration
   - Verify backend JWT secret

4. **Styling Issues**
   - Ensure Tailwind CSS is properly installed
   - Check PostCSS configuration
   - Verify Vite build process

## Performance Considerations

- Image optimization for product photos
- Lazy loading for product lists
- Code splitting for admin panel
- Optimized bundle size
- Efficient API calls with caching

## Security Features

- JWT token authentication
- Protected admin routes
- Input validation
- XSS prevention
- CSRF protection
- Secure file uploads

## Deployment

### Frontend Deployment Options
1. **Vercel** - Recommended for React apps
2. **Netlify** - Static site hosting
3. **GitHub Pages** - Free hosting for static sites
4. **AWS S3 + CloudFront** - Scalable hosting
5. **DigitalOcean** - VPS hosting

### Production Checklist
- [ ] Update environment variables
- [ ] Optimize images
- [ ] Enable HTTPS
- [ ] Configure domain
- [ ] Set up monitoring
- [ ] Test all functionality

## License

This project is licensed under the MIT License.

## Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

---

**Note**: This frontend is designed to work specifically with the Furniture Shop Backend. Make sure the backend is properly configured and running before starting the frontend development server.
