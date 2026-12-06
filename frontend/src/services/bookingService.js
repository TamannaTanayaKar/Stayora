import axios from "axios";

export const createBooking = async (serverUrl, bookingData) => {
    try {
        const response = await axios.post(
            `${serverUrl}/api/booking/reserve`,
            bookingData,
            {
                withCredentials: true
            }
        );

        return response.data;
    } catch (error) {
        console.error(
            "Error creating booking:",
            error.response?.data?.message || error.message
        );

        throw error;
    }
};


export const getMyBookings = async (serverUrl) => {
    try {
        const response = await axios.get(
            `${serverUrl}/api/booking/my-bookings`,
            {
                withCredentials: true
            }
        );

        return response.data.bookings;
    } catch (error) {
        console.error(
            "Error fetching bookings:",
            error.response?.data?.message || error.message
        );

        throw error;
    }
};