// src/components/home/FilterModal.jsx

import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import InputRange from "react-input-range";
import "react-input-range/lib/css/index.css";
import "../../css/FilterModal.css";

const propertyTypes = ["House", "Flat", "Guest House", "Hotel"];
const roomTypes = ["Anytype", "Room", "Entire Home"];
const amenitiesList = ["Wifi", "Kitchen", "Ac", "Washing Machine", "Tv", "Pool", "Free Parking"];

const FilterModal = ({ show, onClose }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);

  const [priceRange, setPriceRange] = useState({ min: 20, max: 1000 });
  const [selectedPropTypes, setSelectedPropTypes] = useState(searchParams.getAll('propertyType') || []);
  const [selectedRoomType, setSelectedRoomType] = useState(searchParams.get('roomType') || "Anytype");
  const [selectedAmenities, setSelectedAmenities] = useState(searchParams.getAll('amenities') || []);

  if (!show) {
    return null;
  }

  const handleAmenityChange = (amenity) => {
    setSelectedAmenities(prev =>
      prev.includes(amenity)
        ? prev.filter(a => a !== amenity)
        : [...prev, amenity]
    );
  };

  const handlePropertyTypeChange = (type) => {
    setSelectedPropTypes(prev =>
        prev.includes(type)
        ? prev.filter(t => t !== type)
        : [...prev, type]
    );
  };

  const handleApplyFilters = () => {
    const params = new URLSearchParams(location.search);
    
    // Set Price
    params.set('minPrice', priceRange.min);
    params.set('maxPrice', priceRange.max);
    
    // Set Property Types
    params.delete('propertyType');
    selectedPropTypes.forEach(type => params.append('propertyType', type));

    // Set Room Type
    if (selectedRoomType !== "Anytype") {
        params.set('roomType', selectedRoomType);
    } else {
        params.delete('roomType');
    }

    // Set Amenities
    params.delete('amenities');
    selectedAmenities.forEach(amenity => params.append('amenities', amenity));

    navigate(`/?${params.toString()}`);
    onClose();
  };

  const handleClearFilters = () => {
    const params = new URLSearchParams(location.search);
    params.delete('minPrice');
    params.delete('maxPrice');
    params.delete('propertyType');
    params.delete('roomType');
    params.delete('amenities');
    navigate(`/?${params.toString()}`);
    onClose();
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <button onClick={onClose} className="close-button">&times;</button>
        <h4>Filters</h4>

        <div className="modal-filters-container">
          {/* Price Range Filter */}
          <div className="filter-section">
            <label>Price Range</label>
            <div className="input-range">
              <InputRange
                maxValue={2000}
                minValue={0}
                value={priceRange}
                onChange={value => setPriceRange(value)}
                formatLabel={value => `$${value}`}
              />
            </div>
          </div>

          {/* Property Type Filter */}
          <div className="filter-section">
            <label>Property Type</label>
            <div className="amenities-checkboxes">
              {propertyTypes.map(type => (
                <div key={type} className={`selectable-box ${selectedPropTypes.includes(type) ? 'selected' : ''}`} onClick={() => handlePropertyTypeChange(type)}>
                  {type}
                </div>
              ))}
            </div>
          </div>

          {/* Room Type Filter */}
          <div className="filter-section">
            <label>Room Type</label>
            <div className="amenities-checkboxes">
                {roomTypes.map(type => (
                     <div key={type} className={`selectable-box ${selectedRoomType === type ? 'selected' : ''}`} onClick={() => setSelectedRoomType(type)}>
                        {type}
                    </div>
                ))}
            </div>
          </div>
          
          {/* Amenities Filter */}
          <div className="filter-section">
            <label>Amenities</label>
            <div className="amenities-checkboxes">
              {amenitiesList.map(amenity => (
                <div key={amenity} className="amenity-checkbox">
                  <input
                    type="checkbox"
                    id={amenity}
                    checked={selectedAmenities.includes(amenity)}
                    onChange={() => handleAmenityChange(amenity)}
                  />
                  <label htmlFor={amenity} className="amenitieslabel">{amenity}</label>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="filter-buttons">
          <button className="clear-button" onClick={handleClearFilters}>Clear Filters</button>
          <button className="btn btn-primary" onClick={handleApplyFilters}>Apply Filters</button>
        </div>
      </div>
    </div>
  );
};

export default FilterModal;