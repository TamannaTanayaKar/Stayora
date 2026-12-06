
import mongoose from "mongoose"

const tripSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        destination: {
            type: String,
            required: true
        },

        startingLocation: {
            type: String,
            required: true
        },

        startDate: {
            type: Date,
            required: true
        },

        endDate: {
            type: Date,
            required: true
        },

        travelers: {
            type: Number,
            required: true
        },

        budget: {
            type: Number,
            required: true
        },

        travelStyle: {
            type: String,
            required: true
        },

        interests: {
            type: [String],
            required: true
        },

        preferences: {
            type: String,
            default: ""
        },

        itinerary: {
            type: mongoose.Schema.Types.Mixed,
            required: true
        }
    },
    { timestamps: true }
)

const Trip = mongoose.model("Trip", tripSchema)

export default Trip
