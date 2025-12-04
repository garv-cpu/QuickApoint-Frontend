// components/user-dashboard/QueueCard.jsx
import React from "react";

export default function QueueCard({ number, estTime }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md flex justify-between items-center">
      <div>
        <p className="text-gray-600">Your Queue Number</p>
        <h1 className="text-4xl font-bold">{number}</h1>
      </div>

      <div>
        <p className="text-gray-600">Estimated Time</p>
        <h2 className="text-2xl font-semibold">{estTime} mins</h2>
      </div>
    </div>
  );
}
