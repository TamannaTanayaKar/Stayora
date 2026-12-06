
import { generateTripPlan } from "../services/trip.service.js"
import Trip from "../models/trip.model.js"
import mongoose from "mongoose"


// Generate and save a new trip itinerary
export const createTripPlan = async (req, res) => {
    try {
        const {
            destination,
            startingLocation,
            startDate,
            endDate,
            travelers,
            budget,
            travelStyle,
            interests,
            preferences
        } = req.body

        // Validate required fields
        if (
            !destination?.trim() ||
            !startingLocation?.trim() ||
            !startDate ||
            !endDate ||
            travelers === undefined ||
            budget === undefined ||
            !travelStyle ||
            !Array.isArray(interests) ||
            interests.length === 0
        ) {
            return res.status(400).json({
                message: "Please provide all required trip details."
            })
        }

        // Validate dates
        const start = new Date(startDate)
        const end = new Date(endDate)

        if (
            isNaN(start.getTime()) ||
            isNaN(end.getTime()) ||
            start >= end
        ) {
            return res.status(400).json({
                message: "Please provide valid travel dates."
            })
        }

        // Validate travelers and budget
        if (
            !Number.isInteger(Number(travelers)) ||
            Number(travelers) < 1 ||
            !Number.isFinite(Number(budget)) ||
            Number(budget) <= 0
        ) {
            return res.status(400).json({
                message: "Please provide a valid number of travelers and budget."
            })
        }

        // Prepare trip details
        const tripDetails = {
            destination: destination.trim(),
            startingLocation: startingLocation.trim(),
            startDate: start,
            endDate: end,
            travelers: Number(travelers),
            budget: Number(budget),
            travelStyle,
            interests,
            preferences: preferences || ""
        }

        // Generate itinerary using Groq AI
        const itinerary = await generateTripPlan(tripDetails)

        // Save generated trip in MongoDB
        const newTrip = await Trip.create({
            user: req.userId,
            ...tripDetails,
            itinerary
        })

        return res.status(201).json({
            message: "Your trip itinerary has been generated and saved successfully!",
            trip: newTrip
        })

    } catch (error) {
        console.error("Trip Planner Error:", error)

        return res.status(
            error.status === 429 ? 429 : 500
        ).json({
            message: error.status === 429
                ? "The AI service is temporarily busy. Please try again shortly."
                : "Unable to generate your trip itinerary. Please try again."
        })
    }
}


// Fetch all trips belonging to the logged-in user
export const getMyTrips = async (req, res) => {
    try {
        const trips = await Trip.find({
            user: req.userId
        }).sort({ createdAt: -1 })

        return res.status(200).json({
            message: "Your trips fetched successfully.",
            trips
        })

    } catch (error) {
        console.error("Fetch Trips Error:", error)

        return res.status(500).json({
            message: "Unable to fetch your trips."
        })
    }
}


// Fetch a particular trip by ID
export const getTripById = async (req, res) => {
    try {
        const { id } = req.params

        // Validate MongoDB ObjectId
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid trip ID."
            })
        }

        const trip = await Trip.findOne({
            _id: id,
            user: req.userId
        })

        if (!trip) {
            return res.status(404).json({
                message: "Trip not found."
            })
        }

        return res.status(200).json({
            message: "Trip fetched successfully.",
            trip
        })

    } catch (error) {
        console.error("Fetch Trip Error:", error)

        return res.status(500).json({
            message: "Unable to fetch this trip."
        })
    }
}
