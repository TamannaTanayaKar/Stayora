import React from 'react'
import homegraphics from '../assets/homegraphics.png'
import { ArrowRight } from 'lucide-react'
import { useNavigate } from "react-router-dom"
const BecomeHost = () => {
    const navigate=useNavigate()
    return (
        <div className="max-w-6xl mx-auto w-full mt-8 mb-6 px-4 sm:px-6">
            <div className="rounded-3xl border border-white/80 bg-[#EAF3FC]/65 backdrop-blur-xl shadow-[0_8px_28px_rgba(125,160,195,0.12)] px-5 py-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">

                {/* Home Illustration */}
                <div className="flex items-center gap-4 sm:gap-5 text-left">
                    <div className="w-28 h-24 sm:w-36 sm:h-28 shrink-0 flex items-center justify-center">
                        <img
                            src={homegraphics}
                            alt="Stayora host home illustration"
                            className="w-full h-full object-contain scale-[2.5]"
                        />
                    </div>

                    {/* Text Content */}
                    <div className="flex flex-col gap-1.5">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#FF2A5F]">
                            HOST WITH STAYORA
                        </span>

                        <h2 className="text-lg sm:text-xl font-bold text-[#2C3E50]">
                            Have a place worth sharing?
                        </h2>

                        <p className="text-sm text-[#7F8C8D] leading-relaxed max-w-md">
                            Turn your lovely space into someone's next favorite stay.
                        </p>
                    </div>
                </div>

                {/* Become a Host Button */}
                <button
                    type="button"
                    onClick={()=>navigate("/host-registration")}
                    className="group shrink-0 cursor-pointer whitespace-nowrap flex items-center justify-center gap-3 rounded-xl bg-[#FF385C] px-10 py-3.5 text-sm font-semibold text-white shadow-sm transition duration-200 hover:bg-[#E61E4D] hover:shadow-md active:scale-95"
                >
                    Become a host
                    <ArrowRight
                        size={18}
                        className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                </button>
            </div>
        </div>
    )
}

export default BecomeHost