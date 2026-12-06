import User from "../models/user.model.js"
import Property from "../models/property.model.js"

// Get the logged-in user's favourites
export const getFavorites = async (req, res) => {
    try {
        const user = await User.findById(req.userId)
            .populate("favorites")

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            })
        }

        return res.status(200).json({
            favorites: user.favorites || []
        })
    } catch (error) {
        console.error("GET FAVORITES ERROR:", error);

        return res.status(500).json({
            message: "Error fetching favourites",
            error: error.message
        })
    }
}

// Add or remove a favourite
export const toggleFavorite = async (req, res) => {
    try {
        const { propertyId } = req.body

        if (!propertyId) {
            return res.status(400).json({
                message: "Property ID is required"
            })
        }

        const property = await Property.findById(propertyId)

        if (!property) {
            return res.status(404).json({
                message: "Property not found"
            })
        }

        const user = await User.findById(req.userId)

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            })
        }
        const userFavorites=user.favorites || []
        const alreadyFavorite = userFavorites.some(
            (id) => id.toString() === propertyId
        )

        if (alreadyFavorite) {
            user.favorites = userFavorites.filter(
                (id) => id.toString() !== propertyId
            )
        } else {
            user.favorites=[...userFavorites,propertyId]
        }

        await user.save()

        return res.status(200).json({
            message: alreadyFavorite
                ? "Removed from favourites"
                : "Added to favourites",
            favorites: user.favorites
        })
    } catch (error) {
        console.error("TOGGLE FAVORITE ERROR:", error);

        return res.status(500).json({
            message: "Error updating favourites",
            error: error.message
        })
    }
}
