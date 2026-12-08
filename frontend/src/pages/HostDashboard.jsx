import React, { useContext, useEffect, useRef, useState } from "react"
import axios from "axios"
import {
    ArrowLeft,
    ArrowRight,
    ArrowUpRight,
    CalendarDays,
    Camera,
    Check,
    CheckCircle2,
    Clock3,
    House,
    MapPin,
    Pencil,
    Plus,
    Settings2,
    Users,
    UserRound,
    X,
    XCircle,
    Bot,
} from "lucide-react"
import { useNavigate } from "react-router-dom"
import HostCopilot from "./HostCopilot"
import { authDataContext } from "../Context/AuthContext"

const hostingTips = [
    {
        title: "Make them feel at home.",
        message: "A warm welcome can turn a simple stay into a beautiful memory.",
        background: "bg-[#FFF0F2]",
        accent: "bg-[#FF385C]",
    },
    {
        title: "It's the small things.",
        message: "Fresh sheets, a tidy room, and a thoughtful touch can mean the world.",
        background: "bg-[#EAF3FC]",
        accent: "bg-[#6D9BC3]",
    },
    {
        title: "Every stay tells a story.",
        message: "You're helping someone make memories.",
        background: "bg-[#F5F0FF]",
        accent: "bg-[#9A83C8]",
    },
    {
        title: "You're doing lovely.",
        message: "You don't have to be a perfect host. Just keep learning and caring.",
        background: "bg-[#EDF7ED]",
        accent: "bg-[#79A879]",
    },
    {
        title: "Kindness goes a long way.",
        message: "A friendly message and a warm welcome can make someone feel at home.",
        background: "bg-[#FFF4E5]",
        accent: "bg-[#D8A05D]",
    },
    {
        title: "Leave room for little joys.",
        message: "A handwritten welcome note or a small local treat can make a stay feel special.",
        background: "bg-[#FFF0F2]",
        accent: "bg-[#FF385C]",
    },
    {
        title: "Comfort lives in the details.",
        message: "Fresh towels and a cozy corner can make all the difference.",
        background: "bg-[#EAF3FC]",
        accent: "bg-[#6D9BC3]",
    },
    {
        title: "Be there, without hovering.",
        message: "Let guests know you're available while giving them space.",
        background: "bg-[#EDF7ED]",
        accent: "bg-[#79A879]",
    },
    {
        title: "Share a little local love.",
        message: "Recommend a favorite café or a hidden gem nearby.",
        background: "bg-[#F5F0FF]",
        accent: "bg-[#9A83C8]",
    },
    {
        title: "Let your personality shine.",
        message: "Personal touches are often what guests remember most.",
        background: "bg-[#FFF4E5]",
        accent: "bg-[#D8A05D]",
    },
    {
        title: "Every host starts somewhere.",
        message: "Take each stay as a chance to grow.",
        background: "bg-[#EAF3FC]",
        accent: "bg-[#6D9BC3]",
    },
    {
        title: "Here's to happy guests.",
        message: "A thoughtful stay can become someone's favorite part of a trip.",
        background: "bg-[#FFF0F2]",
        accent: "bg-[#FF385C]",
    },
    {
        title: "Clear is kind.",
        message: "Simple check-in instructions help everyone relax.",
        background: "bg-[#EDF7ED]",
        accent: "bg-[#79A879]",
    },
    {
        title: "Thoughtfulness matters.",
        message: "Small considerate touches help guests feel comfortable.",
        background: "bg-[#F5F0FF]",
        accent: "bg-[#9A83C8]",
    },
]

const propertyOptions = [
    "Apartment",
    "House",
    "Villa",
    "Guesthouse",
    "Other",
]

const experienceOptions = [
    "I'm new to hosting",
    "I've hosted guests before",
    "I already manage rental properties",
]

