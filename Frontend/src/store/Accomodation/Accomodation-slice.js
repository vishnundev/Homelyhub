// src/store/Accomodation/Accomodation-slice.js

import { createSlice } from "@reduxjs/toolkit";
import { fetchProperties, fetchPropertyDetails, fetchUserAccommodations } from "./Accomodation-action";

const initialState = {
  properties: [],
  propertyDetails: null,
  userAccommodations: [],
  loading: false,
  error: null,
  totalProperties: 0,
};

const accommodationSlice = createSlice({
  name: "accommodation",
  initialState,
  reducers: {
    clearPropertyDetails(state) {
      state.propertyDetails = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch All Properties
      .addCase(fetchProperties.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProperties.fulfilled, (state, action) => {
        state.loading = false;
        state.properties = action.payload.data;
        state.totalProperties = action.payload.all_properties;
      })
      .addCase(fetchProperties.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Fetch Single Property Details
      .addCase(fetchPropertyDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPropertyDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.propertyDetails = action.payload;
      })
      .addCase(fetchPropertyDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
  // Fetch User Accommodations
      .addCase(fetchUserAccommodations.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUserAccommodations.fulfilled, (state, action) => {
        state.loading = false;
        state.userAccommodations = action.payload;
      })
      .addCase(fetchUserAccommodations.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearPropertyDetails } = accommodationSlice.actions;
export default accommodationSlice.reducer;