import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import Signup from './pages/Signup'
import HomePage from './pages/HomePage'
import BecomeHostPage from './pages/BecomeHostPage'
import PropertyDetails from "./pages/PropertyDetails";
import MyBookings from "./pages/MyBookings";
import HostRegistration from './pages/HostRegistration'
import HostDashboard from "./pages/HostDashboard"
import PropertiesPage from './pages/PropertiesPage'
import TripPlanner from './pages/TripPlanner'
function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/become-a-host' element={<BecomeHostPage />} />
        <Route path="/host-registration" element={<HostRegistration />} />
        <Route path="/property-details/:id" element={<PropertyDetails />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/host-dashboard" element={<HostDashboard />} />
        <Route path="/stays/:type" element={<PropertiesPage />} />
        <Route path="/trip-planner" element={<TripPlanner />} />
      </Routes>

    </>
  )
}

export default App