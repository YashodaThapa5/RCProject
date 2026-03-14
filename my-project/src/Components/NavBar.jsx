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
  FaM,
  FaRightFromBracket,
} from "react-icons/fa6";
import { useAuth } from "../context/AuthContext";
import logo from "../assets/logo.svg";

const NavBar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileEventsOpen, setMobileEventsOpen] = useState(false);
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);

  const [showInput, setShowInput] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearchResults, setShowSearchResults] = useState(false);
  const searchInputRef = useRef(null);

  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  // Fetch slots based on search query
  const { data: searchResults = [] } = useQuery({
    queryKey: ["searchSlots", searchQuery],
    queryFn: async () => {
      if (!searchQuery.trim()) return [];
      const response = await axios.get("http://127.0.0.1:8000/api/slots/");
      const slots = Array.isArray(response.data)
        ? response.data
        : response.data.results || response.data.data || [];

      // Filter slots based on search query (by title or description)
      return slots.filter(
        (slot) =>
          (slot.slotTitle &&
            slot.slotTitle.toLowerCase().includes(searchQuery.toLowerCase())) ||
          (slot.description &&
            slot.description.toLowerCase().includes(searchQuery.toLowerCase())),
      );
    },
    enabled: searchQuery.trim().length > 0,
  });

  // Close search results when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        searchInputRef.current &&
        !searchInputRef.current.contains(event.target)
      ) {
        setShowSearchResults(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchClick = () => {
    setShowInput(true);
    setShowSearchResults(true);
  };

  const handleSlotSelect = (slot) => {
    setSearchQuery("");
    setShowInput(false);
    setShowSearchResults(false);
    // Navigate to slots page or you can add slot ID to URL params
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

        {/* Login / Logout */}
        {isAuthenticated ? (
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-sm hover:text-blue-400 font-semibold px-4 py-1 rounded-md hover:text-gray-300 transition"
          >
            <FaRightFromBracket />
            Logout
          </button>
        ) : (
          <Link
            to="/login"
            className="flex items-center gap-2 text-sm hover:text-blue-400"
          >
            <div className="flex items-center gap-2">
              <FaUser />
              <button className="font-semibold px-4 py-1 rounded-md hover:text-gray-300 transition">
                Log In / Sign Up
              </button>
            </div>
          </Link>
        )}
      </div>
      {/* ---------- BOTTOM ROW ---------- */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="RC Battleground" className="h-12" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-8 text-sm font-medium flex-wrap justify-center relative">
          <Link to="/" className="hover:text-blue-400">
            HOME
          </Link>

          {/* Events Dropdown */}
          <Link to="/events" className="hover:text-blue-400">
            EVENTS
          </Link>

          <Link to="/rc-experience" className="hover:text-blue-400">
            RC EXPERIENCE
          </Link>

          {/* <a href="#" className="hover:text-blue-400">STORE</a> */}

          {/* More Dropdown */}
          <div className="relative group">
            <button className="flex items-center gap-1 hover:text-blue-400 focus:outline-none">
              MORE <FaChevronDown className="mt-1" />
            </button>
            <div className="absolute top-full left-0 mt-2 w-48 bg-black text-white rounded shadow-lg opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all duration-200 z-10">
              <a href="#" className="block px-4 py-2 hover:bg-gray-800">
                About
              </a>
              <a href="#" className="block px-4 py-2 hover:bg-gray-800">
                Contact
              </a>
              <a href="#" className="block px-4 py-2 hover:bg-gray-800">
                Blog
              </a>
            </div>
          </div>
        </nav>

        {/* Search + Tickets */}
        <div className="flex items-center gap-4">
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "20px",
              color: "white",
              position: "relative",
            }}
            ref={searchInputRef}
          >
            {!showInput ? (
              <button
                onClick={handleSearchClick}
                style={{
                  background: "none",
                  border: "none",
                  color: "white",
                  fontSize: "16px",
                  letterSpacing: "2px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
              >
                <FaMagnifyingGlass /> SEARCH
              </button>
            ) : (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  position: "relative",
                  width: "100%",
                }}
              >
                <FaMagnifyingGlass
                  style={{ cursor: "pointer", fontSize: "18px" }}
                />
                <input
                  type="text"
                  placeholder="Search slots..."
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setShowSearchResults(true);
                  }}
                  onFocus={() => setShowSearchResults(true)}
                  style={{
                    background: "transparent",
                    border: "none",
                    borderBottom: "2px solid white",
                    color: "white",
                    outline: "none",
                    fontSize: "16px",
                    width: "250px",
                    padding: "5px",
                  }}
                />

                {/* Search Results Dropdown */}
                {showSearchResults && searchQuery.trim() && (
                  <div
                    style={{
                      position: "absolute",
                      top: "100%",
                      left: 0,
                      right: 0,
                      backgroundColor: "#1a1a1a",
                      border: "1px solid #444",
                      borderRadius: "8px",
                      marginTop: "10px",
                      maxHeight: "300px",
                      overflowY: "auto",
                      zIndex: 50,
                      boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
                    }}
                  >
                    {searchResults.length > 0 ? (
                      searchResults.map((slot) => (
                        <div
                          key={slot.id}
                          onClick={() => handleSlotSelect(slot)}
                          style={{
                            padding: "12px 16px",
                            borderBottom: "1px solid #333",
                            cursor: "pointer",
                            transition: "background-color 0.2s",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = "#333";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor =
                              "transparent";
                          }}
                        >
                          <div
                            style={{ fontWeight: "600", marginBottom: "4px" }}
                          >
                            {slot.slotTitle}
                          </div>
                          <div style={{ fontSize: "12px", color: "#aaa" }}>
                            {slot.description}
                          </div>
                          {slot.price && (
                            <div
                              style={{
                                fontSize: "12px",
                                color: "#4ade80",
                                marginTop: "4px",
                              }}
                            >
                              ₹{parseFloat(slot.price).toLocaleString()}
                            </div>
                          )}
                        </div>
                      ))
                    ) : (
                      <div
                        style={{
                          padding: "12px 16px",
                          color: "#888",
                          textAlign: "center",
                        }}
                      >
                        No slots found
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          <Link to={"/TicketPage"}>
            <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg font-semibold transition">
              <FaTicket /> GET TICKETS
            </button>
          </Link>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden ml-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <FaXmark /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* ---------- Mobile Menu ---------- */}
      {mobileMenuOpen && (
        <nav className="md:hidden flex flex-col gap-2 mt-4 text-sm font-medium">
          <a href="#" className="block px-4 py-2 hover:bg-gray-800 rounded">
            HOME
          </a>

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
                <a
                  href="#"
                  className="block px-4 py-2 hover:bg-gray-700 rounded"
                >
                  RC Drift Battle
                </a>
                <a
                  href="#"
                  className="block px-4 py-2 hover:bg-gray-700 rounded"
                >
                  RC Off-road Rally
                </a>
                <a
                  href="#"
                  className="block px-4 py-2 hover:bg-gray-700 rounded"
                >
                  RC Speed Run Championship
                </a>
              </div>
            )}
          </div>

          <a href="#" className="block px-4 py-2 hover:bg-gray-800 rounded">
            RC EXPERIENCE
          </a>
          <a href="#" className="block px-4 py-2 hover:bg-gray-800 rounded">
            STORE
          </a>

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
                <a
                  href="#"
                  className="block px-4 py-2 hover:bg-gray-700 rounded"
                >
                  About
                </a>
                <a
                  href="#"
                  className="block px-4 py-2 hover:bg-gray-700 rounded"
                >
                  Contact
                </a>
                <a
                  href="#"
                  className="block px-4 py-2 hover:bg-gray-700 rounded"
                >
                  Blog
                </a>
              </div>
            )}
          </div>
        </nav>
      )}
    </header>
  );
};

export default NavBar;
