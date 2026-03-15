import React, { useEffect, useState } from "react";
import { apiRequest } from "../../utils/apiRequest";
import AdminNavBar from "../../Components/AdminNavBar";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("add");
  const [selectedUser, setSelectedUser] = useState(null);
  const [form, setForm] = useState({
    username: "",
    first_name: "",
    last_name: "",
    email: "",
    role: "user",
    is_active: true,
    is_staff: false,
  });

  useEffect(() => {
    setLoading(true);
    apiRequest
      .get("/api/auth/admin/users/")
      .then((res) => {
        setUsers(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || "Failed to fetch users");
        setLoading(false);
      });
  }, []);

  const openAddModal = () => {
    setModalType("add");
    setForm({
      username: "",
      first_name: "",
      last_name: "",
      email: "",
      role: "user",
      is_active: true,
      is_staff: false,
    });
    setShowModal(true);
  };

  const openEditModal = (user) => {
    setModalType("edit");
    setSelectedUser(user);
    setForm({
      username: user.username,
      first_name: user.first_name,
      last_name: user.last_name,
      email: user.email,
      role: user.role || "user",
      is_active: user.is_active,
      is_staff: user.is_staff,
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedUser(null);
  };

  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Placeholder for add/edit logic
  const handleFormSubmit = (e) => {
    e.preventDefault();
    alert("User add/edit logic not implemented yet.");
  };

  if (loading) return <div className="text-white p-8">Loading users...</div>;
  if (error) return <div className="text-red-500 p-8">{error}</div>;

  return (
    <>
      <AdminNavBar />
      <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-white p-8">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-4xl font-bold">User Management</h1>
            <button
              onClick={openAddModal}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition"
            >
              + Add User
            </button>
          </div>
          <div className="bg-slate-800 rounded-lg shadow-lg p-6 border border-slate-700">
            <table className="min-w-full text-white">
              <thead>
                <tr className="bg-slate-700">
                  <th className="px-4 py-2">ID</th>
                  <th className="px-4 py-2">Username</th>
                  <th className="px-4 py-2">Name</th>
                  <th className="px-4 py-2">Email</th>
                  <th className="px-4 py-2">Role</th>
                  <th className="px-4 py-2">Active</th>
                  <th className="px-4 py-2">Staff</th>
                  <th className="px-4 py-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr
                    key={user.id}
                    className="border-t border-slate-700 hover:bg-slate-700/40"
                  >
                    <td className="px-4 py-2">{user.id}</td>
                    <td className="px-4 py-2">{user.username}</td>
                    <td className="px-4 py-2">
                      {user.first_name} {user.last_name}
                    </td>
                    <td className="px-4 py-2">{user.email}</td>
                    <td className="px-4 py-2">{user.role}</td>
                    <td className="px-4 py-2">
                      {user.is_active ? (
                        <span className="text-green-400 font-semibold">
                          Yes
                        </span>
                      ) : (
                        <span className="text-red-400 font-semibold">No</span>
                      )}
                    </td>
                    <td className="px-4 py-2">
                      {user.is_staff ? (
                        <span className="text-blue-400 font-semibold">Yes</span>
                      ) : (
                        <span className="text-gray-400 font-semibold">No</span>
                      )}
                    </td>
                    <td className="px-4 py-2 flex gap-2">
                      <button
                        onClick={() => openEditModal(user)}
                        className="bg-yellow-500 hover:bg-yellow-600 text-black px-3 py-1 rounded"
                      >
                        Edit
                      </button>
                      {/* You can add a delete button here if needed */}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Modal for Add/Edit */}
          {showModal && (
            <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
              <div className="bg-slate-900 p-8 rounded-lg shadow-lg w-full max-w-md border border-slate-700">
                <h2 className="text-2xl font-bold mb-4">
                  {modalType === "add" ? "Add New User" : "Edit User"}
                </h2>
                <form
                  onSubmit={handleFormSubmit}
                  className="flex flex-col gap-4"
                >
                  <input
                    type="text"
                    name="username"
                    value={form.username}
                    onChange={handleFormChange}
                    placeholder="Username"
                    className="p-2 rounded bg-slate-800 border border-slate-600 text-white"
                    required
                  />
                  <input
                    type="text"
                    name="first_name"
                    value={form.first_name}
                    onChange={handleFormChange}
                    placeholder="First Name"
                    className="p-2 rounded bg-slate-800 border border-slate-600 text-white"
                  />
                  <input
                    type="text"
                    name="last_name"
                    value={form.last_name}
                    onChange={handleFormChange}
                    placeholder="Last Name"
                    className="p-2 rounded bg-slate-800 border border-slate-600 text-white"
                  />
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleFormChange}
                    placeholder="Email"
                    className="p-2 rounded bg-slate-800 border border-slate-600 text-white"
                  />
                  <select
                    name="role"
                    value={form.role}
                    onChange={handleFormChange}
                    className="p-2 rounded bg-slate-800 border border-slate-600 text-white"
                  >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                  </select>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      name="is_active"
                      checked={form.is_active}
                      onChange={handleFormChange}
                    />
                    Active
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      name="is_staff"
                      checked={form.is_staff}
                      onChange={handleFormChange}
                    />
                    Staff
                  </label>
                  <div className="flex gap-4 mt-4">
                    <button
                      type="submit"
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-semibold"
                    >
                      {modalType === "add" ? "Add User" : "Update User"}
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
      </div>
    </>
  );
};

export default AdminUsers;
