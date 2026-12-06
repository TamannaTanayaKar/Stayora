
import React from 'react'
import { ArrowRight, House, CalendarDays, Heart } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const AlreadyHost = () => {
    const navigate = useNavigate()

    return (
        <section className="relative isolate w-full overflow-hidden bg-[#FFFAF8] px-5 py-10 md:px-10 md:py-12">

            {/* Soft background glows */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-24 top-10 -z-10 h-72 w-72 rounded-full bg-[#FF385C]/[0.06] blur-3xl"
            />

            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-80 w-80 rounded-full bg-rose-200/30 blur-3xl"
            />

            <div className="relative mx-auto w-full max-w-7xl">

                {/* Section heading */}
                <div className="mb-7">
                    <span className="mb-2 block text-xs font-bold uppercase tracking-widest text-[#FF385C]">
                        YOUR HOSTING JOURNEY
                    </span>

                    <h2 className="font-serif text-2xl font-bold tracking-tight text-gray-950 md:text-3xl">
                        Already hosting with Stayora?
                    </h2>

                    <p className="mt-2 text-sm leading-relaxed text-gray-500 md:text-base">
                        Your little corner of Stayora is waiting for you.
                    </p>
                </div>

                {/* Host dashboard content */}
                <div className="flex flex-col gap-6 rounded-2xl border border-rose-100/80 bg-white/50 p-5 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between sm:p-7">

                    {/* Benefits */}
                    <div className="flex flex-col gap-4 sm:flex-row sm:gap-8">

                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF3FC]">
                                <House
                                    size={21}
                                    className="text-[#2C3E50]"
                                />
                            </div>

                            <div>
                                <h3 className="text-sm font-semibold text-gray-900">
                                    Your properties
                                </h3>
                                <p className="mt-1 text-xs text-gray-500">
                                    Your stays, your space
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-50">
                                <CalendarDays
                                    size={21}
                                    className="text-[#FF385C]"
                                />
                            </div>

                            <div>
                                <h3 className="text-sm font-semibold text-gray-900">
                                    Guest bookings
                                </h3>
                                <p className="mt-1 text-xs text-gray-500">
                                    Keep everything in check
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FDF0E8]">
                                <Heart
                                    size={21}
                                    className="text-[#D97757]"
                                />
                            </div>

                            <div>
                                <h3 className="text-sm font-semibold text-gray-900">
                                    Happy hosting
                                </h3>
                                <p className="mt-1 text-xs text-gray-500">
                                    Make every stay special
                                </p>
                            </div>
                        </div>

                    </div>

                    {/* Dashboard button */}
                    <button
                        type="button"
                        onClick={() => navigate('/host-dashboard')}
                        className="group flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#FF385C] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition duration-200 hover:bg-[#E61E4D] hover:shadow-md active:scale-95"
                    >
                        View dashboard

                        <ArrowRight
                            size={17}
                            className="transition-transform duration-200 group-hover:translate-x-1"
                        />
                    </button>

                </div>
            </div>
        </section>
    )
}

export default AlreadyHost
