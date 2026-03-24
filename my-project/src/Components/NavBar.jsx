import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import {
  FaLocationDot,
  FaUser,
  FaMagnifyingGlass,
  FaTicket,
  FaBars,
  FaChevronDown,
  FaXmark,
  FaRightFromBracket,
} from "react-icons/fa6";

import { useAuth } from "../context/AuthContext";
import logo from "../assets/logo.jpeg";

const NavBar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileEventsOpen, setMobileEventsOpen] = useState(false);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);

  const [showInput, setShowInput] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearchResults, setShowSearchResults] = useState(false);

  const [profileOpen, setProfileOpen] = useState(false);

  const searchInputRef = useRef(null);
  const profileRef = useRef(null);

  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  // ---------- SEARCH QUERY ----------
  const { data: searchResults = [] } = useQuery({
    queryKey: ["searchSlots", searchQuery],
    queryFn: async () => {
      if (!searchQuery.trim()) return [];

      const response = await axios.get("http://127.0.0.1:8000/api/slots/");

      const slots = Array.isArray(response.data)
        ? response.data
        : response.data.results || [];

      return slots.filter(
        (slot) =>
          slot.slotTitle
            ?.toLowerCase()
            .includes(searchQuery.toLowerCase()) ||
          slot.description
            ?.toLowerCase()
            .includes(searchQuery.toLowerCase())
      );
    },
    enabled: searchQuery.trim().length > 0,
  });

  // ---------- CLOSE SEARCH ----------
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        searchInputRef.current &&
        !searchInputRef.current.contains(event.target)
      ) {
        setShowSearchResults(false);
      }

      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchClick = () => {
    setShowInput(true);
    setShowSearchResults(true);
  };

  const handleSlotSelect = (slot) => {
    setSearchQuery("");
    setShowInput(false);
    setShowSearchResults(false);

    navigate("/slots", { state: { selectedSlot: slot } });
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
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

        {/* LOGIN OR PROFILE */}
        {isAuthenticated ? (
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-2 text-sm hover:text-blue-400"
            >
              <FaUser />
              <FaChevronDown />
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-black border border-gray-700 rounded-lg shadow-lg z-50">

                <Link
                  to="/profile"
                  className="block px-4 py-2 hover:bg-gray-800"
                  onClick={() => setProfileOpen(false)}
                >
                  My Profile
                </Link>

                <Link
                  to="/my-bookings"
                  className="block px-4 py-2 hover:bg-gray-800"
                  onClick={() => setProfileOpen(false)}
                >
                  My Bookings
                </Link>

                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 hover:bg-gray-800 flex items-center gap-2"
                >
                  <FaRightFromBracket />
                  Logout
                </button>

              </div>
            )}
          </div>
        ) : (
          <Link
            to="/login"
            className="flex items-center gap-2 text-sm hover:text-blue-400"
          >
            <FaUser />
            <span className="font-semibold">Log In / Sign Up</span>
          </Link>
        )}
      </div>

      {/* ---------- BOTTOM ROW ---------- */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">

        {/* LOGO */}
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="RC Battleground" className="w-20 h-20 rounded-full object-cover" />
        </Link>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex gap-8 text-sm font-medium">

          <Link to="/" className="hover:text-blue-400">
            HOME
          </Link>

          <Link to="/events" className="hover:text-blue-400">
            EVENTS
          </Link>

          <Link to="/rc-experience" className="hover:text-blue-400">
            RC EXPERIENCE
          </Link>

          {/* MORE */}
          <div className="relative group">
            <button className="flex justify-center items-center gap-1 hover:text-blue-400">
              MORE <FaChevronDown className="" />
            </button>

            <div className="absolute top-full left-0 mt-2 w-48 bg-black text-white rounded shadow-lg opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all">

              <Link to="#" className="block px-4 py-2 hover:bg-gray-800">
                About
              </Link>

              <Link to="/contact" className="block px-4 py-2 hover:bg-gray-800">
                Contact
              </Link>

              <Link to="#" className="block px-4 py-2 hover:bg-gray-800">
                Blog
              </Link>

            </div>
          </div>

        </nav>

        {/* SEARCH + TICKETS */}
        <div className="flex items-center gap-4">

          {/* SEARCH */}
          <div ref={searchInputRef} className="relative">

            {!showInput ? (
              <button
                onClick={handleSearchClick}
                className="flex items-center gap-2"
              >
                <FaMagnifyingGlass /> SEARCH
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <FaMagnifyingGlass />

                <input
                  type="text"
                  placeholder="Search slots..."
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowSearchResults(true);
                  }}
                  className="bg-transparent border-b border-white outline-none"
                />

                {/* SEARCH RESULTS */}
                {showSearchResults && searchQuery && (
                  <div className="absolute top-full left-0 w-72 bg-black border border-gray-700 rounded mt-2 max-h-60 overflow-y-auto z-50">

                    {searchResults.length > 0 ? (
                      searchResults.map((slot) => (
                        <div
                          key={slot.id}
                          onClick={() => handleSlotSelect(slot)}
                          className="p-3 hover:bg-gray-800 cursor-pointer"
                        >
                          <div className="font-semibold">
                            {slot.slotTitle}
                          </div>

                          <div className="text-xs text-gray-400">
                            {slot.description}
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="p-3 text-gray-400">
                        No slots found
                      </div>
                    )}

                  </div>
                )}
              </div>
            )}

          </div>

          {/* GET TICKETS */}
          <Link to="/TicketPage">
            <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg font-semibold">
              <FaTicket /> GET TICKETS
            </button>
          </Link>

          {/* MOBILE MENU */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <FaXmark /> : <FaBars />}
          </button>

        </div>

      </div>

      {/* ---------- MOBILE MENU ---------- */}
      {mobileMenuOpen && (
        <nav className="md:hidden flex flex-col gap-2 mt-4 text-sm font-medium">

          <Link
            to="/"
            className="block px-4 py-2 hover:bg-gray-800 rounded"
          >
            HOME
          </Link>

          <Link
            to="/events"
            className="block px-4 py-2 hover:bg-gray-800 rounded"
          >
            EVENTS
          </Link>

          <Link
            to="/rc-experience"
            className="block px-4 py-2 hover:bg-gray-800 rounded"
          >
            RC EXPERIENCE
          </Link>

          <Link
            to="/about"
            className="block px-4 py-2 hover:bg-gray-800 rounded"
          >
            ABOUT
          </Link>

          <Link
            to="/contact"
            className="block px-4 py-2 hover:bg-gray-800 rounded"
          >
            CONTACT
          </Link>

        </nav>
      )}

    </header>
  );
};

export default NavBar;