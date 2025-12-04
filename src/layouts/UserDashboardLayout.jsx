import React, { useState } from "react";
import Sidebar from "../components/user-dashboard/Sidebar";
import TopNav from "../components/user-dashboard/TopNav";
import { Outlet } from "react-router-dom";
import { Menu } from "lucide-react";
import { useEffect } from "react";
import axios from "axios";

export default function UserDashboardLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [queueModalOpen, setQueueModalOpen] = useState(false);
  const [doctors, setDoctors] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState("");

  useEffect(() => {
    async function loadDoctors() {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/api/doctors`
        );

        console.log("Doctors Loaded:", res.data);
        setDoctors(res.data);
      } catch (err) {
        console.log("Failed to load doctors", err);
      }
    }

    loadDoctors();
  }, []);

  const handleJoinQueue = async () => {
    if (!selectedDoctor) return alert("Please select a doctor!");

    try {
      const user = auth.currentUser;
      if (!user) return alert("Login required!");

      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/queue/join`,
        {
          doctorId: selectedDoctor,
          userId: user.uid,
          displayName: user.displayName,
        }
      );

      alert(`Your token number: ${res.data.token}`);
      setQueueModalOpen(false);
    } catch (err) {
      console.log(err);
      alert("Failed to join queue");
    }
  };


  return (
    <div className="flex h-screen w-full bg-gray-50 overflow-hidden">

      {/* MOBILE HAMBURGER BUTTON */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 p-3 bg-white rounded-full shadow-lg"
        onClick={() => setMobileOpen(true)}
      >
        <Menu className="w-6 h-6 text-gray-700" />
      </button>

      {/* SIDEBAR */}
      <Sidebar
        collapsed={collapsed}
        setCollapsed={setCollapsed}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      {/* MAIN AREA */}
      <div className="flex-1 flex flex-col overflow-y-auto">

        {/* TOP NAV */}
        <TopNav
          onOpenSidebar={() => setMobileOpen(true)}
          onOpenQueueModal={() => setQueueModalOpen(true)}   // ← FIX
        />


        {/* PAGE CONTENT */}
        <div className="p-6">
          <Outlet />
        </div>

        {queueModalOpen && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
            <div className="bg-white rounded-xl shadow-lg w-[90%] max-w-md p-6 relative">

              {/* Close Button */}
              <button
                onClick={() => setQueueModalOpen(false)}
                className="absolute top-3 right-3 text-gray-600 hover:text-black"
              >
                ✕
              </button>

              <h2 className="text-xl font-semibold text-[#005fa8] mb-4">
                Join Queue
              </h2>

              <p className="text-sm text-gray-600 mb-4">
                Select doctor / specialty to join the queue.
              </p>

              <select
                className="w-full border rounded-lg p-2 mb-4"
                value={selectedDoctor}
                onChange={(e) => setSelectedDoctor(e.target.value)}
              >
                <option value="">Select Doctor</option>
                {doctors.map((doc) => (
                  <option key={doc._id} value={doc._id}>
                    {doc.name} — {doc.specialization}
                  </option>
                ))}
              </select>


              <button
                onClick={handleJoinQueue}
                className="w-full bg-[#0078D7] text-white py-3 rounded-lg hover:bg-[#005fa8]"
              >
                Join Now
              </button>
            </div>
          </div>
        )}


      </div>
    </div>
  );
}
