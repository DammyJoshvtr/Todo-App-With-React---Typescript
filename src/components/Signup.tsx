import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'

const Signup = () => {
  const [name, setName] = useState<string>('')
  const [email, setEmail] = useState<string>('')
  const [password, setPassword] = useState<string>('')
  const [errorMessage, setErrorMessage] = useState<string>('')
  const [showPassword, setShowPassword] = useState<boolean>(false)

  const navigate = useNavigate()

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target
    if (name === 'name') setName(value)
    if (name === 'email') setEmail(value)
    if (name === 'password') setPassword(value)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (
      name === 'Joshua Damilola' &&
      email === 'damilolajoshua2021@gmail.com' &&
      password === 'dammy123'
    ) {
      navigate('/dashboard')
      alert('Signin Successful!')
      console.log({ name, email, password })
      setErrorMessage('') // clear error if login is successful
    } else {
      setErrorMessage('Invalid credentials, please try again.')
    }
  }

  const handleTogglePassword = () => {
    setShowPassword( prev => !prev )
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <h2 className="text-4xl md:text-5xl font-bold mb-8 text-gray-800">Sign Up</h2>

      <form
        onSubmit={handleSubmit}
        className="w-xl bg-white p-6 rounded-2xl shadow-xl space-y-5"
      >
        {/* Name */}
        <div className="flex flex-col">
          <label htmlFor="name" className="text-lg font-medium text-gray-700 mb-1">
            Full Name
          </label>
          <input
            id="name"
            type="text"
            name="name"
            placeholder="Surname First"
            className="h-12 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 transition"
            onChange={handleChange}
            value={name}
          />
        </div>

        {/* Email */}
        <div className="flex flex-col">
          <label htmlFor="email" className="text-lg font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            id="email"
            type="email"
            name="email"
            placeholder="something@email.com"
            className="h-12 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 transition"
            onChange={handleChange}
            value={email}
          />
        </div>

        {/* Password */}
        <div className="flex flex-col relative">
          <label htmlFor="password" className="text-lg font-medium text-gray-700 mb-1">
            Password
          </label>
          <input
            id="password"
            type={showPassword ? 'text' : 'password'}
            name="password"
            placeholder="At least 6 characters"
            className="h-12 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 transition"
            onChange={handleChange}
            value={password}
          />

          {
            showPassword ? (
              <Eye size={20} color='gray' className='absolute translate-x-[30rem] translate-y-12 cursor-pointer'
              onClick={ handleTogglePassword } />
            ) : (
              <EyeOff size={20} color='gray' className='absolute translate-x-[30rem] translate-y-12 cursor-pointer'
              onClick={ handleTogglePassword } />
            )
          }
        </div>

        {/* Error message */}
        {errorMessage && (
          <div className="w-full bg-red-100 text-red-600 py-2 px-4 rounded-lg text-center">
            {errorMessage}
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          className="w-full h-12 bg-green-500 hover:bg-green-600 text-white text-lg font-semibold rounded-lg transition-all"
        >
          Submit
        </button>

        <p className="text-center text-gray-600 text-sm mt-3">
          Already have an account?{' '}
          <a href="/login" className="text-green-600 font-medium hover:underline">
            Log in
          </a>
        </p>
      </form>
    </div>
  )
}

export default Signup
