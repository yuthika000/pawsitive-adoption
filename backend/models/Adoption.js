const mongoose = require('mongoose');

const adoptionSchema = new mongoose.Schema({
  pet: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Pet',
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  adoptionDate: {
    type: Date,
    default: Date.now
  },
  bookingDate: {
    type: Date,
    required: true
  },
  status: {
    type: String,
    enum: ['PENDING', 'APPROVED', 'COMPLETED'],
    default: 'PENDING'
  },
  adminNotes: {
    type: String,
    maxlength: 500
  },
  emailSent: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
});

// Index for efficient queries
adoptionSchema.index({ pet: 1 });
adoptionSchema.index({ user: 1 });
adoptionSchema.index({ status: 1 });

module.exports = mongoose.model('Adoption', adoptionSchema);
