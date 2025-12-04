// src/admin/components/DoctorForm.jsx
import React, { useEffect, useState } from "react";

export default function DoctorForm({ initial = { name: "", specialization: "", avgMins: 15 }, onSave, onCancel }) {
  const [form, setForm] = useState(initial);
  useEffect(() => setForm(initial), [initial]);

  function change(e) {
    const { name, value } = e.target;
    setForm((s) => ({ ...s, [name]: name === "avgMins" ? Number(value) : value }));
  }

  async function submit(e) {
    e.preventDefault();
    if (!form.name.trim()) return alert("Name is required");
    try {
      await onSave(form);
    } catch (err) {
      console.error(err);
      alert("Failed to save doctor");
    }
  }

  return (
    <form onSubmit={submit} className="space-y-3 bg-white p-4 rounded shadow">
      <div>
        <label className="block text-sm font-medium">Name</label>
        <input name="name" value={form.name} onChange={change} className="mt-1 block w-full border rounded p-2" />
      </div>

      <div>
        <label className="block text-sm font-medium">Specialization</label>
        <input name="specialization" value={form.specialization} onChange={change} className="mt-1 block w-full border rounded p-2" />
      </div>

      <div>
        <label className="block text-sm font-medium">Average Mins (consult)</label>
        <input type="number" min="1" name="avgMins" value={form.avgMins} onChange={change} className="mt-1 block w-full border rounded p-2" />
      </div>

      <div className="flex gap-2 justify-end">
        <button type="button" onClick={onCancel} className="px-4 py-2 border rounded">Cancel</button>
        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">Save</button>
      </div>
    </form>
  );
}
