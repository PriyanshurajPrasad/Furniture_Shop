# Furniture Shop Backend API

A complete MERN backend API for a Furniture Shop Website with authentication, product management, inquiries, and reviews.

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **cors** - Cross-origin resource sharing
- **dotenv** - Environment variables
- **multer** - Image upload handling
- **express-validator** - Input validation

## Features

- ✅ User Authentication (Register/Login)
- ✅ Role-based Access Control (Admin/Customer)
- ✅ Product Management (CRUD Operations)
- ✅ Product Search & Filtering
- ✅ Image Upload for Products
- ✅ Customer Inquiry System
- ✅ Review System
- ✅ Featured Products
- ✅ Pagination Support
- ✅ Input Validation
- ✅ Error Handling
- ✅ CORS Setup

## Project Structure

```
furniture-shop-backend/
├── src/
│   ├── config/
│   │   └── db.js                 # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js     # Auth logic
│   │   ├── productController.js # Product logic
│   │   ├── inquiryController.js # Inquiry logic
│   │   └── reviewController.js  # Review logic
│   ├── models/
│   │   ├── User.js               # User model
│   │   ├── Product.js            # Product model
│   │   ├── Inquiry.js            # Inquiry model
│   │   └── Review.js             # Review model
│   ├── routes/
│   │   ├── authRoutes.js         # Auth routes
│   │   ├── productRoutes.js      # Product routes
│   │   ├── inquiryRoutes.js      # Inquiry routes
│   │   └── reviewRoutes.js       # Review routes
│   ├── middleware/
│   │   ├── authMiddleware.js     # JWT auth middleware
│   │   ├── errorMiddleware.js    # Error handling
│   │   └── uploadMiddleware.js   # Image upload
│   ├── seeds/
│   │   └── seed.js               # Sample data
│   ├── uploads/                  # Image uploads folder
│   └── server.js                 # Main server file
├── .env                          # Environment variables
├── .gitignore                    # Git ignore file
├── package.json                  # Dependencies and scripts
└── README.md                     # This file
```

## Setup Instructions

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (installed locally or MongoDB Atlas)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd furniture-shop-backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Setup environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/furniture_shop
   JWT_SECRET=your_secret_key_here_change_in_production
   FRONTEND_URL=http://localhost:5173
   ```

4. **Start MongoDB**
   
   Make sure MongoDB is running on your system:
   - **Local MongoDB**: Start the MongoDB service
   - **MongoDB Atlas**: Update the `MONGO_URI` in your `.env` file

5. **Seed the database (optional)**
   
   To populate the database with sample products and create an admin user:
   ```bash
   npm run seed
   ```

   **Default Admin Credentials:**
   - Email: `admin@furnitureshop.com`
   - Password: `admin123`

6. **Start the server**
   
   For development:
   ```bash
   npm run dev
   ```
   
   For production:
   ```bash
   npm start
   ```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/auth/register` | Register new user | Public |
| POST | `/api/auth/login` | Login user | Public |
| GET | `/api/auth/profile` | Get user profile | Private |

### Products

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/products` | Get all products with filters | Public |
| GET | `/api/products/:id` | Get single product | Public |
| POST | `/api/products` | Create product | Admin |
| PUT | `/api/products/:id` | Update product | Admin |
| DELETE | `/api/products/:id` | Delete product | Admin |
| GET | `/api/products/featured/list` | Get featured products | Public |

**Product Query Parameters:**
- `search` - Search by name or description
- `category` - Filter by category (Sofa, Bed, Dining Table, etc.)
- `minPrice` - Minimum price filter
- `maxPrice` - Maximum price filter
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `sortBy` - Sort field (default: createdAt)
- `sortOrder` - Sort order: asc/desc (default: desc)

**Example:**
```
GET /api/products?search=sofa&category=Sofa&minPrice=5000&maxPrice=50000&page=1&limit=5
```

### Inquiries

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/inquiries` | Create inquiry | Public |
| GET | `/api/inquiries` | Get all inquiries | Admin |
| GET | `/api/inquiries/:id` | Get single inquiry | Admin |
| PUT | `/api/inquiries/:id/status` | Update inquiry status | Admin |
| DELETE | `/api/inquiries/:id` | Delete inquiry | Admin |

### Reviews

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/reviews` | Create review | Public |
| GET | `/api/reviews` | Get all reviews | Public |
| DELETE | `/api/reviews/:id` | Delete review | Admin |

### Utility

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/api/health` | Health check | Public |
| GET | `/` | API info | Public |

## Product Categories

- Sofa
- Bed
- Dining Table
- Wardrobe
- Office Chair
- Center Table
- Custom Furniture

## Error Handling

The API uses centralized error handling with the following response format:

```json
{
  "success": false,
  "message": "Error description",
  "errors": [] // Validation errors (if applicable)
}
```

## Image Upload

- Products can have images uploaded via `multipart/form-data`
- Image field name: `image`
- Supported formats: JPG, JPEG, PNG, GIF, etc.
- Maximum file size: 5MB
- Images are stored in `/src/uploads/` directory
- Access images via: `http://localhost:5000/uploads/[filename]`

## Authentication

The API uses JWT (JSON Web Tokens) for authentication:

1. **Login**: Receive a JWT token upon successful login
2. **Authorization**: Include the token in the Authorization header:
   ```
   Authorization: Bearer <your-jwt-token>
   ```
3. **Token Expiry**: Tokens expire after 30 days

## Validation

All inputs are validated using `express-validator`:

- Required fields are checked
- Email format validation
- Phone number format validation
- Price must be a positive number
- Rating must be between 1-5
- String length limits are enforced

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| MONGO_URI | MongoDB connection string | mongodb://127.0.0.1:27017/furniture_shop |
| JWT_SECRET | JWT secret key | your_secret_key_here |
| FRONTEND_URL | Frontend URL for CORS | http://localhost:5173 |

## Development Scripts

```bash
# Start server in development mode with nodemon
npm run dev

# Start server in production mode
npm start

# Seed database with sample data
npm run seed
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For any issues or questions, please create an issue in the repository or contact the development team.

---

**Note**: This is a backend API only. You'll need to create a frontend application (React, Vue, Angular, etc.) to consume these APIs.
