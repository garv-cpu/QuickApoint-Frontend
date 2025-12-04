// src/components/user/MiniCalendar.jsx
import React, { useMemo } from "react";
import { format } from "date-fns";

export default function MiniCalendar({ appointments = [], onSelectDate }) {
  const grouped = useMemo(() => {
    const map = {};
    (appointments || []).forEach((a) => {
      const d = format(new Date(a.scheduledAt), "yyyy-MM-dd");
      if (!map[d]) map[d] = [];
      map[d].push(a);
    });
    return map;
  }, [appointments]);

  const dates = Object.keys(grouped).sort();

  return (
    <div className="bg-white rounded-lg p-3">
      <div className="flex items-center justify-between mb-2">
        <div className="text-sm font-medium">Calendar</div>
        <div className="text-xs text-gray-400">{dates.length} day(s)</div>
      </div>

      <div className="space-y-2">
        {dates.length === 0 && (
          <div className="text-xs text-gray-400">No appointments</div>
        )}

        {dates.map((d) => (
          <div
            key={d}
            className="p-2 border rounded-md hover:bg-gray-50 cursor-pointer"
            onClick={() => onSelectDate && onSelectDate(d)}
          >
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium">
                {format(new Date(d), "EEE, d MMM")}
              </div>
              <div className="text-xs text-gray-400">
                {grouped[d].length} appt(s)
              </div>
            </div>

            <div className="mt-1 text-xs text-gray-500">
              {grouped[d]
                .slice(0, 2)
                .map((a) =>
                  format(new Date(a.scheduledAt), "hh:mm a")
                )
                .join(", ")}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
