import React from 'react'
import Nav from '../Component/Nav'
import Hero from '../Component/Hero'
import BecomeHost from '../Component/BecomeHost'
import StaysYouMightLove from '../Component/StaysYouMightLove'
import AlreadyHost from '../Component/AlreadyHost'
import ExploreByStayType from '../Component/ExploreByStayType'

function HomePage() {
  return (
    <div  className='text-[30px]'>
      <Nav/>
      <Hero/>
      <ExploreByStayType/>
      <StaysYouMightLove/>
      <AlreadyHost/>
      <BecomeHost/>
    </div>
  )
}

export default HomePage