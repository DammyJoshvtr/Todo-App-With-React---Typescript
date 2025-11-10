import React from 'react'
import { 
  createRoutesFromElements, 
  createBrowserRouter, 
  Route, 
  RouterProvider } from 'react-router-dom'
import Signup from './components/Signup'
import MainLayout from './layouts/MainLayout'
import Dashboard from './pages/dashboard'

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<MainLayout />} >
      <Route index element={<Signup />} />
      <Route path='/dashboard' element={<Dashboard />} />
    </Route>
  )
)

const App = () => {
  return (
    <RouterProvider router={router} />
  )
}

export default App