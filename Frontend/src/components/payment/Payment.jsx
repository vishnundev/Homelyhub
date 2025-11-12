// src/components/payment/Payment.jsx

import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { axiosInstance } from "../../utils/axios";
import toast from "react-hot-toast";
import moment from "moment";
import LoadingSpinner from "../LoadingSpinner";
import "../../css/Payment.css";

const Payment = () => {
  const { id: propertyId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isGatewayOpen, setGatewayOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  // Extract booking details from URL query params
  const queryParams = new URLSearchParams(location.search);
  const fromDate = queryParams.get("fromDate");
  const toDate = queryParams.get("toDate");
  const guests = queryParams.get("guests");
  const nights = queryParams.get("nights");

  const price = property ? nights * property.price : 0;

  useEffect(() => {
    if (!propertyId || !fromDate || !toDate || !guests || !nights) {
      toast.error("Booking details are incomplete. Please start again.");
      navigate("/");
      return;
    }

    const fetchProperty = async () => {
      try {
        setLoading(true);
        const { data } = await axiosInstance.get(`/rent/listing/${propertyId}`);
        setProperty(data.data);
      } catch (error) {
        toast.error("Failed to fetch property details.");
        navigate("/");
      } finally {
        setLoading(false);
      }
    };

    fetchProperty();
  }, [propertyId, fromDate, toDate, guests, nights, navigate]);

  const handlePayment = async () => {
    setIsProcessing(true);
    try {
      // 1. Create an order (as per your backend logic)
      const orderResponse = await axiosInstance.post("/rent/user/booking/create-order", {
        amount: price,
        propertyId,
        fromDate,
        toDate,
        guests,
        nights,
      });

      const { orderId } = orderResponse.data;

      // 2. Simulate payment success and verify
      // In a real app, this would be handled by a payment provider's callback
      const bookingDetails = {
        propertyId,
        price,
        fromDate,
        toDate,
        guests,
        nights,
      };

      const verifyResponse = await axiosInstance.post("/rent/user/booking/verify-payment", {
        orderId,
        bookingDetails,
        forceStatus: "success", // 'success' to simulate a successful payment
      });
      
      toast.success(verifyResponse.data.message);
      // Redirect to booking details page after successful payment
      navigate(`/user/booking/${verifyResponse.data.booking._id}`);

    } catch (error) {
      toast.error("Payment failed! Please try again.");
      console.error("Payment error:", error);
    } finally {
      setIsProcessing(false);
      setGatewayOpen(false);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }
  
  if (!property) {
    return <div className="text-center mt-5">Property not found.</div>;
  }

  return (
    <div className="payment-container">
      <div className="payment-header">
        <h1>Confirm your Booking</h1>
        <p>Review the details below before proceeding to payment.</p>
      </div>

      <div className="payment-content">
        <div className="booking-summary-card">
          <h3>Booking Summary for {property.propertyName}</h3>
          <div className="detail-row">
            <span>Check-in</span>
            <strong>{moment(fromDate).format("ddd, MMM Do YYYY")}</strong>
          </div>
          <div className="detail-row">
            <span>Check-out</span>
            <strong>{moment(toDate).format("ddd, MMM Do YYYY")}</strong>
          </div>
          <div className="detail-row">
            <span>Number of Nights</span>
            <strong>{nights}</strong>
          </div>
          <div className="detail-row">
            <span>Guests</span>
            <strong>{guests}</strong>
          </div>
          <div className="detail-row total-row">
            <span>Total Price</span>
            <strong>${price}</strong>
          </div>
        </div>

        <div className="payment-action">
          <button
            className="book-now-btn"
            onClick={() => setGatewayOpen(true)}
            disabled={isProcessing}
          >
            {isProcessing ? "Processing..." : "Proceed to Payment"}
          </button>
        </div>
      </div>

      {/* Payment Gateway Modal */}
      {isGatewayOpen && (
        <div className="payment-gateway-overlay">
          <div className="payment-gateway-modal">
            <div className="gateway-header">
              <div className="gateway-logo">
                <h2>HomelyHub Secure Pay</h2>
              </div>
              <div className="secure-badge">
                <span className="material-symbols-outlined">verified_user</span>
                <span>Secure</span>
              </div>
            </div>
            <div className="gateway-content">
              <div className="merchant-info">
                <h3>{property.propertyName}</h3>
                <p>{property.address.city}, {property.address.state}</p>
              </div>

              <div className="payment-summary">
                 <div className="summary-item">
                    <span>{nights} nights x ${property.price}</span>
                    <span>${nights * property.price}</span>
                </div>
                 <div className="summary-item">
                    <span>Service Fee</span>
                    <span>$0</span>
                </div>
                <div className="summary-item total-amount">
                    <strong>Total Amount</strong>
                    <strong>${price}</strong>
                </div>
              </div>
              
              <div className="gateway-actions">
                <button className="cancel-btn" onClick={() => setGatewayOpen(false)} disabled={isProcessing}>
                  Cancel
                </button>
                <button className="confirm-btn" onClick={handlePayment} disabled={isProcessing}>
                  {isProcessing && <div className="spinner"></div>}
                  {isProcessing ? "Confirming..." : "Confirm & Pay"}
                </button>
              </div>
              
              <div className="security-info">
                  <p><span className="material-symbols-outlined">lock</span> Secure 256-bit SSL encryption.</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Payment;