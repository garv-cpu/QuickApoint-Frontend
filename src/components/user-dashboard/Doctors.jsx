import React, { useEffect, useState } from "react";
import axios from "axios";
import DoctorCard from "../../components/user-dashboard/DoctorCard";
import { API_BASE } from "../../utils/constants"; 

export default function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const res = await axios.get(`${API_BASE}/api/doctors`);
        setDoctors(res.data || []);
      } catch (err) {
        console.error("Load doctors failed", err);
      }
      setLoading(false);
    }
    load();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Doctors</h2>
      </div>

      {/* LOADING */}
      {loading && <div>Loading...</div>}

      {/* NO DOCTORS */}
      {!loading && doctors.length === 0 && (
        <div className="text-gray-500 text-center py-10 text-lg">
          No doctors available
        </div>
      )}

      {/* DOCTORS LIST */}
      {!loading && doctors.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {doctors.map((d) => (
            <DoctorCard
              key={d._id}
              doctor={d}
              onView={(doc) => setSelected(doc)}
            />
          ))}
        </div>
      )}

      {/* DOCTOR DETAILS */}
      {selected && (
        <div className="mt-6 bg-white p-4 rounded-xl shadow">
          <h3 className="text-xl font-semibold">{selected.name}</h3>
          <p className="text-gray-600">{selected.specialization}</p>
          <p className="text-sm text-gray-500 mt-2">
            Avg waiting: {selected.avgMins || "N/A"} mins
          </p>
        </div>
      )}
    </div>
  );
}
