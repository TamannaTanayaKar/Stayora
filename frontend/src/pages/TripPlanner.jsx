
import React, { useState } from 'react'
import axios from 'axios'

import {
    MapPin,
    CalendarDays,
    Users,
    Wallet,
    Sparkles,
    ArrowRight,
    Mountain,
    Waves,
    Utensils,
    Camera,
    Landmark,
    Trees,
    Heart,
    Compass,
    Clock3,
    Sun,
    Sunrise,
    Moon,
    Lightbulb,
    Hotel,
    Car,
    IndianRupee,
    Plane,
    CheckCircle2,
    MapPinned,
    LoaderCircle
} from 'lucide-react'

const TripPlanner = () => {

    // FORM STATES
    const [destination, setDestination] = useState("")
    const [startingLocation, setStartingLocation] = useState("")
    const [startDate, setStartDate] = useState("")
    const [endDate, setEndDate] = useState("")
    const [travelers, setTravelers] = useState("2")
    const [budget, setBudget] = useState("")
    const [travelStyle, setTravelStyle] = useState("")
    const [selectedInterests, setSelectedInterests] = useState([])
    const [preferences, setPreferences] = useState("")

    // BACKEND STATES
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
    const [generatedTrip, setGeneratedTrip] = useState(null)

    // TRAVEL STYLES
    const travelStyles = [
        { name: "Relaxed", icon: Heart, description: "Slow and peaceful escapes" },
        { name: "Adventure", icon: Mountain, description: "Explore and experience" },
        { name: "Luxury", icon: Sparkles, description: "A little extra comfort" },
        { name: "Budget-friendly", icon: Wallet, description: "More experiences, less spending" },
        { name: "Cultural", icon: Landmark, description: "Discover local traditions" },
        { name: "Family", icon: Users, description: "Memories for everyone" }
    ]

    // INTERESTS
    const interests = [
        { name: "Mountains", icon: Mountain },
        { name: "Beaches", icon: Waves },
        { name: "Local Food", icon: Utensils },
        { name: "Photography", icon: Camera },
        { name: "Nature", icon: Trees },
        { name: "Sightseeing", icon: Compass },
        { name: "Culture & History", icon: Landmark },
        { name: "Adventure", icon: Mountain },
        { name: "Relaxation", icon: Heart }
    ]

    // SELECT OR DESELECT INTERESTS
    const handleInterestChange = (interest) => {
        setSelectedInterests((prev) =>
            prev.includes(interest)
                ? prev.filter((item) => item !== interest)
                : [...prev, interest]
        )
    }

    // GENERATE TRIP
    const handleGenerateTrip = async () => {

        if (
            !destination.trim() ||
            !startingLocation.trim() ||
            !startDate ||
            !endDate ||
            !travelers ||
            Number(travelers) < 1 ||
            !budget ||
            Number(budget) < 1 ||
            !travelStyle ||
            selectedInterests.length === 0
        ) {
            setError("Please fill in all required details and select at least one interest.")
            return
        }

        if (new Date(endDate) <= new Date(startDate)) {
            setError("Return date must be after your departure date.")
            return
        }

        try {
            setLoading(true)
            setError("")
            setGeneratedTrip(null)

            const response = await axios.post(
                "/api/trip/generate",
                {
                    destination: destination.trim(),
                    startingLocation: startingLocation.trim(),
                    startDate,
                    endDate,
                    travelers: Number(travelers),
                    budget: Number(budget),
                    travelStyle,
                    interests: selectedInterests,
                    preferences
                },
                {
                    withCredentials: true
                }
            )

            // BACKEND RETURNS THE COMPLETE SAVED TRIP
            const savedTrip = response.data?.trip

            if (!savedTrip || !savedTrip.itinerary) {
                throw new Error("The generated itinerary could not be loaded. Please try again.")
            }

            setGeneratedTrip(savedTrip)

        } catch (err) {
            console.error("Trip generation error:", err)

            setError(
                err.response?.data?.message ||
                err.message ||
                "Something went wrong while generating your trip. Please try again."
            )

        } finally {
            setLoading(false)
        }
    }

    // EXTRACT AI-GENERATED ITINERARY
    const tripPlan = generatedTrip?.itinerary

    const dailyItinerary = Array.isArray(tripPlan?.dailyItinerary)
        ? tripPlan.dailyItinerary
        : []

    const budgetBreakdown = tripPlan?.budgetBreakdown || {}

    const travelTips = Array.isArray(tripPlan?.travelTips)
        ? tripPlan.travelTips
        : []

    // FORMAT CURRENCY
    const formatCurrency = (amount) => {
        const value = Number(amount)

        if (!Number.isFinite(value)) return "Not available"

        return `₹${value.toLocaleString("en-IN")}`
    }

    // FORMAT DATE
    const formatDate = (date) => {
        if (!date) return ""

        return new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
            timeZone: "UTC"
        })
    }

    // BUDGET CATEGORIES
    const budgetCategories = [
        {
            name: "Accommodation",
            key: "accommodation",
            icon: Hotel,
            color: "bg-blue-500"
        },
        {
            name: "Food",
            key: "food",
            icon: Utensils,
            color: "bg-orange-400"
        },
        {
            name: "Transport",
            key: "transport",
            icon: Car,
            color: "bg-purple-500"
        },
        {
            name: "Activities",
            key: "activities",
            icon: Compass,
            color: "bg-[#FF385C]"
        },
        {
            name: "Miscellaneous",
            key: "miscellaneous",
            icon: Wallet,
            color: "bg-gray-400"
        }
    ]

    const budgetTotal = Number(
        budgetBreakdown.total ||
        budgetBreakdown.totalBudget ||
        generatedTrip?.budget ||
        0
    )

    return (

        <div className="min-h-screen bg-[#FAF7F2] px-4 py-8 sm:py-10">

            <div className="mx-auto max-w-7xl">

                {/* HERO SECTION */}

                <section className="relative mb-10 overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-gray-200">

                    <div className="grid min-h-[400px] grid-cols-1 lg:grid-cols-2">

                        <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">

                            <div className="mb-5 flex w-fit items-center gap-2 rounded-full border border-[#FF385C]/15 bg-[#FFF5F6] px-4 py-2">
                                <span className="text-xs font-semibold text-[#FF385C]">
                                    YOUR PERSONAL AI TRAVEL PLANNER
                                </span>
                            </div>

                            <h1 className="max-w-xl text-4xl font-bold leading-tight tracking-tight text-[#2C3E50] sm:text-5xl">
                                Let's plan somewhere
                                <span className="text-[#FF385C]"> beautiful.</span>
                            </h1>

                            <p className="mt-5 max-w-md text-sm leading-7 text-gray-500 sm:text-base">
                                Tell us where your heart wants to go.
                                We'll help turn your travel dreams into
                                a journey worth remembering.
                            </p>

                            <div className="mt-8 flex flex-wrap items-center gap-5 text-sm text-gray-500">

                                <div className="flex items-center gap-2">
                                    <Sparkles size={16} className="text-[#FF385C]" />
                                    Personalized plans
                                </div>

                                <div className="flex items-center gap-2">
                                    <Wallet size={16} className="text-[#FF385C]" />
                                    Smart budget estimates
                                </div>

                            </div>

                        </div>

                        <div className="relative min-h-[260px] lg:min-h-full">

                            <img
                                src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=85&w=1200"
                                alt="Beautiful mountain landscape"
                                className="absolute inset-0 h-full w-full object-cover"
                            />

                            <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/50 bg-white/90 p-4 shadow-lg backdrop-blur-md sm:bottom-7 sm:left-7 sm:right-7">

                                <div className="flex items-center gap-3">

                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF0F2]">
                                        <Compass className="text-[#FF385C]" size={21} />
                                    </div>

                                    <div>
                                        <p className="text-sm font-semibold text-[#2C3E50]">
                                            Every journey starts somewhere.
                                        </p>

                                        <p className="mt-1 text-xs text-gray-500">
                                            Let's find your somewhere.
                                        </p>
                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>
                </section>

                {/* DESTINATION SECTION */}

                <section className="mb-12">

                    <div className="mb-5">
                        <h2 className="text-2xl font-bold text-[#2C3E50]">
                            Where are we going?
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            Start with a destination. We'll take it from there.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-gray-200 bg-white p-3 shadow-sm">

                        <div className="grid grid-cols-1 gap-3 lg:grid-cols-[1.5fr_1.2fr_1fr_1fr_0.8fr]">

                            <div className="rounded-xl px-4 py-3 transition hover:bg-[#FAF7F2]">
                                <label className="mb-2 flex items-center gap-2 text-xs font-bold text-[#2C3E50]">
                                    <MapPin size={15} className="text-[#FF385C]" />
                                    Destination
                                </label>

                                <input
                                    type="text"
                                    value={destination}
                                    onChange={(e) => setDestination(e.target.value)}
                                    placeholder="Where to?"
                                    className="w-full bg-transparent text-sm text-[#2C3E50] outline-none placeholder:text-gray-400"
                                />
                            </div>

                            <div className="rounded-xl px-4 py-3 transition hover:bg-[#FAF7F2]">
                                <label className="mb-2 flex items-center gap-2 text-xs font-bold text-[#2C3E50]">
                                    <Compass size={15} className="text-[#FF385C]" />
                                    Travelling from
                                </label>

                                <input
                                    type="text"
                                    value={startingLocation}
                                    onChange={(e) => setStartingLocation(e.target.value)}
                                    placeholder="Your city"
                                    className="w-full bg-transparent text-sm text-[#2C3E50] outline-none placeholder:text-gray-400"
                                />
                            </div>

                            <div className="rounded-xl px-4 py-3 transition hover:bg-[#FAF7F2]">
                                <label className="mb-2 flex items-center gap-2 text-xs font-bold text-[#2C3E50]">
                                    <CalendarDays size={15} className="text-[#FF385C]" />
                                    Departure
                                </label>

                                <input
                                    type="date"
                                    value={startDate}
                                    onChange={(e) => setStartDate(e.target.value)}
                                    className="w-full bg-transparent text-sm text-[#2C3E50] outline-none"
                                />
                            </div>

                            <div className="rounded-xl px-4 py-3 transition hover:bg-[#FAF7F2]">
                                <label className="mb-2 flex items-center gap-2 text-xs font-bold text-[#2C3E50]">
                                    <CalendarDays size={15} className="text-[#FF385C]" />
                                    Return
                                </label>

                                <input
                                    type="date"
                                    min={startDate || undefined}
                                    value={endDate}
                                    onChange={(e) => setEndDate(e.target.value)}
                                    className="w-full bg-transparent text-sm text-[#2C3E50] outline-none"
                                />
                            </div>

                            <div className="rounded-xl px-4 py-3 transition hover:bg-[#FAF7F2]">
                                <label className="mb-2 flex items-center gap-2 text-xs font-bold text-[#2C3E50]">
                                    <Users size={15} className="text-[#FF385C]" />
                                    Guests
                                </label>

                                <input
                                    type="number"
                                    min="1"
                                    value={travelers}
                                    onChange={(e) => setTravelers(e.target.value)}
                                    className="w-full bg-transparent text-sm text-[#2C3E50] outline-none"
                                />
                            </div>

                        </div>
                    </div>
                </section>

                {/* BUDGET SECTION */}

                <section className="mb-12">

                    <div className="mb-5">
                        <h2 className="text-2xl font-bold text-[#2C3E50]">
                            Let's talk budget.
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            How much are you planning to spend on this trip?
                        </p>
                    </div>

                    <div className="flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center">

                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FFF0F2]">
                            <Wallet size={22} className="text-[#FF385C]" />
                        </div>

                        <div className="flex-1">
                            <label className="block text-sm font-semibold text-[#2C3E50]">
                                Your total trip budget
                            </label>

                            <p className="mt-1 text-xs text-gray-500">
                                For all travellers, including accommodation and expenses.
                            </p>
                        </div>

                        <div className="relative w-full sm:max-w-xs">

                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#2C3E50]">
                                ₹
                            </span>

                            <input
                                type="number"
                                min="1"
                                value={budget}
                                onChange={(e) => setBudget(e.target.value)}
                                placeholder="Enter your budget"
                                className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-9 pr-4 text-sm text-[#2C3E50] outline-none transition placeholder:text-gray-400 focus:border-[#FF385C] focus:ring-2 focus:ring-[#FF385C]/10"
                            />

                        </div>

                    </div>
                </section>

                {/* TRAVEL STYLE */}

                <section className="mb-12">

                    <div className="mb-5">
                        <h2 className="text-2xl font-bold text-[#2C3E50]">
                            What kind of traveller are you?
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            Choose the vibe that describes your perfect holiday.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">

                        {travelStyles.map((style) => {

                            const Icon = style.icon
                            const isSelected = travelStyle === style.name

                            return (
                                <button
                                    type="button"
                                    key={style.name}
                                    onClick={() => setTravelStyle(style.name)}
                                    className={`rounded-2xl border p-4 text-left transition duration-200 hover:-translate-y-1 hover:shadow-md ${
                                        isSelected
                                            ? "border-[#FF385C] bg-[#FFF5F6] shadow-sm"
                                            : "border-gray-200 bg-white hover:border-[#FF385C]"
                                    }`}
                                >

                                    <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${
                                        isSelected
                                            ? "bg-[#FF385C] text-white"
                                            : "bg-[#FFF0F2] text-[#FF385C]"
                                    }`}>
                                        <Icon size={21} />
                                    </div>

                                    <p className={`text-sm font-semibold ${
                                        isSelected ? "text-[#FF385C]" : "text-[#2C3E50]"
                                    }`}>
                                        {style.name}
                                    </p>

                                    <p className="mt-1 text-xs leading-5 text-gray-500">
                                        {style.description}
                                    </p>

                                </button>
                            )
                        })}

                    </div>
                </section>

                {/* INTERESTS */}

                <section className="mb-12">

                    <div className="mb-5">
                        <h2 className="text-2xl font-bold text-[#2C3E50]">
                            What would you love to experience?
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            Pick as many as you like. This is your journey!
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-3">

                        {interests.map((interest) => {

                            const Icon = interest.icon
                            const isSelected = selectedInterests.includes(interest.name)

                            return (
                                <button
                                    type="button"
                                    key={interest.name}
                                    onClick={() => handleInterestChange(interest.name)}
                                    className={`flex items-center gap-2 rounded-full border px-5 py-3 text-sm font-medium transition duration-200 hover:border-[#FF385C] hover:bg-[#FFF5F6] ${
                                        isSelected
                                            ? "border-[#FF385C] bg-[#FFF5F6] text-[#FF385C]"
                                            : "border-gray-200 bg-white text-[#2C3E50]"
                                    }`}
                                >
                                    <Icon size={17} />
                                    {interest.name}
                                </button>
                            )
                        })}

                    </div>
                </section>

                {/* PREFERENCES */}

                <section className="mb-12">

                    <div className="mb-5">
                        <h2 className="text-2xl font-bold text-[#2C3E50]">
                            Anything else on your mind?
                        </h2>

                        <p className="mt-2 text-sm text-gray-500">
                            Add those little details that will make your trip special.
                        </p>
                    </div>

                    <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-6">

                        <div className="flex items-start gap-3">

                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF0F2]">
                                <Heart size={19} className="text-[#FF385C]" />
                            </div>

                            <div className="flex-1">
                                <label className="block text-sm font-semibold text-[#2C3E50]">
                                    Your personal preferences
                                </label>

                                <p className="mt-1 text-xs text-gray-500">
                                    Anything you'd like us to keep in mind?
                                </p>
                            </div>

                        </div>

                        <textarea
                            rows={3}
                            value={preferences}
                            onChange={(e) => setPreferences(e.target.value)}
                            placeholder="I'd love peaceful places, scenic views, local food and hidden gems away from crowds..."
                            className="mt-5 w-full resize-y rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[#2C3E50] outline-none transition placeholder:text-gray-400 focus:border-[#FF385C] focus:ring-2 focus:ring-[#FF385C]/10"
                        />

                    </div>
                </section>

                {/* GENERATE TRIP */}

                <section className="mb-12 overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">

                    <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-9">

                        <div className="max-w-xl">

                            <div className="mb-3 text-[#FF385C]">
                                <span className="text-xs font-bold tracking-wide">
                                    YOUR NEXT ADVENTURE AWAITS
                                </span>
                            </div>

                            <h2 className="text-2xl font-bold text-[#2C3E50] sm:text-3xl">
                                Ready to make some memories?
                            </h2>

                            <p className="mt-2 text-sm leading-6 text-gray-500">
                                Let Stayora put together a personalized itinerary
                                made around your plans, interests and budget.
                            </p>

                        </div>

                        <button
                            type="button"
                            onClick={handleGenerateTrip}
                            disabled={loading}
                            className="flex shrink-0 items-center justify-center gap-3 rounded-xl bg-[#FF385C] px-7 py-4 text-sm font-semibold text-white shadow-sm transition duration-200 hover:bg-[#E61E4D] hover:shadow-md active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
                        >
                            {loading ? (
                                <>
                                    <LoaderCircle size={18} className="animate-spin" />
                                    Creating your trip...
                                </>
                            ) : (
                                <>
                                    Generate My Trip
                                    <ArrowRight size={18} />
                                </>
                            )}
                        </button>

                    </div>

                </section>

                {/* ERROR MESSAGE */}

                {error && (
                    <div className="mb-8 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-600">
                        {error}
                    </div>
                )}

                {/* LOADING MESSAGE */}

                {loading && (
                    <div className="mb-12 rounded-2xl border border-gray-200 bg-white p-10 text-center shadow-sm">

                        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF0F2]">
                            <LoaderCircle size={28} className="animate-spin text-[#FF385C]" />
                        </div>

                        <h3 className="text-xl font-bold text-[#2C3E50]">
                            Planning something beautiful...
                        </h3>

                        <p className="mt-2 text-sm text-gray-500">
                            Our AI is putting together your personalized travel experience.
                        </p>

                    </div>
                )}

                {/* GENERATED TRIP RESULTS */}

                {generatedTrip && !loading && (

                    <section className="mt-16 space-y-10">

                        {/* RESULT HEADING */}

                        <div className="text-center">

                            <span className="inline-flex items-center gap-2 rounded-full border border-[#FF385C]/15 bg-[#FFF0F2] px-4 py-2 text-xs font-bold text-[#FF385C]">
                                <CheckCircle2 size={15} />
                                YOUR PERSONALIZED ITINERARY IS READY
                            </span>

                            <h2 className="mt-5 text-3xl font-bold text-[#2C3E50] sm:text-4xl">
                                Your trip to {generatedTrip.destination}
                                <span className="text-[#FF385C]"> awaits.</span>
                            </h2>

                            <p className="mt-3 text-sm text-gray-500">
                                Thoughtfully planned around your interests, travel style and budget.
                            </p>

                        </div>

                        {/* TRIP OVERVIEW */}

                        <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm">

                            <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_0.7fr]">

                                <div className="p-7 sm:p-9">

                                    <div className="flex items-center gap-2 text-sm font-semibold text-[#FF385C]">
                                        <MapPinned size={18} />
                                        YOUR TRIP OVERVIEW
                                    </div>

                                    <h3 className="mt-4 text-3xl font-bold text-[#2C3E50]">
                                        {generatedTrip.destination}
                                    </h3>

                                    <p className="mt-4 text-sm leading-7 text-gray-500">
                                        {tripPlan?.tripSummary || "Your personalized journey is ready to explore."}
                                    </p>

                                    <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3">

                                        <div className="rounded-xl bg-[#FAF7F2] p-4">
                                            <CalendarDays size={19} className="text-[#FF385C]" />

                                            <p className="mt-3 text-xs text-gray-500">
                                                Travel dates
                                            </p>

                                            <p className="mt-1 text-sm font-semibold text-[#2C3E50]">
                                                {formatDate(generatedTrip.startDate)} – {formatDate(generatedTrip.endDate)}
                                            </p>
                                        </div>

                                        <div className="rounded-xl bg-[#FAF7F2] p-4">
                                            <Users size={19} className="text-[#FF385C]" />

                                            <p className="mt-3 text-xs text-gray-500">
                                                Travellers
                                            </p>

                                            <p className="mt-1 text-sm font-semibold text-[#2C3E50]">
                                                {generatedTrip.travelers} people
                                            </p>
                                        </div>

                                        <div className="rounded-xl bg-[#FAF7F2] p-4">
                                            <Wallet size={19} className="text-[#FF385C]" />

                                            <p className="mt-3 text-xs text-gray-500">
                                                Your budget
                                            </p>

                                            <p className="mt-1 text-sm font-semibold text-[#2C3E50]">
                                                {formatCurrency(generatedTrip.budget)}
                                            </p>
                                        </div>

                                    </div>

                                </div>

                                <div className="flex flex-col justify-center bg-[#EAF3FC] p-7 sm:p-9">

                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#FF385C] shadow-sm">
                                        <Plane size={23} />
                                    </div>

                                    <p className="mt-5 text-xs font-bold tracking-wide text-[#FF385C]">
                                        YOUR TRAVEL STYLE
                                    </p>

                                    <h3 className="mt-2 text-2xl font-bold text-[#2C3E50]">
                                        {generatedTrip.travelStyle}
                                    </h3>

                                    <p className="mt-3 text-sm leading-6 text-gray-500">
                                        Your itinerary is designed to match the way you love travelling.
                                    </p>

                                    <div className="mt-6 border-t border-[#2C3E50]/10 pt-5">

                                        <p className="text-xs font-semibold text-[#2C3E50]">
                                            YOUR INTERESTS
                                        </p>

                                        <div className="mt-3 flex flex-wrap gap-2">

                                            {(generatedTrip.interests || []).map((interest) => (
                                                <span
                                                    key={interest}
                                                    className="rounded-full bg-white px-3 py-2 text-xs font-medium text-[#2C3E50]"
                                                >
                                                    {interest}
                                                </span>
                                            ))}

                                        </div>

                                    </div>

                                </div>

                            </div>

                        </div>

                        {/* DESTINATION OVERVIEW */}

                        <div className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm sm:p-9">

                            <div className="flex items-center gap-3">

                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF0F2]">
                                    <MapPin size={21} className="text-[#FF385C]" />
                                </div>

                                <div>
                                    <p className="text-xs font-bold tracking-wide text-[#FF385C]">
                                        GET TO KNOW THE PLACE
                                    </p>

                                    <h3 className="mt-1 text-xl font-bold text-[#2C3E50]">
                                        About {generatedTrip.destination}
                                    </h3>
                                </div>

                            </div>

                            <p className="mt-6 text-sm leading-8 text-gray-500">
                                {tripPlan?.destinationOverview || "Explore the destination and discover what makes it special."}
                            </p>

                        </div>

                        {/* DAILY ITINERARY */}

                        <div>

                            <div className="mb-7">

                                <p className="text-xs font-bold tracking-wide text-[#FF385C]">
                                    YOUR JOURNEY, DAY BY DAY
                                </p>

                                <h3 className="mt-2 text-2xl font-bold text-[#2C3E50] sm:text-3xl">
                                    Your travel itinerary
                                </h3>

                                <p className="mt-2 text-sm text-gray-500">
                                    Every day planned with experiences worth remembering.
                                </p>

                            </div>

                            <div className="space-y-6">

                                {dailyItinerary.map((day, index) => (

                                    <div
                                        key={day.date || index}
                                        className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm"
                                    >

                                        {/* DAY HEADER */}

                                        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 bg-[#EAF3FC]/60 px-6 py-5 sm:px-8">

                                            <div className="flex items-center gap-4">

                                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-[#FF385C] shadow-sm">
                                                    <span className="text-lg font-bold">
                                                        {day.day || index + 1}
                                                    </span>
                                                </div>

                                                <div>
                                                    <h4 className="text-lg font-bold text-[#2C3E50]">
                                                        Day {day.day || index + 1}
                                                    </h4>

                                                    <p className="mt-1 text-xs text-gray-500">
                                                        {formatDate(day.date)}
                                                    </p>
                                                </div>

                                            </div>

                                            {day.estimatedDailyCost !== undefined && (
                                                <div className="rounded-xl bg-white px-4 py-3">

                                                    <p className="text-[11px] text-gray-400">
                                                        Estimated daily cost
                                                    </p>

                                                    <p className="mt-1 text-sm font-bold text-[#FF385C]">
                                                        {formatCurrency(day.estimatedDailyCost)}
                                                    </p>

                                                </div>
                                            )}

                                        </div>

                                        {/* ACTIVITIES */}

                                        <div className="space-y-6 p-6 sm:p-8">

                                            {/* MORNING */}

                                            <div className="flex gap-4">

                                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF5E8]">
                                                    <Sunrise size={20} className="text-orange-500" />
                                                </div>

                                                <div className="flex-1">

                                                    <p className="text-sm font-bold text-[#2C3E50]">
                                                        Morning
                                                    </p>

                                                    <p className="mt-2 text-sm leading-7 text-gray-500">
                                                        {day.morning || "No morning activity suggested."}
                                                    </p>

                                                </div>

                                            </div>

                                            <div className="border-t border-gray-100" />

                                            {/* AFTERNOON */}

                                            <div className="flex gap-4">

                                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFF0F2]">
                                                    <Sun size={20} className="text-[#FF385C]" />
                                                </div>

                                                <div className="flex-1">

                                                    <p className="text-sm font-bold text-[#2C3E50]">
                                                        Afternoon
                                                    </p>

                                                    <p className="mt-2 text-sm leading-7 text-gray-500">
                                                        {day.afternoon || "No afternoon activity suggested."}
                                                    </p>

                                                </div>

                                            </div>

                                            <div className="border-t border-gray-100" />

                                            {/* EVENING */}

                                            <div className="flex gap-4">

                                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF3FC]">
                                                    <Moon size={20} className="text-[#4779A8]" />
                                                </div>

                                                <div className="flex-1">

                                                    <p className="text-sm font-bold text-[#2C3E50]">
                                                        Evening
                                                    </p>

                                                    <p className="mt-2 text-sm leading-7 text-gray-500">
                                                        {day.evening || "No evening activity suggested."}
                                                    </p>

                                                </div>

                                            </div>

                                            {/* FOOD SUGGESTIONS */}

                                            {Array.isArray(day.foodSuggestions) &&
                                                day.foodSuggestions.length > 0 && (

                                                    <div className="rounded-2xl bg-[#FAF7F2] p-5">

                                                        <div className="flex items-center gap-2">
                                                            <Utensils size={18} className="text-[#FF385C]" />

                                                            <p className="text-sm font-bold text-[#2C3E50]">
                                                                Food to try
                                                            </p>
                                                        </div>

                                                        <div className="mt-3 flex flex-wrap gap-2">

                                                            {day.foodSuggestions.map((food, foodIndex) => (
                                                                <span
                                                                    key={foodIndex}
                                                                    className="rounded-full border border-gray-200 bg-white px-3 py-2 text-xs text-gray-600"
                                                                >
                                                                    {food}
                                                                </span>
                                                            ))}

                                                        </div>

                                                    </div>

                                                )}

                                        </div>

                                    </div>

                                ))}

                                {dailyItinerary.length === 0 && (
                                    <p className="rounded-2xl bg-white p-6 text-sm text-gray-500">
                                        No daily itinerary was returned. Please check the AI response structure.
                                    </p>
                                )}

                            </div>

                        </div>

                        {/* BUDGET BREAKDOWN */}

                        <div className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm sm:p-9">

                            <div className="flex items-center gap-3">

                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF0F2]">
                                    <IndianRupee size={21} className="text-[#FF385C]" />
                                </div>

                                <div>
                                    <p className="text-xs font-bold tracking-wide text-[#FF385C]">
                                        SPEND SMARTER
                                    </p>

                                    <h3 className="mt-1 text-xl font-bold text-[#2C3E50]">
                                        Your budget breakdown
                                    </h3>
                                </div>

                            </div>

                            <div className="mt-7 rounded-2xl bg-[#EAF3FC] p-6">

                                <p className="text-sm text-gray-500">
                                    Estimated total trip cost
                                </p>

                                <h2 className="mt-2 text-3xl font-bold text-[#2C3E50]">
                                    {formatCurrency(
                                        budgetBreakdown.total ??
                                        budgetBreakdown.totalBudget ??
                                        generatedTrip.budget
                                    )}
                                </h2>

                                <p className="mt-2 text-xs text-gray-500">
                                    Your original budget: {formatCurrency(generatedTrip.budget)}
                                </p>

                            </div>

                            <div className="mt-8 space-y-6">

                                {budgetCategories.map((category) => {

                                    const Icon = category.icon

                                    const amount = Number(
                                        budgetBreakdown[category.key]
                                    ) || 0

                                    const percentage = budgetTotal > 0
                                        ? Math.min((amount / budgetTotal) * 100, 100)
                                        : 0

                                    return (

                                        <div key={category.key}>

                                            <div className="mb-2 flex items-center justify-between gap-3">

                                                <div className="flex items-center gap-3">

                                                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#FAF7F2]">
                                                        <Icon size={17} className="text-[#FF385C]" />
                                                    </div>

                                                    <span className="text-sm font-medium text-[#2C3E50]">
                                                        {category.name}
                                                    </span>

                                                </div>

                                                <span className="text-sm font-bold text-[#2C3E50]">
                                                    {formatCurrency(amount)}
                                                </span>

                                            </div>

                                            <div className="h-2 overflow-hidden rounded-full bg-gray-100">

                                                <div
                                                    className={`h-full rounded-full ${category.color} transition-all duration-500`}
                                                    style={{ width: `${percentage}%` }}
                                                />

                                            </div>

                                        </div>

                                    )
                                })}

                            </div>

                            <div className="mt-7 flex items-start gap-3 rounded-xl bg-[#FAF7F2] p-4">

                                <Lightbulb size={19} className="mt-0.5 shrink-0 text-[#FF385C]" />

                                <p className="text-xs leading-6 text-gray-500">
                                    These are AI-generated budget estimates. Actual prices may vary depending on your travel dates, bookings and personal choices.
                                </p>

                            </div>

                        </div>

                        {/* TRAVEL TIPS */}

                        <div className="rounded-3xl border border-gray-200 bg-white p-7 shadow-sm sm:p-9">

                            <div className="flex items-center gap-3">

                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#FFF0F2]">
                                    <Lightbulb size={21} className="text-[#FF385C]" />
                                </div>

                                <div>
                                    <p className="text-xs font-bold tracking-wide text-[#FF385C]">
                                        A LITTLE EXTRA HELP
                                    </p>

                                    <h3 className="mt-1 text-xl font-bold text-[#2C3E50]">
                                        Travel tips for your journey
                                    </h3>
                                </div>

                            </div>

                            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">

                                {travelTips.map((tip, index) => (

                                    <div
                                        key={index}
                                        className="flex items-start gap-3 rounded-2xl bg-[#FAF7F2] p-5"
                                    >

                                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-[#FF385C]">
                                            <CheckCircle2 size={17} />
                                        </div>

                                        <p className="text-sm leading-7 text-gray-500">
                                            {typeof tip === "string"
                                                ? tip
                                                : tip?.tip || tip?.description || JSON.stringify(tip)}
                                        </p>

                                    </div>

                                ))}

                                {travelTips.length === 0 && (
                                    <p className="text-sm text-gray-500">
                                        No additional travel tips were returned.
                                    </p>
                                )}

                            </div>

                        </div>

                        {/* END MESSAGE */}

                        <div className="rounded-3xl bg-[#EAF3FC] px-6 py-10 text-center">

                            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#FF385C] shadow-sm">
                                <Heart size={25} />
                            </div>

                            <h3 className="mt-5 text-2xl font-bold text-[#2C3E50]">
                                Here's to beautiful memories!
                            </h3>

                            <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-gray-500">
                                Your journey is waiting. Take this plan, make it your own,
                                and enjoy every little moment along the way.
                            </p>

                        </div>

                    </section>

                )}

                {/* REASSURANCE */}

                <div className="mt-12 flex flex-wrap items-center justify-center gap-2 text-center text-xs text-gray-400">
                    <Clock3 size={14} />

                    <span>
                        Your trip plan is AI-generated. Costs and travel details are estimates and should be verified before travelling.
                    </span>
                </div>

            </div>

        </div>
    )
}

export default TripPlanner
