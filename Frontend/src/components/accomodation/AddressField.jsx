// src/components/Accomodation/AddressField.jsx

import React from "react";

const AddressField = ({ address, setAddress }) => {
  const handleChange = (e) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  return (
    <div className="input-container">
      <label className="form-labels">Address</label>
      <p className="form-paras">The exact location of your property.</p>
      <div className="address-fields">
        <input type="text" name="area" value={address.area} onChange={handleChange} placeholder="Area / Street" required />
        <input type="text" name="city" value={address.city} onChange={handleChange} placeholder="City" required />
        <input type="text" name="state" value={address.state} onChange={handleChange} placeholder="State" required />
        <input type="number" name="pincode" value={address.pincode} onChange={handleChange} placeholder="Pincode" required />
      </div>
    </div>
  );
};

export default AddressField;