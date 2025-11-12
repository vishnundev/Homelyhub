// src/utils/APIFeatures.js

export class APIFeatures {
    constructor(query, queryString) {
        this.query = query;
        this.queryString = queryString;
    }

    filter() {
        const queryObj = { ...this.queryString };
        const excludedFields = ['page', 'sort', 'limit', 'fields', 'city', 'guests', 'dateIn', 'dateOut'];
        excludedFields.forEach(el => delete queryObj[el]);

        // Price Filter
        if (queryObj.minPrice && queryObj.maxPrice) {
            queryObj.price = { $gte: Number(queryObj.minPrice), $lte: Number(queryObj.maxPrice) };
            delete queryObj.minPrice;
            delete queryObj.maxPrice;
        }

        // Property Type Filter
        if (queryObj.propertyType) {
            queryObj.propertyType = { $in: Array.isArray(queryObj.propertyType) ? queryObj.propertyType : [queryObj.propertyType] };
        }
        
        // Amenities Filter
        if (queryObj.amenities) {
            queryObj['amenities.name'] = { $all: Array.isArray(queryObj.amenities) ? queryObj.amenities : [queryObj.amenities] };
            delete queryObj.amenities;
        }

        this.query = this.query.find(queryObj);
        return this;
    }

    search() {
        const searchCriteria = {};

        // Location Search
        if (this.queryString.city) {
            const city = this.queryString.city.toLowerCase().replace(/\s/g, '');
            searchCriteria['address.city'] = { $regex: city, $options: 'i' };
        }

        // Guests Search
        if (this.queryString.guests) {
            searchCriteria.maximumGuest = { $gte: Number(this.queryString.guests) };
        }

        // Date Availability Search
        if (this.queryString.dateIn && this.queryString.dateOut) {
            const checkIn = new Date(this.queryString.dateIn);
            const checkOut = new Date(this.queryString.dateOut);

            searchCriteria.currentBookings = {
                $not: {
                    $elemMatch: {
                        // A booking overlaps if it starts before the new one ends AND ends after the new one starts.
                        fromDate: { $lt: checkOut },
                        toDate: { $gt: checkIn }
                    }
                }
            };
        }

        this.query = this.query.find(searchCriteria);
        return this;
    }

    paginate() {
        const page = this.queryString.page * 1 || 1;
        const limit = this.queryString.limit * 1 || 12;
        const skip = (page - 1) * limit;

        this.query = this.query.skip(skip).limit(limit);
        return this;
    }
}