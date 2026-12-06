import React, { useContext, useEffect, useState, useRef } from 'react';
import { MapPin, Heart, ArrowRight } from 'lucide-react';
import { getAllProperties } from "../services/propertyService";
import {
    getFavorites,
    toggleFavorite as toggleFavoriteAPI
} from "../services/favoriteService";
import { useNavigate } from 'react-router-dom';
import { authDataContext } from "../Context/AuthContext";

const StaysYouMightLove = () => {
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const navigate=useNavigate()
    const { serverUrl } = useContext(authDataContext);

    // Image carousel state
    const [currentImages, setCurrentImages] = useState({});
    const touchStartX = useRef(0);
    const touchEndX = useRef(0);

    // Favourite state
    const [favorites, setFavorites] = useState([]);
    const [favoriteLoading, setFavoriteLoading] = useState([]);

    // Change the displayed image
    const changeImage = (propertyId, direction, totalImages) => {
        if (totalImages <= 1) return;

        setCurrentImages((prev) => {
            const currentIndex = prev[propertyId] || 0;
            const nextIndex =
                (currentIndex + direction + totalImages) % totalImages;

            return {
                ...prev,
                [propertyId]: nextIndex,
            };
        });
    };

    // Record where the user's finger starts
    const handleTouchStart = (event) => {
        touchStartX.current = event.touches[0].clientX;
    };

    // Detect swipe direction
    const handleTouchEnd = (event, propertyId, totalImages) => {
        touchEndX.current = event.changedTouches[0].clientX;

        const difference =
            touchStartX.current - touchEndX.current;

        if (Math.abs(difference) > 50) {
            changeImage(
                propertyId,
                difference > 0 ? 1 : -1,
                totalImages
            );
        }
    };

    // Convert favourite entries into property ID strings
    const getFavoriteIds = (favoriteList) => {
        return favoriteList.map((favorite) =>
            typeof favorite === "string"
                ? favorite
                : favorite._id
        ).filter(Boolean);
    };

    // Fetch properties from the backend
    const fetchProperties = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getAllProperties(serverUrl);
            setProperties(data);
        } catch (error) {
            setError(
                error.message || "Failed to load properties"
            );
        } finally {
            setLoading(false);
        }
    };

    // Load saved favourites from MongoDB
    const fetchFavorites = async () => {
        try {
            const savedFavorites = await getFavorites(serverUrl);

            setFavorites(getFavoriteIds(savedFavorites));
        } catch (error) {
            // A visitor may browse properties without logging in.
            // Only show a login message when they click a heart.
            if (error.response?.status !== 401) {
                console.error(
                    "Error loading favourites:",
                    error.message
                );
            }
        }
    };

    useEffect(() => {
        fetchProperties();
        fetchFavorites();
    }, [serverUrl]);

    // Add or remove a favourite through the backend
    const toggleFavorite = async (propertyId) => {
        // Prevent repeated clicks while the request is running
        if (favoriteLoading.includes(propertyId)) return;

        setFavoriteLoading((prev) => [...prev, propertyId]);

        try {
            const response = await toggleFavoriteAPI(
                serverUrl,
                propertyId
            );

            // Update the heart state using the backend response
            if (response.favorites) {
                setFavorites(getFavoriteIds(response.favorites));
            } else {
                // Fallback if the backend response has no favourites list
                setFavorites((prev) =>
                    prev.includes(propertyId)
                        ? prev.filter((id) => id !== propertyId)
                        : [...prev, propertyId]
                );
            }
        } catch (error) {
            if (error.response?.status === 401) {
                alert("Please login first.");
            } else {
                alert(
                    error.response?.data?.message ||
                    "Could not update favourites. Please try again."
                );
            }
        } finally {
            setFavoriteLoading((prev) =>
                prev.filter((id) => id !== propertyId)
            );
        }
    };

    return (
        <section id="stays" className="relative isolate w-full overflow-hidden bg-[#FFFAF8] px-5 py-10 md:px-10 md:py-12 scroll-mt-24">

            {/* Soft background glows */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-24 top-16 -z-10 h-72 w-72 rounded-full bg-[#FF385C]/[0.07] blur-3xl"
            />

            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-80 w-80 rounded-full bg-rose-200/30 blur-3xl"
            />

            <div className="relative mx-auto w-full max-w-7xl">

                {/* Section heading */}
                <div className="mb-7 flex items-end justify-between gap-4">
                    <div>
                        <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-[#FF385C]">
                            MADE FOR YOUR NEXT GETAWAY
                        </span>

                        <h2 className="font-serif text-2xl font-bold tracking-tight text-gray-950 md:text-3xl">
                            Stays you might love.
                        </h2>

                        <p className="mt-2 text-sm leading-relaxed text-gray-500 md:text-base">
                            Handpicked places for your next little adventure.
                        </p>
                    </div>

                    <button
                        type="button"
                        className="mb-1 flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#FF385C] transition-all duration-200 hover:gap-2 hover:text-[#E61E4D]"
                    >
                        <span className="hidden sm:inline">
                            View all properties
                        </span>
                        <span className="sm:hidden">View all</span>
                        <ArrowRight size={16} />
                    </button>
                </div>

                {/* Loading state */}
                {loading && (
                    <p className="py-10 text-center text-gray-500">
                        Loading stays...
                    </p>
                )}

                {/* Error state */}
                {!loading && error && (
                    <p className="py-10 text-center text-red-500">
                        {error}
                    </p>
                )}

                {/* Empty state */}
                {!loading && !error && properties.length === 0 && (
                    <p className="py-10 text-center text-gray-500">
                        No stays available yet.
                    </p>
                )}

                {/* Property cards */}
                {!loading && !error && properties.length > 0 && (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">

                        {properties.map((property) => {
                            const images = property.images || [];
                            const currentIndex =
                                currentImages[property._id] || 0;

                            const isFavorite =
                                favorites.includes(property._id);

                            const isSavingFavorite =
                                favoriteLoading.includes(property._id);

                            return (
                                <article
                                    key={property._id}
                                    onClick={()=>navigate(`/property-details/${property._id}`)}
                                    className="group overflow-hidden rounded-2xl border border-white/90 bg-white/65 shadow-[0_8px_30px_rgba(65,40,45,0.06)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-white hover:bg-white/80 hover:shadow-[0_16px_40px_rgba(65,40,45,0.11)] cursor-pointer"
                                >

                                    {/* Property image carousel */}
                                    <div
                                        className="relative aspect-[4/3] overflow-hidden bg-rose-50"
                                        onTouchStart={handleTouchStart}
                                        onTouchEnd={(event) =>
                                            handleTouchEnd(
                                                event,
                                                property._id,
                                                images.length
                                            )
                                        }
                                    >
                                        {images.length > 0 ? (
                                            <img
                                                src={
                                                    images[currentIndex] ||
                                                    images[0]
                                                }
                                                alt={`${property.title} - image ${currentIndex + 1}`}
                                                loading="lazy"
                                                className="h-full w-full object-cover transition-transform duration-300"
                                            />
                                        ) : (
                                            <div className="flex h-full items-center justify-center text-sm text-gray-400">
                                                No image available
                                            </div>
                                        )}

                                        {/* Carousel arrows and dots */}
                                        {images.length > 1 && (
                                            <>
                                                <button
                                                    type="button"
                                                    aria-label="Previous image"
                                                    onClick={() =>
                                                        changeImage(
                                                            property._id,
                                                            -1,
                                                            images.length
                                                        )
                                                    }
                                                    className="absolute left-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-gray-800 shadow transition hover:bg-white"
                                                >
                                                    &#10094;
                                                </button>

                                                <button
                                                    type="button"
                                                    aria-label="Next image"
                                                    onClick={() =>
                                                        changeImage(
                                                            property._id,
                                                            1,
                                                            images.length
                                                        )
                                                    }
                                                    className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-gray-800 shadow transition hover:bg-white"
                                                >
                                                    &#10095;
                                                </button>

                                                <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2">
                                                    {images.map((image, index) => (
                                                        <button
                                                            key={index}
                                                            type="button"
                                                            aria-label={`Show image ${index + 1}`}
                                                            onClick={() =>
                                                                setCurrentImages((prev) => ({
                                                                    ...prev,
                                                                    [property._id]: index,
                                                                }))
                                                            }
                                                            className={`h-2 w-2 rounded-full transition-all ${
                                                                currentIndex === index
                                                                    ? "scale-125 bg-white"
                                                                    : "bg-white/60 hover:bg-white/90"
                                                            }`}
                                                        />
                                                    ))}
                                                </div>
                                            </>
                                        )}

                                        {/* Persistent favourite button */}
                                        <button
                                            type="button"
                                            aria-label={
                                                isFavorite
                                                    ? `Remove ${property.title} from favourites`
                                                    : `Add ${property.title} to favourites`
                                            }
                                            aria-pressed={isFavorite}
                                            disabled={isSavingFavorite}
                                            onClick={(event) => {
                                                event.stopPropagation();
                                                toggleFavorite(property._id);
                                            }}
                                            className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/70 bg-white/75 shadow-sm backdrop-blur-xl transition-all duration-200 hover:scale-105 disabled:cursor-wait disabled:opacity-60"
                                        >
                                            <Heart
                                                size={18}
                                                strokeWidth={1.8}
                                                className={
                                                    isFavorite
                                                        ? "fill-[#FF385C] text-[#FF385C]"
                                                        : "text-gray-700"
                                                }
                                            />
                                        </button>
                                    </div>

                                    {/* Property details */}
                                    <div className="border-t border-white/80 p-4 md:p-5">
                                        <h3 className="text-base font-semibold leading-snug text-gray-950 transition-colors duration-200 group-hover:text-[#FF385C]">
                                            {property.title}
                                        </h3>

                                        <p className="mt-2 flex items-center gap-1.5 text-sm text-gray-500">
                                            <MapPin
                                                size={15}
                                                className="shrink-0 text-[#FF385C]"
                                            />
                                            {property.location}
                                        </p>

                                        <div className="my-4 border-t border-gray-200/60" />

                                        <p className="text-base font-bold text-gray-950">
                                            ₹{Number(property.pricePerNight).toLocaleString("en-IN")}
                                            <span className="ml-1 text-sm font-normal text-gray-500">
                                                / night
                                            </span>
                                        </p>
                                    </div>
                                </article>
                            );
                        })}

                    </div>
                )}
            </div>
        </section>
    );
};

export default StaysYouMightLove;
