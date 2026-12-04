import React from 'react'
import NavBar from '../components/NavBar'
import { Outlet } from 'react-router'
import Footer from '../components/Footer'

function MainLayout() {
  return (
    <div className='bg-black min-h-screen  text-white'>

      
      <NavBar/>
      
      <div className='p-2 pt-20 '>
        <Outlet/>
      </div>

      <Footer/>
    </div>
  )
}

export default MainLayout