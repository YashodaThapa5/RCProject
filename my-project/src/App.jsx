import React from 'react'

import NavBar from './Components/NavBar'
import Footer from './Components/FooterPage'
import HomePage from './pages/HomePage'
import { Route, Routes } from 'react-router-dom'
import RcExperience from './pages/RcExperience'
import Events from './pages/Events'

const App = () => {
  return (
    <div>
      <NavBar />
      <Routes >
        <Route path='/' element={<HomePage />} />
        <Route path='/events' element={<Events />} />
        <Route path='/rc-experience' element={<RcExperience />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App