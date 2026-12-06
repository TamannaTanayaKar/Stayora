import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Heart } from 'lucide-react'

const PropertyCard = ({ property }) => {

    const navigate = useNavigate()

    const [currentImage, setCurrentImage] = useState(0)

    const images = property.images || []

    // Move to next image
    const nextImage = (e) => {
        e.stopPropagation()
        setCurrentImage((prev) => (prev + 1) % images.length)
    }

    // Move to previous image
    const previousImage = (e) => {
        e.stopPropagation()
        setCurrentImage((prev) => (prev - 1 + images.length) % images.length)
    }

    // Automatically change images every 2 seconds
    useEffect(() => {

        if (images.length <= 1) return

        const interval = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % images.length)
        }, 2000)

        return () => clearInterval(interval)

    }, [images.length])

    // Handle properties without images
    if (images.length === 0) {
        return null
    }

    return (
        <div
            className="group cursor-pointer"
            onClick={() => navigate(`/property-details/${property._id}`)}
        >

            {/* Property Image */}
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">

                <img
                    src={images[currentImage]}
                    alt={property.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                {/* Favorite Icon */}
                <div
                    className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur-sm"
                    onClick={(e) => e.stopPropagation()}
                >
                    <Heart
                        size={19}
                        color="#23466B"
                        strokeWidth={1.8}
                    />
                </div>

                {/* Previous Arrow */}
                {images.length > 1 && (
                    <button
                        onClick={previousImage}
                        className="absolute left-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-sm transition hover:bg-white"
                    >
                        <ChevronLeft size={19} color="#23466B" />
                    </button>
                )}

                {/* Next Arrow */}
                {images.length > 1 && (
                    <button
                        onClick={nextImage}
                        className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 shadow-sm transition hover:bg-white"
                    >
                        <ChevronRight size={19} color="#23466B" />
                    </button>
                )}

                {/* Carousel Dots */}
                {images.length > 1 && (
                    <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">

                        {images.map((image, index) => (
                            <span
                                key={index}
                                className={`h-1.5 rounded-full transition-all duration-300 ${
                                    index === currentImage
                                        ? 'w-4 bg-white'
                                        : 'w-1.5 bg-white/60'
                                }`}
                            />
                        ))}

                    </div>
                )}

            </div>

            {/* Property Information */}
            <div className="mt-3 space-y-1">

                <h3 className="truncate text-base font-semibold text-[#23466B]">
                    {property.title}
                </h3>

                <p className="truncate text-sm text-[#456581]">
                    {property.location}
                </p>

                <p className="pt-1 text-sm text-[#23466B]">

                    <span className="font-bold">
                        ₹{property.pricePerNight.toLocaleString('en-IN')}
                    </span>

                    <span className="text-[#7890AC]">
                        {' '}/ night
                    </span>

                </p>

            </div>

        </div>
    )
}

export default PropertyCard
