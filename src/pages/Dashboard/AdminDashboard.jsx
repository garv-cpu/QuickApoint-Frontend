// src/admin/pages/AdminDashboard.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import api, { setAuthToken, setUserRole } from "../../components/admin-dashboard/api";
import DoctorsList from "../../components/admin-dashboard/DoctorList";
import DoctorForm from "../../components/admin-dashboard/DoctorForm";
import { auth } from "../../utils/firebase";
import toast from "react-hot-toast";

export default function AdminDashboard() {
  const [stats, setStats] = useState({ doctors: 0, appointments: 0, records: 0 });
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [dataError, setDataError] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (token) setAuthToken(token);
    if (role) setUserRole(role);

    loadAll();
  }, []);

  async function loadAll() {
    setLoading(true);
    setDataError(null);
    try {
      const [sRes, dRes] = await Promise.all([
        api.get("/admin/stats"),
        api.get("/api/admin/doctors"),
      ]);

      setStats(sRes.data);
      setDoctors(dRes.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to load admin data");
      setDataError("An error occurred. Check console for details."); // Set error state
    } finally {
      setLoading(false);
    }
  }

  async function handleCreate(data) {
    try {
      const res = await api.post("/api/admin/doctors", data);
      setDoctors((d) => [res.data, ...d]);
      setShowForm(false);
    } catch (err) {
      console.error(err);
      toast.error("Failed to create doctor");
    }
  }

  async function handleUpdate(data) {
    try {
      const res = await api.patch(`/api/admin/doctors/${editing._id}`, data);
      setDoctors((list) => list.map((d) => (d._id === res.data._id ? res.data : d)));
      setEditing(null);
      setShowForm(false);
    } catch (err) {
      console.error(err);
      toast.error("Failed to update doctor");
    }
  }

  async function handleDelete(doc) {
    if (!confirm(`Delete ${doc.name}? This cannot be undone.`)) return;

    try {
      await api.delete(`/api/admin/doctors/${doc._id}`);
      setDoctors((list) => list.filter((d) => d._id !== doc._id));
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete doctor");
    }
  }

  // 🔥 LOGOUT FUNCTION
  const handleLogout = async () => {
    try {
      await auth.signOut();

      // remove locally stored credentials
      localStorage.removeItem("token");
      localStorage.removeItem("role");

      toast.success("Logged out successfully");
      navigate("/admin-login");
    } catch (err) {
      toast.error("Logout failed");
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      {loading && <div className="text-xl text-gray-500">Loading Admin Data...</div>}
      {dataError && <div className="p-4 bg-red-100 text-red-700 rounded-lg">Error: {dataError} Please check your network or server status.</div>}
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Admin Dashboard</h1>

        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg shadow-sm transition"
        >
          Logout
        </button>
      </div>

      {/* STATS CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-4 bg-white rounded-lg shadow hover:shadow-md transition">
          Doctors
          <br />
          <span className="text-2xl font-bold">{stats.doctors}</span>
        </div>

        <div className="p-4 bg-white rounded-lg shadow hover:shadow-md transition">
          Appointments
          <br />
          <span className="text-2xl font-bold">{stats.appointments}</span>
        </div>

        <div className="p-4 bg-white rounded-lg shadow hover:shadow-md transition">
          Records
          <br />
          <span className="text-2xl font-bold">{stats.records}</span>
        </div>
      </div>

      {/* DOCTOR MANAGEMENT HEADER */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-medium">Manage Doctors</h2>

        <div className="flex gap-2">
          <button
            onClick={() => {
              setEditing(null);
              setShowForm((s) => !s);
            }}
            className="px-4 py-2 bg-green-600 text-white rounded shadow hover:bg-green-700"
          >
            {showForm ? "Close" : "Add Doctor"}
          </button>

          <button
            onClick={loadAll}
            className="px-4 py-2 border rounded shadow hover:bg-gray-100"
          >
            Refresh
          </button>
        </div>
      </div>

      {showForm && (
        <DoctorForm
          initial={editing || { name: "", specialization: "", avgMins: 15 }}
          onSave={editing ? handleUpdate : handleCreate}
          onCancel={() => {
            setEditing(null);
            setShowForm(false);
          }}
        />
      )}

      <DoctorsList
        doctors={doctors}
        onEdit={(doc) => {
          setEditing(doc);
          setShowForm(true);
        }}
        onDelete={handleDelete}
      />

      {loading && <div className="text-sm text-gray-500">Loading...</div>}
    </div>
  );
}
