// src/components/accomodation/AccomodationForm.jsx

import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { createAccommodation, updateAccommodation } from "../../store/Accomodation/Accomodation-action";
import { axiosInstance } from "../../utils/axios";
import AddressField from "./AddressField";
import AmenitiesField from "./AmenitiesField";
import ImagesUploading from "./ImagesUploading";
import "../../css/Accomodation.css";
import LoadingSpinner from "../LoadingSpinner";

const AccomodationForm = () => {
    const [searchParams] = useSearchParams();
    const propertyId = searchParams.get("id");
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [propertyName, setPropertyName] = useState("");
    const [address, setAddress] = useState({ area: "", city: "", state: "", pincode: "" });
    const [description, setDescription] = useState("");
    const [propertyType, setPropertyType] = useState("House");
    const [roomType, setRoomType] = useState("Entire Home");
    const [amenities, setAmenities] = useState([]);
    const [extraInfo, setExtraInfo] = useState("");
    const [checkInTime, setCheckInTime] = useState("14:00");
    const [checkOutTime, setCheckOutTime] = useState("11:00");
    const [maximumGuest, setMaximumGuest] = useState(1);
    const [price, setPrice] = useState(100);
    const [images, setImages] = useState([]); // Will hold { file, preview } objects
    const [existingImages, setExistingImages] = useState([]); // Holds URLs for editing

    const [loading, setLoading] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    const isEditing = !!propertyId;

    useEffect(() => {
        if (propertyId) {
            setLoading(true);
            axiosInstance.get(`/rent/listing/${propertyId}`)
                .then(({ data }) => {
                    const prop = data.data;
                    setPropertyName(prop.propertyName);
                    setAddress(prop.address);
                    setDescription(prop.description);
                    setPropertyType(prop.propertyType);
                    setRoomType(prop.roomType);
                    setAmenities(prop.amenities.map(a => a.name));
                    setExtraInfo(prop.extraInfo);
                    setCheckInTime(prop.checkInTime);
                    setCheckOutTime(prop.checkOutTime);
                    setMaximumGuest(prop.maximumGuest);
                    setPrice(prop.price);
                    setExistingImages(prop.images || []);
                })
                .catch(err => {
                    toast.error("Could not fetch property details for editing.");
                    navigate('/user/my-accomodation');
                })
                .finally(() => setLoading(false));
        }
    }, [propertyId, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!isEditing && images.length < 6) {
            toast.error("Please upload at least 6 images for a new property.");
            return;
        }

        setIsSubmitting(true);
        const formData = new FormData();
        formData.append('propertyName', propertyName);
        formData.append('propertyType', propertyType);
        formData.append('roomType', roomType);
        formData.append('description', description);
        formData.append('extraInfo', extraInfo);
        formData.append('checkInTime', checkInTime);
        formData.append('checkOutTime', checkOutTime);
        formData.append('maximumGuest', maximumGuest);
        formData.append('price', price);
        
        formData.append('address', JSON.stringify(address));
        formData.append('amenities', JSON.stringify(amenities));

        images.forEach(imageObj => {
            formData.append('images', imageObj.file);
        });

        let resultAction;
        if (isEditing) {
            formData.append('existingImages', JSON.stringify(existingImages));
            resultAction = await dispatch(updateAccommodation({ id: propertyId, formData }));
        } else {
            resultAction = await dispatch(createAccommodation(formData));
        }

        if (createAccommodation.fulfilled.match(resultAction) || updateAccommodation.fulfilled.match(resultAction)) {
            navigate("/user/my-accomodation");
        }
        
        setIsSubmitting(false);
    };

    if (loading) return <LoadingSpinner />;

    return (
        <div className="accom-form-container container">
            <h2 className="text-center my-3">{isEditing ? 'Edit Property' : 'Add New Property'}</h2>
            <form className="accom-form" onSubmit={handleSubmit}>
                <div className="input-container">
                    <label className="form-labels">Title</label>
                    <p className="form-paras">A short and catchy title for your place.</p>
                    <input type="text" value={propertyName} onChange={(e) => setPropertyName(e.target.value)} placeholder="e.g., My Lovely Apartment" required />
                </div>

                <div className="row">
                    <div className="col-md-6">
                        <div className="input-container">
                            <label className="form-labels">Property Type</label>
                            <select className="form-control" value={propertyType} onChange={(e) => setPropertyType(e.target.value)}>
                                <option>House</option>
                                <option>Flat</option>
                                <option>Guest House</option>
                                <option>Hotel</option>
                            </select>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="input-container">
                            <label className="form-labels">Room Type</label>
                            <select className="form-control" value={roomType} onChange={(e) => setRoomType(e.target.value)}>
                                <option>Entire Home</option>
                                <option>Room</option>
                                <option>Anytype</option>
                            </select>
                        </div>
                    </div>
                </div>
                
                <AddressField address={address} setAddress={setAddress} />
                <ImagesUploading images={images} setImages={setImages} existingImages={existingImages} setExistingImages={setExistingImages} isEditing={isEditing} />

                <div className="input-container">
                    <label className="form-labels">Description</label>
                    <p className="form-paras">Describe your place in detail.</p>
                    <textarea rows="4" value={description} onChange={(e) => setDescription(e.target.value)} required />
                </div>
                
                <AmenitiesField selectedAmenities={amenities} setSelectedAmenities={setAmenities} />

                <div className="input-container">
                    <label className="form-labels">Extra Info</label>
                    <p className="form-paras">House rules, etc.</p>
                    <textarea rows="3" value={extraInfo} onChange={(e) => setExtraInfo(e.target.value)} />
                </div>

                <div className="row">
                    <div className="col-md-3">
                        <section>
                            <label className="form-labels">Check-in time</label>
                            <input type="time" value={checkInTime} onChange={(e) => setCheckInTime(e.target.value)} required />
                        </section>
                    </div>
                    <div className="col-md-3">
                        <section>
                            <label className="form-labels">Check-out time</label>
                            <input type="time" value={checkOutTime} onChange={(e) => setCheckOutTime(e.target.value)} required />
                        </section>
                    </div>
                    <div className="col-md-3">
                        <section>
                            <label className="form-labels">Max guests</label>
                            <input type="number" value={maximumGuest} min="1" onChange={(e) => setMaximumGuest(e.target.value)} required />
                        </section>
                    </div>
                    <div className="col-md-3">
                        <section>
                            <label className="form-labels">Price per night ($)</label>
                            <input type="number" value={price} min="1" onChange={(e) => setPrice(e.target.value)} required />
                        </section>
                    </div>
                </div>

                <button type="submit" className="save" disabled={isSubmitting}>
                    {isSubmitting ? 'Saving...' : (isEditing ? 'Save Changes' : 'Save Property')}
                </button>
            </form>
        </div>
    );
};

export default AccomodationForm;