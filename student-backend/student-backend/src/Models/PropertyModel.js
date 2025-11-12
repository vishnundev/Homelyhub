// src/Models/PropertyModel.js

import mongoose from 'mongoose';
import slugify from 'slugify';

const propertySchema = new mongoose.Schema({
    propertyName: {
        type: String,
        required: [true, 'Please enter your property name'],
        trim: true
    },
    description: {
        type: String,
        required: [true, 'Please add a description for your property'],
        trim: true
    },
    extraInfo: {
        type: String,
        trim: true
    },
    propertyType: {
        type: String,
        enum: ['House', 'Flat', 'Guest House', 'Hotel'],
        required: [true, 'Please specify the property type']
    },
    roomType: {
        type: String,
        enum: ['Anytype', 'Room', 'Entire Home'],
        required: [true, 'Please specify the room type']
    },
    maximumGuest: {
        type: Number,
        required: [true, 'Please specify the maximum number of guests']
    },
    amenities: [{
        name: {
            type: String,
            required: true,
            enum: ['Wifi', 'Kitchen', 'Ac', 'Washing Machine', 'Tv', 'Pool', 'Free Parking']
        },
        icon: {
            type: String,
            required: true
        }
    }],
    images: {
        type: [{
            public_id: { type: String, required: true },
            url: { type: String, required: true }
        }],
        validate: {
            validator: function(images) {
                return images.length >= 6;
            },
            message: 'You must upload at least 6 images.'
        }
    },
    price: {
        type: Number,
        required: [true, 'Please enter the price per night']
    },
    address: {
        area: { type: String, required: true, trim: true },
        city: { type: String, required: true, trim: true },
        state: { type: String, required: true, trim: true },
        pincode: { type: String, required: true, trim: true }
    },
    location: {
        type: {
            type: String,
            enum: ['Point'],
            default: 'Point'
        },
        coordinates: {
            type: [Number], // [longitude, latitude]
            index: '2dsphere'
        }
    },
    currentBookings: [{
        bookingId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Booking'
        },
        fromDate: Date,
        toDate: Date,
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        }
    }],
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    slug: String,
    checkInTime: {
        type: String,
        default: '14:00'
    },
    checkOutTime: {
        type: String,
        default: '11:00'
    }
}, { timestamps: true });

// Create a slug before saving
propertySchema.pre('save', function(next) {
    this.slug = slugify(this.propertyName, { lower: true });
    next();
});

// Normalize city name before saving
propertySchema.pre('save', function(next) {
    if (this.isModified('address.city')) {
        this.address.city = this.address.city.toLowerCase().replace(/\s/g, '');
    }
    next();
});

export const Property = mongoose.model('Property', propertySchema);