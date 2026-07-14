import express from 'express';
import { body } from 'express-validator';
import {
  createInquiry,
  getInquiries,
  getInquiryById,
  updateInquiryStatus,
  deleteInquiry
} from '../controllers/inquiryController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Validation rules for inquiry creation
const inquiryValidation = [
  body('customerName')
    .trim()
    .notEmpty()
    .withMessage('Customer name is required')
    .isLength({ max: 100 })
    .withMessage('Customer name cannot exceed 100 characters'),
  body('phone')
    .notEmpty()
    .withMessage('Phone number is required')
    .matches(/^[\d\s\-\+\(\)]+$/)
    .withMessage('Please enter a valid phone number'),
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Please provide a valid email'),
  body('productId')
    .notEmpty()
    .withMessage('Product ID is required')
    .isMongoId()
    .withMessage('Invalid product ID'),
  body('message')
    .trim()
    .notEmpty()
    .withMessage('Message is required')
    .isLength({ max: 500 })
    .withMessage('Message cannot exceed 500 characters')
];

// Validation for status update
const statusValidation = [
  body('status')
    .isIn(['pending', 'contacted', 'completed'])
    .withMessage('Status must be pending, contacted, or completed')
];

// Public routes
router.post('/', inquiryValidation, createInquiry);

// Protected admin routes
router.get('/', protect, admin, getInquiries);
router.get('/:id', protect, admin, getInquiryById);
router.put('/:id/status', protect, admin, statusValidation, updateInquiryStatus);
router.delete('/:id', protect, admin, deleteInquiry);

export default router;
