import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaRightFromBracket, FaHouse } from "react-icons/fa6";
import { useAuth } from "../context/AuthContext";
import logo from "../assets/logo.jpeg";

const AdminNavBar = () => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="w-full bg-gradient-to-r from-[#001a33] to-black text-white flex flex-col gap-3 p-4 border-b border-blue-600">
      {/* Top Navigation */}
      <div className="flex justify-between items-center max-w-7xl mx-auto w-full">
        {/* Logo & Title */}
        <div className="flex items-center gap-4">
          <img src={logo} alt="RC Battleground" className="h-10" />
          <div>
            <h1 className="text-2xl font-bold">Admin Dashboard</h1>
            <p className="text-xs text-blue-400">RC Battleground</p>
          </div>
        </div>

        {/* Right Navigation */}
        <div className="flex items-center gap-6">
          {/* User Info */}
          <div className="text-right">
            <p className="text-sm font-semibold">{user?.username || "Admin"}</p>
            <p className="text-xs text-slate-400">Administrator</p>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="flex items-center gap-2 text-sm hover:text-blue-400 font-semibold px-4 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 transition"
            >
              <FaHouse /> Home
            </Link>
            <Link
              to="/admin/users"
              className="text-sm hover:text-blue-400 font-semibold px-4 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 transition"
            >
              Users
            </Link>
            <Link
              to="/admin/events"
              className="text-sm hover:text-blue-400 font-semibold px-4 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 transition"
            >
              Events
            </Link>
            <Link
              to="/admin/bookings"
              className="text-sm hover:text-blue-400 font-semibold px-4 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 transition"
            >
              Bookings
            </Link>
            <Link
              to="/admin/categories"
              className="text-sm hover:text-blue-400 font-semibold px-4 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 transition"
            >
              Categories
            </Link>
            <Link
              to="/admin/slots"
              className="text-sm hover:text-blue-400 font-semibold px-4 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 transition"
            >
              Slots
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-sm hover:text-blue-400 font-semibold px-4 py-2 rounded-lg bg-red-700 hover:bg-red-600 transition"
            >
              <FaRightFromBracket /> Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminNavBar;
