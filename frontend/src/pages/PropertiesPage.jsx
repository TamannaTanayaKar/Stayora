import React, { useState, useContext, useEffect, useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { SlidersHorizontal, ArrowUpDown, X, RotateCcw } from 'lucide-react'
import PropertyCard from '../Component/PropertyCard'
import { authDataContext } from '../Context/AuthContext'
import { getPropertiesByType } from '../services/propertyService'

const PropertiesPage = () => {

    const { type } = useParams()

    const [properties, setProperties] = useState([])
    const [loading, setLoading] = useState(true)

    const { serverUrl } = useContext(authDataContext)

    // Filter states
    const [showFilters, setShowFilters] = useState(false)
    const [location, setLocation] = useState('')
    const [maxPrice, setMaxPrice] = useState('')
    const [guests, setGuests] = useState('1')
    const [selectedAmenities, setSelectedAmenities] = useState([])

    // Sorting state
    const [sortBy, setSortBy] = useState('recommended')

    const amenitiesList = [
        'Wi-Fi',
        'Air conditioning',
        'Kitchen',
        'Free parking',
        'Swimming pool',
        'TV',
        'Washing machine',
        'Workspace',
        'Balcony',
        'Pet-friendly'
    ]

    // Fetch properties
    useEffect(() => {

        async function fetchPropertiesbyType() {
            try {
                setLoading(true)

                const data = await getPropertiesByType(serverUrl, type)
                setProperties(data)

            } catch (error) {
                console.error('Error fetching properties:', error)
                setProperties([])
            } finally {
                setLoading(false)
            }
        }

        fetchPropertiesbyType()

    }, [type, serverUrl])

    const displayType = type === 'Other' ? 'Others' : type

    // Handle amenity selection
    const handleAmenityChange = (amenity) => {

        setSelectedAmenities((prev) =>
            prev.includes(amenity)
                ? prev.filter((item) => item !== amenity)
                : [...prev, amenity]
        )

    }

    // Clear all filters
    const clearFilters = () => {
        setLocation('')
        setMaxPrice('')
        setGuests('1')
        setSelectedAmenities([])
    }

    // Filter and sort properties
    const filteredProperties = useMemo(() => {

        let result = [...properties]

        // Location filter
        if (location.trim()) {
            result = result.filter((property) =>
                property.location
                    ?.toLowerCase()
                    .includes(location.toLowerCase().trim())
            )
        }

        // Maximum price filter
        if (maxPrice !== '') {
            result = result.filter((property) =>
                property.pricePerNight <= Number(maxPrice)
            )
        }

        // Guest capacity filter
        result = result.filter((property) =>
            property.maxGuests >= Number(guests)
        )

        // Amenities filter
        if (selectedAmenities.length > 0) {
            result = result.filter((property) =>
                selectedAmenities.every((amenity) =>
                    property.amenities?.includes(amenity)
                )
            )
        }

        // Sorting
        if (sortBy === 'lowToHigh') {
            result.sort((a, b) => a.pricePerNight - b.pricePerNight)
        }

        else if (sortBy === 'highToLow') {
            result.sort((a, b) => b.pricePerNight - a.pricePerNight)
        }

        else {
            result.sort((a, b) =>
                new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
            )
        }

        return result

    }, [properties, location, maxPrice, guests, selectedAmenities, sortBy])


    // Loading state
    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#EAF3FC]">
                <h2 className="text-lg font-medium text-[#456581]">
                    Finding lovely stays for you...
                </h2>
            </div>
        )
    }

    // No properties in this category
    if (properties.length === 0) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#EAF3FC] px-5">
                <h2 className="text-center text-lg font-medium text-[#456581]">
                    No stays found in this category yet. Check back soon!
                </h2>
            </div>
        )
    }

    return (

        <div className="min-h-screen bg-[#EAF3FC] text-[#23466B]">

            <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">

                {/* Page Heading */}
                <section className="mb-8">

                    <p className="text-xs font-semibold uppercase tracking-widest text-[#FF385C]">
                        FIND YOUR NEXT GETAWAY
                    </p>

                    <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">

                        <div>
                            <h1 className="text-3xl font-bold leading-tight tracking-tight text-[#23466B] sm:text-4xl">
                                Explore {displayType}
                            </h1>

                            <p className="mt-2 text-sm text-[#456581]">
                                Find a lovely place for your next stay.
                            </p>
                        </div>

                        <p className="text-sm font-medium text-[#7890AC]">
                            {filteredProperties.length} stays to explore
                        </p>

                    </div>

                </section>


                {/* Filters and Sorting */}
                <section className="mb-8">

                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/80 bg-white/90 p-4 shadow-[0_8px_30px_rgba(125,160,195,0.12)] backdrop-blur-xl">

                        {/* Filter Button */}
                        <button
                            onClick={() => setShowFilters(!showFilters)}
                            className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
                                showFilters
                                    ? 'border-[#FF385C] bg-[#FFF0F3] text-[#FF385C]'
                                    : 'border-[#D5E3F0] text-[#23466B] hover:border-[#FF385C]'
                            }`}
                        >
                            <SlidersHorizontal size={17} />
                            Filters
                            <span className="rounded-full bg-[#FF385C] px-2 py-0.5 text-xs text-white">
                                {selectedAmenities.length +
                                    (location ? 1 : 0) +
                                    (maxPrice ? 1 : 0) +
                                    (guests !== '1' ? 1 : 0)}
                            </span>
                        </button>


                        {/* Sorting */}
                        <div className="flex items-center gap-2 rounded-xl border border-[#D5E3F0] px-3 py-2.5">

                            <ArrowUpDown size={17} color="#FF385C" />

                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="bg-transparent text-sm font-medium text-[#456581] outline-none cursor-pointer"
                            >
                                <option value="recommended">Recommended</option>
                                <option value="lowToHigh">Price: Low to High</option>
                                <option value="highToLow">Price: High to Low</option>
                            </select>

                        </div>

                    </div>


                    {/* Filter Panel */}
                    {showFilters && (

                        <div className="mt-4 rounded-2xl border border-white/80 bg-white/90 p-6 shadow-[0_8px_30px_rgba(125,160,195,0.12)]">

                            <div className="mb-6 flex items-center justify-between">

                                <h2 className="text-lg font-bold text-[#23466B]">
                                    Refine your stay
                                </h2>

                                <button
                                    onClick={() => setShowFilters(false)}
                                    className="rounded-full p-2 text-[#7890AC] hover:bg-[#EAF3FC]"
                                >
                                    <X size={19} />
                                </button>

                            </div>


                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

                                {/* Location */}
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-[#23466B]">
                                        Location
                                    </label>

                                    <input
                                        type="text"
                                        placeholder="Enter a city or location"
                                        value={location}
                                        onChange={(e) => setLocation(e.target.value)}
                                        className="w-full rounded-xl border border-[#D5E3F0] bg-white px-4 py-3 text-sm text-[#23466B] outline-none transition focus:border-[#FF385C]"
                                    />
                                </div>


                                {/* Maximum Price */}
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-[#23466B]">
                                        Maximum price per night (₹)
                                    </label>

                                    <input
                                        type="number"
                                        min="1"
                                        placeholder="Enter maximum budget"
                                        value={maxPrice}
                                        onChange={(e) => setMaxPrice(e.target.value)}
                                        className="w-full rounded-xl border border-[#D5E3F0] bg-white px-4 py-3 text-sm text-[#23466B] outline-none transition focus:border-[#FF385C]"
                                    />
                                </div>


                                {/* Guests */}
                                <div>
                                    <label className="mb-2 block text-sm font-semibold text-[#23466B]">
                                        Number of guests
                                    </label>

                                    <select
                                        value={guests}
                                        onChange={(e) => setGuests(e.target.value)}
                                        className="w-full rounded-xl border border-[#D5E3F0] bg-white px-4 py-3 text-sm text-[#23466B] outline-none focus:border-[#FF385C]"
                                    >
                                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((number) => (
                                            <option key={number} value={number}>
                                                {number} {number === 1 ? 'Guest' : 'Guests'}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                            </div>


                            {/* Amenities */}
                            <div className="mt-7">

                                <h3 className="mb-4 text-sm font-semibold text-[#23466B]">
                                    Amenities
                                </h3>

                                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">

                                    {amenitiesList.map((amenity) => (

                                        <label
                                            key={amenity}
                                            className="flex cursor-pointer items-center gap-2 text-sm text-[#456581]"
                                        >

                                            <input
                                                type="checkbox"
                                                checked={selectedAmenities.includes(amenity)}
                                                onChange={() => handleAmenityChange(amenity)}
                                                className="h-4 w-4 accent-[#FF385C]"
                                            />

                                            {amenity}

                                        </label>

                                    ))}

                                </div>

                            </div>


                            {/* Clear Filters */}
                            <div className="mt-7 flex justify-end border-t border-[#D5E3F0] pt-5">

                                <button
                                    onClick={clearFilters}
                                    className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-[#456581] transition hover:bg-[#EAF3FC]"
                                >
                                    <RotateCcw size={16} />
                                    Clear filters
                                </button>

                            </div>

                        </div>

                    )}

                </section>


                {/* Property Cards */}
                <section>

                    {filteredProperties.length === 0 ? (

                        <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-white/80 bg-white/70 px-5 text-center">

                            <h2 className="text-xl font-bold text-[#23466B]">
                                No matching stays found
                            </h2>

                            <p className="mt-2 text-sm text-[#7890AC]">
                                Try adjusting your filters to find more lovely stays.
                            </p>

                            <button
                                onClick={clearFilters}
                                className="mt-5 rounded-xl bg-[#FF385C] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#e72f50]"
                            >
                                Clear all filters
                            </button>

                        </div>

                    ) : (

                        <div className="grid grid-cols-1 gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

                            {filteredProperties.map((property) => (
                                <PropertyCard
                                    key={property._id}
                                    property={property}
                                />
                            ))}

                        </div>

                    )}

                </section>

            </div>

        </div>
    )
}

export default PropertiesPage
