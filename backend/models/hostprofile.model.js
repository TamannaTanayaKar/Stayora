import mongoose from "mongoose"

const hostProfileSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            unique: true,
        },

        fullName: {
            type: String,
            required: true,
            trim: true,
        },

        bio: {
            type: String,
            required: true,
            trim: true,
            maxlength: 300,
        },

        vision: {
            type: String,
            required: true,
            trim: true,
            maxlength: 500,
        },

        experience: {
            type: String,
            enum: [
                "I'm new to hosting",
                "I've hosted guests before",
                "I already manage rental properties",
            ],
            default: "I'm new to hosting",
        },

        propertyTypes: {
            type: [{
                type: String,
                enum: [
                    "Apartment",
                    "House",
                    "Villa",
                    "Guesthouse",
                    "Other",
                ],
            }],
            default: [],
        },

        profileImage: {
            type: String,
            default: "",
        },
    },
    { timestamps: true }
)

const HostProfile = mongoose.model("HostProfile", hostProfileSchema)

export default HostProfile
