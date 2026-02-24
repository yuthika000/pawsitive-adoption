const Notification = require('../models/Notification');

// @desc    Get all notifications for admin
// @route   GET /api/notifications
// @access  Private/Admin
const getNotifications = async (req, res, next) => {
  try {
    const notifications = await Notification.find({})
      .populate('relatedPet', 'name breed')
      .populate('relatedUser', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: notifications.length,
      data: notifications
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Mark notification as read
// @route   PATCH /api/notifications/:id/read
// @access  Private/Admin
const markAsRead = async (req, res, next) => {
  try {
    const notification = await Notification.findById(req.params.id);

    if (!notification) {
      return res.status(404).json({
        success: false,
        message: 'Notification not found'
      });
    }

    notification.isRead = true;
    await notification.save();

    res.status(200).json({
      success: true,
      data: notification
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Clear all notifications
// @route   DELETE /api/notifications
// @access  Private/Admin
const clearNotifications = async (req, res, next) => {
  try {
    await Notification.deleteMany({});

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getNotifications,
  markAsRead,
  clearNotifications
};
