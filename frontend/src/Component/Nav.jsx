import React from 'react'
import logo from '../assets/logo.png'
import { useNavigate } from 'react-router-dom'

const Nav = () => {
    const navigate = useNavigate()

    const handleExploreStays = () => {
        if (window.location.pathname !== '/') {
            navigate('/')

            setTimeout(() => {
                document.getElementById('stays')?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                })
            }, 100)
        } else {
            document.getElementById('stays')?.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            })
        }
    }

    return (
        <div>
            <nav className='w-full bg-white border-b border-gray-100 sticky top-0 z-50'>
                <div className='max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between'>

                    {/* Logo */}
                    <a
                        onClick={() => navigate('/')}
                        className='flex items-center gap-2 cursor-pointer'
                    >
                        <img
                            src={logo}
                            alt="stayora logo"
                            className='h-8 w-auto object-contain'
                        />
                        <span className='text-[#FF385C] text-2xl font-bold tracking-tight'>
                            stayora
                        </span>
                    </a>

                    {/* Navigation links */}
                    <div className='flex items-center gap-3 sm:gap-6'>

                        <button
                            type='button'
                            onClick={handleExploreStays}
                            className='hidden md:inline-block text-gray-600 text-sm font-medium hover:text-black transition cursor-pointer'
                        >
                            Explore stays
                        </button>

                        <button
                            type='button'
                            onClick={() => navigate('/my-bookings')}
                            className='text-gray-600 text-sm font-medium hover:text-[#FF385C] transition cursor-pointer whitespace-nowrap'
                        >
                            My Bookings
                        </button>

                        <button
                            type='button'
                            onClick={() => navigate('/login')}
                            className='text-gray-700 hover:bg-gray-50 text-sm font-semibold px-3 sm:px-4 py-2.5 rounded-lg border border-gray-300 transition duration-200 cursor-pointer whitespace-nowrap'
                        >
                            Log in
                        </button>

                        <button
                            type='button'
                            onClick={() => navigate('/signup')}
                            className='bg-[#FF385C] text-white text-sm font-semibold px-3 sm:px-5 py-2.5 rounded-lg hover:bg-[#E61E4D] transition duration-200 shadow-sm cursor-pointer whitespace-nowrap'
                        >
                            Sign up
                        </button>

                    </div>
                </div>
            </nav>
        </div>
    )
}

export default Nav