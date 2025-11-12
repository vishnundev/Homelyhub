// src/components/myBookings/MyBookings.jsx

import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import moment from "moment";
import { fetchUserBookings } from "../../store/Booking/booking-action";
import LoadingSpinner from "../LoadingSpinner";
import "../../css/MyBookings.css";

const MyBookings = () => {
  const dispatch = useDispatch();
  // Ensure you are using Redux to fetch bookings as per previous fixes
  const { bookings, loading } = useSelector((state) => state.booking);

  useEffect(() => {
    dispatch(fetchUserBookings());
  }, [dispatch]);

  if (loading) {
    return <LoadingSpinner />;
  }

  const validBookings = bookings.filter(booking => booking.property);

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">My Bookings</h2>
      {validBookings.length > 0 ? (
        validBookings.map((booking) => (
          <div key={booking._id} className="main-container">
            <Link to={`/user/booking/${booking._id}`} className="mybookings-container text-decoration-none wow">
              <div className="col-md-4 image-container">
                <img
                  src={booking.property.images[0]?.url}
                  className="booking-img"
                  alt={booking.property.propertyName}
                />
              </div>
              <div className="col-md-8 booking-information">
                <h5>{booking.property.propertyName}</h5>
                <div className="stay-information">
                  <div className="info">
                    <span className="material-symbols-outlined icon">calendar_month</span>
                    {moment(booking.fromDate).format("MMM Do, YYYY")}
                  </div>
                  <div className="info">
                    <span className="material-symbols-outlined icon">arrow_right_alt</span>
                  </div>
                  <div className="info">
                    <span className="material-symbols-outlined icon">calendar_month</span>
                    {moment(booking.toDate).format("MMM Do, YYYY")}
                  </div>
                </div>
                <div className="booking-price">
                  <div className="info">
                    <span className="material-symbols-outlined icon">night_shelter</span>
                    {booking.numberOfnights || booking.numberOfNights} Nights
                  </div>
                  <div className="info">|</div>
                  <div className="info">
                    <span className="material-symbols-outlined icon">paid</span>
                    Total Price: ${booking.price}
                  </div>
                </div>
              </div>
            </Link>
          </div>
        ))
      ) : (
        <p className="text-center">You have no bookings yet.</p>
      )}
    </div>
  );
};

export default MyBookings;