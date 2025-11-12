// src/store/store.js

import { configureStore } from "@reduxjs/toolkit";

// Import the reducer from each slice file directly
import accommodationReducer from "./Accomodation/Accomodation-slice";
import bookingReducer from "./Booking/booking-slice";
import paymentReducer from "./Payment/payment-slice";
import userReducer from "./User/user-slice";

const store = configureStore({
  reducer: {
    // Assign the imported reducers to their respective keys
    accommodation: accommodationReducer,
    booking: bookingReducer,
    payment: paymentReducer,
    user: userReducer,
  },
});

export default store;