// src/controllers/bookingController.js

import { Property } from '../Models/PropertyModel.js';
import { Booking } from '../Models/bookingModel.js';
import crypto from 'crypto'; // <--- FIX 1: Added the missing crypto import

// Step 1: Create a simulated order ID
export const createOrder = async (req, res, next) => {
    try {
        const { amount, propertyId, fromDate, toDate, guests, nights } = req.body;
        // In a real scenario, you'd interact with a payment gateway here.
        // We are just creating a temporary order ID.
        const orderId = `order_${crypto.randomBytes(8).toString('hex')}`;

        res.status(200).json({
            success: true,
            message: 'Order created successfully',
            orderId,
            amount,
            propertyId,
            fromDate,
            toDate,
            guests,
            nights
        });
    } catch (err) {
        next(err);
    }
};


// Step 2: Verify the (simulated) payment and create the booking
export const verifyPayment = async (req, res, next) => {
    try {
        const { orderId, bookingDetails, forceStatus } = req.body;
        
        // This simulates a successful payment callback
        if (forceStatus === 'success') {

            // --- FIX 2: Added Date Availability Check ---
            const property = await Property.findById(bookingDetails.propertyId);
            if (!property) {
                return res.status(404).json({ success: false, message: 'Property not found.' });
            }

            const checkIn = new Date(bookingDetails.fromDate);
            const checkOut = new Date(bookingDetails.toDate);

            // Check if any existing booking overlaps with the requested dates
            const isUnavailable = property.currentBookings.some(booking => {
                const bookingStarts = new Date(booking.fromDate);
                const bookingEnds = new Date(booking.toDate);
                // An overlap occurs if the new booking starts before the old one ends,
                // AND the new booking ends after the old one starts.
                return checkIn < bookingEnds && checkOut > bookingStarts;
            });

            if (isUnavailable) {
                return res.status(400).json({
                    success: false,
                    message: 'Sorry, those dates are no longer available for this property.',
                });
            }
            // --- End of Date Check ---


            const paymentId = `pay_${crypto.randomBytes(8).toString('hex')}`;

            // Create the booking in the database
            const newBooking = await Booking.create({
                user: req.user._id,
                property: bookingDetails.propertyId,
                price: bookingDetails.price,
                fromDate: bookingDetails.fromDate,
                toDate: bookingDetails.toDate,
                guests: bookingDetails.guests,
                numberOfNights: bookingDetails.nights,
                paid: true
            });

            // Add the booking dates to the property's currentBookings array
            await Property.findByIdAndUpdate(bookingDetails.propertyId, {
                $push: {
                    currentBookings: {
                        bookingId: newBooking._id,
                        fromDate: bookingDetails.fromDate,
                        toDate: bookingDetails.toDate,
                        userId: req.user._id
                    }
                }
            });

            res.status(201).json({
                success: true,
                message: 'Payment successful! Booking confirmed.',
                paymentId,
                orderId,
                booking: newBooking
            });
        } else {
            // Simulate a failed payment
            res.status(400).json({
                success: false,
                message: 'Payment failed! Please try again.',
                orderId
            });
        }
    } catch (err) {
        next(err);
    }
};


// Get all bookings for the logged-in user
export const getUserBookings = async (req, res, next) => {
    try {
        const bookings = await Booking.find({ user: req.user._id }).sort({ createdAt: -1 });
        res.status(200).json({
            status: 'success',
            data: { bookings }
        });
    } catch (err) {
        next(err);
    }
};

// Get details for a single booking
export const getBookingDetails = async (req, res, next) => {
    try {
        const booking = await Booking.findById(req.params.bookingId);
        
        // Ensure the booking exists and belongs to the user
        if (!booking || booking.user._id.toString() !== req.user._id.toString()) {
            return res.status(404).json({ status: 'fail', message: 'Booking not found' });
        }

        res.status(200).json({
            status: 'success',
            data: { bookings: booking }
        });
    } catch (err) {
        next(err);
    }
};