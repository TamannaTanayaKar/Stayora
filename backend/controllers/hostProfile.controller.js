import HostProfile from "../models/hostprofile.model.js"
import cloudinary from "../config/cloudinary.js"
import { Readable } from "stream"

const uploadToCloudinary = (fileBuffer) => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            { folder: "stayora/hosts" },
            (error, result) => {
                if (error) {
                    reject(error)
                } else {
                    resolve(result)
                }
            }
        )

        Readable.from(fileBuffer).pipe(stream)
    })
}

export const registerHost = async (req, res) => {
    try {
        const userId = req.userId

        const {
            fullName,
            bio,
            vision,
            experience,
            propertyTypes,
        } = req.body

        if (
            !fullName?.trim() ||
            !bio?.trim() ||
            !vision?.trim()
        ) {
            return res.status(400).json({
                message: "Please complete all required fields.",
            })
        }

        if (
            fullName.trim().length > 100 ||
            bio.trim().length > 300 ||
            vision.trim().length > 500
        ) {
            return res.status(400).json({
                message: "One or more fields exceed the allowed length.",
            })
        }

        const allowedExperiences = [
            "I'm new to hosting",
            "I've hosted guests before",
            "I already manage rental properties",
        ]

        const allowedPropertyTypes = [
            "Apartment",
            "House",
            "Villa",
            "Guesthouse",
            "Other",
        ]

        const selectedExperience =
            experience || "I'm new to hosting"

        if (!allowedExperiences.includes(selectedExperience)) {
            return res.status(400).json({
                message: "Invalid hosting experience.",
            })
        }

        let selectedPropertyTypes = []

        try {
            selectedPropertyTypes = propertyTypes
                ? JSON.parse(propertyTypes)
                : []
        } catch {
            return res.status(400).json({
                message: "Invalid property types.",
            })
        }

        if (
            !Array.isArray(selectedPropertyTypes) ||
            !selectedPropertyTypes.every((type) =>
                allowedPropertyTypes.includes(type)
            )
        ) {
            return res.status(400).json({
                message: "One or more property types are invalid.",
            })
        }

        const existingProfile = await HostProfile.findOne({
            user: userId,
        })

        if (existingProfile) {
            return res.status(409).json({
                message: "You have already registered as a host.",
            })
        }

        let profileImage = ""

        if (req.file) {
            if (!req.file.mimetype?.startsWith("image/")) {
                return res.status(400).json({
                    message: "Please upload a valid image.",
                })
            }

            if (req.file.size > 5 * 1024 * 1024) {
                return res.status(400).json({
                    message: "Profile image must be smaller than 5 MB.",
                })
            }

            const uploadedImage = await uploadToCloudinary(
                req.file.buffer
            )

            profileImage = uploadedImage.secure_url
        }

        const hostProfile = await HostProfile.create({
            user: userId,
            fullName: fullName.trim(),
            bio: bio.trim(),
            vision: vision.trim(),
            experience: selectedExperience,
            propertyTypes: selectedPropertyTypes,
            profileImage,
        })

        return res.status(201).json({
            message: "Host registration completed successfully!",
            hostProfile,
        })
    } catch (error) {
        console.error("Host registration error:", error)

        return res.status(500).json({
            message: "Unable to complete host registration.",
        })
    }
}

export const getHostProfile = async (req, res) => {
    try {
        const hostProfile = await HostProfile.findOne({
            user: req.userId,
        })

        if (!hostProfile) {
            return res.status(404).json({
                message: "Host profile not found.",
            })
        }

        return res.status(200).json({
            hostProfile,
        })
    } catch (error) {
        console.error("Fetch host profile error:", error)

        return res.status(500).json({
            message: "Unable to fetch host profile.",
        })
    }
}

export const updateHostProfile = async (req, res) => {
    try {
        const hostProfile = await HostProfile.findOne({
            user: req.userId,
        })

        if (!hostProfile) {
            return res.status(404).json({
                message: "Host profile not found. Please register first.",
            })
        }

        const {
            fullName,
            bio,
            vision,
            experience,
            propertyTypes,
        } = req.body

        if (
            typeof fullName !== "string" ||
            !fullName.trim() ||
            typeof bio !== "string" ||
            !bio.trim() ||
            typeof vision !== "string" ||
            !vision.trim()
        ) {
            return res.status(400).json({
                message: "Please complete all required fields.",
            })
        }

        if (
            fullName.trim().length > 100 ||
            bio.trim().length > 300 ||
            vision.trim().length > 500
        ) {
            return res.status(400).json({
                message: "One or more fields exceed the allowed length.",
            })
        }

        const allowedExperiences = [
            "I'm new to hosting",
            "I've hosted guests before",
            "I already manage rental properties",
        ]

        const allowedPropertyTypes = [
            "Apartment",
            "House",
            "Villa",
            "Guesthouse",
            "Other",
        ]

        const selectedExperience =
            experience || "I'm new to hosting"

        if (!allowedExperiences.includes(selectedExperience)) {
            return res.status(400).json({
                message: "Invalid hosting experience.",
            })
        }

        let selectedPropertyTypes

        try {
            selectedPropertyTypes =
                typeof propertyTypes === "string"
                    ? JSON.parse(propertyTypes)
                    : propertyTypes
        } catch {
            return res.status(400).json({
                message: "Invalid property types.",
            })
        }

        if (
            !Array.isArray(selectedPropertyTypes) ||
            !selectedPropertyTypes.every((type) =>
                allowedPropertyTypes.includes(type)
            )
        ) {
            return res.status(400).json({
                message: "One or more property types are invalid.",
            })
        }

        let profileImage = hostProfile.profileImage

        if (req.file) {
            if (!req.file.mimetype?.startsWith("image/")) {
                return res.status(400).json({
                    message: "Please upload a valid image.",
                })
            }

            if (req.file.size > 5 * 1024 * 1024) {
                return res.status(400).json({
                    message: "Profile image must be smaller than 5 MB.",
                })
            }

            const uploadedImage = await uploadToCloudinary(
                req.file.buffer
            )

            profileImage = uploadedImage.secure_url
        }

        hostProfile.fullName = fullName.trim()
        hostProfile.bio = bio.trim()
        hostProfile.vision = vision.trim()
        hostProfile.experience = selectedExperience
        hostProfile.propertyTypes = selectedPropertyTypes
        hostProfile.profileImage = profileImage

        await hostProfile.save()

        return res.status(200).json({
            message: "Host profile updated successfully!",
            hostProfile,
        })
    } catch (error) {
        console.error("Update host profile error:", error)

        return res.status(500).json({
            message: "Unable to update host profile.",
        })
    }
}
