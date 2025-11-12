// src/components/propertyListing/PropertyMapInfo.jsx

import React from "react";
import PropertyAmenities from "./PropertyAmenities";
import MapComponent from "./MapComponent";

const PropertyMapInfo = ({ property }) => {
  return (
    <div>
      <p className="property-description">{property.description}</p>
      <hr />
      <h4>What this place offers</h4>
      <PropertyAmenities amenities={property.amenities} />
      <hr />
      <h4>Extra Info</h4>
      <p className="extra-description">{property.extraInfo}</p>
      <hr />
      <h4>Where you'll be</h4>
      {/* This is the corrected line */}
      <MapComponent property={property} />
    </div>
  );
};

export default PropertyMapInfo;