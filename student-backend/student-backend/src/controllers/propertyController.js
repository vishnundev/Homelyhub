// src/controllers/propertyController.js

import { Property } from '../Models/PropertyModel.js';
import { APIFeatures } from '../utils/APIFeatures.js';
import imagekit from '../utils/ImagekitIO.js';
import axios from 'axios';
import crypto from 'crypto';

// Helper function to geocode an address
const geocodeAddress = async (address) => {
    const { area, city, state, pincode } = address;
    const addressString = `${area}, ${city}, ${state}, ${pincode}`;
    
    try {
        const { data } = await axios.get('https://nominatim.openstreetmap.org/search', {
            params: {
                q: addressString,
                format: 'json',
                addressdetails: 1,
                limit: 1
            },
            headers: {
                'User-Agent': 'HomelyHub/1.0'
            }
        });

        if (data && data.length > 0) {
            const { lat, lon } = data[0];
            return {
                latitude: parseFloat(lat),
                longitude: parseFloat(lon)
            };
        }
        return null;
    } catch (error) {
        console.error('Geocoding error:', error.message);
        return null;
    }
};

// Get a single property by ID
export const getProperty = async (req, res, next) => {
    try {
        const property = await Property.findById(req.params.id);
        if (!property) {
            return res.status(404).json({ status: 'fail', message: 'Property not found' });
        }
        res.status(200).json({
            status: 'success',
            data: property
        });
    } catch (err) {
        next(err);
    }
};

// Create a new property
export const createProperty = async (req, res, next) => {
    try {
        const { address, amenities } = req.body;
        
        const parsedAddress = JSON.parse(address);
        const geo = await geocodeAddress(parsedAddress);
        const location = geo ? { type: 'Point', coordinates: [geo.longitude, geo.latitude] } : undefined;

        const uploadedImages = [];
        if (req.files && req.files.length > 0) {
            for (const file of req.files) {
                const result = await imagekit.upload({
                    file: file.buffer,
                    fileName: `prop_${req.user.id}_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`,
                    folder: 'property_images'
                });
                uploadedImages.push({
                    url: result.url,
                    public_id: result.fileId
                });
            }
        } else {
             return res.status(400).json({ status: 'fail', message: 'Please upload at least 6 images.' });
        }
        
        const amenitiesWithIcons = JSON.parse(amenities).map(name => ({
             name,
             icon: name.toLowerCase().replace(/\s/g, '_') 
        }));
        
        const newProperty = await Property.create({
            ...req.body,
            address: parsedAddress,
            amenities: amenitiesWithIcons,
            location,
            images: uploadedImages,
            userId: req.user.id
        });

        res.status(201).json({
            status: 'success',
            data: { data: newProperty }
        });
    } catch (err) {
        next(err);
    }
};


// Update an existing property
export const updateProperty = async (req, res, next) => {
    try {
        const property = await Property.findById(req.params.id);

        if (!property) {
            return res.status(404).json({ message: 'Property not found' });
        }

        if (property.userId.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: 'You are not authorized to update this property' });
        }
        
        if (req.body.address) {
            const parsedAddress = JSON.parse(req.body.address);
            const geo = await geocodeAddress(parsedAddress);
            req.body.location = geo ? { type: 'Point', coordinates: [geo.longitude, geo.latitude] } : property.location;
            req.body.address = parsedAddress;
        }

        // *** THIS IS THE NEWLY ADDED FIX ***
        // Parse amenities from JSON string to the format the schema expects
        if (req.body.amenities) {
            req.body.amenities = JSON.parse(req.body.amenities).map(name => ({
                name,
                icon: name.toLowerCase().replace(/\s/g, '_')
            }));
        }
        // *** END OF FIX ***

        let finalImages = property.images;
        if (req.body.existingImages) {
            finalImages = JSON.parse(req.body.existingImages);
        }
        if (req.files && req.files.length > 0) {
            for (const file of req.files) {
                 const result = await imagekit.upload({
                    file: file.buffer,
                    fileName: `prop_${req.user.id}_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`,
                    folder: 'property_images'
                });
                finalImages.push({
                    url: result.url,
                    public_id: result.fileId
                });
            }
        }
        req.body.images = finalImages;
        
        const updatedProperty = await Property.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });

        res.status(200).json({
            status: 'success',
            data: updatedProperty,
        });

    } catch (error) {
        next(error);
    }
};

// Get all properties with filtering, searching, and pagination
export const getProperties = async (req, res, next) => {
    try {
        const totalPropertiesQuery = new APIFeatures(Property.find(), req.query).filter().search();
        const totalProperties = await totalPropertiesQuery.query.clone().countDocuments();
        
        const features = new APIFeatures(Property.find(), req.query)
            .filter()
            .search()
            .paginate();
            
        const properties = await features.query;

        res.status(200).json({
            status: 'success',
            results: properties.length,
            all_properties: totalProperties,
            data: properties
        });
    } catch (err) {
        next(err);
    }
};

// Get all properties belonging to the currently logged-in user
export const getMyAccomodation = async (req, res, next) => {
    try {
        const properties = await Property.find({ userId: req.user._id });
        res.status(200).json({
            status: 'success',
            data: properties
        });
    } catch (err) {
        next(err);
    }
};