import React from 'react'
import Hero from '../components/Hero'
import { Outlet } from 'react-router-dom'

const MainLayout = () => {
  return (
    <section className='w-full'>
      <Hero />
      <div className='h-screen bg-gray-100'>
        <Outlet />
      </div>
    </section>
  )
}

export default MainLayout