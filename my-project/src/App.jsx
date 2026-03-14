import React from 'react'

import NavBar from './Components/NavBar'
import Footer from './Components/FooterPage'
import HomePage from './pages/HomePage'
import { Route, Routes } from 'react-router-dom'
import RcExperience from './pages/RcExperience'
import Events from './pages/Events'
import Login from './pages/LoginPage'
import NotFoundPage from './pages/NotFoundPage'
import ProtectedRoute from './utils/ProtectedRoutes'
import TicketPage from './pages/TicketPage'
import MainLayout from './utils/MainLayout'
import RegisterPage from './pages/Register'
import { Toaster } from 'react-hot-toast'


const App = () => {
  return (
    <div>
      <Toaster />
      <Routes >
        <Route element={<MainLayout />}>
          <Route path='/' element={<HomePage />} />
          <Route path='/RcExperience' element={<RcExperience />} />
          <Route path='/Events' element={<Events />} />
        </Route>
        <Route path='/login' element={<RegisterPage />} />

         <Route element={<ProtectedRoute />}>
            <Route path='/TicketPage' element={<TicketPage />} />
        </Route>
      
        {/* error pages */}
        <Route path='*' element={<NotFoundPage />} />
      </Routes>
      
    </div>
  )
}

export default App