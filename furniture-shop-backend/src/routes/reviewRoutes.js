import express from 'express';
import { body } from 'express-validator';
import {
  createReview,
  getReviews,
  deleteReview
} from '../controllers/reviewController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Validation rules for review creation
const reviewValidation = [
  body('customerName')
    .trim()
    .notEmpty()
    .withMessage('Customer name is required')
    .isLength({ max: 100 })
    .withMessage('Customer name cannot exceed 100 characters'),
  body('rating')
    .isInt({ min: 1, max: 5 })
    .withMessage('Rating must be between 1 and 5'),
  body('comment')
    .trim()
    .notEmpty()
    .withMessage('Comment is required')
    .isLength({ max: 500 })
    .withMessage('Comment cannot exceed 500 characters'),
  body('productId')
    .optional()
    .isMongoId()
    .withMessage('Invalid product ID')
];

// Public routes
router.post('/', reviewValidation, createReview);
router.get('/', getReviews);

// Protected admin routes
router.delete('/:id', protect, admin, deleteReview);

export default router;
