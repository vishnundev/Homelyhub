// src/components/propertyListing/PaymentForm.jsx

import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import moment from "moment";
import toast from "react-hot-toast";

const PaymentForm = ({ property }) => {
  const { id: propertyId } = useParams();
  const navigate = useNavigate();

  const [checkInDate, setCheckInDate] = useState("");
  const [checkOutDate, setCheckOutDate] = useState("");
  const [numberOfGuests, setNumberOfGuests] = useState(1);
  const [numberOfNights, setNumberOfNights] = useState(0);

  useEffect(() => {
    if (checkInDate && checkOutDate) {
      const start = moment(checkInDate);
      const end = moment(checkOutDate);
      const nights = end.diff(start, "days");
      setNumberOfNights(nights > 0 ? nights : 0);
    }
  }, [checkInDate, checkOutDate]);

  const handleBooking = () => {
    if (!checkInDate || !checkOutDate || numberOfGuests <= 0) {
      toast.error("Please fill in all booking details.");
      return;
    }
    if (numberOfNights <= 0) {
      toast.error("Check-out date must be after the check-in date.");
      return;
    }

    const bookingDetails = {
      fromDate: checkInDate,
      toDate: checkOutDate,
      guests: numberOfGuests,
      nights: numberOfNights,
    };

    const queryParams = new URLSearchParams(bookingDetails).toString();
    navigate(`/user/payment/${propertyId}?${queryParams}`);
  };

  return (
    <div className="property-payment">
      <div className="form-container">
        <div className="payment-form">
          <h4 className="price-pernight">${property.price} per night</h4>
          <div className="payment-field">
            <div className="date">
              <div>
                <label className="payment-labels">Check-in:</label>
                <input type="date" value={checkInDate} onChange={(e) => setCheckInDate(e.target.value)} />
              </div>
              <div>
                <label className="payment-labels">Check-out:</label>
                <input type="date" value={checkOutDate} onChange={(e) => setCheckOutDate(e.target.value)} />
              </div>
            </div>
            <div className="guest">
              <label className="payment-labels">Number of guests:</label>
              <input
                type="number"
                className="no-of-guest"
                value={numberOfGuests}
                min="1"
                max={property.maximumGuest}
                onChange={(e) => setNumberOfGuests(e.target.value)}
              />
            </div>
          </div>
          {numberOfNights > 0 && (
            <div className="price-calculation">
                <h5>${property.price} x {numberOfNights} nights = <strong>${property.price * numberOfNights}</strong></h5>
            </div>
          )}
          <div className="book-place">
            <button onClick={handleBooking}>Reserve</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentForm;