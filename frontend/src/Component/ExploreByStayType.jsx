import React from 'react'
import { useNavigate } from 'react-router-dom'

import Apartment from '../assets/Apartment (2).jpg'
import House from '../assets/House.jpg'
import GuestHouse from '../assets/GuestHouse.jpg'
import villa from '../assets/Villa (2).jpg'
import Others from '../assets/Others.jpg'

const ExploreByStayType = () => {

    const navigate = useNavigate()

    const stayTypes = [
        {
            name: "Apartment",
            type: "Apartment",
            image: Apartment
        },
        {
            name: "House",
            type: "House",
            image: House
        },
        {
            name: "Guesthouse",
            type: "Guesthouse",
            image: GuestHouse
        },
        {
            name: "Villa",
            type: "Villa",
            image: villa
        },
        {
            name: "Others",
            type: "Other",
            image: Others
        }
    ]

    return (
        <section className="w-full px-6 md:px-16 py-14 bg-[#FFFAF8]">

            {/* Section Heading */}
            <div className="mb-8">

                <p className="text-sm font-semibold tracking-widest uppercase text-[#FF385C] mb-3">
                    A LITTLE SOMETHING FOR EVERYONE
                </p>

                <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#2C3E50]">
                    Explore by stay type.
                </h2>

                <p className="text-sm text-gray-500 mt-2">
                    Find a space that feels just right for your next getaway.
                </p>

            </div>

            {/* Category Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 lg:gap-6">

                {stayTypes.map((stay, index) => (
                    <div
                        key={index}
                        onClick={() => navigate(`/stays/${stay.type}`)}
                        className="group cursor-pointer"
                    >

                        {/* Image */}
                        <div className="overflow-hidden rounded-2xl aspect-[4/3] bg-white shadow-sm border border-white transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg group-hover:border-[#FF385C]/50">

                            <img
                                src={stay.image}
                                alt={stay.name}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />

                        </div>

                        {/* Category Name */}
                        <h3 className="mt-3 text-base font-semibold text-[#2C3E50] transition-colors duration-300 group-hover:text-[#FF385C]">
                            {stay.name}
                        </h3>

                    </div>
                ))}

            </div>

        </section>
    )
}

export default ExploreByStayType
