import React from 'react'
import Nav from '../Component/Nav'
import Hero from '../Component/Hero'
import BecomeHost from '../Component/BecomeHost'
import StaysYouMightLove from '../Component/StaysYouMightLove'
import AlreadyHost from '../Component/AlreadyHost'
import ExploreByStayType from '../Component/ExploreByStayType'
import AssistantChat from '../Component/AssistantChat'

function HomePage() {
  return (
    <div  className='text-[30px]'>
      <Nav/>
      <Hero/>
      <ExploreByStayType/>
      <StaysYouMightLove/>
      <AlreadyHost/>
      <BecomeHost/>
      <AssistantChat/>
    </div>
  )
}

export default HomePage