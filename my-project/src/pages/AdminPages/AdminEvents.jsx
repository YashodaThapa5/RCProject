import React, { useEffect, useState } from "react";
import { apiRequest } from "../../utils/apiRequest";
import AdminNavBar from "../../Components/AdminNavBar";

const AdminEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("add");
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [form, setForm] = useState({
    name: "",
    category: "",
    event_date: "",
    event_start_time: "",
    price: "",
    description: "",
    event_seats: 0,
    image: null,
  });
  const [categories, setCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);

  useEffect(() => {
    setCategoriesLoading(true);
    apiRequest
      .get("/api/categories/")
      .then((res) => {
        setCategories(res.data);
        setCategoriesLoading(false);
      })
      .catch(() => setCategoriesLoading(false));
  }, []);

  useEffect(() => {
    setLoading(true);
    apiRequest
      .get("/api/events/")
      .then((res) => {
        setEvents(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || "Failed to fetch events");
        setLoading(false);
      });
  }, []);

  const openAddModal = () => {
    setModalType("add");
    setForm({
      name: "",
      category: "",
      event_date: "",
      event_start_time: "",
      price: "",
      description: "",
      event_seats: 0,
      image: null,
    });
    setShowModal(true);
  };

  const openEditModal = (event) => {
    setModalType("edit");
    setSelectedEvent(event);
    setForm({
      name: event.name,
      category:
        event.category && event.category.id
          ? event.category.id
          : event.category,
      event_date: event.event_date?.slice(0, 10) || "",
      event_start_time: event.event_start_time?.slice(0, 16) || "",
      price: event.price,
      description: event.description || "",
      event_seats: event.event_seats || 0,
      image: null, // User must re-upload if changing
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedEvent(null);
  };

  const handleFormChange = (e) => {
    const { name, value, type, files } = e.target;
    if (type === "file") {
      setForm({ ...form, [name]: files[0] });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        if (value !== null && value !== "") {
          formData.append(key, value);
        }
      });

      if (modalType === "add") {
        await apiRequest.post("/api/events/", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else if (modalType === "edit" && selectedEvent) {
        await apiRequest.put(`/api/events/${selectedEvent.id}/`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }
      // Refresh events
      const res = await apiRequest.get("/api/events/");
      setEvents(res.data);
      closeModal();
    } catch (err) {
      setError(
        err.response?.data?.detail || err.message || "Failed to save event",
      );
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this event?")) return;
    try {
      await apiRequest.delete(`/api/events/${id}/`);
      setEvents(events.filter((e) => e.id !== id));
    } catch (err) {
      setError(err.message || "Failed to delete event");
    }
  };

  if (loading) return <div className="text-white p-8">Loading events...</div>;
  if (error) return <div className="text-red-500 p-8">{error}</div>;

  return (
    <>
      <AdminNavBar />
      <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white p-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-4xl font-bold">Events Management</h1>
            <button
              onClick={openAddModal}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition"
            >
              + Add Event
            </button>
          </div>
          <div className="bg-slate-800 rounded-lg shadow-lg p-6 border border-slate-700">
            <table className="min-w-full text-white">
              <thead>
                <tr className="bg-slate-700">
                  <th className="px-4 py-2">ID</th>
                  <th className="px-4 py-2">Name</th>
                  <th className="px-4 py-2">Category</th>
                  <th className="px-4 py-2">Date</th>
                  <th className="px-4 py-2">Price</th>
                  <th className="px-4 py-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {events.map((event) => (
                  <tr
                    key={event.id}
                    className="border-t border-slate-700 hover:bg-slate-700/40"
                  >
                    <td className="px-4 py-2">{event.id}</td>
                    <td className="px-4 py-2">{event.name}</td>
                    <td className="px-4 py-2">
                      {event.category?.name || event.category}
                    </td>
                    <td className="px-4 py-2">
                      {event.event_date?.slice(0, 10)}
                    </td>
                    <td className="px-4 py-2">₹{event.price}</td>
                    <td className="px-4 py-2 flex gap-2">
                      <button
                        onClick={() => openEditModal(event)}
                        className="bg-yellow-500 hover:bg-yellow-600 text-black px-3 py-1 rounded"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(event.id)}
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
                {modalType === "add" ? "Add New Event" : "Edit Event"}
              </h2>
              <form
                onSubmit={handleFormSubmit}
                className="flex flex-col gap-4"
                encType="multipart/form-data"
              >
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleFormChange}
                  placeholder="Event Name"
                  className="p-2 rounded bg-slate-800 border border-slate-600 text-white"
                  required
                />
                <select
                  name="category"
                  value={form.category}
                  onChange={handleFormChange}
                  className="p-2 rounded bg-slate-800 border border-slate-600 text-white"
                  required
                  disabled={categoriesLoading}
                >
                  <option value="">Select Category</option>
                  {categories && categories.length > 0 ? (
                    categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))
                  ) : (
                    <option disabled>No categories available</option>
                  )}
                </select>
                <input
                  type="date"
                  name="event_date"
                  value={form.event_date}
                  onChange={handleFormChange}
                  className="p-2 rounded bg-slate-800 border border-slate-600 text-white"
                  required
                />
                <input
                  type="datetime-local"
                  name="event_start_time"
                  value={form.event_start_time}
                  onChange={handleFormChange}
                  className="p-2 rounded bg-slate-800 border border-slate-600 text-white"
                  required
                />
                <input
                  type="number"
                  name="price"
                  value={form.price}
                  onChange={handleFormChange}
                  placeholder="Price"
                  className="p-2 rounded bg-slate-800 border border-slate-600 text-white"
                  required
                />
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleFormChange}
                  placeholder="Description"
                  className="p-2 rounded bg-slate-800 border border-slate-600 text-white"
                  required
                />
                <input
                  type="number"
                  name="event_seats"
                  value={form.event_seats}
                  onChange={handleFormChange}
                  placeholder="Seats"
                  className="p-2 rounded bg-slate-800 border border-slate-600 text-white"
                  min={0}
                />
                <input
                  type="file"
                  name="image"
                  accept="image/*"
                  onChange={handleFormChange}
                  className="p-2 rounded bg-slate-800 border border-slate-600 text-white"
                  required={modalType === "add"}
                />
                <div className="flex gap-4 mt-4">
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-semibold"
                  >
                    {modalType === "add" ? "Add Event" : "Update Event"}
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

export default AdminEvents;
