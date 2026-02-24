const mongoose = require('mongoose');

const petSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Pet name is required'],
    trim: true,
    maxlength: [50, 'Name cannot exceed 50 characters']
  },
  animalType: {
    type: String,
    required: [true, 'Animal type is required'],
    enum: ['Dog', 'Cat', 'Rabbit', 'Bird', 'Other'],
    default: 'Dog'
  },
  breed: {
    type: String,
    required: [true, 'Breed is required'],
    trim: true,
    maxlength: [50, 'Breed cannot exceed 50 characters']
  },
  gender: {
    type: String,
    required: [true, 'Gender is required'],
    enum: ['Male', 'Female']
  },
  color: {
    type: String,
    required: [true, 'Color is required'],
    trim: true,
    maxlength: [30, 'Color cannot exceed 30 characters']
  },
  age: {
    type: String,
    required: [true, 'Age is required'],
    trim: true,
    maxlength: [20, 'Age description cannot exceed 20 characters']
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  image: {
    type: String,
    default: 'default-pet.jpg'
  },
  status: {
    type: String,
    enum: ['Available', 'Booked', 'Adopted'],
    default: 'Available'
  },
  bookedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  },
  bookedAt: {
    type: Date
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for searching
petSchema.index({ animalType: 1, breed: 1, gender: 1, status: 1 });

module.exports = mongoose.model('Pet', petSchema);
