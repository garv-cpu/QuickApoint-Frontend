import React, { useState } from "react";

const AppointmentForm = ({ doctors, onSubmit }) => {
  const [form, setForm] = useState({
    doctorId: "",
    notes: "",
    scheduledAt: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(form);
      }}
    >
      <div>
        <label className="text-gray-600 text-sm">Select Doctor</label>
        <select
          name="doctorId"
          value={form.doctorId}
          onChange={handleChange}
          className="w-full p-3 mt-1 border rounded-xl"
        >
          <option value="">Choose</option>
          {doctors.map((d) => (
            <option key={d._id} value={d._id}>
              {d.name} — {d.specialization}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="text-gray-600 text-sm">Date & Time</label>
        <input
          type="datetime-local"
          name="scheduledAt"
          value={form.scheduledAt}
          onChange={handleChange}
          className="w-full p-3 mt-1 border rounded-xl"
        />
      </div>

      <div>
        <label className="text-gray-600 text-sm">Notes</label>
        <textarea
          name="notes"
          value={form.notes}
          onChange={handleChange}
          className="w-full p-3 mt-1 border rounded-xl"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-[#00A2FF] hover:bg-[#0088d6] text-white py-3 rounded-xl font-medium"
      >
        Book Appointment
      </button>
    </form>
  );
};

export default AppointmentForm;
