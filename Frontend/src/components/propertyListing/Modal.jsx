// src/components/propertyListing/Modal.jsx

import React from "react";
import "../../css/Modal.css";

const Modal = ({ show, onClose, images }) => {
  if (!show) {
    return null;
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={onClose}>&times;</button>
        <div className="modal-images-container">
          {images.map((image, index) => (
            <img key={image.public_id || index} src={image.url} alt={`Property view ${index + 1}`} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Modal;