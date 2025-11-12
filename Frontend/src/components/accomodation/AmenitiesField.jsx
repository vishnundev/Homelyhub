// src/components/Accomodation/AmenitiesField.jsx

import React from "react";

const availableAmenities = [
  { name: "Wifi", icon: "wifi" },
  { name: "Kitchen", icon: "kitchen" },
  { name: "Ac", icon: "ac_unit" },
  { name: "Washing Machine", icon: "local_laundry_service" },
  { name: "Tv", icon: "tv" },
  { name: "Pool", icon: "pool" },
  { name: "Free Parking", icon: "local_parking" },
];

const AmenitiesField = ({ selectedAmenities, setSelectedAmenities }) => {
  const handleCheckboxChange = (amenityName) => {
    if (selectedAmenities.includes(amenityName)) {
      setSelectedAmenities(selectedAmenities.filter((a) => a !== amenityName));
    } else {
      setSelectedAmenities([...selectedAmenities, amenityName]);
    }
  };

  return (
    <div className="input-container">
      <label className="form-labels">Amenities</label>
      <p className="form-paras">Select all that apply.</p>
      <div className="perks">
        {availableAmenities.map(({ name, icon }) => (
          <div key={name} className="checkbox-container col-md-3">
            <input
              type="checkbox"
              id={name}
              checked={selectedAmenities.includes(name)}
              onChange={() => handleCheckboxChange(name)}
            />
            <label htmlFor={name} className="d-flex align-items-center">
              <span className="material-symbols-outlined mr-2">{icon}</span>
              <span>{name}</span>
            </label>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AmenitiesField;