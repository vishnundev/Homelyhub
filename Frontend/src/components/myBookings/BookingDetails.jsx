// src/components/myBookings/BookingDetails.jsx

import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { axiosInstance } from "../../utils/axios";
import toast from "react-hot-toast";
import moment from "moment";
import LoadingSpinner from "../LoadingSpinner";
import "../../css/BookingDetails.css";

const BookingDetails = () => {
  const { id } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    const fetchBookingDetails = async () => {
      try {
        setLoading(true);
        const { data } = await axiosInstance.get(`/rent/user/booking/${id}`);
        setBooking(data.data.bookings);
      } catch (error) {
        toast.error("Failed to fetch booking details.");
        console.error("Fetch booking details error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBookingDetails();
  }, [id]);

  if (loading) {
    return <LoadingSpinner />;
  }

  // Add a check for booking and booking.property
  if (!booking || !booking.property) {
    return <div className="text-center mt-5">Booking not found or property has been removed.</div>;
  }

  const { property, fromDate, toDate, guests, price, numberOfnights, numberOfNights } = booking;
  
  return (
    <div className="details-container">
      <h2 className="details-header">{property.propertyName}</h2>
      <div className="details-location">
        <span className="material-symbols-outlined">location_on</span>
        <p>{property.address.area}, {property.address.city}, {property.address.state}</p>
      </div>

      <div className="details-information-container">
        <div className="details-information">
          <h4>Your Booking Details</h4>
          <div className="booking-stay-information">
            <div className="details">
                <span className="material-symbols-outlined stay-icon">calendar_month</span>
                Check-in: {moment(fromDate).format("ddd, MMM Do, YYYY")}
            </div>
             <div className="details">
                <span className="material-symbols-outlined stay-icon">calendar_month</span>
                Check-out: {moment(toDate).format("ddd, MMM Do, YYYY")}
            </div>
          </div>
          <div className="details">
            <span className="material-symbols-outlined stay-icon">bed</span>
            Total Nights: {numberOfnights || numberOfNights}
          </div>
           <div className="details">
            <span className="material-symbols-outlined stay-icon">group</span>
            Number of Guests: {guests}
          </div>
        </div>
        <div className="details-total-price">
          <h5 className="price-header">Total Price Paid</h5>
          <h3 className="price-in-number">${price}</h3>
        </div>
      </div>

      <div className="property-img-container">
        {property.images.slice(0, 5).map((image, index) => (
          <div key={image.public_id} className={index === 0 ? "img-item" : ""}>
            <img src={image.url} alt={`View ${index + 1}`} className="images" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookingDetails;