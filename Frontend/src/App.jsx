// src/App.jsx

import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { useDispatch } from "react-redux";
import { getCurrentUser } from "./store/User/user-action";
import "./App.css";

// Import components
import Home from "./components/home/Main.jsx";
import Login from "./components/user/Login";
import Signup from "./components/user/Signup";
import PropertyListing from "./components/propertyListing/PropertyListing";
import AccomodationForm from "./components/accomodation/AccomodationForm";
import MyBookings from "./components/myBookings/MyBookings";
import BookingDetails from "./components/myBookings/BookingDetails";
import Profile from "./components/user/Profile";
import Payment from "./components/payment/Payment";
import MyAccomodation from "./components/accomodation/MyAccomodation";
import Header from "./components/home/Header";
import NotFound from "./components/NotFound";
import ForgetPassword from "./components/user/ForgetPassword";
import ResetPassword from "./components/user/ResetPassword";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  const dispatch = useDispatch();

  // On initial load, check if a user is already logged in
  useEffect(() => {
    dispatch(getCurrentUser());
  }, [dispatch]);

  return (
    <BrowserRouter>
      <Toaster
        position="top-center"
        gutter={12}
        containerStyle={{ margin: "8px" }}
        toastOptions={{
          success: {
            duration: 3000,
          },
          error: {
            duration: 5000,
          },
          style: {
            fontSize: "16px",
            maxWidth: "500px",
            padding: "16px 24px",
            backgroundColor: "#fff",
            color: "#374151",
          },
        }}
      />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/property/:id" element={<PropertyListing />} />
        <Route path="/forgot-password" element={<ForgetPassword />} />
        <Route path="/user/resetPassword/:token" element={<ResetPassword />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/user/profile" element={<Profile />} />
          <Route path="/user/my-bookings" element={<MyBookings />} />
          <Route path="/user/booking/:id" element={<BookingDetails />} />
          <Route path="/user/my-accomodation" element={<MyAccomodation />} />
          <Route path="/user/accomodation/new" element={<AccomodationForm />} />
          <Route path="/user/payment/:id" element={<Payment />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;