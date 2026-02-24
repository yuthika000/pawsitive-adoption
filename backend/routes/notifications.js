const express = require('express');
const {
  getNotifications,
  markAsRead,
  clearNotifications
} = require('../controllers/notificationController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

// All routes are admin only
router.use(protect);
router.use(authorize('ADMIN'));

router.get('/', getNotifications);
router.patch('/:id/read', markAsRead);
router.delete('/', clearNotifications);

module.exports = router;
