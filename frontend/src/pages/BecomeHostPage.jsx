
import React, { useState } from 'react'
import axios from 'axios'

const BecomeHostPage = () => {
    const [images, setImages] = useState([])
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [location, setLocation] = useState("")
    const [type, setType] = useState("")
    const [ppn, setPpn] = useState("")
    const [guests, setGuests] = useState("")
    const [selectedAmenities, setSelectedAmenities] = useState([])
    const [loading, setLoading] = useState(false)

    const amenities = [
        "Wi-Fi",
        "Air conditioning",
        "Kitchen",
        "Free parking",
        "Swimming pool",
        "TV",
        "Washing machine",
        "Workspace",
        "Balcony",
        "Pet-friendly",
    ]

    const handleAmenityChange = (amenity, checked) => {
        if (checked) {
            setSelectedAmenities((prev) => [...prev, amenity])
        } else {
            setSelectedAmenities((prev) =>
                prev.filter((item) => item !== amenity)
            )
        }
    }

    const handleCreateListing = async () => {
        if (loading) return

        try {
            if (
                !title.trim() ||
                !description.trim() ||
                !location.trim() ||
                !type ||
                !ppn ||
                !guests
            ) {
                alert("Please fill in all property details.")
                return
            }

            if (Number(ppn) < 1 || !Number.isFinite(Number(ppn))) {
                alert("Price per night must be at least ₹1.")
                return
            }

            if (
                !Number.isInteger(Number(guests)) ||
                Number(guests) < 1
            ) {
                alert("Maximum guests must be a whole number of at least 1.")
                return
            }

            if (images.length === 0) {
                alert("Please upload at least one property photo.")
                return
            }

            if (images.length > 5) {
                alert("You can upload a maximum of 5 photos.")
                return
            }

            const formData = new FormData()

            formData.append("title", title.trim())
            formData.append("description", description.trim())
            formData.append("location", location.trim())
            formData.append("pricePerNight", String(Number(ppn)))
            formData.append("maxGuests", String(Number(guests)))
            formData.append("propertyType", type)
            formData.append(
                "amenities",
                JSON.stringify(selectedAmenities)
            )

            images.forEach((image) => {
                formData.append("images", image)
            })

            setLoading(true)

            const response = await axios.post(
                "/api/property/create",
                formData,
                {
                    withCredentials: true,
                }
            )

            alert(response.data.message || "Property created successfully!")

            console.log("Created property:", response.data.property)

            // Reset the form after successful creation
            setTitle("")
            setDescription("")
            setLocation("")
            setType("")
            setPpn("")
            setGuests("")
            setImages([])
            setSelectedAmenities([])

        } catch (error) {
            console.error(
                "Create listing error:",
                error.response?.data || error.message
            )

            alert(
                error.response?.data?.message ||
                "Failed to create listing. Please try again."
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-[#FAF7F2] px-4 py-10">
            <div className="mx-auto max-w-2xl">

                {/* Page heading */}
                <div className="mb-8">
                    <div className="mb-3 h-1.5 w-16 rounded-full bg-[#FF385C]" />

                    <h1 className="text-3xl font-bold tracking-tight text-[#2C3E50] sm:text-4xl">
                        List your home on <span className="text-[#FF385C]">Stayora</span>
                    </h1>

                    <p className="mt-3 text-sm leading-6 text-gray-500 sm:text-base">
                        Share your space with guests and start hosting with Stayora.
                    </p>
                </div>

                {/* Form card */}
                <div className="overflow-hidden rounded-2xl border-t-4 border-t-[#FF385C] bg-white p-6 shadow-sm ring-1 ring-gray-200 sm:p-8">

                    {/* Property title */}
                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-[#2C3E50]">
                            Property title
                        </label>

                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="e.g. Cozy apartment near the city centre"
                            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[#2C3E50] outline-none transition placeholder:text-gray-400 focus:border-[#FF385C] focus:ring-2 focus:ring-[#FF385C]/10"
                        />
                    </div>

                    {/* Property description */}
                    <div className="mt-6 space-y-2">
                        <label className="block text-sm font-semibold text-[#2C3E50]">
                            Property description
                        </label>

                        <textarea
                            rows={4}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Describe your property, its atmosphere, and what makes it special..."
                            className="w-full resize-y rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[#2C3E50] outline-none transition placeholder:text-gray-400 focus:border-[#FF385C] focus:ring-2 focus:ring-[#FF385C]/10"
                        />
                    </div>

                    {/* Location */}
                    <div className="mt-6 space-y-2">
                        <label className="block text-sm font-semibold text-[#2C3E50]">
                            Property location
                        </label>

                        <input
                            type="text"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            placeholder="Enter city, area, or full address"
                            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[#2C3E50] outline-none transition placeholder:text-gray-400 focus:border-[#FF385C] focus:ring-2 focus:ring-[#FF385C]/10"
                        />
                    </div>

                    {/* Property type */}
                    <div className="mt-6 space-y-2">
                        <label className="block text-sm font-semibold text-[#2C3E50]">
                            Property type
                        </label>

                        <select
                            value={type}
                            onChange={(e) => setType(e.target.value)}
                            className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[#2C3E50] outline-none transition focus:border-[#FF385C] focus:ring-2 focus:ring-[#FF385C]/10"
                        >
                            <option value="" disabled>
                                Select property type
                            </option>
                            <option value="Apartment">Apartment</option>
                            <option value="House">House</option>
                            <option value="Villa">Villa</option>
                            <option value="Guesthouse">Guesthouse</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    {/* Price and guests */}
                    <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div className="space-y-2">
                            <label className="block text-sm font-semibold text-[#2C3E50]">
                                Price per night (₹)
                            </label>

                            <input
                                type="number"
                                min="1"
                                value={ppn}
                                onChange={(e) => setPpn(e.target.value)}
                                placeholder="e.g. 2500"
                                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[#2C3E50] outline-none transition placeholder:text-gray-400 focus:border-[#FF385C] focus:ring-2 focus:ring-[#FF385C]/10"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="block text-sm font-semibold text-[#2C3E50]">
                                Maximum guests
                            </label>

                            <input
                                type="number"
                                min="1"
                                step="1"
                                value={guests}
                                onChange={(e) => setGuests(e.target.value)}
                                placeholder="e.g. 4"
                                className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[#2C3E50] outline-none transition placeholder:text-gray-400 focus:border-[#FF385C] focus:ring-2 focus:ring-[#FF385C]/10"
                            />
                        </div>
                    </div>

                    {/* Property photos */}
                    <div className="mt-6 space-y-2">
                        <label className="block text-sm font-semibold text-[#2C3E50]">
                            Property photos
                        </label>

                        <div className="rounded-xl border border-dashed border-[#C7DDF7] bg-[#F2F7FF] p-4 transition hover:border-[#FF385C]">
                            <input
                                type="file"
                                accept="image/*"
                                multiple
                                disabled={images.length >= 5}
                                onChange={(e) => {
                                    const newImages = Array.from(e.target.files || [])

                                    setImages((prevImages) =>
                                        [...prevImages, ...newImages].slice(0, 5)
                                    )

                                    e.target.value = ""
                                }}
                                className="block w-full cursor-pointer text-sm text-gray-500 file:mr-4 file:cursor-pointer file:rounded-lg file:border-0 file:bg-[#FF385C] file:px-4 file:py-2 file:font-medium file:text-white file:transition hover:file:bg-[#E61E4D] disabled:cursor-not-allowed disabled:opacity-50"
                            />

                            <p className="mt-2 text-xs leading-5 text-gray-500">
                                Upload clear photos of your property. You can select up to 5 photos.
                            </p>

                            {images.length > 0 && (
                                <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
                                    {images.map((image, index) => (
                                        <div
                                            key={`${image.name}-${index}`}
                                            className="relative overflow-hidden rounded-xl border border-gray-200 bg-white"
                                        >
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setImages((prevImages) =>
                                                        prevImages.filter((_, i) => i !== index)
                                                    )
                                                }}
                                                aria-label={`Remove ${image.name}`}
                                                className="absolute right-2 top-2 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-white text-lg font-bold text-gray-700 shadow hover:bg-[#FF385C] hover:text-white"
                                            >
                                                ×
                                            </button>

                                            <img
                                                src={URL.createObjectURL(image)}
                                                alt={`Property preview ${index + 1}`}
                                                className="h-32 w-full object-cover"
                                            />

                                            <p className="truncate px-2 py-2 text-xs text-gray-500">
                                                {image.name}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Amenities */}
                    <div className="mt-7 space-y-3">
                        <div>
                            <h2 className="text-base font-semibold text-[#2C3E50]">
                                Amenities
                            </h2>

                            <p className="mt-1 text-xs text-gray-500">
                                Select all the amenities your property offers.
                            </p>
                        </div>

                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                            {amenities.map((amenity) => (
                                <label
                                    key={amenity}
                                    className="flex cursor-pointer items-center gap-2 rounded-xl border border-gray-200 p-3 text-sm text-[#2C3E50] transition hover:border-[#FF385C] hover:bg-[#FFF5F6] has-[:checked]:border-[#FF385C] has-[:checked]:bg-[#FFF5F6]"
                                >
                                    <input
                                        type="checkbox"
                                        value={amenity}
                                        checked={selectedAmenities.includes(amenity)}
                                        onChange={(e) =>
                                            handleAmenityChange(amenity, e.target.checked)
                                        }
                                        className="accent-[#FF385C]"
                                    />
                                    {amenity}
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Submit button */}
                    <div className="mt-8 border-t border-gray-100 pt-6">
                        <button
                            type="button"
                            onClick={handleCreateListing}
                            disabled={loading}
                            className="w-full rounded-xl bg-[#FF385C] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition duration-200 hover:bg-[#E61E4D] hover:shadow-md active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                        >
                            {loading ? "Creating Listing..." : "Create Listing"}
                        </button>

                        <p className="mt-3 text-xs leading-5 text-gray-400">
                            You can review your property details before publishing your listing.
                        </p>
                    </div>

                </div>
            </div>
        </div>
    )
}

export default BecomeHostPage
