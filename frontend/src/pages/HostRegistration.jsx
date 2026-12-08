
import React, { useContext, useRef, useState } from 'react'
import axios from 'axios'
import { Camera, UserRound, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { authDataContext } from '../Context/AuthContext'

const HostRegistration = () => {
    const [profileImage, setProfileImage] = useState(null)
    const [fullName, setFullName] = useState("")
    const [email, setEmail] = useState("")
    const [bio, setBio] = useState("")
    const [vision, setVision] = useState("")
    const [experience, setExperience] = useState("")
    const [propertyTypes, setPropertyTypes] = useState([])
    const [isSubmitting, setIsSubmitting] = useState(false)

    const navigate = useNavigate()
    const fileInputRef = useRef(null)

    // Get the deployed backend URL from AuthContext
    const { serverUrl } = useContext(authDataContext)

    const propertyOptions = [
        "Apartment",
        "House",
        "Villa",
        "Guesthouse",
        "Other",
    ]

    const handleImageChange = (e) => {
        const file = e.target.files?.[0]

        if (!file) return

        if (!file.type.startsWith("image/")) {
            alert("Please select a valid image.")
            e.target.value = ""
            return
        }

        if (file.size > 5 * 1024 * 1024) {
            alert("Please choose an image smaller than 5 MB.")
            e.target.value = ""
            return
        }

        setProfileImage((previous) => {
            if (previous?.preview) {
                URL.revokeObjectURL(previous.preview)
            }

            return {
                file,
                preview: URL.createObjectURL(file),
            }
        })

        e.target.value = ""
    }

    const handlePropertyTypeChange = (type, checked) => {
        if (checked) {
            setPropertyTypes((prev) =>
                prev.includes(type) ? prev : [...prev, type]
            )
        } else {
            setPropertyTypes((prev) =>
                prev.filter((item) => item !== type)
            )
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (isSubmitting) return

        if (
            !fullName.trim() ||
            !email.trim() ||
            !bio.trim() ||
            !vision.trim()
        ) {
            alert("Please complete all required fields.")
            return
        }

        if (
            fullName.trim().length > 100 ||
            bio.trim().length > 300 ||
            vision.trim().length > 500
        ) {
            alert("Please check the maximum allowed character limits.")
            return
        }

        try {
            setIsSubmitting(true)

            const formData = new FormData()

            formData.append("fullName", fullName.trim())
            formData.append("bio", bio.trim())
            formData.append("vision", vision.trim())

            formData.append(
                "experience",
                experience || "I'm new to hosting"
            )

            formData.append(
                "propertyTypes",
                JSON.stringify(propertyTypes)
            )

            if (profileImage?.file) {
                formData.append("profileImage", profileImage.file)
            }

            // Send request to the Render backend
            const response = await axios.post(
                `${serverUrl}/api/host/register`,
                formData,
                {
                    withCredentials: true,
                }
            )

            alert(
                response.data?.message ||
                "Host registration completed successfully!"
            )

            navigate('/host-dashboard')

        } catch (error) {
            console.error(
                "Host registration error:",
                error.response?.data || error.message
            )

            if (error.response?.status === 401) {
                alert("Please log in to your Stayora account first.")
            } else if (error.response?.status === 409) {
                alert(
                    error.response.data?.message ||
                    "You have already registered as a host."
                )
            } else {
                alert(
                    error.response?.data?.message ||
                    "Unable to complete host registration. Please try again."
                )
            }

        } finally {
            setIsSubmitting(false)
        }
    }

    const inputClass =
        "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[#2C3E50] outline-none transition placeholder:text-gray-400 focus:border-[#FF385C] focus:ring-2 focus:ring-[#FF385C]/10"

    const labelClass =
        "block text-sm font-semibold text-[#2C3E50]"

    return (
        <div className="min-h-screen bg-[#FAF7F2] px-4 py-10 sm:py-14">
            <div className="mx-auto max-w-2xl">

                {/* Page heading */}
                <div className="mb-8">
                    <div className="mb-3 h-1.5 w-16 rounded-full bg-[#FF385C]" />

                    <h1 className="text-3xl font-bold tracking-tight text-[#2C3E50] sm:text-4xl">
                        Your hosting journey starts with{" "}
                        <span className="text-[#FF385C]">Stayora</span>
                    </h1>

                    <p className="mt-3 text-sm leading-6 text-gray-500 sm:text-base">
                        Every wonderful stay starts with a wonderful host.
                        Tell us a little about yourself.
                    </p>
                </div>

                <form onSubmit={handleSubmit}>

                    {/* Main registration card */}
                    <div className="overflow-hidden rounded-2xl border-t-4 border-t-[#FF385C] bg-white p-6 shadow-sm ring-1 ring-gray-200 sm:p-8">

                        {/* Intro */}
                        <div className="mb-7">
                            <h2 className="text-xl font-semibold text-[#2C3E50]">
                                Let's get to know you
                            </h2>

                            <p className="mt-2 text-sm leading-6 text-gray-500">
                                Create your host profile so guests can get
                                to know the person welcoming them.
                            </p>
                        </div>

                        {/* Profile picture */}
                        <div className="mb-8">
                            <label className={`${labelClass} mb-3`}>
                                Your profile picture
                            </label>

                            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                                <div className="relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-dashed border-gray-200 bg-[#FAF7F2]">

                                    {profileImage ? (
                                        <img
                                            src={profileImage.preview}
                                            alt="Host profile preview"
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <UserRound
                                            size={36}
                                            strokeWidth={1.4}
                                            className="text-gray-400"
                                        />
                                    )}

                                    {profileImage && (
                                        <button
                                            type="button"
                                            onClick={() => {
                                                URL.revokeObjectURL(
                                                    profileImage.preview
                                                )
                                                setProfileImage(null)
                                            }}
                                            aria-label="Remove profile picture"
                                            className="absolute right-0 top-0 flex h-7 w-7 items-center justify-center rounded-full bg-white text-gray-600 shadow transition hover:bg-[#FF385C] hover:text-white"
                                        >
                                            <X size={15} />
                                        </button>
                                    )}
                                </div>

                                <div>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            fileInputRef.current?.click()
                                        }
                                        className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-[#2C3E50] transition hover:border-[#FF385C] hover:text-[#FF385C]"
                                    >
                                        <Camera size={17} />
                                        {profileImage
                                            ? "Change photo"
                                            : "Upload photo"}
                                    </button>

                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        className="hidden"
                                    />

                                    <p className="mt-2 text-xs leading-5 text-gray-400">
                                        Choose a clear photo of yourself.
                                        Maximum size: 5 MB.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Full name */}
                        <div className="space-y-2">
                            <label className={labelClass}>
                                Full name <span className="text-[#FF385C]">*</span>
                            </label>

                            <input
                                type="text"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                placeholder="Enter your full name"
                                autoComplete="name"
                                maxLength={100}
                                required
                                className={inputClass}
                            />
                        </div>

                        {/* Email */}
                        <div className="mt-6 space-y-2">
                            <label className={labelClass}>
                                Email address <span className="text-[#FF385C]">*</span>
                            </label>

                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your registered email"
                                autoComplete="email"
                                required
                                className={inputClass}
                            />

                            <p className="text-xs leading-5 text-gray-400">
                                This will be linked to your existing Stayora account.
                            </p>
                        </div>

                        {/* Short bio */}
                        <div className="mt-6 space-y-2">
                            <div className="flex items-center justify-between gap-3">
                                <label className={labelClass}>
                                    A little about you{" "}
                                    <span className="text-[#FF385C]">*</span>
                                </label>

                                <span className="text-xs text-gray-400">
                                    {bio.length}/300
                                </span>
                            </div>

                            <textarea
                                rows={4}
                                maxLength={300}
                                value={bio}
                                onChange={(e) => setBio(e.target.value)}
                                placeholder="Tell guests about yourself, your interests, and what you love..."
                                required
                                className={`${inputClass} resize-y`}
                            />
                        </div>

                        {/* Hosting vision */}
                        <div className="mt-7 border-t border-gray-100 pt-7">
                            <div className="mb-4">
                                <h2 className="text-base font-semibold text-[#2C3E50]">
                                    Your hosting vision
                                </h2>

                                <p className="mt-1 text-sm leading-6 text-gray-500">
                                    What makes a stay feel special to you?
                                </p>
                            </div>

                            <label className={`${labelClass} mb-2`}>
                                What kind of host do you want to be?{" "}
                                <span className="text-[#FF385C]">*</span>
                            </label>

                            <textarea
                                rows={4}
                                maxLength={500}
                                value={vision}
                                onChange={(e) => setVision(e.target.value)}
                                placeholder="Share your vision for welcoming guests and the experience you'd love to create..."
                                required
                                className={`${inputClass} resize-y`}
                            />

                            <p className="mt-2 text-xs leading-5 text-gray-400">
                                Your story helps guests understand what makes
                                your place and hospitality unique.
                            </p>
                        </div>

                        {/* Hosting experience */}
                        <div className="mt-7 border-t border-gray-100 pt-7">
                            <div className="mb-4">
                                <h2 className="text-base font-semibold text-[#2C3E50]">
                                    Your hosting experience
                                </h2>

                                <p className="mt-1 text-sm leading-6 text-gray-500">
                                    Everyone starts somewhere. Tell us where you are.
                                </p>
                            </div>

                            <div className="space-y-3">
                                {[
                                    "I'm new to hosting",
                                    "I've hosted guests before",
                                    "I already manage rental properties",
                                ].map((option) => (
                                    <label
                                        key={option}
                                        className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 text-sm transition ${
                                            experience === option
                                                ? "border-[#FF385C] bg-[#FFF5F6] text-[#2C3E50]"
                                                : "border-gray-200 text-[#2C3E50] hover:border-[#FF385C]"
                                        }`}
                                    >
                                        <input
                                            type="radio"
                                            name="experience"
                                            value={option}
                                            checked={experience === option}
                                            onChange={(e) =>
                                                setExperience(e.target.value)
                                            }
                                            className="accent-[#FF385C]"
                                        />

                                        {option}
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Property types */}
                        <div className="mt-7 border-t border-gray-100 pt-7">
                            <div className="mb-4">
                                <h2 className="text-base font-semibold text-[#2C3E50]">
                                    What would you like to host?
                                </h2>

                                <p className="mt-1 text-sm leading-6 text-gray-500">
                                    Select all that apply. You can update
                                    this later.
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                                {propertyOptions.map((type) => (
                                    <label
                                        key={type}
                                        className="flex cursor-pointer items-center gap-2 rounded-xl border border-gray-200 p-3 text-sm text-[#2C3E50] transition hover:border-[#FF385C] hover:bg-[#FFF5F6] has-[:checked]:border-[#FF385C] has-[:checked]:bg-[#FFF5F6]"
                                    >
                                        <input
                                            type="checkbox"
                                            checked={propertyTypes.includes(type)}
                                            onChange={(e) =>
                                                handlePropertyTypeChange(
                                                    type,
                                                    e.target.checked
                                                )
                                            }
                                            className="accent-[#FF385C]"
                                        />

                                        {type}
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Submit button */}
                        <div className="mt-8 border-t border-gray-100 pt-6">
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-full rounded-xl bg-[#FF385C] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition duration-200 hover:bg-[#E61E4D] hover:shadow-md active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                            >
                                {isSubmitting
                                    ? "Registering..."
                                    : "Complete Host Registration"}
                            </button>

                            <p className="mt-3 text-xs leading-5 text-gray-400">
                                By continuing, you agree to provide accurate
                                information for your Stayora host profile.
                            </p>
                        </div>

                    </div>
                </form>

                {/* Footer note */}
                <div className="mt-6 flex items-start justify-center gap-2 px-3 text-center">
                    <p className="text-xs leading-5 text-gray-500">
                        Here's to creating lovely stays and making guests
                        feel right at home.
                    </p>
                </div>

            </div>
        </div>
    )
}

export default HostRegistration
