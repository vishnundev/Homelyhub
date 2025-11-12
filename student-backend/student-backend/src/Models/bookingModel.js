// src/Models/bookingModel.js

import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
    property: {
        type: mongoose.Schema.ObjectId,
        ref: 'Property',
        required: [true, 'Booking must belong to a Property!']
    },
    user: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: [true, 'Booking must belong to a User!']
    },
    price: {
        type: Number,
        required: [true, 'Booking must have a price.']
    },
    fromDate: {
        type: Date,
        required: [true, 'Booking must have a check-in date.']
    },
    toDate: {
        type: Date,
        required: [true, 'Booking must have a check-out date.']
    },
    guests: {
        type: Number,
        required: [true, 'Booking must specify number of guests.']
    },
    numberOfNights: {
        type: Number,
        required: [true, 'Booking must have a number of nights.']
    },
    paid: {
        type: Boolean,
        default: true
    }
}, { timestamps: true });

// Populate user and property details on find
bookingSchema.pre(/^find/, function(next) {
    this.populate('user', 'name email').populate({
        path: 'property',
        select: 'propertyName images address'
    });
    next();
});

export const Booking = mongoose.model('Booking', bookingSchema);