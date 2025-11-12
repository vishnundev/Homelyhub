// src/components/accomodation/ImagesUploading.jsx

import React from "react";
import toast from "react-hot-toast";

const ImagesUploading = ({ images, setImages, existingImages, setExistingImages, isEditing }) => {

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    const newImages = files.map(file => ({
        file: file,
        preview: URL.createObjectURL(file)
    }));

    const totalImages = (existingImages?.length || 0) + images.length + newImages.length;
    if (totalImages > 10) {
        toast.error("You can upload a maximum of 10 images in total.");
        return;
    }

    setImages(prevImages => [...prevImages, ...newImages]);
  };

  const removeNewImage = (indexToRemove) => {
    URL.revokeObjectURL(images[indexToRemove].preview);
    setImages(prevImages => prevImages.filter((_, index) => index !== indexToRemove));
  };
  
  const removeExistingImage = (public_id_to_remove) => {
      // For now, this just removes from the frontend.
      // A more robust solution would make an API call to delete from ImageKit.
      setExistingImages(prev => prev.filter(img => img.public_id !== public_id_to_remove));
  }

  return (
    <div className="input-container">
      <label className="form-labels">Photos</label>
      <p className="form-paras">
        {isEditing ? "Add more photos or remove existing ones." : "Upload at least 6 photos."}
      </p>
      
      <div className="d-flex align-items-center">
        <input
          type="file"
          id="file-upload"
          multiple
          accept="image/*"
          onChange={handleFileChange}
          style={{ display: "none" }}
        />
        <label htmlFor="file-upload" className="btn btn-secondary add-button">
            <span className="material-symbols-outlined">upload</span>
            Upload
        </label>
      </div>
      
      <div className="image-list-container mt-3">
        {/* Display existing images when editing */}
        {existingImages && existingImages.map((image, index) => (
          <div key={image.public_id || index} className="image-preview-wrapper">
            <img src={image.url} alt={`Existing view ${index + 1}`} className="image-preview" />
            <button
              type="button"
              className="remove-image-btn"
              onClick={() => removeExistingImage(image.public_id)}
            >
              &times;
            </button>
          </div>
        ))}
        
        {/* Display newly added images */}
        {images.map((image, index) => (
          <div key={index} className="image-preview-wrapper">
            <img src={image.preview} alt={`New preview ${index + 1}`} className="image-preview" />
            <button
              type="button"
              className="remove-image-btn"
              onClick={() => removeNewImage(index)}
            >
              &times;
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ImagesUploading;