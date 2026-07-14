import dotenv from 'dotenv';
import mongoose from 'mongoose';
import Product from '../models/Product.js';
import User from '../models/User.js';

// Load environment variables
dotenv.config();

// Sample products data
const sampleProducts = [
  {
    name: 'Royal Wooden Sofa Set',
    category: 'Sofa',
    price: 45000,
    description: 'Luxurious 3-seater wooden sofa set with premium fabric upholstery. Perfect for your living room with elegant design and superior comfort.',
    material: 'Solid Wood + Premium Fabric',
    size: '3 Seater: 84" x 36" x 32"',
    color: 'Brown',
    warranty: '5 Years',
    deliveryInfo: 'Free delivery within 7-10 business days',
    stock: 15,
    isFeatured: true
  },
  {
    name: 'King Size Bed with Storage',
    category: 'Bed',
    price: 35000,
    description: 'Spacious king size bed with built-in storage compartments. Made from high-quality engineered wood with modern design.',
    material: 'Engineered Wood',
    size: 'King: 78" x 84" x 36"',
    color: 'Walnut',
    warranty: '3 Years',
    deliveryInfo: 'Free installation and delivery within 5-7 days',
    stock: 8,
    isFeatured: true
  },
  {
    name: '6-Seater Dining Table Set',
    category: 'Dining Table',
    price: 28000,
    description: 'Elegant 6-seater dining table with comfortable chairs. Perfect for family gatherings and dinner parties.',
    material: 'Solid Wood + Cushioned Seats',
    size: 'Table: 72" x 36" x 30", Chairs: 18" x 18" x 36"',
    color: 'Mahogany',
    warranty: '4 Years',
    deliveryInfo: 'Free assembly and delivery within 7 days',
    stock: 12,
    isFeatured: false
  },
  {
    name: 'Modern Wardrobe with Mirror',
    category: 'Wardrobe',
    price: 22000,
    description: 'Spacious 3-door wardrobe with full-length mirror and multiple storage compartments. Organized storage solution.',
    material: 'Engineered Wood + Mirror',
    size: '84" x 48" x 24"',
    color: 'White',
    warranty: '3 Years',
    deliveryInfo: 'Free installation within 5-7 days',
    stock: 10,
    isFeatured: false
  },
  {
    name: 'Ergonomic Office Chair',
    category: 'Office Chair',
    price: 8500,
    description: 'Comfortable ergonomic office chair with lumbar support and adjustable height. Perfect for long working hours.',
    material: 'Mesh + Foam + Metal Base',
    size: '26" x 26" x 42" (adjustable)',
    color: 'Black',
    warranty: '2 Years',
    deliveryInfo: 'Delivered within 3-5 business days',
    stock: 25,
    isFeatured: false
  },
  {
    name: 'Glass Center Table',
    category: 'Center Table',
    price: 12000,
    description: 'Modern glass center table with stainless steel legs. Elegant design perfect for contemporary living rooms.',
    material: 'Tempered Glass + Stainless Steel',
    size: '48" x 24" x 18"',
    color: 'Clear Glass + Silver',
    warranty: '2 Years',
    deliveryInfo: 'Free delivery within 4-6 days',
    stock: 18,
    isFeatured: true
  },
  {
    name: 'Custom Modular Kitchen Cabinet',
    category: 'Custom Furniture',
    price: 75000,
    description: 'Custom-designed modular kitchen cabinet set with premium finishes. Tailored to your kitchen space and requirements.',
    material: 'Plywood + Laminate Finish',
    size: 'Custom (Standard: 120" x 72" x 24")',
    color: 'Various Options Available',
    warranty: '5 Years',
    deliveryInfo: 'Custom manufacturing takes 15-20 days',
    stock: 3,
    isFeatured: false
  },
  {
    name: 'Luxury Recliner Sofa',
    category: 'Sofa',
    price: 55000,
    description: 'Premium leather recliner sofa with built-in cup holders and USB charging ports. Ultimate comfort experience.',
    material: 'Genuine Leather + Metal Frame',
    size: '2 Seater: 72" x 38" x 40"',
    color: 'Black',
    warranty: '5 Years',
    deliveryInfo: 'Free delivery and installation within 10 days',
    stock: 6,
    isFeatured: true
  }
];

// Sample admin user
const sampleAdmin = {
  name: 'Admin User',
  email: 'admin@furnitureshop.com',
  password: 'admin123',
  role: 'admin'
};

// Seed function
const seedData = async () => {
  try {
    // Connect to database
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Product.deleteMany({});
    await User.deleteMany({});
    console.log('Cleared existing data');

    // Create admin user
    const admin = await User.create(sampleAdmin);
    console.log('Created admin user:', admin.email);

    // Create products
    const products = await Product.insertMany(sampleProducts);
    console.log(`Created ${products.length} products`);

    // Display created products
    console.log('\n=== Sample Products Created ===');
    products.forEach((product, index) => {
      console.log(`${index + 1}. ${product.name} - ₹${product.price}`);
    });

    console.log('\n=== Admin Login Details ===');
    console.log('Email: admin@furnitureshop.com');
    console.log('Password: admin123');

    console.log('\nSeed completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

// Run the seed
seedData();
