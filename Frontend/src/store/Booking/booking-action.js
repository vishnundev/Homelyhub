// src/store/Booking/Booking-action.js

import { createAsyncThunk } from "@reduxjs/toolkit";
import { axiosInstance } from "../../utils/axios";
import toast from "react-hot-toast";

// Action to fetch all bookings for the logged-in user
export const fetchUserBookings = createAsyncThunk(
  "booking/fetchUserBookings",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get("/rent/user/booking");
      return data.data.bookings;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Could not fetch bookings.");
    }
  }
);

// Action to fetch details for a single booking
export const fetchBookingDetails = createAsyncThunk(
  "booking/fetchBookingDetails",
  async (bookingId, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(`/rent/user/booking/${bookingId}`);
      return data.data.bookings;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Could not fetch booking details.");
    }
  }
);

// Action to create a new booking and verify payment
export const createBooking = createAsyncThunk(
  "booking/createBooking",
  async (bookingDetails, { rejectWithValue }) => {
    try {
      // Step 1: Create an order
      const orderResponse = await axiosInstance.post("/rent/user/booking/create-order", bookingDetails);
      const { orderId } = orderResponse.data;

      // Step 2: Verify the "payment" (simulated)
      const verifyResponse = await axiosInstance.post("/rent/user/booking/verify-payment", {
        orderId,
        bookingDetails,
        forceStatus: "success", // Simulating a successful payment
      });
      
      toast.success(verifyResponse.data.message);
      return verifyResponse.data; // Contains the new booking object
    } catch (error) {
      toast.error("Booking failed! Please try again.");
      return rejectWithValue(error.response?.data?.message || "Booking creation failed.");
    }
  }
);