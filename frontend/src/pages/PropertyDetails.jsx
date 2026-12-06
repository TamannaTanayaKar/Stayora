import React, { useState, useEffect, useContext } from 'react'
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { getPropertyById } from '../services/propertyService';
import { createBooking } from '../services/bookingService';
import { authDataContext } from '../Context/AuthContext';
import {
    MapPin,
    Users,
    Wifi,
    Wind,
    ChefHat,
    CarFront,
    Waves,
    Tv,
    WashingMachine,
    BriefcaseBusiness,
    Trees,
    PawPrint,
    Mail,
    Calendar,
    CalendarDays
} from 'lucide-react'

const PropertyDetails = () => {
    const { id } = useParams()
    const { serverUrl } = useContext(authDataContext);

    const [property, setProperty] = useState(null)
    const [loading, setLoading] = useState(true)
    const [checkIn, setCheckIn] = useState('')
    const [checkOut, setCheckOut] = useState('')
    const [guests, setGuests] = useState(1)
    const [bookingloading, setBookingLoading] = useState(false)
    const [bookingMessage, setBookingMessage] = useState('')

    useEffect(() => {
        async function fetchProperty() {
            try {
                setLoading(true)
                const data = await getPropertyById(serverUrl, id)
                setProperty(data)
            } catch (error) {
                console.log(error)
            } finally {
                setLoading(false)
            }

        }
        fetchProperty()
    }, [id, serverUrl])

    async function handleReserve() {
        try {
            setBookingMessage('')
            if (!checkIn || !checkOut) {
                setBookingMessage('Please select check-in and check-out dates.')
                return
            }
            setBookingLoading(true)
            const response = await createBooking(serverUrl, {
                propertyId: id,
                checkIn,
                checkOut,
                guests
            })
            setBookingMessage(response.message)

        } catch (error) {
            console.error(error)
            setBookingMessage(
                error.response?.data?.message ||
                'Unable to create booking. Please try again.'
            );
        }
        finally {
            setBookingLoading(false)
        }
    }

    const amenities = [
        { name: 'Wi-Fi', icon: Wifi },
        { name: 'Air conditioning', icon: Wind },
        { name: 'Kitchen', icon: ChefHat },
        { name: 'Free parking', icon: CarFront },
        { name: 'Swimming pool', icon: Waves },
        { name: 'TV', icon: Tv },
        { name: 'Washing machine', icon: WashingMachine },
        { name: 'Workspace', icon: BriefcaseBusiness },
        { name: 'Balcony', icon: Trees },
        { name: 'Pet-friendly', icon: PawPrint }
    ]

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#EAF3FC] text-[#23466B]">
                Loading your stay...
            </div>
        );
    }

    if (!property) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#EAF3FC] text-[#23466B]">
                Sorry, this stay could not be found.
            </div>
        );
    }



    return (

        <div className="min-h-screen bg-[#EAF3FC] text-[#23466B]">
            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">

                {/* Property heading */}
                <section className="mb-7">
                    <span className="inline-flex items-center rounded-full bg-[#FCE4EC] px-3 py-1 text-xs font-semibold text-[#FF385C]">
                        {property.propertyType}
                    </span>

                    <h1 className="mt-3 max-w-3xl text-3xl font-bold leading-tight tracking-tight text-[#23466B] sm:text-4xl">
                        {property.title}
                    </h1>

                    <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium text-[#456581]">
                        <div className="flex items-center gap-2">
                            <MapPin size={18} color="#FF385C" />
                            <span>{property.location}</span>
                        </div>

                        <div className="flex items-center gap-2">
                            <Users size={18} color="#FF385C" />
                            <span>Up to {property.maxGuests} guests</span>
                        </div>
                    </div>
                </section>

                {/* Property image gallery */}

                {property.images?.length > 0 && (
                    <section
                        className={`mb-10 grid grid-cols-1 gap-3 ${property.images.length > 1 ? "sm:grid-cols-2" : ""
                            }`}
                    >
                        {/* Main image */}
                        <div
                            className={`overflow-hidden rounded-2xl ${property.images.length === 1
                                ? "h-72 sm:h-[420px]"
                                : "h-72 sm:h-[420px]"
                                }`}
                        >
                            <img
                                className="h-full w-full object-cover"
                                src={property.images[0]}
                                alt={`${property.title} - photo 1`}
                            />
                        </div>

                        {/* Remaining images */}
                        {property.images.length > 1 && (
                            <div
                                className={`grid grid-cols-2 gap-3 ${property.images.length === 2
                                    ? "grid-cols-1"
                                    : ""
                                    }`}
                            >
                                {property.images.slice(1).map((image, index) => (
                                    <div
                                        key={image}
                                        className="h-[204px] overflow-hidden rounded-xl"
                                    >
                                        <img
                                            className="h-full w-full object-cover"
                                            src={image}
                                            alt={`${property.title} - photo ${index + 2}`}
                                        />
                                    </div>
                                ))}
                            </div>
                        )}
                    </section>
                )}


                {/* Main property details and booking layout */}
                <section className="grid grid-cols-1 items-start gap-8 lg:grid-cols-3 lg:gap-10">

                    {/* Left column: About, amenities and host */}
                    <div className="min-w-0 lg:col-span-2">
                        <div className="rounded-2xl border border-white/80 bg-white/90 p-6 shadow-[0_8px_30px_rgba(125,160,195,0.12)] backdrop-blur-xl sm:p-8">

                            {/* About this stay */}
                            <h2 className="text-2xl font-bold text-[#23466B]">
                                About this stay
                            </h2>

                            <p className="mt-4 text-base leading-7 text-[#456581]">
                                {property.description}
                            </p>

                            <div className="my-6 h-px bg-[#D5E3F0]" />

                            {/* Amenities */}
                            <h2 className="text-2xl font-bold text-[#23466B]">
                                What this place offers
                            </h2>

                            <div className="mt-5 grid grid-cols-3 gap-x-3 gap-y-5 sm:grid-cols-5">
                                {property.amenities.map((amenity) => {
                                    const Icon = amenities.find((item) => item.name === amenity)?.icon

                                    return (
                                        <div
                                            key={amenity}
                                            className="flex flex-col items-center gap-2"
                                        >
                                            <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-[#D5E3F0] bg-[#EAF3FC]">
                                                {Icon && (
                                                    <Icon

                                                        size={22}
                                                        color="#FF385C"
                                                        strokeWidth={1.8}
                                                    />
                                                )}
                                            </div>

                                            <span className="text-center text-xs font-medium leading-tight text-[#23466B]">
                                                {amenity}
                                            </span>
                                        </div>
                                    )
                                })}
                            </div>

                            <div className="my-8 h-px bg-[#D5E3F0]" />

                            {/* Host section */}
                            <h2 className="text-2xl font-bold text-[#23466B]">
                                Meet your host
                            </h2>

                            <div className="mt-5 rounded-xl border border-[#D5E3F0] bg-[#EAF3FC] p-4">
                                <h3 className="text-base font-semibold text-[#23466B]">
                                    {property.owner?.name || "Stayora Host"}
                                </h3>

                                <div className="mt-2 flex items-center gap-2 text-sm text-[#456581]">
                                    <Mail size={18} color="#FF385C" />
                                    <span>{property.owner?.email || "Email unavailable"}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right column: Booking card and separate note */}
                    <aside className="min-w-0 lg:col-span-1">
                        <div className="flex flex-col gap-5">

                            {/* Booking card */}
                            <div className="rounded-2xl border border-white/80 bg-white/90 p-5 shadow-[0_8px_30px_rgba(125,160,195,0.12)] backdrop-blur-xl">

                                {/* Price */}
                                <div className="flex items-baseline gap-1">
                                    <h2 className="text-2xl font-bold text-[#23466B]">
                                        ₹{property.pricePerNight}
                                    </h2>

                                    <span className="text-sm text-[#7890AC]">
                                        / night
                                    </span>
                                </div>

                                <div className="my-4 h-px bg-[#E4EBF3]" />

                                {/* Booking fields */}
                                <div className="flex flex-col gap-2.5">

                                    {/* Check-in */}
                                    <div className="relative flex items-center gap-3 rounded-xl border border-[#D5E3F0] px-3 py-2.5">
                                        <CalendarDays
                                            size={19}
                                            color="#23466B"
                                        />

                                        <div className="flex-1">
                                            <p className="text-xs font-semibold text-[#23466B]">
                                                Check-in
                                            </p>

                                            <p className="mt-0.5 text-xs text-[#7890AC]">
                                                {checkIn || 'Add date'}
                                            </p>
                                        </div>

                                        <Calendar
                                            size={16}
                                            color="#7890AC"
                                        />

                                        <input
                                            type="date"
                                            value={checkIn}
                                            max={checkOut || undefined}
                                            onChange={(e) => {
                                                const date = e.target.value
                                                setCheckIn(date)

                                                if (checkOut && date >= checkOut) {
                                                    setCheckOut('')
                                                }
                                            }}
                                            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                                            aria-label="Check-in date"
                                        />
                                    </div>

                                    {/* Check-out */}
                                    <div className="relative flex items-center gap-3 rounded-xl border border-[#D5E3F0] px-3 py-2.5">
                                        <CalendarDays
                                            size={19}
                                            color="#23466B"
                                        />

                                        <div className="flex-1">
                                            <p className="text-xs font-semibold text-[#23466B]">
                                                Check-out
                                            </p>

                                            <p className="mt-0.5 text-xs text-[#7890AC]">
                                                {checkOut || 'Add date'}
                                            </p>
                                        </div>

                                        <Calendar
                                            size={16}
                                            color="#7890AC"
                                        />

                                        <input
                                            type="date"
                                            value={checkOut}
                                            min={checkIn || undefined}
                                            onChange={(e) =>
                                                setCheckOut(e.target.value)
                                            }
                                            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                                            aria-label="Check-out date"
                                        />
                                    </div>

                                    {/* Guests */}
                                    <div className="rounded-xl border border-[#D5E3F0] px-3 py-3">
                                        <div className="flex items-center gap-3">
                                            <Users
                                                size={19}
                                                color="#23466B"
                                            />

                                            <div className="flex-1">
                                                <p className="text-xs font-semibold text-[#23466B]">
                                                    Guests
                                                </p>

                                                <p className="mt-0.5 text-xs text-[#456581]">
                                                    {guests}{' '}
                                                    {guests === 1 ? 'guest' : 'guests'}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="mt-3 flex items-center justify-between">
                                            <span className="text-xs text-[#456581]">
                                                Number of guests
                                            </span>

                                            <div className="flex items-center gap-3">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setGuests((prev) =>
                                                            Math.max(1, prev - 1)
                                                        )
                                                    }
                                                    disabled={guests <= 1}
                                                    className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D5E3F0] text-[#23466B] transition hover:bg-[#EAF3FC] disabled:opacity-40"
                                                >
                                                    −
                                                </button>

                                                <span className="text-sm font-semibold text-[#23466B]">
                                                    {guests}
                                                </span>

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setGuests((prev) =>
                                                            Math.min(6, prev + 1)
                                                        )
                                                    }
                                                    disabled={guests >= 6}
                                                    className="flex h-7 w-7 items-center justify-center rounded-full border border-[#D5E3F0] text-[#23466B] transition hover:bg-[#EAF3FC] disabled:opacity-40"
                                                >
                                                    +
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Reserve button */}
                                <button
                                    type="button"
                                    onClick={handleReserve}
                                    disabled={bookingloading}
                                    className="mt-4 w-full rounded-xl bg-[#FF385C] px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#e93252] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {bookingloading ? "Reserving..." : "Reserve"}
                                </button>

                                {bookingMessage && (
                                    <p className="mt-3 text-center text-sm font-medium text-[#23466B]">
                                        {bookingMessage}
                                    </p>
                                )}

                                <p className="mt-3 text-center text-xs text-[#7890AC]">
                                    You won't be charged yet
                                </p>
                            </div>

                            {/* Separate glassmorphic reassurance note */}
                            <div className="rounded-2xl border border-white/80 bg-[#EAF3FC]/65 p-5 shadow-[0_8px_30px_rgba(125,160,195,0.12)] backdrop-blur-xl">

                                <h3 className="text-base font-semibold text-[#23466B]">
                                    A little note before you book
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-[#456581]">
                                    Every getaway deserves a little happiness.
                                    Take your time choosing your dates, reach
                                    out to your host if you need anything, and
                                    get ready to make some lovely memories.
                                </p>

                                <p className="mt-3 text-sm font-semibold text-[#FF385C]">
                                    Wishing you a happy stay! ♡
                                </p>
                            </div>

                        </div>
                    </aside>
                </section>
            </div>
        </div>
    )
}

export default PropertyDetails;