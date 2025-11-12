// src/components/ProgressSteps.jsx

import React from "react";
import { Link } from "react-router-dom";
import "../css/ProgressSteps.css";

const ProgressSteps = ({ step1, step2, step3 }) => {
  return (
    <div className="checkout-progress d-flex justify-content-center mt-4">
      {step1 ? (
        <Link to="/shipping" className="float-right">
          <div className="progress-button active-button">Shipping</div>
        </Link>
      ) : (
        <Link to="#!" disabled>
          <div className="progress-button inactive-button">Shipping</div>
        </Link>
      )}

      {step2 ? (
        <Link to="/confirm" className="float-right">
          <div className="progress-button active-button">Confirm Order</div>
        </Link>
      ) : (
        <Link to="#!" disabled>
          <div className="progress-button inactive-button">Confirm Order</div>
        </Link>
      )}

      {step3 ? (
        <Link to="/payment" className="float-right">
          <div className="progress-button active-button">Payment</div>
        </Link>
      ) : (
        <Link to="#!" disabled>
          <div className="progress-button inactive-button">Payment</div>
        </Link>
      )}
    </div>
  );
};

export default ProgressSteps;