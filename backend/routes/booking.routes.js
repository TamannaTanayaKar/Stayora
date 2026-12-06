import express from "express";
import isAuth from "../middlewares/isAuth.js";
import {
    reserve,
    updateBookingStatus,
    getMyBookings,
    getHostBookings
} from "../controllers/booking.controller.js";

const bookingRouter = express.Router();

// Guest creates a booking request
bookingRouter.post("/reserve", isAuth, reserve);

// Host confirms or cancels a booking
bookingRouter.patch(
    "/updateStatus/:bookingId",
    isAuth,
    updateBookingStatus
);
bookingRouter.get("/my-bookings", isAuth, getMyBookings);
// Host fetches bookings for their properties
bookingRouter.get(
    "/host-bookings",
    isAuth,
    getHostBookings
);
export default bookingRouter;
