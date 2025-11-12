// src/store/Accomodation/Accomodation-action.js

import { createAsyncThunk } from "@reduxjs/toolkit";
import { axiosInstance } from "../../utils/axios";
import toast from "react-hot-toast";

// Fetch properties with search/filter parameters
export const fetchProperties = createAsyncThunk(
  "accommodation/fetchProperties",
  async (params, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`/rent/listing`, { params });
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Could not fetch properties.");
    }
  }
);

// Fetch details for a single property
export const fetchPropertyDetails = createAsyncThunk(
  "accommodation/fetchPropertyDetails",
  async (propertyId, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get(`/rent/listing/${propertyId}`);
      return data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Could not fetch property details.");
    }
  }
);

// Create a new accommodation
export const createAccommodation = createAsyncThunk(
  "accommodation/createAccommodation",
  async (formData, { rejectWithValue }) => {
    try {
      // We pass formData directly. Axios will set the multipart header.
      const response = await axiosInstance.post("/rent/listing/new", formData);
      toast.success("Property created successfully!");
      return response.data.data.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create accommodation.");
      return rejectWithValue(error.response?.data?.message);
    }
  }
);

// Update an existing accommodation
export const updateAccommodation = createAsyncThunk(
  "accommodation/updateAccommodation",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      // We pass formData directly. Axios will set the multipart header.
      const response = await axiosInstance.patch(`/rent/listing/${id}`, formData);
      toast.success("Property updated successfully!");
      return response.data.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update accommodation.");
      return rejectWithValue(error.response?.data?.message);
    }
  }
);


// Fetch accommodations for the logged-in user
export const fetchUserAccommodations = createAsyncThunk(
  "accommodation/fetchUserAccommodations",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get("/rent/user/myAccommodation");
      return data.data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || "Could not fetch your accommodations.");
    }
  }
);