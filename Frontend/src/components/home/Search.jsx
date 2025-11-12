// src/components/home/Search.jsx

import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const Search = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);

  const [city, setCity] = useState(searchParams.get('city') || "");
  const [guests, setGuests] = useState(searchParams.get('guests') || "");
  const [dateIn, setDateIn] = useState(searchParams.get('dateIn') || "");
  const [dateOut, setDateOut] = useState(searchParams.get('dateOut') || "");

  const handleSearch = () => {
    const params = new URLSearchParams(location.search);

    if (city) params.set("city", city.trim().toLowerCase());
    else params.delete("city");

    if (guests) params.set("guests", guests);
    else params.delete("guests");
    
    if (dateIn) params.set("dateIn", dateIn);
    else params.delete("dateIn");
    
    if (dateOut) params.set("dateOut", dateOut);
    else params.delete("dateOut");
    
    navigate(`/?${params.toString()}`);
  };

  return (
    <div className="searchbar">
      <div className="search-field">
        <label htmlFor="city_search">Location</label>
        <input
          type="text"
          id="city_search"
          placeholder="Search destinations"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
      </div>
      <div className="search-field">
        <label htmlFor="checkin_date">Check-in</label>
        <input
          type="date"
          id="checkin_date"
          value={dateIn}
          onChange={(e) => setDateIn(e.target.value)}
        />
      </div>
      <div className="search-field">
        <label htmlFor="checkout_date">Check-out</label>
        <input
          type="date"
          id="checkout_date"
          value={dateOut}
          onChange={(e) => setDateOut(e.target.value)}
        />
      </div>
      <div className="search-field">
        <label htmlFor="guests_search">Guests</label>
        <input
          type="number"
          id="guests_search"
          placeholder="Add guests"
          value={guests}
          min="1"
          onChange={(e) => setGuests(e.target.value)}
        />
      </div>
      <div className="search-button" onClick={handleSearch}>
        <span className="material-symbols-outlined">search</span>
      </div>
    </div>
  );
};

export default Search;