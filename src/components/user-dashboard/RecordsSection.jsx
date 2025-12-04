import React, { useEffect, useState } from "react";
import axios from "axios";
import { File, ExternalLink, AlertCircle, RefreshCcw } from "lucide-react";
import { API_BASE } from "../../utils/constants";
import { auth } from "../../utils/firebase";

export default function RecordsSection() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function fetchRecords() {
    setLoading(true);
    setError("");

    try {
      const user = auth.currentUser;
      if (!user) {
        setError("You must be logged in to view records.");
        setLoading(false);
        return;
      }

      const token = await user.getIdToken();

      const res = await axios.get(`${API_BASE}/api/records/${user.uid}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!Array.isArray(res.data)) {
        setError("Invalid data format received.");
        setRecords([]);
      } else {
        setRecords(res.data);
      }
    } catch (err) {
      console.log(err);
      setError(err.response?.data?.message || "Failed to load records.");
      setRecords([]);
    }

    setLoading(false);
  }

  useEffect(() => {
    fetchRecords();
  }, []);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-md border border-gray-100">
      <h2 className="text-xl font-semibold mb-4">Medical Records</h2>

      {/* Loading */}
      {loading && (
        <div className="p-4 text-gray-600 animate-pulse text-sm">
          Loading medical records...
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 flex items-start gap-3">
          <AlertCircle className="mt-0.5 w-5 h-5" />
          <div>
            <p className="font-medium">{error}</p>
            <button
              onClick={fetchRecords}
              className="mt-2 flex items-center gap-2 px-3 py-1.5 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700"
            >
              <RefreshCcw className="w-4 h-4" />
              Retry
            </button>
          </div>
        </div>
      )}

      {/* No records */}
      {!loading && !error && records.length === 0 && (
        <div className="p-4 bg-gray-50 text-center rounded-xl text-gray-500">
          No medical records found.
        </div>
      )}

      {/* Records List */}
      {!loading && !error && records.length > 0 && (
        <div className="space-y-4">
          {records.map((r) => (
            <div
              key={r._id}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
            >
              <div className="flex items-center space-x-3">
                <File className="text-[#00A2FF]" />
                <div>
                  <p className="font-medium">{r.title}</p>
                  <p className="text-gray-500 text-sm">
                    {new Date(r.date).toDateString()}
                  </p>
                </div>
              </div>

              <a
                href={r.url}
                target="_blank"
                rel="noreferrer"
                className="p-2 bg-[#00A2FF] text-white rounded-lg hover:bg-[#0088d6]"
              >
                <ExternalLink size={18} />
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
