import React, { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE } from "../../utils/constants";
import { auth } from "../../utils/firebase";

export default function TokensPage() {
  const [tokens, setTokens] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const u = auth.currentUser;
      if (!u) return;
      setLoading(true);
      try {
        const res = await axios.get(`${API_BASE}/api/user-tokens/${u.uid}`);
        setTokens(res.data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
    const t = setInterval(load, 8000);
    return () => clearInterval(t);
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">My Tokens</h2>
      {loading ? <div>Loading...</div> : (
        <div className="space-y-3">
          {tokens.length === 0 && <div className="bg-white p-4 rounded-xl">You have no active tokens</div>}
          {tokens.map((t) => (
            <div key={t._id} className="bg-white p-4 rounded-xl shadow flex justify-between items-center">
              <div>
                <div className="font-medium">#{t.token}</div>
                <div className="text-sm text-gray-500">Doctor: {t.doctorName}</div>
              </div>
              <div className="text-sm text-gray-600">{t.status}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
