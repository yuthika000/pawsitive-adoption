const express = require('express');
const {
  getAdoptions,
  getMyAdoptions
} = require('../controllers/petController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// Admin routes
router.get('/', protect, authorize('ADMIN'), getAdoptions);

// Customer routes
router.get('/my-adoptions', protect, getMyAdoptions);

module.exports = router;
