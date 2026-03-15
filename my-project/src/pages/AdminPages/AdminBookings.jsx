import React, { useEffect, useState } from "react";
import { apiRequest } from "../../utils/apiRequest";
import AdminNavBar from "../../Components/AdminNavBar";

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("add");
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [form, setForm] = useState({
    user: "",
    slot: "",
    booking_date: "",
    booking_time: "",
    status: "pending",
  });

  useEffect(() => {
    setLoading(true);
    Promise.all([
      apiRequest.get("/api/bookings/"),
      apiRequest.get("/api/auth/admin/users/"),
      apiRequest.get("/api/slots/"),
    ])
      .then(([bookingsRes, usersRes, slotsRes]) => {
        setBookings(bookingsRes.data);
        setUsers(usersRes.data);
        setSlots(slotsRes.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || "Failed to fetch data");
        setLoading(false);
      });
  }, []);

  const handleFormChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const openAddModal = () => {
    setModalType("add");
    setForm({
      user: "",
      slot: "",
      booking_date: "",
      booking_time: "",
      status: "pending",
    });
    setShowModal(true);
  };

  const openEditModal = (booking) => {
    setModalType("edit");
    setSelectedBooking(booking);
    setForm({
      user: booking.user_id || "", // You may need to adjust this if your API returns user as an object
      slot: booking.slot || "",
      booking_date: booking.booking_date,
      booking_time: booking.booking_time,
      status: booking.status || "pending",
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedBooking(null);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const payload = {
        user: form.user,
        slot: form.slot,
        booking_date: form.booking_date,
        booking_time: form.booking_time,
        status: form.status,
      };
      if (modalType === "add") {
        await apiRequest.post("/api/bookings/", payload);
      } else if (modalType === "edit" && selectedBooking) {
        await apiRequest.put(`/api/bookings/${selectedBooking.id}/`, payload);
      }
      // Refresh bookings
      const res = await apiRequest.get("/api/bookings/");
      setBookings(res.data);
      closeModal();
    } catch (err) {
      setError(
        err.response?.data?.detail || err.message || "Failed to save booking",
      );
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this booking?"))
      return;
    try {
      await apiRequest.delete(`/api/bookings/${id}/`);
      setBookings(bookings.filter((b) => b.id !== id));
    } catch (err) {
      setError(err.message || "Failed to delete booking");
    }
  };

  if (loading) return <div className="text-white p-8">Loading bookings...</div>;
  if (error) return <div className="text-red-500 p-8">{error}</div>;

  return (
    <>
      <AdminNavBar />
      <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white p-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-4xl font-bold">Bookings Management</h1>
            <button
              onClick={openAddModal}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition"
            >
              + Add Booking
            </button>
          </div>
          <div className="bg-slate-800 rounded-lg shadow-lg p-6 border border-slate-700">
            <table className="min-w-full text-white">
              <thead>
                <tr className="bg-slate-700">
                  <th className="px-4 py-2">ID</th>
                  <th className="px-4 py-2">User</th>
                  <th className="px-4 py-2">Slot</th>
                  <th className="px-4 py-2">Date</th>
                  <th className="px-4 py-2">Time</th>
                  <th className="px-4 py-2">Status</th>
                  <th className="px-4 py-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking) => (
                  <tr
                    key={booking.id}
                    className="border-t border-slate-700 hover:bg-slate-700/40"
                  >
                    <td className="px-4 py-2">{booking.id}</td>
                    <td className="px-4 py-2">
                      {users.find((u) => u.id === booking.user)?.username ||
                        booking.user}
                    </td>
                    <td className="px-4 py-2">
                      {slots.find((s) => s.id === booking.slot)?.slotTitle ||
                        booking.slot}
                    </td>
                    <td className="px-4 py-2">{booking.booking_date}</td>
                    <td className="px-4 py-2">{booking.booking_time}</td>
                    <td className="px-4 py-2">
                      <span
                        className={
                          booking.status === "approved"
                            ? "text-green-400 font-semibold"
                            : booking.status === "rejected"
                              ? "text-red-400 font-semibold"
                              : "text-yellow-400 font-semibold"
                        }
                      >
                        {booking.status || "pending"}
                      </span>
                    </td>
                    <td className="px-4 py-2 flex gap-2">
                      <button
                        onClick={() => openEditModal(booking)}
                        className="bg-yellow-500 hover:bg-yellow-600 text-black px-3 py-1 rounded"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(booking.id)}
                        className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal for Add/Edit */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
            <div className="bg-slate-900 p-8 rounded-lg shadow-lg w-full max-w-md border border-slate-700">
              <h2 className="text-2xl font-bold mb-4">
                {modalType === "add" ? "Add New Booking" : "Edit Booking"}
              </h2>
              <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
                <select
                  name="user"
                  value={form.user}
                  onChange={handleFormChange}
                  className="p-2 rounded bg-slate-800 border border-slate-600 text-white"
                  required
                >
                  <option value="">Select User</option>
                  {users.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.username}
                    </option>
                  ))}
                </select>
                <select
                  name="slot"
                  value={form.slot}
                  onChange={handleFormChange}
                  className="p-2 rounded bg-slate-800 border border-slate-600 text-white"
                  required
                >
                  <option value="">Select Slot</option>
                  {slots.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.slotTitle}
                    </option>
                  ))}
                </select>
                <input
                  type="date"
                  name="booking_date"
                  value={form.booking_date}
                  onChange={handleFormChange}
                  className="p-2 rounded bg-slate-800 border border-slate-600 text-white"
                  required
                />
                <input
                  type="text"
                  name="booking_time"
                  value={form.booking_time}
                  onChange={handleFormChange}
                  placeholder="Booking Time (e.g. 8:00 AM)"
                  className="p-2 rounded bg-slate-800 border border-slate-600 text-white"
                  required
                />
                <select
                  name="status"
                  value={form.status}
                  onChange={handleFormChange}
                  className="p-2 rounded bg-slate-800 border border-slate-600 text-white"
                  required
                >
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>
                <div className="flex gap-4 mt-4">
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-semibold"
                  >
                    {modalType === "add" ? "Add Booking" : "Update Booking"}
                  </button>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="bg-slate-600 hover:bg-slate-700 text-white px-4 py-2 rounded"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default AdminBookings;
