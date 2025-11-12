// src/components/propertyListing/PropertyImg.jsx

import React, { useState } from "react";
import Modal from "./Modal";

const PropertyImg = ({ images, propertyName }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (!images || images.length === 0) {
    return <div>No images available.</div>;
  }

  return (
    <>
      <div className="property-img-container">
        {/* Main Image */}
        <div className="img-item" onClick={() => setIsModalOpen(true)}>
          <img src={images[0].url} alt={propertyName} className="images" />
        </div>
        {/* Four smaller images */}
        {images.slice(1, 5).map((image, index) => (
          <div key={image.public_id || index} onClick={() => setIsModalOpen(true)}>
            <img src={image.url} alt={`${propertyName} view ${index + 2}`} className="images" />
          </div>
        ))}
        {/* "Show all photos" button on the last image */}
        <div className="similar-photos" onClick={() => setIsModalOpen(true)}>
          <span className="material-symbols-outlined">burst_mode</span>
          Show all photos
        </div>
      </div>
      <Modal show={isModalOpen} onClose={() => setIsModalOpen(false)} images={images} />
    </>
  );
};

export default PropertyImg;