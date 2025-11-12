// src/store/User/user-slice.js

import { createSlice } from "@reduxjs/toolkit";
import {
  loginUser,
  signupUser,
  logoutUser,
  getCurrentUser,
  updateUserProfile,
} from "./user-action";

const initialState = {
  user: null,
  isAuthenticated: false,
  loading: true, // Set initial loading to true
  error: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    const handlePending = (state) => {
      state.loading = true;
      state.error = null;
    };
    const handleRejected = (state, action) => {
      state.loading = false;
      state.error = action.payload;
    };

    const handleAuthenticated = (state, action) => {
      state.loading = false;
      state.isAuthenticated = true;
      state.user = action.payload;
      state.error = null;
    };

    builder
      // Login, Signup, GetCurrentUser, UpdateProfile
      .addCase(loginUser.pending, handlePending)
      .addCase(loginUser.fulfilled, handleAuthenticated)
      .addCase(loginUser.rejected, handleRejected)

      .addCase(signupUser.pending, handlePending)
      .addCase(signupUser.fulfilled, handleAuthenticated)
      .addCase(signupUser.rejected, handleRejected)
      
      .addCase(getCurrentUser.pending, (state) => {
          state.loading = true;
      })
      .addCase(getCurrentUser.fulfilled, handleAuthenticated)
      .addCase(getCurrentUser.rejected, (state) => {
          state.loading = false;
          state.isAuthenticated = false;
          state.user = null;
      })

      .addCase(updateUserProfile.pending, handlePending)
      .addCase(updateUserProfile.fulfilled, handleAuthenticated)
      .addCase(updateUserProfile.rejected, handleRejected)

      // Logout
      .addCase(logoutUser.fulfilled, (state) => {
        state.loading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.error = null;
      })
      .addCase(logoutUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default userSlice.reducer;