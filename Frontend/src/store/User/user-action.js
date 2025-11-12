// src/store/User/user-action.js

import { createAsyncThunk } from "@reduxjs/toolkit";
import { axiosInstance } from "../../utils/axios";
import toast from "react-hot-toast";

// Action to log in a user
export const loginUser = createAsyncThunk(
  "user/loginUser",
  async (credentials, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.post("/rent/user/login", credentials);
      toast.success("Login successful!");
      return data.user;
    } catch (error) {
      toast.error(error.response?.data?.message || "Login failed.");
      return rejectWithValue(error.response?.data);
    }
  }
);

// Action to sign up a new user
export const signupUser = createAsyncThunk(
  "user/signupUser",
  async (userData, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.post("/rent/user/signup", userData);
      toast.success("Registration successful! Welcome.");
      return data.user;
    } catch (error) {
      toast.error(error.response?.data?.message || "Sign up failed.");
      return rejectWithValue(error.response?.data);
    }
  }
);

// Action to log out a user
export const logoutUser = createAsyncThunk(
  "user/logoutUser",
  async (_, { rejectWithValue }) => {
    try {
      await axiosInstance.get("/rent/user/logout");
      toast.success("Logged out successfully.");
      return;
    } catch (error) {
      return rejectWithValue(error.response?.data);
    }
  }
);

// Action to check if a user is currently logged in (for session persistence)
export const getCurrentUser = createAsyncThunk(
  "user/getCurrentUser",
  async (_, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.get("/rent/user/me");
      return data.user;
    } catch (error) {
      // Don't show an error toast on initial load fail
      return rejectWithValue(error.response?.data);
    }
  }
);

// Action to update user profile
export const updateUserProfile = createAsyncThunk(
  "user/updateUserProfile",
  async (formData, { rejectWithValue }) => {
    try {
      const { data } = await axiosInstance.patch("/rent/user/updateMe", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success("Profile updated successfully!");
      return data.data.user;
    } catch (error) {
      toast.error(error.response?.data?.message || "Update failed.");
      return rejectWithValue(error.response?.data);
    }
  }
);

// Action to update user password
export const updateUserPassword = createAsyncThunk(
  "user/updateUserPassword",
  async (passwordData, { dispatch, rejectWithValue }) => {
    try {
      await axiosInstance.patch("/rent/user/updateMyPassword", passwordData);
      toast.success("Password updated successfully! Please log in again.");
      // Log out the user after password update for security
      await dispatch(logoutUser());
      return;
    } catch (error) {
      toast.error(error.response?.data?.message || "Password update failed.");
      return rejectWithValue(error.response?.data);
    }
  }
);