import mongoose from "mongoose";
import Booking from "../models/booking.model.js";
import Property from "../models/property.model.js";

// Custom error for expected booking failures
class BookingError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
    }
}

// Accept only valid YYYY-MM-DD calendar dates
const parseDateOnly = (value) => {
    if (
        typeof value !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(value)
    ) {
        return null;
    }

    const [year, month, day] = value.split("-").map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));

    if (
        date.getUTCFullYear() !== year ||
        date.getUTCMonth() !== month - 1 ||
        date.getUTCDate() !== day
    ) {
        return null;
    }

    return date;
};

// Create a booking request
export const reserve = async (req, res) => {
    let session;

    try {
        const { propertyId, checkIn, checkOut, guests } = req.body;

        // 1. Validate required fields
        if (
            !propertyId ||
            !checkIn ||
            !checkOut ||
            guests === undefined
        ) {
            return res.status(400).json({
                message: "All booking fields are required"
            });
        }

        if (!req.userId) {
            return res.status(401).json({
                message: "Please login first"
            });
        }

        // 2. Validate property ID
        if (!mongoose.isObjectIdOrHexString(propertyId)) {
            return res.status(400).json({
                message: "Invalid property ID"
            });
        }

        // 3. Validate dates
        const startDate = parseDateOnly(checkIn);
        const endDate = parseDateOnly(checkOut);

        if (!startDate || !endDate) {
            return res.status(400).json({
                message: "Dates must use the YYYY-MM-DD format"
            });
        }

        if (endDate <= startDate) {
            return res.status(400).json({
                message: "Check-out must be after check-in"
            });
        }

        const today = new Date();
        today.setUTCHours(0, 0, 0, 0);

        if (startDate < today) {
            return res.status(400).json({
                message: "Check-in date cannot be in the past"
            });
        }

        // 4. Validate guest count
        if (!Number.isInteger(guests) || guests < 1) {
            return res.status(400).json({
                message: "Guests must be a positive integer"
            });
        }

        // 5. Calculate number of nights
        const millisecondsPerDay = 24 * 60 * 60 * 1000;
        const nights = (endDate - startDate) / millisecondsPerDay;

        // 6. Start transaction
        session = await mongoose.startSession();

        let createdBooking;

        await session.withTransaction(async () => {
            // Lock the property to coordinate booking operations
            const property = await Property.findOneAndUpdate(
                { _id: propertyId },
                { $inc: { bookingLock: 1 } },
                {
                    returnDocument: "after",
                    session
                }
            );

            if (!property) {
                throw new BookingError("Property not found", 404);
            }

            // 7. Check maximum guest capacity
            if (guests > property.maxGuests) {
                throw new BookingError(
                    `This property allows a maximum of ${property.maxGuests} guests`,
                    400
                );
            }

            // 8. Check for overlapping pending or confirmed bookings
            const existingBooking = await Booking.findOne({
                propertyId: property._id,
                status: { $in: ["Pending", "Confirmed"] },
                checkIn: { $lt: endDate },
                checkOut: { $gt: startDate }
            }).session(session);

            if (existingBooking) {
                throw new BookingError(
                    "This property is already booked for the selected dates",
                    409
                );
            }

            // 9. Calculate price on the server
            const totalPrice = nights * property.pricePerNight;

            // 10. Create booking using the schema's propertyId field
            const bookings = await Booking.create(
                [{
                    propertyId: property._id,
                    user: req.userId,
                    checkIn: startDate,
                    checkOut: endDate,
                    guests,
                    totalPrice
                }],
                { session }
            );

            createdBooking = bookings[0];
        });

        return res.status(201).json({
            message: "Booking created successfully",
            booking: createdBooking
        });

    } catch (error) {
        console.error("Booking creation error:", error);

        if (error instanceof BookingError) {
            return res.status(error.statusCode).json({
                message: error.message
            });
        }

        return res.status(500).json({
            message: "Failed to create booking",
            error: "An unexpected error occurred"
        });

    } finally {
        if (session) {
            await session.endSession();
        }
    }
};


