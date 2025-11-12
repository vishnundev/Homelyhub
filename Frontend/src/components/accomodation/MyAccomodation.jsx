// src/components/accomodation/MyAccomodation.jsx

import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserAccommodations } from "../../store/Accomodation/Accomodation-action";
import LoadingSpinner from "../LoadingSpinner";
import "../../css/Accomodation.css";

const MyAccomodation = () => {
  const dispatch = useDispatch();
  const { userAccommodations, loading } = useSelector((state) => state.accommodation);

  useEffect(() => {
    dispatch(fetchUserAccommodations());
  }, [dispatch]);

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="accom-container">
      <Link to="/user/accomodation/new">
        <button className="add-new-place">
          <span className="material-symbols-outlined">add</span>
          Add new place
        </button>
      </Link>

      <div className="main-container mt-4">
        <div className="w-100">
          {userAccommodations.length > 0 ? (
            userAccommodations.map((accom) => (
              <Link
                to={`/user/accomodation/new?id=${accom._id}`}
                key={accom._id}
                className="text-decoration-none text-dark"
              >
                <div className="myaccomodation-container">
                  <div className="col-md-4 myaccomodation-image-container">
                    <img
                      src={accom.images[0]?.url}
                      className="myaccomodation-img"
                      alt={accom.propertyName}
                    />
                  </div>
                  <div className="col-md-8 myaccomodation-information">
                    <h4>{accom.propertyName}</h4>
                    <p className="myaccomodation-city">
                      {accom.address.city}, {accom.address.state}
                    </p>
                    <p className="myaccomodation-guest">
                      Max Guests: {accom.maximumGuest}
                    </p>
                    <p className="text-muted small">
                      {accom.description.substring(0, 150)}...
                    </p>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <p className="text-center mt-5">You haven't added any properties yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyAccomodation;