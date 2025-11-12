// src/components/propertyListing/PropertyAmenities.jsx

import React from "react";

const PropertyAmenities = ({ amenities }) => {
  if (!amenities || amenities.length === 0) {
    return <p>No amenities listed.</p>;
  }

  return (
    <div className="amenities">
      {amenities.map((amenity) => (
        <p key={amenity.name}>
          <span className="material-symbols-outlined">{amenity.icon}</span>
          {amenity.name}
        </p>
      ))}
    </div>
  );
};

export default PropertyAmenities;