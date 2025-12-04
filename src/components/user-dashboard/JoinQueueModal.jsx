// components/user-dashboard/JoinQueueModal.jsx
import React, { useState } from "react";

export default function JoinQueueModal({ doctors = [], open, onClose, onJoin }) {
  const [doctorId, setDoctorId] = useState("");

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-md p-6 rounded-2xl shadow-xl">

        <h2 className="text-xl font-semibold">Join Queue</h2>

        <p className="text-gray-500 mt-2 mb-4">
          Select a doctor to join their walk-in queue.
        </p>

        <select
          value={doctorId}
          onChange={(e) => setDoctorId(e.target.value)}
          className="w-full border rounded-xl p-3 mb-4"
        >
          <option value="">Select Doctor</option>
          {doctors.map((d) => (
            <option key={d._id} value={d._id}>
              {d.name} — {d.specialization}
            </option>
          ))}
        </select>

        <div className="flex justify-end space-x-3 mt-6">
          <button
            className="px-4 py-2 bg-gray-200 rounded-xl"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            disabled={!doctorId}
            className="px-4 py-2 bg-[#00A2FF] text-white rounded-xl disabled:bg-gray-400"
            onClick={() => onJoin({ _id: doctorId })}
          >
            Join Queue
          </button>
        </div>
      </div>
    </div>
  );
}
