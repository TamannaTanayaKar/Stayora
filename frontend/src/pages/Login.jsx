import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios'
import { authDataContext } from '../Context/AuthContext';
function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate();
  let {serverUrl} =useContext(authDataContext)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value
    })
  }
  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res=await axios.post(serverUrl+'/api/auth/login',formData,
        {withCredentials:true}
      )
      alert('Success!')
      navigate('/')
    } catch (error) {
      if (error.response) {
        setError(error.response.data.message)
      }
      else {
        setError('Network connection error')
      }
    } finally {
      setLoading(false)
    }
  }
  return (

    <div className='min-h-screen flex items-center justify-center bg-slate-50 p-4'>
      <div className='bg-white w-full max-w-[560px] border border-gray-200 rounded-xl p-6 md:p-8 shadow-sm flex flex-col'>

        {/* Step 1: Header Titles */}
        <h1 className='text-2xl font-semibold text-gray-900 text-left'>
          Welcome back
        </h1>
        <p className='text-gray-500 text-sm mt-1 text-left mb-6'>
          We're glad to see you again.
        </p>

        {error && (
          <div className='mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm font-medium border border-red-100 text-left animate-fadeIn'>
            {error}
          </div>
        )}

        {/* Step 2: Form Wrapper */}
        <form onSubmit={handleSubmit} className='flex flex-col gap-5'>

          {/* Email Input Block */}
          <div>
            <label className='text-xs font-semibold text-gray-700 mb-1.5 block'>
              Email address
            </label>
            <input
              type="email"
              id="email"
              value={formData.email}
              onChange={handleChange}
              className='w-full border border-gray-300 rounded-lg p-3.5 text-gray-900 placeholder-gray-400 text-base outline-none focus:border-black focus:ring-1 focus:ring-black transition-all'
              placeholder='Enter your email'
              required
            />
          </div>

          {/* Password Input Block */}
          <div>
            <label className='text-xs font-semibold text-gray-700 mb-1.5 block'>
              Password
            </label>
            <input
              type="password"
              id="password"
              value={formData.password}
              onChange={handleChange}
              className='w-full border border-gray-300 rounded-lg p-3.5 text-gray-900 placeholder-gray-400 text-base outline-none focus:border-black focus:ring-1 focus:ring-black transition-all'
              placeholder='Enter your password'
              required
            />
          </div>

          {/* Step 3: Primary Action Button */}
          <button type='submit' disabled={loading} className='w-full bg-[#FF385C] text-white py-3.5 rounded-lg text-base font-semibold hover:bg-[#E61E4D] transition-colors mt-2 duration-200'>
            {loading ? "Logging in..." : "Log in"}
          </button>
        </form> {/* Form Closes */}

        {/* Step 4: Footer Switcher Line */}
        <div className='mt-6 text-center text-sm text-gray-600'>
          New to our platform?
          <Link to="/signup" className='text-[#FF385C] font-semibold hover:underline ml-1'>
            Create an account
          </Link>
        </div>

      </div> {/* White Card Box Closes */}
    </div> /* Main Screen Wrapper Closes */
  );
}

export default Login;
