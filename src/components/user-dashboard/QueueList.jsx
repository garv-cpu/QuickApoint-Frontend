import React from "react";

export default function QueueList({ queue = [] }) {
  if (queue.length === 0) {
    return <div className="p-4 rounded-lg bg-white shadow text-gray-600">No one in queue</div>;
  }

  return (
    <div className="space-y-2">
      {queue.map((q) => (
        <div key={q._id} className="bg-white p-3 rounded-lg shadow-sm flex justify-between items-center">
          <div>
            <div className="font-medium">{q.notes || q.doctorName || "Walk-in"}</div>
            <div className="text-xs text-gray-500">Token #{q.token} — {new Date(q.createdAt).toLocaleString()}</div>
          </div>
          <div className="text-sm font-semibold">#{q.token}</div>
        </div>
      ))}
    </div>
  );
}
