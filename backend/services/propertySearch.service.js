import Property from "../models/property.model.js";
export const searchStayoraProperties = async (filters) => {
    const query = {}
    if (filters.location) {
        query.location = {
            $regex: filters.location,
            $options: "i"
        }
    }
    if (filters.propertyType) {
        query.propertyType = filters.propertyType
    }
    if (filters.maxPrice) {
        query.pricePerNight = {
            $lte: filters.maxPrice
        }
    }
    if (filters.guests) {
    query.maxGuests = {
        $gte: filters.guests
    }
}

const properties=await Property.find(query).limit(10)

return properties
}