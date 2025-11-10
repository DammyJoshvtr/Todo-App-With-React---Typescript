import React from 'react'
import Hero from './components/Hero'
import Signup from './components/Signup'

const App = () => {
  return (
    <section className='w-full'>
      <Hero />
      <div className='flex justify-center h-screen bg-gray-100'>
        <Signup />
      </div>
    </section>
  )
}

export default App