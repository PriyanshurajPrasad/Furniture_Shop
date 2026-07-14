import express from 'express';
import { body } from 'express-validator';
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getFeaturedProducts
} from '../controllers/productController.js';
import { protect, admin } from '../middleware/authMiddleware.js';
import { uploadSingleImage, handleMulterError } from '../middleware/uploadMiddleware.js';

const router = express.Router();

// Validation rules for product creation/update
const productValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Product name is required')
    .isLength({ max: 100 })
    .withMessage('Product name cannot exceed 100 characters'),
  body('category')
    .isIn(['Sofa', 'Bed', 'Dining Table', 'Wardrobe', 'Office Chair', 'Center Table', 'Custom Furniture'])
    .withMessage('Please select a valid category'),
  body('price')
    .isNumeric()
    .withMessage('Price must be a number')
    .isFloat({ min: 0 })
    .withMessage('Price cannot be negative'),
  body('description')
    .trim()
    .notEmpty()
    .withMessage('Description is required')
    .isLength({ max: 1000 })
    .withMessage('Description cannot exceed 1000 characters'),
  body('material')
    .trim()
    .notEmpty()
    .withMessage('Material is required'),
  body('size')
    .trim()
    .notEmpty()
    .withMessage('Size is required'),
  body('color')
    .trim()
    .notEmpty()
    .withMessage('Color is required'),
  body('warranty')
    .trim()
    .notEmpty()
    .withMessage('Warranty information is required'),
  body('deliveryInfo')
    .trim()
    .notEmpty()
    .withMessage('Delivery information is required'),
  body('stock')
    .isInt({ min: 0 })
    .withMessage('Stock must be a non-negative integer')
];

// Public routes
router.get('/featured/list', getFeaturedProducts);
router.get('/', getProducts);
router.get('/:id', getProductById);

// Protected admin routes
router.post('/', 
  protect, 
  admin, 
  uploadSingleImage, 
  handleMulterError, 
  productValidation, 
  createProduct
);

router.put('/:id', 
  protect, 
  admin, 
  uploadSingleImage, 
  handleMulterError, 
  productValidation, 
  updateProduct
);

router.delete('/:id', protect, admin, deleteProduct);

export default router;
