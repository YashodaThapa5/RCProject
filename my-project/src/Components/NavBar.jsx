import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaLocationDot, FaUser, FaMagnifyingGlass, FaTicket, FaBars, FaChevronDown, FaXmark, FaM} from 'react-icons/fa6'
import logo from '../assets/logo.jpeg'
import { set } from 'react-hook-form'

const NavBar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mobileEventsOpen, setMobileEventsOpen] = useState(false)
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false)
   
  const [showInput, setShowInput] = useState(false)
  const [search, setSearch] = useState("")

  const handleSearchClick = () => {
    setShowInput(true);
  };

  return (
    <header className="w-full bg-gradient-to-r from-[#001a33] to-black text-white flex flex-col gap-3 p-4">
      
      {/* ---------- TOP ROW ---------- */}
      <div className="flex justify-between items-center">
        {/* Location */}
        <div className="flex items-center gap-2 text-sm">
          <FaLocationDot className="text-blue-400" />
          <span>KATHMANDU, NEPAL</span>
        </div>

        {/* Login */}
        <Link to='/login' className="flex items-center gap-2 text-sm hover:text-blue-400">
          <div className="flex items-center gap-2">
          <FaUser />
          <button className="font-semibold px-4 py-1 rounded-md hover:text-gray-300 transition">
            Log In / Sign Up
          </button>
        </div>
        </Link>
      </div>
      {/* ---------- BOTTOM ROW ---------- */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">

        {/* Logo */}
         <Link to="/" className="flex items-center gap-3">
           <img src = {logo} alt="RC Battleground" className="h-12"/>
           </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 text-sm font-medium flex-wrap justify-center relative">
          <Link to='/' className="hover:text-blue-400">HOME</Link>

          {/* Events Dropdown */}
          <Link to='/events' className="hover:text-blue-400">EVENTS</Link>

          <Link to='/rc-experience' className="hover:text-blue-400">RC EXPERIENCE</Link>

          {/* <a href="#" className="hover:text-blue-400">STORE</a> */}

          {/* More Dropdown */}
          <div className="relative group">
            <button className="flex items-center gap-1 hover:text-blue-400 focus:outline-none">
              MORE <FaChevronDown className="mt-1" />
            </button>
            <div className="absolute top-full left-0 mt-2 w-48 bg-black text-white rounded shadow-lg opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all duration-200 z-10">
              <a href="#" className="block px-4 py-2 hover:bg-gray-800">About</a>
              <a href="#" className="block px-4 py-2 hover:bg-gray-800">Contact</a>
              <a href="#" className="block px-4 py-2 hover:bg-gray-800">Blog</a>
            </div>
          </div>
        </nav>

        {/* Search + Tickets */}
        <div className="flex items-center gap-4">
          <div style={{display: "flex" , alignItems: "center", padding: "20px", color:"white"}}>
            {!showInput ? (
              <button onClick={handleSearchClick} 
              style={{
                background: "none",border:"none", color: "white", fontSize: "16px", letterSpacing:"2px",cursor:"pointer",display: "flex", alignItems:"center",gap: "8px"
              }}> 
              <FaMagnifyingGlass /> SEARCH
              </button>
            ) : (
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <FaMagnifyingGlass style={{ cursor: "pointer", fontSize: "18px" }} />
                <input onChange={e => setSearch(e.target.value)} type="text" placeholder="Search" autoFocus style={{ background: "transparent",border: "none",borderBottom: "2px solid white",color: "white",outline: "none",fontSize: "16px",width: "250px",padding: "5px"
            }}
          />
        </div>
            )}
          </div>

          <Link to={"/TicketPage"}>
          <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg font-semibold transition">
            <FaTicket /> GET TICKETS
          </button>
          </Link>

          {/* Mobile Hamburger */}
          <button className="md:hidden ml-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <FaXmark /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* ---------- Mobile Menu ---------- */}
      {mobileMenuOpen && (
        <nav className="md:hidden flex flex-col gap-2 mt-4 text-sm font-medium">
          <a href="#" className="block px-4 py-2 hover:bg-gray-800 rounded">HOME</a>

          {/* Mobile Events */}
          <div className="block">
            <button
              className="w-full flex justify-between items-center px-4 py-2 hover:bg-gray-800 rounded"
              onClick={() => setMobileEventsOpen(!mobileEventsOpen)}
            >
              EVENTS <FaChevronDown />
            </button>
            {mobileEventsOpen && (
              <div className="pl-4 flex flex-col gap-1 mt-1">
                <a href="#" className="block px-4 py-2 hover:bg-gray-700 rounded">RC Drift Battle</a>
                <a href="#" className="block px-4 py-2 hover:bg-gray-700 rounded">RC Off-road Rally</a>
                <a href="#" className="block px-4 py-2 hover:bg-gray-700 rounded">RC Speed Run Championship</a>
              </div>
            )}
          </div>

          <a href="#" className="block px-4 py-2 hover:bg-gray-800 rounded">RC EXPERIENCE</a>
          <a href="#" className="block px-4 py-2 hover:bg-gray-800 rounded">STORE</a>

          {/* Mobile More */}
          <div className="block">
            <button
              className="w-full flex justify-between items-center px-4 py-2 hover:bg-gray-800 rounded"
              onClick={() => setMobileMoreOpen(!mobileMoreOpen)}
            >
              MORE <FaChevronDown />
            </button>
            {mobileMoreOpen && (
              <div className="pl-4 flex flex-col gap-1 mt-1">
                <a href="#" className="block px-4 py-2 hover:bg-gray-700 rounded">About</a>
                <a href="#" className="block px-4 py-2 hover:bg-gray-700 rounded">Contact</a>
                <a href="#" className="block px-4 py-2 hover:bg-gray-700 rounded">Blog</a>
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  )
}

export default NavBar
