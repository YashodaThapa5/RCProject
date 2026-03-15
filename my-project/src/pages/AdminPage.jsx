import React from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import AdminNavBar from "../Components/AdminNavBar";

const AdminPage = () => {
  const { user, role } = useAuth();
  const navigate = useNavigate();

  // This should be protected by the admin route, but adding extra check
  if (role !== "admin" && role !== "Admin") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-red-600 mb-4">
            Access Denied
          </h1>
          <p className="text-slate-600 mb-6">
            You do not have permission to access this page.
          </p>
          <button
            onClick={() => navigate("/")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <AdminNavBar />
      <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-5xl font-bold mb-2">Admin Dashboard</h1>
            <p className="text-slate-400">
              Welcome back, {user?.username || "Admin"}!
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid md:grid-cols-4 gap-6 mb-12">
            <div className="bg-slate-700 rounded-lg p-6 border border-slate-600">
              <p className="text-slate-400 text-sm mb-2">Total Users</p>
              <p className="text-3xl font-bold">1,234</p>
            </div>
            <div className="bg-slate-700 rounded-lg p-6 border border-slate-600">
              <p className="text-slate-400 text-sm mb-2">Active Events</p>
              <p className="text-3xl font-bold">12</p>
            </div>
            <div className="bg-slate-700 rounded-lg p-6 border border-slate-600">
              <p className="text-slate-400 text-sm mb-2">Total Revenue</p>
              <p className="text-3xl font-bold">₹45,678</p>
            </div>
            <div className="bg-slate-700 rounded-lg p-6 border border-slate-600">
              <p className="text-slate-400 text-sm mb-2">Registrations</p>
              <p className="text-3xl font-bold">234</p>
            </div>
          </div>

          {/* Admin Sections */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* User Management */}
            <div className="bg-slate-700 rounded-lg p-8 border border-slate-600">
              <h2 className="text-2xl font-bold mb-4">👥 User Management</h2>
              <p className="text-slate-300 mb-6">
                Manage user accounts, permissions, and roles.
              </p>
              <button
                className="w-full bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold transition"
                onClick={() => navigate("/admin/users")}
              >
                Manage Users
              </button>
            </div>

            {/* Events Management */}
            <div className="bg-slate-700 rounded-lg p-8 border border-slate-600">
              <h2 className="text-2xl font-bold mb-4">🎉 Events Management</h2>
              <p className="text-slate-300 mb-6">
                Create, edit, and manage RC events.
              </p>
              <button
                className="w-full bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold transition"
                onClick={() => navigate("/admin/events")}
              >
                Manage Events
              </button>
            </div>

            {/* Ticket Management */}
            <div className="bg-slate-700 rounded-lg p-8 border border-slate-600">
              <h2 className="text-2xl font-bold mb-4">🎫 Ticket Management</h2>
              <p className="text-slate-300 mb-6">
                View and manage ticket sales and bookings.
              </p>
              <button
                className="w-full bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold transition"
                onClick={() => navigate("/admin/bookings")}
              >
                Manage Tickets
              </button>
            </div>

            {/* Reports */}
            <div className="bg-slate-700 rounded-lg p-8 border border-slate-600">
              <h2 className="text-2xl font-bold mb-4">📊 Reports</h2>
              <p className="text-slate-300 mb-6">
                View analytics and performance reports.
              </p>
              <button className="w-full bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold transition">
                View Reports
              </button>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="mt-12 bg-slate-700 rounded-lg p-8 border border-slate-600">
            <h2 className="text-2xl font-bold mb-6">📋 Recent Activity</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-3 border-b border-slate-600">
                <p className="text-slate-200">New user registered</p>
                <span className="text-slate-400 text-sm">2 hours ago</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-slate-600">
                <p className="text-slate-200">Event created: RC Drift Battle</p>
                <span className="text-slate-400 text-sm">5 hours ago</span>
              </div>
              <div className="flex justify-between items-center py-3">
                <p className="text-slate-200">Ticket sales: ₹5,000</p>
                <span className="text-slate-400 text-sm">1 day ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminPage;