// Host confirms or cancels a booking
export const updateBookingStatus = async (req, res) => {
    let session;

    try {
        const { bookingId } = req.params;
        const { status } = req.body;

        // 1. Validate request
        if (!mongoose.isObjectIdOrHexString(bookingId)) {
            return res.status(400).json({
                message: "Invalid booking ID"
            });
        }

        if (!["Confirmed", "Cancelled"].includes(status)) {
            return res.status(400).json({
                message: "Status must be Confirmed or Cancelled"
            });
        }

        if (!req.userId) {
            return res.status(401).json({
                message: "Please login first"
            });
        }

        session = await mongoose.startSession();

        await session.withTransaction(async () => {
            // 2. Find the requested booking
            const initialBooking = await Booking.findById(bookingId)
                .session(session);

            if (!initialBooking) {
                throw new BookingError("Booking not found", 404);
            }

            // IMPORTANT: The schema field is propertyId, not property
            const property = await Property.findOneAndUpdate(
                { _id: initialBooking.propertyId },
                { $inc: { bookingLock: 1 } },
                {
                    returnDocument: "after",
                    session
                }
            );

            if (!property) {
                throw new BookingError("Property not found", 404);
            }

            // 3. Only the property owner can update its bookings
            if (property.owner.toString() !== req.userId.toString()) {
                throw new BookingError(
                    "Only the host can update this booking",
                    403
                );
            }

            // Re-read the booking after acquiring the property lock
            const booking = await Booking.findById(bookingId)
                .session(session);

            if (!booking || booking.status !== "Pending") {
                throw new BookingError(
                    "Only pending bookings can be updated",
                    409
                );
            }

            if (status === "Confirmed") {
                // 4. Never allow overlapping confirmed bookings
                const confirmedConflict = await Booking.findOne({
                    _id: { $ne: booking._id },
                    propertyId: property._id,
                    status: "Confirmed",
                    checkIn: { $lt: booking.checkOut },
                    checkOut: { $gt: booking.checkIn }
                }).session(session);

                if (confirmedConflict) {
                    throw new BookingError(
                        "These dates overlap another confirmed booking",
                        409
                    );
                }

                // 5. Cancel other overlapping pending requests
                await Booking.updateMany(
                    {
                        _id: { $ne: booking._id },
                        propertyId: property._id,
                        status: "Pending",
                        checkIn: { $lt: booking.checkOut },
                        checkOut: { $gt: booking.checkIn }
                    },
                    {
                        $set: { status: "Cancelled" }
                    },
                    { session }
                );
            }

            // 6. Update the selected booking
            booking.status = status;
            await booking.save({ session });
        });

        return res.status(200).json({
            message: status === "Confirmed"
                ? "Booking confirmed successfully"
                : "Booking cancelled successfully"
        });

    } catch (error) {
        console.error("Update booking status error:", error);

        if (error instanceof BookingError) {
            return res.status(error.statusCode).json({
                message: error.message
            });
        }

        return res.status(500).json({
            message: "Failed to update booking status",
            error: "An unexpected error occurred"
        });

    } finally {
        if (session) {
            await session.endSession();
        }
    }
};

export const getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({
            user: req.userId
        })
            .populate(
                "propertyId",
                "title location images pricePerNight"
            )
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Bookings fetched successfully",
            bookings
        });
    } catch (error) {
        console.error("Error fetching bookings:", error);

        return res.status(500).json({
            message: "Failed to fetch bookings"
        });
    }
};


// Get bookings for properties owned by the logged-in host
export const getHostBookings = async (req, res) => {
    try {
        if (!req.userId) {
            return res.status(401).json({
                message: "Please login first"
            });
        }

        // Find properties belonging to this host
        const properties = await Property.find({
            owner: req.userId
        }).select("_id");

        const propertyIds = properties.map(
            (property) => property._id
        );

        // Find bookings made for those properties
        const bookings = await Booking.find({
            propertyId: { $in: propertyIds }
        })
            .populate("user", "name email")
            .populate(
                "propertyId",
                "title location images pricePerNight"
            )
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Host bookings fetched successfully",
            bookings
        });

    } catch (error) {
        console.error("Error fetching host bookings:", error);

        return res.status(500).json({
            message: "Failed to fetch host bookings"
        });
    }
};