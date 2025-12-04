import React from "react";

export default function DoctorCard({ doctor, onView }) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
      <div className="flex items-center gap-4">
        <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center text-lg font-semibold">
          {doctor.name?.slice(0,1) || "D"}
        </div>
        <div className="flex-1">
          <div className="font-semibold text-lg">{doctor.name}</div>
          <div className="text-sm text-gray-500">{doctor.specialization}</div>
          {doctor.avgMins !== undefined && (
            <div className="text-xs text-gray-400 mt-1">Avg: {doctor.avgMins} mins</div>
          )}
        </div>
        <div>
          <button
            onClick={() => onView(doctor)}
            className="px-3 py-1 rounded-lg bg-blue-600 text-white text-sm"
          >
            View
          </button>
        </div>
      </div>
    </div>
  );
}
