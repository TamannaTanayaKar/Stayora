import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
function Signup() {
  const [formData,setFormData]=useState({name:'',email:'',password:''})
  const [error,setError]=useState('')
  const [loading,setLoading]=useState(false)
  const navigate=useNavigate();

  const handleChange=(e)=>{
    setFormData({
      ...formData,
      [e.target.id]:e.target.value
    })
  }
  const handleSubmit=async(e)=>{
    e.preventDefault()
    setLoading(true)
    setError('')
    try{
        const res=await axios.post('http://localhost:4000/api/auth/signup',formData)
        alert('Success!')
        navigate('/login')
    }catch(error){
        if(error.response){
          setError(error.response.data.message)
        }
        else{
          setError('Network connection error')
        }
    }finally{
      setLoading(false)
    }
  }
  return (
    <div className='min-h-screen flex items-center justify-center bg-slate-50 p-4
'>
      <div className=' bg-white w-full max-w-[560px] border border-gray-200 rounded-xl p-6 md:p-8 shadow-sm flex flex-col
'>
        <h1 className='text-2xl font-semibold text-gray-900 text-left'>
          Create your account

        </h1>
        <p className='text-gray-500 text-sm mt-1 text-left mb-6'>
                Where comfort meets your next destination.
        </p>

        {error && (
          <div className='mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm font-medium border border-red-100 text-left animate-fadeIn'>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className='flex flex-col gap-5'>
          <div>
            <label className='text-xs font-semibold text-gray-700 mb-1.5 block'>
                  Full name
            </label>
            <input type='text' id='name' value={formData.name} onChange={handleChange} className=' w-full border border-gray-300 rounded-lg p-3.5 text-gray-900 placeholder-gray-400 text-base outline-none focus:border-black focus:ring-1 focus:ring-black transition-all' placeholder='Enter your full name'>
            
            </input>
          </div>
          <div>
            <label className='text-xs font-semibold text-gray-700 mb-1.5 block'>
                  Email address
            </label>
            <input type="email"  id='email' value={formData.email} onChange={handleChange} className='w-full border border-gray-300 rounded-lg p-3.5 text-gray-900 placeholder-gray-400 text-base outline-none focus:border-black focus:ring-1 focus:ring-black transition-all' placeholder='Enter your email'>
            </input>
          </div>
          <div>
            <label className='text-xs font-semibold text-gray-700 mb-1.5 block'>
                     Password
            </label>
            <input type="password" id='password' value={formData.password} onChange={handleChange} className='w-full border border-gray-300 rounded-lg p-3.5 text-gray-900 placeholder-gray-400 text-base outline-none focus:border-black focus:ring-1 focus:ring-black transition-all' placeholder='Create a password'>
            
            </input>
          </div>
           
          <button type='submit'  disabled={loading} className='w-full bg-[#FF385C] text-white py-3.5 rounded-lg text-base font-semibold hover:bg-[#E61E4D] transition-colors mt-2 duration-200'>
            {loading ? "Creating account..." :"Sign up"}
          </button>
          </form>
          <div className='mt-6 text-center text-sm text-gray-600'>
          Already have an account? 
          <a href="/login" className='text-[#FF385C] font-semibold hover:underline ml-1'>
            Log in
          </a>
        </div>
      </div>
    </div>
  )
}

export default Signup