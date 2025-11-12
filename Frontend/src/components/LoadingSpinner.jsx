// src/components/LoadingSpinner.jsx

import React from "react";
import "../css/Spinner.css";

const LoadingSpinner = () => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "80vh",
      }}
    >
      <div className="loader"></div>
    </div>
  );
};

export default LoadingSpinner;