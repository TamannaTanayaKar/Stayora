import { useContext, useEffect, useState } from "react";
import { MapPin, CalendarDays, Users, ArrowRight, Heart, Clock, CheckCircle2, XCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { authDataContext } from "../Context/AuthContext";
import { getMyBookings } from "../services/bookingService";

const MyBookings = () => {
    const { serverUrl } = useContext(authDataContext);
    const navigate = useNavigate();

    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                setLoading(true);
                setError("");

                const data = await getMyBookings(serverUrl);
                setBookings(data || []);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "We couldn't load your stays. Please try again."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchBookings();
    }, [serverUrl]);

    const formatDate = (date) => {
        if (!date) return "Not available";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
            timeZone: "UTC"
        });
    };

    const getStatusStyle = (status) => {
        switch (status?.toLowerCase()) {
            case "confirmed":
                return {
                    style: "bg-emerald-50 text-emerald-700 border-emerald-100",
                    icon: CheckCircle2
                };
            case "cancelled":
                return {
                    style: "bg-rose-50 text-rose-600 border-rose-100",
                    icon: XCircle
                };
            default:
                return {
                    style: "bg-amber-50 text-amber-700 border-amber-100",
                    icon: Clock
                };
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#EAF3FC]">
                <div className="text-center">
                    <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#D5E3F0] border-t-[#FF385C]" />
                    <p className="mt-4 text-sm font-medium text-[#456581]">
                        Gathering your little getaways...
                    </p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#EAF3FC] px-5">
                <div className="w-full max-w-md rounded-2xl border border-white bg-white/80 p-8 text-center shadow-sm">
                    <p className="font-medium text-[#23466B]">{error}</p>
                    <button
                        onClick={() => window.location.reload()}
                        className="mt-5 rounded-xl bg-[#FF385C] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#e93252]"
                    >
                        Try again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#EAF3FC] px-5 py-10 sm:px-10 lg:px-20">
            <div className="mx-auto max-w-6xl">
                {/* Heading */}
                <div>
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#FF385C]">
                        YOUR STAYORA JOURNEY
                    </p>

                    <h1 className="text-3xl font-bold tracking-tight text-[#23466B] sm:text-4xl">
                        Your stays
                    </h1>

                    <p className="mt-2 text-sm text-[#7890AC] sm:text-base">
                        All your little getaways, in one place.
                    </p>

                    <div className="mt-4 h-1 w-14 rounded-full bg-[#FF385C]" />
                </div>

                {/* Booking count */}
                <div className="mt-8 flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-[#23466B]">
                        Your bookings
                    </h2>

                    <span className="rounded-full border border-[#D5E3F0] bg-white/80 px-3 py-1 text-xs font-semibold text-[#456581]">
                        {bookings.length} {bookings.length === 1 ? "stay" : "stays"}
                    </span>
                </div>

                {/* Empty state */}
                {bookings.length === 0 ? (
                    <div className="mt-6 rounded-3xl border border-white/80 bg-white/75 px-6 py-14 text-center shadow-[0_8px_30px_rgba(125,160,195,0.12)] backdrop-blur-xl sm:px-12">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF3FC]">
                            <Heart size={28} color="#FF385C" strokeWidth={1.8} />
                        </div>

                        <h3 className="mt-5 text-xl font-bold text-[#23466B]">
                            Your next getaway awaits
                        </h3>

                        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#7890AC]">
                            You don't have any bookings just yet. Find a cozy
                            little place and make your next trip special.
                        </p>

                        <button
                            onClick={() => navigate("/")}
                            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#FF385C] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#e93252] hover:shadow-md"
                        >
                            Explore stays
                            <ArrowRight size={17} />
                        </button>
                    </div>
                ) : (
                    <div className="mt-6 space-y-5">
                        {bookings.map((booking) => {
                            const property = booking.propertyId;
                            const status = getStatusStyle(booking.status);
                            const StatusIcon = status.icon;

                            return (
                                <article
                                    key={booking._id}
                                    className="overflow-hidden rounded-2xl border border-white/80 bg-white/75 shadow-[0_8px_30px_rgba(125,160,195,0.12)] backdrop-blur-xl transition hover:shadow-[0_12px_35px_rgba(125,160,195,0.18)]"
                                >
                                    <div className="flex flex-col gap-5 p-5 sm:flex-row sm:p-6">
                                        {/* Property image */}
                                        <div className="h-52 w-full shrink-0 overflow-hidden rounded-xl bg-[#EAF3FC] sm:h-40 sm:w-48">
                                            {property?.images?.[0] ? (
                                                <img
                                                    src={property.images[0]}
                                                    alt={property.title || "Booked property"}
                                                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                                                />
                                            ) : (
                                                <div className="flex h-full items-center justify-center text-sm text-[#7890AC]">
                                                    No photo available
                                                </div>
                                            )}
                                        </div>

                                        {/* Booking details */}
                                        <div className="min-w-0 flex-1">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${status.style}`}>
                                                    <StatusIcon size={14} />
                                                    {booking.status || "Pending"}
                                                </span>
                                            </div>

                                            <h3 className="mt-3 text-lg font-bold text-[#23466B] sm:text-xl">
                                                {property?.title || "Property details unavailable"}
                                            </h3>

                                            {property?.location && (
                                                <p className="mt-1 flex items-center gap-1.5 text-sm text-[#7890AC]">
                                                    <MapPin size={15} className="shrink-0 text-[#FF385C]" />
                                                    {property.location}
                                                </p>
                                            )}

                                            <div className="mt-4 grid grid-cols-1 gap-3 text-sm text-[#456581] sm:grid-cols-2">
                                                <div className="flex items-start gap-2">
                                                    <CalendarDays size={17} className="mt-0.5 shrink-0 text-[#FF385C]" />
                                                    <div>
                                                        <p className="text-xs text-[#7890AC]">Check-in</p>
                                                        <p className="mt-0.5 font-semibold">
                                                            {formatDate(booking.checkIn)}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="flex items-start gap-2">
                                                    <CalendarDays size={17} className="mt-0.5 shrink-0 text-[#FF385C]" />
                                                    <div>
                                                        <p className="text-xs text-[#7890AC]">Check-out</p>
                                                        <p className="mt-0.5 font-semibold">
                                                            {formatDate(booking.checkOut)}
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="flex items-center gap-2">
                                                    <Users size={17} className="shrink-0 text-[#FF385C]" />
                                                    <span>
                                                        {booking.guests} {booking.guests === 1 ? "guest" : "guests"}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Price summary */}
                                        <div className="flex shrink-0 flex-row items-end justify-between border-t border-[#E4EDF6] pt-4 sm:w-40 sm:flex-col sm:items-end sm:justify-center sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0">
                                            <div className="sm:text-right">
                                                <p className="text-xs text-[#7890AC]">
                                                    Total price
                                                </p>
                                                <p className="mt-1 text-xl font-bold text-[#23466B]">
                                                    ₹{Number(booking.totalPrice || 0).toLocaleString("en-IN")}
                                                </p>
                                                {property?.pricePerNight && (
                                                    <p className="mt-1 text-xs text-[#7890AC]">
                                                        ₹{Number(property.pricePerNight).toLocaleString("en-IN")} / night
                                                    </p>
                                                )}
                                            </div>

                                            <button
                                                onClick={() => property?._id && navigate(`/property-details/${property._id}`)}
                                                disabled={!property?._id}
                                                className="inline-flex items-center gap-1.5 rounded-lg border border-[#D5E3F0] bg-white px-3 py-2 text-xs font-semibold text-[#456581] transition hover:border-[#FF385C] hover:text-[#FF385C] disabled:cursor-not-allowed disabled:opacity-50 sm:mt-5"
                                            >
                                                View stay
                                                <ArrowRight size={14} />
                                            </button>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}

                {/* Footer note */}
                <p className="mt-8 text-center text-xs text-[#7890AC]">
                    Made for little escapes and happy memories. ♡
                </p>
            </div>
        </div>
    );
};

export default MyBookings;
