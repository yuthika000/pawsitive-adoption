const Pet = require('../models/Pet');
const User = require('../models/User');
const Notification = require('../models/Notification');
const Adoption = require('../models/Adoption');
const { sendAdoptionConfirmation, sendBookingConfirmation } = require('../services/emailServiceFallback');
const { validationResult } = require('express-validator');

// @desc    Get all available pets (with search functionality)
// @route   GET /api/pets
// @access  Public
const getPets = async (req, res, next) => {
  try {
    // Build query
    let query = { status: 'Available' };

    // Search filters
    if (req.query.animalType) {
      query.animalType = req.query.animalType;
    }

    if (req.query.breed) {
      query.breed = { $regex: req.query.breed, $options: 'i' };
    }

    if (req.query.gender) {
      query.gender = req.query.gender;
    }

    // Pagination
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const startIndex = (page - 1) * limit;

    const pets = await Pet.find(query)
      .sort({ createdAt: -1 })
      .skip(startIndex)
      .limit(limit);

    const total = await Pet.countDocuments(query);

    res.status(200).json({
      success: true,
      count: pets.length,
      total,
      pagination: {
        page,
        limit,
        pages: Math.ceil(total / limit)
      },
      data: pets
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single pet by ID
// @route   GET /api/pets/:id
// @access  Public
const getPet = async (req, res, next) => {
  try {
    const pet = await Pet.findById(req.params.id);

    if (!pet) {
      return res.status(404).json({
        success: false,
        message: 'Pet not found'
      });
    }

    res.status(200).json({
      success: true,
      data: pet
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new pet (Admin only)
// @route   POST /api/pets
// @access  Private/Admin
const createPet = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    // Handle file upload
    let imageUrl = '';
    if (req.file) {
      imageUrl = `/uploads/${req.file.filename}`;
    }

    const petData = {
      ...req.body,
      image: imageUrl || `https://picsum.photos/seed/${req.body.name + Date.now()}/600/400`
    };

    const pet = await Pet.create(petData);

    res.status(201).json({
      success: true,
      data: pet
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update pet (Admin only)
// @route   PUT /api/pets/:id
// @access  Private/Admin
const updatePet = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    let pet = await Pet.findById(req.params.id);

    if (!pet) {
      return res.status(404).json({
        success: false,
        message: 'Pet not found'
      });
    }

    pet = await Pet.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.status(200).json({
      success: true,
      data: pet
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete pet (Admin only)
// @route   DELETE /api/pets/:id
// @access  Private/Admin
const deletePet = async (req, res, next) => {
  try {
    const pet = await Pet.findById(req.params.id);

    if (!pet) {
      return res.status(404).json({
        success: false,
        message: 'Pet not found'
      });
    }

    await pet.deleteOne();

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Book pet (Customer action)
// @route   PATCH /api/pets/:id/book
// @access  Private
const bookPet = async (req, res, next) => {
  try {
    const pet = await Pet.findById(req.params.id);

    if (!pet) {
      return res.status(404).json({
        success: false,
        message: 'Pet not found'
      });
    }

    if (pet.status === 'Adopted' || pet.status === 'Booked') {
      return res.status(400).json({
        success: false,
        message: 'Pet is already booked or adopted'
      });
    }

    pet.status = 'Booked';
    pet.bookedBy = req.user._id;
    pet.bookedAt = new Date();
    await pet.save();

    // Create adoption record for booking
    try {
      await Adoption.create({
        pet: pet._id,
        user: req.user._id,
        bookingDate: pet.bookedAt,
        status: 'PENDING',
        emailSent: false
      });
      console.log('✅ Booking adoption record created for pet:', pet.name);
    } catch (adoptionError) {
      console.error('❌ Failed to create booking adoption record:', adoptionError);
    }

    // Create notification for admin
    try {
      const admin = await User.findOne({ role: 'ADMIN' });
      
      if (admin) {
        await Notification.create({
          type: 'ADOPTION_REQUEST',
          title: 'Pet Booking Request',
          message: `${req.user.name} has booked ${pet.name} (${pet.breed})`,
          relatedPet: pet._id,
          relatedUser: req.user._id,
          isRead: false
        });
      }
    } catch (notificationError) {
      console.error('Failed to create notification:', notificationError);
    }

    // Send booking confirmation email to user
    try {
      console.log(`📧 Sending booking confirmation email to: ${req.user.email}`);
      const emailResult = await sendBookingConfirmation(req.user, pet);
      
      if (emailResult.success) {
        console.log('✅ Booking confirmation email sent successfully');
      } else {
        console.log('❌ Failed to send booking confirmation email:', emailResult.error);
      }
    } catch (emailError) {
      console.error('Failed to send booking confirmation email:', emailError);
    }

    res.status(200).json({
      success: true,
      data: pet
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get booked pets with customer details
// @route   GET /api/pets/booked
// @access  Private/Admin
const getBookedPets = async (req, res, next) => {
  try {
    const bookedPets = await Pet.find({ status: 'Booked' })
      .populate('bookedBy', 'name email phone')
      .sort({ bookedAt: -1 });

    res.status(200).json({
      success: true,
      count: bookedPets.length,
      data: bookedPets
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Mark pet as adopted (Admin action)
// @route   PATCH /api/pets/:id/adopt
// @access  Private/Admin
const markAsAdopted = async (req, res, next) => {
  try {
    const pet = await Pet.findById(req.params.id);

    if (!pet) {
      return res.status(404).json({
        success: false,
        message: 'Pet not found'
      });
    }

    pet.status = 'Adopted';
    await pet.save();

    // Create adoption record if pet was booked
    if (pet.bookedBy && pet.bookedAt) {
      try {
        // Check if adoption record already exists
        const existingAdoption = await Adoption.findOne({ 
          pet: pet._id, 
          user: pet.bookedBy 
        });
        
        if (!existingAdoption) {
          // Create new adoption record
          const adoption = await Adoption.create({
            pet: pet._id,
            user: pet.bookedBy,
            bookingDate: pet.bookedAt,
            adoptionDate: new Date(),
            status: 'COMPLETED',
            emailSent: false
          });
          
          console.log('✅ Adoption record created:', adoption._id);
        } else {
          // Update existing adoption record
          existingAdoption.adoptionDate = new Date();
          existingAdoption.status = 'COMPLETED';
          await existingAdoption.save();
          console.log('✅ Adoption record updated:', existingAdoption._id);
        }
      } catch (adoptionError) {
        console.error('❌ Failed to create adoption record:', adoptionError);
      }
    }

    // Send adoption confirmation email to the user who booked the pet
    if (pet.bookedBy) {
      const bookingUser = await User.findById(pet.bookedBy);
      if (bookingUser) {
        console.log(`📧 Sending adoption confirmation email to: ${bookingUser.email}`);
        const emailResult = await sendAdoptionConfirmation(bookingUser, pet);
        
        if (emailResult.success) {
          console.log('✅ Adoption confirmation email sent successfully');
        } else {
          console.log('❌ Failed to send adoption confirmation email:', emailResult.error);
        }
      }
    }

    res.status(200).json({
      success: true,
      data: pet
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all pets (including adopted) - Admin only
// @route   GET /api/pets/admin/all
// @access  Private/Admin
const getAllPets = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const startIndex = (page - 1) * limit;

    const pets = await Pet.find({})
      .populate('bookedBy', 'name email phone')
      .sort({ createdAt: -1 })
      .skip(startIndex)
      .limit(limit);

    const total = await Pet.countDocuments();

    res.status(200).json({
      success: true,
      count: pets.length,
      total,
      pagination: {
        page,
        limit,
        pages: Math.ceil(total / limit)
      },
      data: pets
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all adoption records
// @route   GET /api/adoptions
// @access  Private/Admin
const getAdoptions = async (req, res, next) => {
  try {
    const adoptions = await Adoption.find()
      .populate('pet', 'name type breed age image')
      .populate('user', 'name email phone')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: adoptions.length,
      data: adoptions
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get adoption records for a specific user
// @route   GET /api/adoptions/my-adoptions
// @access  Private
const getMyAdoptions = async (req, res, next) => {
  try {
    const adoptions = await Adoption.find({ user: req.user._id })
      .populate('pet', 'name type breed age image')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: adoptions.length,
      data: adoptions
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPets,
  getPet,
  createPet,
  updatePet,
  deletePet,
  bookPet,
  getBookedPets,
  markAsAdopted,
  getAllPets,
  getAdoptions,
  getMyAdoptions
};
