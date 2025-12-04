export default function DoctorsList({ doctors = [], onEdit, onDelete }) {
  if (!doctors.length) return <div className="p-4 bg-white rounded shadow">No doctors yet.</div>;

  return (
    <div className="bg-white rounded shadow overflow-hidden">
      <table className="w-full table-auto">
        <thead className="bg-gray-50 text-left">
          <tr>
            <th className="p-3">Name</th>
            <th className="p-3">Specialization</th>
            <th className="p-3">Avg Mins</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {doctors.map((d) => (
            <tr key={d._id} className="border-t">
              <td className="p-3">{d.name}</td>
              <td className="p-3">{d.specialization || "—"}</td>
              <td className="p-3">{d.avgMins ?? "—"}</td>
              <td className="p-3">
                <div className="flex gap-2">
                  <button onClick={() => onEdit(d)} className="px-3 py-1 border rounded">Edit</button>
                  <button onClick={() => onDelete(d)} className="px-3 py-1 border rounded text-red-600">Delete</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
