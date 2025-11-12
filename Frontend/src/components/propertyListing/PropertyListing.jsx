// src/components/propertyListing/PropertyListing.jsx

import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { axiosInstance } from "../../utils/axios";
import toast from "react-hot-toast";
import LoadingSpinner from "../LoadingSpinner";
import PropertyImg from "./PropertyImg";
import PaymentForm from "./PaymentForm";
import PropertyMapInfo from "./PropertyMapInfo";
import "../../css/PropertyListing.css";

const PropertyListing = () => {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        setLoading(true);
        window.scrollTo(0, 0); // Scroll to top on page load
        const { data } = await axiosInstance.get(`/rent/listing/${id}`);
        setProperty(data.data);
      } catch (error) {
        toast.error("Could not fetch property details.");
        console.error("Fetch Property Error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProperty();
  }, [id]);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!property) {
    return <h2 className="text-center mt-5">Property not found.</h2>;
  }

  return (
    <div className="property-container">
      <h2 className="property-header">{property.propertyName}</h2>
      <div className="property-location">
        <span className="material-symbols-outlined">location_on</span>
        <p className="location">
          {property.address.area}, {property.address.city}, {property.address.state}
        </p>
      </div>

      <PropertyImg images={property.images} propertyName={property.propertyName} />

      <div className="middle-container row">
        <div className="col-md-7">
          <PropertyMapInfo property={property} />
        </div>
        <div className="col-md-5">
          <PaymentForm property={property} />
        </div>
      </div>
    </div>
  );
};

export default PropertyListing;