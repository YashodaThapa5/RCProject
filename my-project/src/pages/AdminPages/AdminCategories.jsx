import React, { useEffect, useState } from "react";
import { apiRequest } from "../../utils/apiRequest";
import AdminNavBar from "../../Components/AdminNavBar";

const AdminCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("add");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [form, setForm] = useState({ name: "" });

  useEffect(() => {
    setLoading(true);
    apiRequest
      .get("/api/categories/")
      .then((res) => {
        setCategories(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || "Failed to fetch categories");
        setLoading(false);
      });
  }, []);

  const openAddModal = () => {
    setModalType("add");
    setForm({ name: "" });
    setShowModal(true);
  };

  const openEditModal = (cat) => {
    setModalType("edit");
    setSelectedCategory(cat);
    setForm({ name: cat.name });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedCategory(null);
  };

  const handleFormChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      if (modalType === "add") {
        await apiRequest.post("/api/categories/", form);
      } else if (modalType === "edit" && selectedCategory) {
        await apiRequest.put(`/api/categories/${selectedCategory.id}/`, form);
      }
      const res = await apiRequest.get("/api/categories/");
      setCategories(res.data);
      closeModal();
    } catch (err) {
      setError(err.message || "Failed to save category");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this category?"))
      return;
    try {
      await apiRequest.delete(`/api/categories/${id}/`);
      setCategories(categories.filter((c) => c.id !== id));
    } catch (err) {
      setError(err.message || "Failed to delete category");
    }
  };

  if (loading)
    return <div className="text-white p-8">Loading categories...</div>;
  if (error) return <div className="text-red-500 p-8">{error}</div>;

  return (
    <>
      <AdminNavBar />
      <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white p-8">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-4xl font-bold">Categories Management</h1>
            <button
              onClick={openAddModal}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition"
            >
              + Add Category
            </button>
          </div>
          <div className="bg-slate-800 rounded-lg shadow-lg p-6 border border-slate-700">
            <table className="min-w-full text-white">
              <thead>
                <tr className="bg-slate-700">
                  <th className="px-4 py-2">ID</th>
                  <th className="px-4 py-2">Name</th>
                  <th className="px-4 py-2">Created</th>
                  <th className="px-4 py-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((cat) => (
                  <tr
                    key={cat.id}
                    className="border-t border-slate-700 hover:bg-slate-700/40"
                  >
                    <td className="px-4 py-2">{cat.id}</td>
                    <td className="px-4 py-2">{cat.name}</td>
                    <td className="px-4 py-2">
                      {cat.created_at?.slice(0, 10)}
                    </td>
                    <td className="px-4 py-2 flex gap-2">
                      <button
                        onClick={() => openEditModal(cat)}
                        className="bg-yellow-500 hover:bg-yellow-600 text-black px-3 py-1 rounded"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(cat.id)}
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
                {modalType === "add" ? "Add New Category" : "Edit Category"}
              </h2>
              <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleFormChange}
                  placeholder="Category Name"
                  className="p-2 rounded bg-slate-800 border border-slate-600 text-white"
                  required
                />
                <div className="flex gap-4 mt-4">
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-semibold"
                  >
                    {modalType === "add" ? "Add Category" : "Update Category"}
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

export default AdminCategories;
