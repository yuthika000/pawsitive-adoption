const express = require('express');
const multer = require('multer');
const { body } = require('express-validator');
const {
  getPets,
  getPet,
  createPet,
  updatePet,
  deletePet,
  bookPet,
  getBookedPets,
  markAsAdopted,
  getAllPets
} = require('../controllers/petController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// File upload configuration
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ 
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB limit
  },
  fileFilter: function (req, file, cb) {
    const allowedTypes = /jpeg|jpg|png|gif/;
    const extname = allowedTypes.test(file.originalname.toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  }
});

// Validation middleware
const petValidation = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Pet name is required')
    .isLength({ max: 50 })
    .withMessage('Name cannot exceed 50 characters'),
  body('animalType')
    .isIn(['Dog', 'Cat', 'Rabbit', 'Bird', 'Other'])
    .withMessage('Invalid animal type'),
  body('breed')
    .trim()
    .notEmpty()
    .withMessage('Breed is required')
    .isLength({ max: 50 })
    .withMessage('Breed cannot exceed 50 characters'),
  body('gender')
    .isIn(['Male', 'Female'])
    .withMessage('Gender must be Male or Female'),
  body('color')
    .trim()
    .notEmpty()
    .withMessage('Color is required')
    .isLength({ max: 30 })
    .withMessage('Color cannot exceed 30 characters'),
  body('age')
    .trim()
    .notEmpty()
    .withMessage('Age is required')
    .isLength({ max: 20 })
    .withMessage('Age description cannot exceed 20 characters'),
  body('description')
    .trim()
    .notEmpty()
    .withMessage('Description is required')
    .isLength({ max: 500 })
    .withMessage('Description cannot exceed 500 characters')
];

// Public routes
router.get('/', getPets);
router.get('/:id', getPet);

// Customer routes
router.patch('/:id/book', protect, bookPet);

// Admin only routes
router.post('/', protect, authorize('ADMIN'), upload.single('image'), petValidation, createPet);
router.put('/:id', protect, authorize('ADMIN'), upload.single('image'), petValidation, updatePet);
router.delete('/:id', protect, authorize('ADMIN'), deletePet);
router.patch('/:id/adopt', protect, markAsAdopted); // Admin final adoption
router.get('/admin/all', protect, authorize('ADMIN'), getAllPets);
router.get('/booked', protect, authorize('ADMIN'), getBookedPets);

module.exports = router;