const HostDashboard = () => {
    const navigate = useNavigate()
    const fileInputRef = useRef(null)

    // Get the deployed backend URL from AuthContext
    const { serverUrl } = useContext(authDataContext)

    const [activeSection, setActiveSection] = useState("overview")

    // Properties
    const [properties, setProperties] = useState([])
    const [propertiesLoading, setPropertiesLoading] = useState(true)
    const [propertiesError, setPropertiesError] = useState("")

    // Bookings
    const [bookings, setBookings] = useState([])
    const [bookingsLoading, setBookingsLoading] = useState(true)
    const [bookingsError, setBookingsError] = useState("")
    const [updatingBookingId, setUpdatingBookingId] = useState("")

    // Hosting tips
    const [activeTip, setActiveTip] = useState(0)
    const [isTipVisible, setIsTipVisible] = useState(true)

    // Host profile
    const [hostProfile, setHostProfile] = useState(null)
    const [profileLoading, setProfileLoading] = useState(false)
    const [profileError, setProfileError] = useState("")
    const [isEditing, setIsEditing] = useState(false)
    const [isSaving, setIsSaving] = useState(false)
    const [profileMessage, setProfileMessage] = useState("")
    const [profileImageFile, setProfileImageFile] = useState(null)
    const [imagePreview, setImagePreview] = useState("")

    // Fetch host properties
    const fetchMyProperties = async () => {
        try {
            setPropertiesLoading(true)
            setPropertiesError("")

            const response = await axios.get(
                `${serverUrl}/api/property/myProperties`,
                { withCredentials: true }
            )

            setProperties(response.data.properties || [])
        } catch (error) {
            console.error("Failed to fetch properties:", error)

            setPropertiesError(
                error.response?.data?.message ||
                "Couldn't load your properties. Please try again."
            )
        } finally {
            setPropertiesLoading(false)
        }
    }

    // Fetch host bookings
    const fetchHostBookings = async () => {
        try {
            setBookingsLoading(true)
            setBookingsError("")

            const response = await axios.get(
                `${serverUrl}/api/booking/host-bookings`,
                { withCredentials: true }
            )

            setBookings(response.data.bookings || [])
        } catch (error) {
            console.error("Failed to fetch host bookings:", error)

            setBookingsError(
                error.response?.data?.message ||
                "Couldn't load your bookings. Please try again."
            )
        } finally {
            setBookingsLoading(false)
        }
    }

    // Fetch host profile
    const fetchHostProfile = async () => {
        try {
            setProfileLoading(true)
            setProfileError("")
            setProfileMessage("")

            const response = await axios.get(
                `${serverUrl}/api/host/profile`,
                { withCredentials: true }
            )

            setHostProfile(response.data.hostProfile)

            setImagePreview(
                response.data.hostProfile.profileImage || ""
            )
        } catch (error) {
            console.error("Failed to fetch host profile:", error)

            setProfileError(
                error.response?.data?.message ||
                "Couldn't load your host profile. Please try again."
            )
        } finally {
            setProfileLoading(false)
        }
    }

    const openHostProfile = () => {
        setActiveSection("profile")
        setIsEditing(false)
        setProfileMessage("")
        setProfileImageFile(null)
        fetchHostProfile()
    }

    const handleProfileChange = (field, value) => {
        setHostProfile((current) => ({
            ...current,
            [field]: value,
        }))
    }

    const handlePropertyTypeChange = (type) => {
        setHostProfile((current) => {
            const currentTypes = current.propertyTypes || []

            return {
                ...current,
                propertyTypes: currentTypes.includes(type)
                    ? currentTypes.filter((item) => item !== type)
                    : [...currentTypes, type],
            }
        })
    }

    const handleProfileImageChange = (event) => {
        const file = event.target.files?.[0]
        if (!file) return

        if (!file.type.startsWith("image/")) {
            setProfileMessage("Please select a valid image.")
            event.target.value = ""
            return
        }

        if (file.size > 5 * 1024 * 1024) {
            setProfileMessage("Profile image must be smaller than 5 MB.")
            event.target.value = ""
            return
        }

        setProfileMessage("")
        setProfileImageFile(file)

        const previewUrl = URL.createObjectURL(file)
        setImagePreview(previewUrl)
    }

    // Update host profile
    const handleSaveProfile = async (event) => {
        event.preventDefault()

        if (!hostProfile) return

        try {
            setIsSaving(true)
            setProfileMessage("")
            setProfileError("")

            const formData = new FormData()

            formData.append("fullName", hostProfile.fullName.trim())
            formData.append("bio", hostProfile.bio.trim())
            formData.append("vision", hostProfile.vision.trim())

            formData.append(
                "experience",
                hostProfile.experience || "I'm new to hosting"
            )

            formData.append(
                "propertyTypes",
                JSON.stringify(hostProfile.propertyTypes || [])
            )

            if (profileImageFile) {
                formData.append("profileImage", profileImageFile)
            }

            const response = await axios.put(
                `${serverUrl}/api/host/profile`,
                formData,
                { withCredentials: true }
            )

            setHostProfile(response.data.hostProfile)

            setImagePreview(
                response.data.hostProfile.profileImage || ""
            )

            setProfileImageFile(null)
            setIsEditing(false)

            setProfileMessage(
                response.data.message || "Your profile has been updated!"
            )
        } catch (error) {
            console.error("Failed to update host profile:", error)

            setProfileMessage(
                error.response?.data?.message ||
                "Couldn't update your profile. Please try again."
            )
        } finally {
            setIsSaving(false)
        }
    }

    const cancelProfileEdit = () => {
        if (hostProfile) {
            setImagePreview(hostProfile.profileImage || "")
        }

        setProfileImageFile(null)
        setIsEditing(false)
        setProfileMessage("")
    }

    // Update booking status
    const handleBookingStatus = async (bookingId, status) => {
        try {
            setUpdatingBookingId(bookingId)
            setBookingsError("")

            await axios.patch(
                `${serverUrl}/api/booking/updateStatus/${bookingId}`,
                { status },
                { withCredentials: true }
            )

            await fetchHostBookings()
        } catch (error) {
            console.error("Failed to update booking:", error)

            setBookingsError(
                error.response?.data?.message ||
                "Couldn't update the booking. Please try again."
            )
        } finally {
            setUpdatingBookingId("")
        }
    }

    const formatBookingDate = (date) => {
        if (!date) return "—"

        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            timeZone: "UTC",
        })
    }

    // Load dashboard data
    useEffect(() => {
        if (!serverUrl) return

        fetchMyProperties()
        fetchHostBookings()
    }, [serverUrl])

    // Rotate hosting tips
    useEffect(() => {
        let timeoutId

        const intervalId = setInterval(() => {
            setIsTipVisible(false)

            timeoutId = setTimeout(() => {
                setActiveTip((current) =>
                    (current + 1) % hostingTips.length
                )

                setIsTipVisible(true)
            }, 300)
        }, 5000)

        return () => {
            clearInterval(intervalId)
            clearTimeout(timeoutId)
        }
    }, [])

    const changeTip = (direction) => {
        setIsTipVisible(false)

        setTimeout(() => {
            setActiveTip((current) =>
                (current + direction + hostingTips.length) %
                hostingTips.length
            )

            setIsTipVisible(true)
        }, 300)
    }

    const showTip = (index) => {
        if (index === activeTip) return

        setIsTipVisible(false)

        setTimeout(() => {
            setActiveTip(index)
            setIsTipVisible(true)
        }, 300)
    }

    const stats = [
        {
            title: "Total properties",
            value: properties.length,
            description: "Your listed stays",
            icon: House,
            iconBackground: "bg-[#FFF0F2]",
            iconColor: "text-[#FF385C]",
        },
        {
            title: "Booking requests",
            value: bookings.filter(
                (booking) => booking.status === "Pending"
            ).length,
            description: "Waiting for a response",
            icon: Clock3,
            iconBackground: "bg-[#FFF4E5]",
            iconColor: "text-[#C48A3A]",
        },
        {
            title: "Confirmed bookings",
            value: bookings.filter(
                (booking) => booking.status === "Confirmed"
            ).length,
            description: "Upcoming stays",
            icon: CheckCircle2,
            iconBackground: "bg-[#EDF7ED]",
            iconColor: "text-[#527A52]",
        },
        {
            title: "Completed stays",
            value: bookings.filter(
                (booking) => booking.status === "Completed"
            ).length,
            description: "Happy memories made",
            icon: CalendarDays,
            iconBackground: "bg-[#EAF3FC]",
            iconColor: "text-[#648DB6]",
        },
    ]

    const statusStyles = {
        Pending: "bg-[#FFF4E5] text-[#B7791F]",
        Confirmed: "bg-[#EDF7ED] text-[#527A52]",
        Completed: "bg-[#EAF3FC] text-[#527A8A]",
        Cancelled: "bg-[#FFF0F2] text-[#D93654]",
    }

    const inputClass =
        "mt-2 w-full rounded-xl border border-[#E5DED5] bg-white px-4 py-3 text-sm text-[#2C3E50] outline-none transition placeholder:text-[#A0A8B2] focus:border-[#FF385C] focus:ring-2 focus:ring-[#FF385C]/10 disabled:bg-[#FAF7F2]"

    const labelClass =
        "block text-sm font-medium text-[#526174]"

    return (
        <div className="min-h-screen bg-[#FAF7F2] text-[#2C3E50]">

            {/* Header */}
            <header className="sticky top-0 z-30 border-b border-[#ECE7E0] bg-[#FAF7F2]/95 backdrop-blur-xl">
                <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8">

                    <button
                        type="button"
                        onClick={() => navigate("/")}
                        className="text-2xl font-bold tracking-tight text-[#FF385C]"
                    >
                        Stayora
                    </button>

                    <div className="flex items-center gap-3">

                        <button
                            type="button"
                            onClick={() => navigate("/")}
                            className="hidden rounded-full border border-[#E5DED5] px-4 py-2.5 text-sm font-medium transition hover:bg-white sm:block"
                        >
                            Explore stays
                        </button>

                        <button
                            type="button"
                            onClick={() => setActiveSection("copilot")}
                            className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                                activeSection === "copilot"
                                    ? "border border-[#648DB6] bg-white text-[#648DB6]"
                                    : "bg-[#648DB6] text-white hover:bg-[#52799F]"
                            }`}
                        >
                            <Bot size={16} />
                            AI Copilot
                        </button>

                        <button
                            type="button"
                            onClick={openHostProfile}
                            className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                                activeSection === "profile"
                                    ? "border border-[#FF385C] bg-white text-[#FF385C]"
                                    : "bg-[#FF385C] text-white hover:bg-[#E62E50]"
                            }`}
                        >
                            <UserRound size={16} />
                            Host profile
                        </button>

                    </div>
                </div>
            </header>

            <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10">

                {/* AI HOST COPILOT */}
                {activeSection === "copilot" ? (
                    <HostCopilot
                        properties={properties}
                        onBack={() => setActiveSection("overview")}
                    />

                ) : activeSection === "profile" ? (

                    <>
                        {/* Profile heading */}
                        <section className="mb-7">

                            <button
                                type="button"
                                onClick={() => {
                                    setActiveSection("overview")
                                    setProfileMessage("")
                                    setIsEditing(false)
                                }}
                                className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-[#718096] transition hover:text-[#FF385C]"
                            >
                                <ArrowLeft size={17} />
                                Back to dashboard
                            </button>

                            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#D93654]">
                                YOUR LITTLE CORNER
                            </p>

                            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                                Your host profile
                            </h1>

                            <p className="mt-3 max-w-xl text-sm leading-6 text-[#718096] sm:text-base">
                                Your space, your story. Keep your hosting
                                details just the way you like them.
                            </p>

                        </section>

                        {profileLoading ? (

                            <div className="rounded-3xl border border-[#ECE7E0] bg-white px-6 py-16 text-center shadow-sm">
                                <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-[#FFE0E5] border-t-[#FF385C]" />

                                <p className="mt-4 text-sm text-[#718096]">
                                    Loading your host profile...
                                </p>
                            </div>

                        ) : profileError ? (

                            <div className="rounded-3xl border border-[#F3D5D9] bg-white p-8 text-center shadow-sm">

                                <p className="text-sm text-[#D93654]">
                                    {profileError}
                                </p>

                                <button
                                    type="button"
                                    onClick={fetchHostProfile}
                                    className="mt-5 rounded-full bg-[#FF385C] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#E62E50]"
                                >
                                    Try again
                                </button>

                            </div>

                        ) : hostProfile ? (

                            <form
                                onSubmit={handleSaveProfile}
                                className="overflow-hidden rounded-3xl border border-[#ECE7E0] bg-white shadow-sm"
                            >

                                {/* Profile card header */}
                                <div className="border-b border-[#F0ECE7] bg-[#EAF3FC]/60 p-6 sm:p-8">

                                    <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

                                        <div className="flex items-center gap-4">

                                            <div className="relative h-24 w-24 shrink-0">

                                                {imagePreview ? (
                                                    <img
                                                        src={imagePreview}
                                                        alt="Host profile"
                                                        className="h-24 w-24 rounded-full border-4 border-white object-cover shadow-sm"
                                                    />
                                                ) : (
                                                    <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-white text-[#6D9BC3] shadow-sm">
                                                        <UserRound size={38} />
                                                    </div>
                                                )}

                                                {isEditing && (
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            fileInputRef.current?.click()
                                                        }
                                                        aria-label="Change profile picture"
                                                        className="absolute bottom-0 right-0 flex h-9 w-9 items-center justify-center rounded-full bg-[#FF385C] text-white shadow-md transition hover:bg-[#E62E50]"
                                                    >
                                                        <Camera size={17} />
                                                    </button>
                                                )}

                                                <input
                                                    ref={fileInputRef}
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={handleProfileImageChange}
                                                    className="hidden"
                                                />

                                            </div>

                                            <div>
                                                <h2 className="text-xl font-bold sm:text-2xl">
                                                    {hostProfile.fullName}
                                                </h2>

                                                <p className="mt-1 text-sm text-[#718096]">
                                                    Stayora host
                                                </p>

                                                {isEditing && (
                                                    <p className="mt-2 text-xs text-[#718096]">
                                                        Choose a picture under 5 MB.
                                                    </p>
                                                )}
                                            </div>

                                        </div>

                                        {!isEditing ? (

                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setProfileMessage("")
                                                    setIsEditing(true)
                                                }}
                                                className="inline-flex w-fit items-center gap-2 rounded-full bg-[#FF385C] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#E62E50]"
                                            >
                                                <Pencil size={16} />
                                                Edit profile
                                            </button>

                                        ) : (

                                            <div className="flex flex-wrap gap-2">

                                                <button
                                                    type="button"
                                                    onClick={cancelProfileEdit}
                                                    disabled={isSaving}
                                                    className="inline-flex items-center gap-2 rounded-full border border-[#E5DED5] bg-white px-4 py-3 text-sm font-semibold transition hover:bg-[#FAF7F2] disabled:opacity-50"
                                                >
                                                    <X size={16} />
                                                    Cancel
                                                </button>

                                                <button
                                                    type="submit"
                                                    disabled={isSaving}
                                                    className="inline-flex items-center gap-2 rounded-full bg-[#FF385C] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#E62E50] disabled:cursor-not-allowed disabled:opacity-60"
                                                >
                                                    <Check size={17} />
                                                    {isSaving
                                                        ? "Saving..."
                                                        : "Save changes"}
                                                </button>

                                            </div>
                                        )}

                                    </div>
                                </div>

                                <div className="space-y-8 p-6 sm:p-8">

                                    {profileMessage && (
                                        <div
                                            className={`rounded-xl border p-4 text-sm ${
                                                profileMessage.toLowerCase().includes("success") ||
                                                profileMessage.toLowerCase().includes("updated")
                                                    ? "border-[#D8EBD8] bg-[#EDF7ED] text-[#527A52]"
                                                    : "border-[#F3D5D9] bg-[#FFF0F2] text-[#D93654]"
                                            }`}
                                        >
                                            {profileMessage}
                                        </div>
                                    )}

                                    {/* About you */}
                                    <section>

                                        <h3 className="text-lg font-semibold">
                                            About you
                                        </h3>

                                        <p className="mt-1 text-sm text-[#718096]">
                                            A little introduction to the person
                                            behind the stay.
                                        </p>

                                        <div className="mt-5 grid gap-5">

                                            <div>
                                                <label className={labelClass}>
                                                    Full name
                                                </label>

                                                <input
                                                    type="text"
                                                    maxLength={100}
                                                    required
                                                    disabled={!isEditing || isSaving}
                                                    value={hostProfile.fullName || ""}
                                                    onChange={(event) =>
                                                        handleProfileChange(
                                                            "fullName",
                                                            event.target.value
                                                        )
                                                    }
                                                    className={inputClass}
                                                />

                                                {isEditing && (
                                                    <p className="mt-1 text-right text-xs text-[#8A96A5]">
                                                        {(hostProfile.fullName || "").length}/100
                                                    </p>
                                                )}
                                            </div>

                                            <div>
                                                <label className={labelClass}>
                                                    Bio
                                                </label>

                                                <textarea
                                                    rows={4}
                                                    maxLength={300}
                                                    required
                                                    disabled={!isEditing || isSaving}
                                                    value={hostProfile.bio || ""}
                                                    onChange={(event) =>
                                                        handleProfileChange(
                                                            "bio",
                                                            event.target.value
                                                        )
                                                    }
                                                    placeholder="Tell guests a little about yourself..."
                                                    className={`${inputClass} resize-y`}
                                                />

                                                {isEditing && (
                                                    <p className="mt-1 text-right text-xs text-[#8A96A5]">
                                                        {(hostProfile.bio || "").length}/300
                                                    </p>
                                                )}
                                            </div>

                                            <div>
                                                <label className={labelClass}>
                                                    Your hosting vision
                                                </label>

                                                <textarea
                                                    rows={4}
                                                    maxLength={500}
                                                    required
                                                    disabled={!isEditing || isSaving}
                                                    value={hostProfile.vision || ""}
                                                    onChange={(event) =>
                                                        handleProfileChange(
                                                            "vision",
                                                            event.target.value
                                                        )
                                                    }
                                                    placeholder="What kind of experience would you love to offer?"
                                                    className={`${inputClass} resize-y`}
                                                />

                                                {isEditing && (
                                                    <p className="mt-1 text-right text-xs text-[#8A96A5]">
                                                        {(hostProfile.vision || "").length}/500
                                                    </p>
                                                )}
                                            </div>

                                        </div>
                                    </section>

                                    <div className="border-t border-[#F0ECE7]" />

                                    {/* Hosting details */}
                                    <section>

                                        <h3 className="text-lg font-semibold">
                                            Hosting details
                                        </h3>

                                        <p className="mt-1 text-sm text-[#718096]">
                                            The kind of hosting experience
                                            you're bringing to Stayora.
                                        </p>

                                        <div className="mt-5">

                                            <label className={labelClass}>
                                                Hosting experience
                                            </label>

                                            {isEditing ? (

                                                <select
                                                    required
                                                    disabled={isSaving}
                                                    value={
                                                        hostProfile.experience ||
                                                        experienceOptions[0]
                                                    }
                                                    onChange={(event) =>
                                                        handleProfileChange(
                                                            "experience",
                                                            event.target.value
                                                        )
                                                    }
                                                    className={inputClass}
                                                >
                                                    {experienceOptions.map((option) => (
                                                        <option
                                                            key={option}
                                                            value={option}
                                                        >
                                                            {option}
                                                        </option>
                                                    ))}
                                                </select>

                                            ) : (

                                                <div className="mt-2 rounded-xl bg-[#FAF7F2] px-4 py-3 text-sm">
                                                    {hostProfile.experience ||
                                                        experienceOptions[0]}
                                                </div>

                                            )}

                                        </div>

                                        <div className="mt-6">

                                            <label className={labelClass}>
                                                Preferred property types
                                            </label>

                                            <p className="mt-1 text-xs text-[#8A96A5]">
                                                {isEditing
                                                    ? "Select all that apply."
                                                    : "The types of places you prefer to host."}
                                            </p>

                                            <div className="mt-3 flex flex-wrap gap-2">

                                                {propertyOptions.map((type) => {
                                                    const selected =
                                                        (hostProfile.propertyTypes || [])
                                                            .includes(type)

                                                    if (!isEditing && !selected) {
                                                        return null
                                                    }

                                                    return (
                                                        <label
                                                            key={type}
                                                            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-medium transition ${
                                                                selected
                                                                    ? "border-[#FF385C]/40 bg-[#FFF0F2] text-[#D93654]"
                                                                    : "border-[#E5DED5] bg-white text-[#718096]"
                                                            } ${
                                                                isEditing
                                                                    ? "cursor-pointer hover:border-[#FF385C]/60"
                                                                    : "cursor-default"
                                                            }`}
                                                        >
                                                            {isEditing && (
                                                                <input
                                                                    type="checkbox"
                                                                    checked={selected}
                                                                    disabled={isSaving}
                                                                    onChange={() =>
                                                                        handlePropertyTypeChange(type)
                                                                    }
                                                                    className="accent-[#FF385C]"
                                                                />
                                                            )}

                                                            {type}
                                                        </label>
                                                    )
                                                })}

                                                {!isEditing &&
                                                    (!hostProfile.propertyTypes ||
                                                        hostProfile.propertyTypes.length === 0) && (
                                                        <p className="text-sm text-[#8A96A5]">
                                                            No property types selected.
                                                        </p>
                                                    )}

                                            </div>
                                        </div>
                                    </section>

                                    {!isEditing && (
                                        <div className="rounded-2xl border border-[#DCE8F3] bg-[#EAF3FC]/60 p-5">

                                            <p className="font-semibold">
                                                A little note for you
                                            </p>

                                            <p className="mt-2 text-sm leading-6 text-[#64748B]">
                                                The best stays are often the
                                                ones filled with warmth,
                                                thoughtfulness, and a little
                                                personal touch. Happy hosting!
                                            </p>

                                        </div>
                                    )}

                                    {isEditing && (
                                        <div className="flex flex-wrap justify-end gap-3 border-t border-[#F0ECE7] pt-6">

                                            <button
                                                type="button"
                                                onClick={cancelProfileEdit}
                                                disabled={isSaving}
                                                className="rounded-full border border-[#E5DED5] px-5 py-3 text-sm font-semibold transition hover:bg-[#FAF7F2] disabled:opacity-50"
                                            >
                                                Cancel
                                            </button>

                                            <button
                                                type="submit"
                                                disabled={isSaving}
                                                className="inline-flex items-center gap-2 rounded-full bg-[#FF385C] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#E62E50] disabled:cursor-not-allowed disabled:opacity-60"
                                            >
                                                <Check size={17} />
                                                {isSaving
                                                    ? "Saving changes..."
                                                    : "Save changes"}
                                            </button>

                                        </div>
                                    )}

                                </div>
                            </form>

                        ) : (

                            <div className="rounded-3xl border border-[#ECE7E0] bg-white p-8 text-center">

                                <UserRound
                                    size={36}
                                    className="mx-auto text-[#6D9BC3]"
                                />

                                <h2 className="mt-4 text-xl font-semibold">
                                    No host profile found
                                </h2>

                                <p className="mt-2 text-sm text-[#718096]">
                                    Register as a host to create your profile.
                                </p>

                                <button
                                    type="button"
                                    onClick={() => navigate("/host-registration")}
                                    className="mt-5 rounded-full bg-[#FF385C] px-5 py-3 text-sm font-semibold text-white hover:bg-[#E62E50]"
                                >
                                    Register as a host
                                </button>

                            </div>
                        )}

                    </>

                ) : (

                    <>

                        {/* Dashboard heading */}
                        <section className="mb-8">

                            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#D93654]">
                                YOUR HOSTING JOURNEY
                            </p>

                            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">

                                <div>
                                    <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                                        Your hosting space
                                    </h1>

                                    <p className="mt-3 max-w-xl text-sm leading-6 text-[#718096] sm:text-base">
                                        A little home for everything you're sharing
                                        with the world. Let's make every stay special.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => navigate("/become-a-host")}
                                    className="inline-flex w-fit items-center gap-2 rounded-full bg-[#FF385C] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#E62E50] hover:shadow-md"
                                >
                                    <Plus size={17} />
                                    Add a property
                                </button>

                            </div>
                        </section>

                        {/* Welcome banner */}
                        <section className="mb-10 overflow-hidden rounded-3xl border border-[#DCE8F3] bg-[#EAF3FC]/80 p-6 sm:p-8">

                            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

                                <div className="max-w-2xl">

                                    <p className="text-sm font-semibold text-[#648DB6]">
                                        A little space to grow
                                    </p>

                                    <h2 className="mt-2 text-2xl font-semibold leading-snug sm:text-3xl">
                                        Good things begin with a place to stay.
                                    </h2>

                                    <p className="mt-3 text-sm leading-6 text-[#64748B]">
                                        Every listing is an opportunity to welcome
                                        someone new, share a little happiness, and
                                        create a memorable stay.
                                    </p>

                                </div>

                                <div className="flex h-16 w-16 shrink-0 items-center justify-center self-start rounded-2xl bg-white/80 text-[#FF385C] sm:self-center">
                                    <House size={32} strokeWidth={1.6} />
                                </div>

                            </div>
                        </section>

                        {/* Statistics */}
                        <section className="mb-10">

                            <div className="mb-5">
                                <h2 className="text-xl font-semibold">
                                    Your overview
                                </h2>

                                <p className="mt-1 text-sm text-[#718096]">
                                    A little snapshot of your hosting journey.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

                                {stats.map((stat) => {
                                    const Icon = stat.icon

                                    return (
                                        <article
                                            key={stat.title}
                                            className="rounded-2xl border border-[#ECE7E0] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                                        >

                                            <div className="flex items-start justify-between gap-3">

                                                <div>
                                                    <p className="text-sm text-[#718096]">
                                                        {stat.title}
                                                    </p>

                                                    <p className="mt-3 text-3xl font-bold">
                                                        {stat.value}
                                                    </p>
                                                </div>

                                                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.iconBackground} ${stat.iconColor}`}>
                                                    <Icon size={21} />
                                                </div>

                                            </div>

                                            <p className="mt-3 text-xs text-[#8A96A5]">
                                                {stat.description}
                                            </p>

                                        </article>
                                    )
                                })}

                            </div>
                        </section>

                        {/* Properties */}
                        <section className="mb-10">

                            <div className="mb-5 flex items-end justify-between gap-4">

                                <div>
                                    <h2 className="text-xl font-semibold">
                                        Your properties
                                    </h2>

                                    <p className="mt-1 text-sm text-[#718096]">
                                        The little places you're sharing with the world.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => navigate("/become-a-host")}
                                    className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#D93654] transition hover:gap-2.5"
                                >
                                    Add new
                                    <ArrowRight size={16} />
                                </button>

                            </div>

                            {propertiesLoading && (
                                <div className="rounded-2xl border border-[#ECE7E0] bg-white px-6 py-12 text-center">
                                    <p className="text-sm text-[#718096]">
                                        Loading your lovely stays...
                                    </p>
                                </div>
                            )}

                            {!propertiesLoading && propertiesError && (
                                <div className="rounded-2xl border border-[#F3D5D9] bg-white px-6 py-8 text-center">

                                    <p className="text-sm text-[#D93654]">
                                        {propertiesError}
                                    </p>

                                    <button
                                        type="button"
                                        onClick={fetchMyProperties}
                                        className="mt-4 rounded-full bg-[#FF385C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#E62E50]"
                                    >
                                        Try again
                                    </button>

                                </div>
                            )}

                            {!propertiesLoading &&
                                !propertiesError &&
                                properties.length === 0 && (

                                    <div className="rounded-2xl border border-dashed border-[#DCD5CC] bg-white px-6 py-12 text-center">

                                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FFF0F2] text-[#FF385C]">
                                            <House size={25} />
                                        </div>

                                        <h3 className="mt-4 text-lg font-semibold">
                                            Your first little stay starts here
                                        </h3>

                                        <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#718096]">
                                            Have a lovely place to share? Add your
                                            first property and give travellers
                                            somewhere special to stay.
                                        </p>

                                        <button
                                            type="button"
                                            onClick={() => navigate("/become-a-host")}
                                            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#FF385C] px-5 py-3 text-sm font-semibold text-white hover:bg-[#E62E50]"
                                        >
                                            List your property
                                            <ArrowRight size={16} />
                                        </button>

                                    </div>
                                )}

                            {!propertiesLoading &&
                                !propertiesError &&
                                properties.length > 0 && (

                                    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

                                        {properties.map((property) => (

                                            <article
                                                key={property._id}
                                                className="overflow-hidden rounded-2xl border border-[#ECE7E0] bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md"
                                            >

                                                <div className="relative h-52 overflow-hidden sm:h-60">

                                                    {property.images?.[0] ? (

                                                        <img
                                                            src={property.images[0]}
                                                            alt={property.title}
                                                            className="h-full w-full object-cover transition duration-500 hover:scale-105"
                                                        />

                                                    ) : (

                                                        <div className="flex h-full w-full items-center justify-center bg-[#EAF3FC] text-[#718096]">
                                                            <div className="text-center">
                                                                <House size={32} className="mx-auto mb-2" />
                                                                <p className="text-sm">No photos added</p>
                                                            </div>
                                                        </div>

                                                    )}

                                                    <span className="absolute left-4 top-4 rounded-full border border-white/80 bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#527A52]">
                                                        Listed
                                                    </span>

                                                    <button
                                                        type="button"
                                                        onClick={() => navigate(`/property-details/${property._id}`)}
                                                        aria-label={`Manage ${property.title}`}
                                                        className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#2C3E50] shadow-sm transition hover:bg-white hover:text-[#FF385C]"
                                                    >
                                                        <Settings2 size={17} />
                                                    </button>

                                                </div>

                                                <div className="p-5">

                                                    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">

                                                        <div>

                                                            <h3 className="text-lg font-semibold">
                                                                {property.title}
                                                            </h3>

                                                            <p className="mt-2 flex items-center gap-1.5 text-sm text-[#718096]">
                                                                <MapPin size={15} className="shrink-0" />
                                                                {property.location}
                                                            </p>

                                                            <p className="mt-2 text-xs text-[#8A96A5]">
                                                                {property.propertyType}
                                                                {" · "}
                                                                Up to {property.maxGuests} guests
                                                            </p>

                                                        </div>

                                                        <div className="sm:text-right">
                                                            <p className="text-lg font-semibold">
                                                                ₹{Number(property.pricePerNight).toLocaleString("en-IN")}
                                                            </p>

                                                            <p className="text-xs text-[#8A96A5]">
                                                                per night
                                                            </p>
                                                        </div>

                                                    </div>

                                                    <div className="mt-5 border-t border-[#F0ECE7] pt-4">

                                                        <button
                                                            type="button"
                                                            onClick={() => navigate(`/property-details/${property._id}`)}
                                                            className="inline-flex items-center gap-2 text-sm font-semibold text-[#D93654] transition hover:gap-3"
                                                        >
                                                            View property
                                                            <ArrowUpRight size={16} />
                                                        </button>

                                                    </div>
                                                </div>

                                            </article>

                                        ))}

                                    </div>
                                )}

                        </section>

                        {/* Booking management */}
                        <section className="mb-10">

                            <div className="mb-5">
                                <h2 className="text-xl font-semibold">
                                    Booking management
                                </h2>

                                <p className="mt-1 text-sm text-[#718096]">
                                    Keep track of the people staying at your place.
                                </p>
                            </div>

                            <div className="overflow-hidden rounded-2xl border border-[#ECE7E0] bg-white shadow-sm">

                                <div className="flex flex-col justify-between gap-3 border-b border-[#F0ECE7] p-5 sm:flex-row sm:items-center">

                                    <div>
                                        <h3 className="font-semibold">
                                            Recent bookings
                                        </h3>

                                        <p className="mt-1 text-xs text-[#8A96A5]">
                                            Booking requests for your properties
                                        </p>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={fetchHostBookings}
                                        disabled={bookingsLoading}
                                        className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#D93654] transition hover:gap-3 disabled:opacity-50"
                                    >
                                        Refresh bookings
                                        <ArrowRight size={16} />
                                    </button>

                                </div>

                                {bookingsError && (
                                    <div className="m-5 rounded-xl border border-[#F3D5D9] bg-[#FFF0F2] p-4">
                                        <p className="text-sm text-[#D93654]">
                                            {bookingsError}
                                        </p>
                                    </div>
                                )}

                                {bookingsLoading ? (

                                    <div className="px-6 py-12 text-center">
                                        <p className="text-sm text-[#718096]">
                                            Loading your bookings...
                                        </p>
                                    </div>

                                ) : bookings.length === 0 ? (

                                    <div className="px-6 py-12 text-center">

                                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#EAF3FC] text-[#648DB6]">
                                            <CalendarDays size={25} />
                                        </div>

                                        <h3 className="mt-4 text-lg font-semibold">
                                            No bookings just yet
                                        </h3>

                                        <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#718096]">
                                            When someone requests a stay at one of your
                                            properties, their booking details will appear here.
                                        </p>

                                    </div>

                                ) : (

                                    <div className="overflow-x-auto">

                                        <table className="w-full min-w-[1000px] text-left">

                                            <thead className="bg-[#FAF7F2]">
                                                <tr className="text-xs font-semibold uppercase tracking-wider text-[#718096]">
                                                    <th className="px-5 py-4">Guest</th>
                                                    <th className="px-5 py-4">Property</th>
                                                    <th className="px-5 py-4">Dates</th>
                                                    <th className="px-5 py-4">Guests</th>
                                                    <th className="px-5 py-4">Total</th>
                                                    <th className="px-5 py-4">Status</th>
                                                    <th className="px-5 py-4">Actions</th>
                                                </tr>
                                            </thead>

                                            <tbody>

                                                {bookings.map((booking) => (

                                                    <tr
                                                        key={booking._id}
                                                        className="border-t border-[#F0ECE7] transition hover:bg-[#FAF7F2]/60"
                                                    >

                                                        <td className="px-5 py-4">
                                                            <p className="text-sm font-semibold">
                                                                {booking.user?.name || booking.user?.email || "Guest"}
                                                            </p>

                                                            {booking.user?.name && booking.user?.email && (
                                                                <p className="mt-1 text-xs text-[#8A96A5]">
                                                                    {booking.user.email}
                                                                </p>
                                                            )}
                                                        </td>

                                                        <td className="px-5 py-4">
                                                            <p className="text-sm font-medium">
                                                                {booking.propertyId?.title || "Property unavailable"}
                                                            </p>

                                                            <p className="mt-1 text-xs text-[#8A96A5]">
                                                                {booking.propertyId?.location || ""}
                                                            </p>
                                                        </td>

                                                        <td className="px-5 py-4">
                                                            <p className="whitespace-nowrap text-sm text-[#718096]">
                                                                {formatBookingDate(booking.checkIn)}
                                                            </p>

                                                            <p className="mt-1 whitespace-nowrap text-xs text-[#8A96A5]">
                                                                to {formatBookingDate(booking.checkOut)}
                                                            </p>
                                                        </td>

                                                        <td className="px-5 py-4">
                                                            <span className="inline-flex items-center gap-1.5 text-sm text-[#718096]">
                                                                <Users size={15} />
                                                                {booking.guests}
                                                            </span>
                                                        </td>

                                                        <td className="whitespace-nowrap px-5 py-4 text-sm font-semibold">
                                                            ₹{Number(booking.totalPrice || 0).toLocaleString("en-IN")}
                                                        </td>

                                                        <td className="px-5 py-4">
                                                            <span className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[booking.status] || "bg-gray-100 text-gray-600"}`}>
                                                                {booking.status}
                                                            </span>
                                                        </td>

                                                        <td className="px-5 py-4">

                                                            {booking.status === "Pending" ? (

                                                                <div className="flex items-center gap-2">

                                                                    <button
                                                                        type="button"
                                                                        disabled={updatingBookingId === booking._id}
                                                                        onClick={() => handleBookingStatus(booking._id, "Confirmed")}
                                                                        className="inline-flex items-center gap-1 rounded-full bg-[#EDF7ED] px-3 py-2 text-xs font-semibold text-[#527A52] transition hover:bg-[#DCEEDC] disabled:opacity-50"
                                                                    >
                                                                        <CheckCircle2 size={14} />

                                                                        {updatingBookingId === booking._id
                                                                            ? "Updating..."
                                                                            : "Confirm"}
                                                                    </button>

                                                                    <button
                                                                        type="button"
                                                                        disabled={updatingBookingId === booking._id}
                                                                        onClick={() => handleBookingStatus(booking._id, "Cancelled")}
                                                                        className="inline-flex items-center gap-1 rounded-full bg-[#FFF0F2] px-3 py-2 text-xs font-semibold text-[#D93654] transition hover:bg-[#FFE0E5] disabled:opacity-50"
                                                                    >
                                                                        <XCircle size={14} />
                                                                        Cancel
                                                                    </button>

                                                                </div>

                                                            ) : (

                                                                <span className="text-xs text-[#8A96A5]">
                                                                    No actions available
                                                                </span>

                                                            )}

                                                        </td>

                                                    </tr>

                                                ))}

                                            </tbody>
                                        </table>

                                    </div>

                                )}

                            </div>
                        </section>

                        {/* Hosting tips */}
                        <section className="mb-10">

                            <div className="mb-5">
                                <h2 className="text-xl font-semibold">
                                    A little hosting tip
                                </h2>

                                <p className="mt-1 text-sm text-[#718096]">
                                    Little reminders for a lovely hosting journey.
                                </p>
                            </div>

                            <div className={`relative overflow-hidden rounded-3xl border border-white/80 p-6 shadow-sm transition-colors duration-300 sm:p-8 ${hostingTips[activeTip].background}`}>

                                <div className="flex min-h-[190px] flex-col justify-between gap-6 sm:min-h-[165px] sm:flex-row sm:items-center">

                                    <div className={`max-w-2xl transition-opacity duration-300 ${isTipVisible ? "opacity-100" : "opacity-0"}`}>

                                        <div className={`mb-4 h-1.5 w-12 rounded-full ${hostingTips[activeTip].accent}`} />

                                        <h3 className="text-2xl font-semibold leading-snug sm:text-3xl">
                                            {hostingTips[activeTip].title}
                                        </h3>

                                        <p className="mt-3 max-w-xl text-sm leading-7 text-[#64748B] sm:text-base">
                                            {hostingTips[activeTip].message}
                                        </p>

                                    </div>

                                    <div className="flex shrink-0 items-center gap-3 self-end sm:self-center">

                                        <button
                                            type="button"
                                            onClick={() => changeTip(-1)}
                                            aria-label="Previous hosting tip"
                                            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/90 bg-white/70 transition hover:bg-white"
                                        >
                                            <ArrowRight size={17} className="rotate-180" />
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => changeTip(1)}
                                            aria-label="Next hosting tip"
                                            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/90 bg-white/70 transition hover:bg-white"
                                        >
                                            <ArrowRight size={17} />
                                        </button>

                                    </div>

                                </div>

                                <div className="mt-5 flex items-center gap-2">

                                    {hostingTips.map((tip, index) => (

                                        <button
                                            key={tip.title}
                                            type="button"
                                            onClick={() => showTip(index)}
                                            aria-label={`Show hosting tip ${index + 1}`}
                                            aria-current={index === activeTip ? "true" : undefined}
                                            className={`h-2 rounded-full transition-all duration-300 ${
                                                index === activeTip
                                                    ? `w-7 ${hostingTips[activeTip].accent}`
                                                    : "w-2 bg-[#C9CDD4]"
                                            }`}
                                        />

                                    ))}

                                </div>
                            </div>
                        </section>

                        {/* Dashboard footer */}
                        <footer className="border-t border-[#E8E1D8] py-6">

                            <div className="flex flex-col justify-between gap-3 text-sm text-[#8A96A5] sm:flex-row sm:items-center">

                                <p>
                                    Made with care, for hosts who make stays special.
                                </p>

                                <button
                                    type="button"
                                    onClick={() => navigate("/")}
                                    className="inline-flex w-fit items-center gap-2 font-medium text-[#D93654] transition hover:gap-3"
                                >
                                    Back to Stayora
                                    <ArrowRight size={15} />
                                </button>

                            </div>
                        </footer>

                    </>

                )}

            </main>
        </div>
    )
}

export default HostDashboard

