
import React, { useState } from 'react';
import { MapPin, Calendar, Users } from 'lucide-react';
import banner from '../assets/banner.jpg';

const Hero = () => {
    const [location, setLocation] = useState('');
    const [checkIn, setCheckIn] = useState('');
    const [checkOut, setCheckOut] = useState('');
    const [guests, setGuests] = useState('1');

    const handleSearch = (e) => {
        e.preventDefault();

        console.log({
            location,
            checkIn,
            checkOut,
            guests: Number(guests),
        });
    };

    return (
        <section className="w-full bg-white px-5 py-8 md:px-10 md:py-10">
            <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8">

                {/* Left: Hero content */}
                <div className="flex flex-col text-left">
                    <span className="mb-2 text-xs font-bold uppercase tracking-widest text-[#FF385C]">
                        YOUR NEXT LITTLE GETAWAY
                    </span>

                    <h1 className="mb-3 font-serif text-3xl font-bold leading-tight text-gray-950 md:text-4xl lg:text-5xl">
                        Find a place to
                        <br />
                        <span className="text-[#FF385C]">call yours.</span>
                    </h1>

                    <p className="mb-5 max-w-md text-sm leading-relaxed text-gray-500 md:text-base">
                        Lovely stays, lovely places, and memories waiting to happen.
                    </p>

                    {/* Compact search form */}
                    <form
                        onSubmit={handleSearch}
                        className="flex w-full flex-col items-stretch gap-2 rounded-xl border border-gray-200 bg-white p-2 shadow-sm md:flex-row md:items-center"
                    >
                        {/* Location */}
                        <div className="flex min-w-0 flex-1 items-center gap-2 border-b border-gray-100 px-2 py-2 md:border-b-0 md:border-r">
                            <MapPin className="h-4 w-4 shrink-0 text-[#FF385C]" />

                            <div className="min-w-0 flex-1">
                                <label
                                    htmlFor="location"
                                    className="block text-xs font-semibold text-gray-900"
                                >
                                    Location
                                </label>

                                <input
                                    id="location"
                                    type="text"
                                    value={location}
                                    onChange={(e) => setLocation(e.target.value)}
                                    placeholder="Where are you going?"
                                    className="mt-1 w-full bg-transparent text-xs text-gray-700 outline-none placeholder:text-gray-400"
                                />
                            </div>
                        </div>


                        {/* Check-in */}
                        <div className="flex min-w-0 flex-1 items-center gap-2 border-b border-gray-100 px-2 py-2 md:border-b-0 md:border-r">
                            <Calendar className="h-4 w-4 shrink-0 text-[#FF385C]" />

                            <div className="min-w-0 flex-1">
                                <label
                                    htmlFor="checkIn"
                                    className="block text-xs font-semibold text-gray-900"
                                >
                                    Check-in
                                </label>

                                <input
                                    id="checkIn"
                                    type="date"
                                    value={checkIn}
                                    min={new Date().toISOString().split('T')[0]}
                                    onChange={(e) => {
                                        setCheckIn(e.target.value);

                                        if (checkOut && e.target.value >= checkOut) {
                                            setCheckOut('');
                                        }
                                    }}
                                    required
                                    className="mt-1 w-full min-w-0 bg-transparent text-xs text-gray-500 outline-none"
                                />
                            </div>
                        </div>

                        {/* Check-out */}
                        <div className="flex min-w-0 flex-1 items-center gap-2 border-b border-gray-100 px-2 py-2 md:border-b-0 md:border-r">
                            <Calendar className="h-4 w-4 shrink-0 text-[#FF385C]" />

                            <div className="min-w-0 flex-1">
                                <label
                                    htmlFor="checkOut"
                                    className="block text-xs font-semibold text-gray-900"
                                >
                                    Check-out
                                </label>

                                <input
                                    id="checkOut"
                                    type="date"
                                    value={checkOut}
                                    min={
                                        checkIn
                                            ? new Date(
                                                new Date(`${checkIn}T00:00:00`).getTime() + 86400000
                                            )
                                                .toISOString()
                                                .split('T')[0]
                                            : new Date(Date.now() + 86400000)
                                                .toISOString()
                                                .split('T')[0]
                                    }
                                    onChange={(e) => setCheckOut(e.target.value)}
                                    required
                                    className="mt-1 w-full min-w-0 bg-transparent text-xs text-gray-500 outline-none"
                                />
                            </div>
                        </div>

                        {/* Guests */}
                        <div className="flex min-w-0 flex-1 items-center gap-2 px-2 py-2">
                            <Users className="h-4 w-4 shrink-0 text-[#FF385C]" />

                            <div className="min-w-0 flex-1">
                                <label
                                    htmlFor="guests"
                                    className="block text-xs font-semibold text-gray-900"
                                >
                                    Guests
                                </label>

                                <select
                                    id="guests"
                                    value={guests}
                                    onChange={(e) => setGuests(e.target.value)}
                                    className="mt-1 w-full bg-transparent text-xs text-gray-500 outline-none"
                                >
                                    <option value="1">1 guest</option>
                                    <option value="2">2 guests</option>
                                    <option value="3">3 guests</option>
                                    <option value="4">4 guests</option>
                                    <option value="5">5 guests</option>
                                    <option value="6">6 guests</option>
                                    <option value="7">7 guests</option>
                                    <option value="8">8 guests</option>
                                </select>
                            </div>
                        </div>

                        {/* Search button */}
                        <button
                            type="submit"
                            className="w-full shrink-0 cursor-pointer whitespace-nowrap rounded-lg bg-[#FF385C] px-4 py-3 text-xs font-semibold text-white shadow-sm transition duration-200 hover:bg-[#E61E4D] md:w-auto"
                        >
                            Search stays
                        </button>
                    </form>
                </div>

                {/* Right: Banner image */}
                <div className="h-[220px] w-full overflow-hidden rounded-2xl shadow-sm sm:h-[260px] lg:h-[280px]">
                    <img
                        src={banner}
                        alt="A cozy living room at a Stayora stay"
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                    />
                </div>
            </div>
        </section>
    );
};

export default Hero;
