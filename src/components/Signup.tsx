import React, { useState } from 'react'

const Signup = () => {
  const [name, setName] = useState<string>('')
  const [email, setEmail] = useState<string>('')
  const [password, setPassword] = useState<string>('')

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target

    if (name === 'name') setName(value)
    if (name === 'email') setEmail(value)
    if (name === 'password') setPassword(value)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log({ name, email, password })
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
        <div className="flex flex-col">
          <label htmlFor="password" className="text-lg font-medium text-gray-700 mb-1">
            Password
          </label>
          <input
            id="password"
            type="password"
            name="password"
            placeholder="At least 6 characters"
            className="h-12 px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 transition"
            onChange={handleChange}
            value={password}
          />
        </div>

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
