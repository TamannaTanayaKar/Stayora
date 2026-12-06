import axios from "axios";

export const getFavorites = async (serverUrl) => {
    const response = await axios.get(
        `${serverUrl}/api/favorites`,
        { withCredentials: true }
    );

    return response.data.favorites || [];
};

export const toggleFavorite = async (serverUrl, propertyId) => {
    const response = await axios.post(
        `${serverUrl}/api/favorites/toggle`,
        { propertyId },
        { withCredentials: true }
    );

    return response.data;
};
