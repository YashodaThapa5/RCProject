import React, { useEffect, useState } from "react";
import { apiRequest } from "../../utils/apiRequest";
import AdminNavBar from "../../Components/AdminNavBar";

const AdminSlots = () => {
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("add");
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [form, setForm] = useState({
    slotTitle: "",
    category: "",
    price: "",
    maximumseats: "",
    description: "",
    times: "",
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
      .get("/api/slots/")
      .then((res) => {
        setSlots(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || "Failed to fetch slots");
        setLoading(false);
      });
  }, []);

  const openAddModal = () => {
    setModalType("add");
    setForm({
      slotTitle: "",
      category: "",
      price: "",
      maximumseats: "",
      description: "",
      times: "",
      image: null,
    });
    setShowModal(true);
  };

  const openEditModal = (slot) => {
    setModalType("edit");
    setSelectedSlot(slot);
    setForm({
      slotTitle: slot.slotTitle,
      category:
        slot.category && slot.category.id ? slot.category.id : slot.category,
      price: slot.price,
      maximumseats: slot.maximumseats,
      description: slot.description || "",
      times: Array.isArray(slot.times) ? slot.times.join(", ") : "",
      image: null, // User must re-upload if changing
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedSlot(null);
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
      // Convert times to array
      const timesArray = form.times
        .split(",")
        .map((t) => t.trim())
        .filter((t) => t);
      Object.entries(form).forEach(([key, value]) => {
        if (key === "times") {
          formData.append("times", JSON.stringify(timesArray));
        } else if (value !== null && value !== "") {
          formData.append(key, value);
        }
      });

      if (modalType === "add") {
        await apiRequest.post("/api/slots/", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else if (modalType === "edit" && selectedSlot) {
        await apiRequest.put(`/api/slots/${selectedSlot.id}/`, formData, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      }
      const res = await apiRequest.get("/api/slots/");
      setSlots(res.data);
      closeModal();
    } catch (err) {
      setError(
        err.response?.data?.detail || err.message || "Failed to save slot",
      );
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this slot?")) return;
    try {
      await apiRequest.delete(`/api/slots/${id}/`);
      setSlots(slots.filter((s) => s.id !== id));
    } catch (err) {
      setError(err.message || "Failed to delete slot");
    }
  };

  if (loading) return <div className="text-white p-8">Loading slots...</div>;
  if (error) return <div className="text-red-500 p-8">{error}</div>;

  return (
    <>
      <AdminNavBar />
      <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white p-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-4xl font-bold">Slots Management</h1>
            <button
              onClick={openAddModal}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition"
            >
              + Add Slot
            </button>
          </div>
          <div className="bg-slate-800 rounded-lg shadow-lg p-6 border border-slate-700">
            <table className="min-w-full text-white">
              <thead>
                <tr className="bg-slate-700">
                  <th className="px-4 py-2">ID</th>
                  <th className="px-4 py-2">Title</th>
                  <th className="px-4 py-2">Category</th>
                  <th className="px-4 py-2">Price</th>
                  <th className="px-4 py-2">Max Seats</th>
                  <th className="px-4 py-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {slots.map((slot) => (
                  <tr
                    key={slot.id}
                    className="border-t border-slate-700 hover:bg-slate-700/40"
                  >
                    <td className="px-4 py-2">{slot.id}</td>
                    <td className="px-4 py-2">{slot.slotTitle}</td>
                    <td className="px-4 py-2">
                      {slot.category?.name || slot.category}
                    </td>
                    <td className="px-4 py-2">₹{slot.price}</td>
                    <td className="px-4 py-2">{slot.maximumseats}</td>
                    <td className="px-4 py-2 flex gap-2">
                      <button
                        onClick={() => openEditModal(slot)}
                        className="bg-yellow-500 hover:bg-yellow-600 text-black px-3 py-1 rounded"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(slot.id)}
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
                {modalType === "add" ? "Add New Slot" : "Edit Slot"}
              </h2>
              <form
                onSubmit={handleFormSubmit}
                className="flex flex-col gap-4"
                encType="multipart/form-data"
              >
                <input
                  type="text"
                  name="slotTitle"
                  value={form.slotTitle}
                  onChange={handleFormChange}
                  placeholder="Slot Title"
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
                  type="number"
                  name="price"
                  value={form.price}
                  onChange={handleFormChange}
                  placeholder="Price"
                  className="p-2 rounded bg-slate-800 border border-slate-600 text-white"
                  required
                />
                <input
                  type="number"
                  name="maximumseats"
                  value={form.maximumseats}
                  onChange={handleFormChange}
                  placeholder="Max Seats"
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
                  type="text"
                  name="times"
                  value={form.times}
                  onChange={handleFormChange}
                  placeholder='Times (e.g. "8:00 AM, 9:00 AM")'
                  className="p-2 rounded bg-slate-800 border border-slate-600 text-white"
                  required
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
                    {modalType === "add" ? "Add Slot" : "Update Slot"}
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

export default AdminSlots;
