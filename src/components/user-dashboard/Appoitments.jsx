import React, { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE } from "../../utils/constants";
import { auth } from "../../utils/firebase";
import { format } from "date-fns";

async function authHeader() {
  const u = auth.currentUser;
  if (!u) return {};
  const t = await u.getIdToken();
  return { Authorization: `Bearer ${t}` };
}

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const u = auth.currentUser;
      if (!u) return;
      setLoading(true);
      try {
        const res = await axios.get(`${API_BASE}/api/appointments/${u.uid}`, {
          headers: await authHeader(),
        });
        setAppointments(res.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    // try immediately and poll lightly
    const t = setInterval(load, 10000);
    load();
    return () => clearInterval(t);
  }, []);

  const cancel = async (appt) => {
    if (!window.confirm("Cancel appointment?")) return;
    try {
      const res = await axios.post(`${API_BASE}/api/appointments/${appt._id}/cancel`, {}, {
        headers: await authHeader(),
      });
      setAppointments((s) => s.map((a) => (a._id === res.data._id ? res.data : a)));
    } catch (err) {
      console.error(err);
      alert("Failed to cancel");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">My Appointments</h2>
      </div>

      {loading ? <div>Loading...</div> : (
        <div className="space-y-4">
          {appointments.length === 0 && (<div className="bg-white p-4 rounded-xl">No appointments</div>)}
          {appointments.map((a) => (
            <div key={a._id} className="bg-white p-4 rounded-xl shadow flex justify-between items-center">
              <div>
                <div className="font-medium">{a.doctorName}</div>
                <div className="text-sm text-gray-500">{a.specialization}</div>
                <div className="text-xs text-gray-400">{format(new Date(a.scheduledAt), "PPpp")}</div>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-sm">{a.status}</div>
                {a.status !== "cancelled" && (
                  <button onClick={() => cancel(a)} className="text-red-600 underline text-sm">Cancel</button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
