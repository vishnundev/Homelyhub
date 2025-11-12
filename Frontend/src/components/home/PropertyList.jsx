// src/components/home/PropertyList.jsx

import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { axiosInstance } from "../../utils/axios";
import toast from "react-hot-toast";
import LoadingSpinner from "../LoadingSpinner";

const PropertyList = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalProperties, setTotalProperties] = useState(0);

  const location = useLocation();
  const navigate = useNavigate();
  const propertiesPerPage = 12; // As per your backend logic

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        setLoading(true);
        const searchParams = new URLSearchParams(location.search);
        searchParams.set("page", currentPage);
        searchParams.set("limit", propertiesPerPage);

        const { data } = await axiosInstance.get(`/rent/listing?${searchParams.toString()}`);
        setProperties(data.data);
        setTotalProperties(data.all_properties);
      } catch (error) {
        toast.error("Could not fetch properties.");
        console.error("Fetch properties error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProperties();
  }, [location.search, currentPage]);

  const handlePageChange = (newPage) => {
    const searchParams = new URLSearchParams(location.search);
    searchParams.set("page", newPage);
    navigate(`?${searchParams.toString()}`);
    setCurrentPage(newPage);
  };
  
  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <>
      <div className="propertylist">
        {properties.length > 0 ? (
          properties.map((property) => (
            <figure className="property" key={property._id}>
              <Link to={`/property/${property._id}`}>
                <img src={property.images[0]?.url} alt="Propertyimg" />
                <h4>{property.propertyName}</h4>
                <figcaption>
                  <main>
                    <h5>{property.address.city}, {property.address.state}</h5>
                    <h6 className="price">${property.price} per night</h6>
                  </main>
                </figcaption>
              </Link>
            </figure>
          ))
        ) : (
          <p className="text-center w-100">No properties found matching your criteria.</p>
        )}
      </div>

      <div className="pagination">
        <button
          className="previous_btn"
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
        >
          <span className="material-symbols-outlined">arrow_back_ios</span>
          Previous
        </button>
        <span>Page {currentPage}</span>
        <button
          className="next_btn"
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage * propertiesPerPage >= totalProperties}
        >
          Next
          <span className="material-symbols-outlined">arrow_forward_ios</span>
        </button>
      </div>
    </>
  );
};

export default PropertyList;