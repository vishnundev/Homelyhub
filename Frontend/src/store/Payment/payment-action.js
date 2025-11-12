// src/store/Payment/payment-action.js

import { createAsyncThunk } from "@reduxjs/toolkit";
import { axiosInstance } from "../../utils/axios";
import toast from "react-hot-toast";

// This single action will handle the entire payment process
export const processPayment = createAsyncThunk(
  "payment/processPayment",
  async (bookingDetails, { rejectWithValue }) => {
    try {
      // Step 1: Create an order on the backend
      const orderResponse = await axiosInstance.post(
        "/rent/user/booking/create-order",
        bookingDetails
      );
      const { orderId } = orderResponse.data;

      // Step 2: Verify the "payment" (simulated)
      // In a real app, this step would be triggered by a payment gateway's success callback
      const verifyResponse = await axiosInstance.post(
        "/rent/user/booking/verify-payment",
        {
          orderId,
          bookingDetails,
          forceStatus: "success", // Simulating a successful payment
        }
      );

      toast.success(verifyResponse.data.message);
      return verifyResponse.data; // This will contain the final booking object
    } catch (error) {
      toast.error(error.response?.data?.message || "Payment failed! Please try again.");
      return rejectWithValue(error.response?.data?.message);
    }
  }
);