import Property from '../models/property.model.js'
import cloudinary from "../config/cloudinary.js"
import { Readable } from "stream"
import mongoose from "mongoose"

export const createProperty = async (req, res) => {
    try {
        console.log("Request body:", req.body)
        console.log("Uploaded files:", req.files?.length)
        const { title, description, location, pricePerNight, maxGuests, propertyType } = req.body
        const amenities = req.body.amenities
            ? JSON.parse(req.body.amenities)
            : []
        const images = []
        if (req.files && req.files.length > 0) {
            const uploadPromises = req.files.map((file) => {
                return new Promise((resolve, reject) => {
                    const uploadStream = cloudinary.uploader.upload_stream(
                        { folder: "stayora" },
                        (error, result) => {
                            if (error) {
                                return reject(error);
                            }
                            resolve(result.secure_url)
                        }
                    )
                    Readable.from(file.buffer).pipe(uploadStream);
                })
            })
            images.push(...await Promise.all(uploadPromises));
        }
        const newProperty = await Property.create({
            title,
            description,
            location,
            pricePerNight,
            images,
            maxGuests,
            propertyType,
            amenities,
            owner: req.userId
        })
        return res.status(201).json({
            message: "Property created successfully",
            property: newProperty
        })

    } catch (error) {
        return res.status(500).json({
            message: 'Create Property Error',
            error: error.message
        })
    }
}


export const getAllProperties = async (req, res) => {
    try {
        const properties = await Property.find();
        return res.status(200).json({ properties });
    } catch (error) {
        return res.status(500).json({ message: "Get properties error:", error: error.message });
    }
};
// for property details page
// get property by id controller
export const getPropertyById = async (req, res) => {
    try {
        const id = req.params.id;

        // Step 1: Validate the MongoDB ID
        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                message: "Invalid property ID"
            });
        }

        // Step 2: Find the property
        const property = await Property.findById(id)
            .populate("owner", "name email");

        // Step 3: Check whether the property exists
        if (!property) {
            return res.status(404).json({
                message: "Property not found"
            });
        }

        // Step 4: Return the property
        return res.status(200).json({ property });

    } catch (error) {
        console.error("Get property error:", error);

        return res.status(500).json({
            message: "Failed to retrieve property",
            error: error.message
        });
    }
};


export const getMyProperties = async (req, res) => {
    try {
        const properties = await Property.find({
            owner: req.userId
        }).sort({ createdAt: -1 })

        return res.status(200).json({ properties })
    } catch (error) {
        console.error("Get my properties error:", error)

        return res.status(500).json({
            message: "Failed to retrieve your properties",
            error: error.message
        })
    }
}

export const getPropertiesByType = async (req, res) => {
    try {
        const { type } = req.params;

        const validTypes = ['Apartment', 'House', 'Villa', 'Guesthouse', 'Other'];

        if (!validTypes.includes(type)) {
            return res.status(400).json({
                message: "Invalid Property Type"
            });
        }

        const properties = await Property.find({
            propertyType: type
        });

        return res.status(200).json({ properties });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: `Fetching property by type error: ${error.message}`
        });
    }
};