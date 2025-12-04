// src/pages/UserDashboard.jsx

import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { format } from "date-fns";
import { auth } from "../../utils/firebase";

// Components
import StatsSection from "../../components/user-dashboard/StatsSection";
import RecordsSection from "../../components/user-dashboard/RecordsSection";
import SettingsSection from "../../components/user-dashboard/SettingsSection";
import MiniCalendar from "../../components/user-dashboard/MiniCalendar";
import AppointmentForm from "../../components/user-dashboard/AppoitmentForm";
import JoinQueueModal from "../../components/user-dashboard/JoinQueueModal";
import NotificationToast from "../../components/user-dashboard/NotificationToast";



// API Base
const API_BASE = "https://quickapoint-backend.onrender.com";
axios.defaults.baseURL = API_BASE;

// Auth Header Helper
async function authHeader() {
  const user = auth.currentUser;
  if (!user) return {};
  const token = await user.getIdToken();
  return { Authorization: `Bearer ${token}` };
}

// Helper API Functions
async function apiGet(url) {
  return axios.get(url, { headers: await authHeader() }).then((r) => r.data);
}
async function apiPost(url, data) {
  return axios.post(url, data, { headers: await authHeader() }).then((r) => r.data);
}
async function apiPatch(url, data) {
  return axios.patch(url, data, { headers: await authHeader() }).then((r) => r.data);
}

export default function UserDashboard() {
  const [activeView, setActiveView] = useState("overview");

  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [records, setRecords] = useState([]);

  const [filter, setFilter] = useState("upcoming");

  const [loading, setLoading] = useState(true);
  const [selectedAppt, setSelectedAppt] = useState(null);
  const [isFormOpen, setFormOpen] = useState(false);

  const [isJoinModalOpen, setJoinModalOpen] = useState(false);

  const [notification, setNotification] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);

  // Auth Listener
  useEffect(() => {
    const unsub = auth.onAuthStateChanged((u) => {
      if (u) {
        setCurrentUser({
          uid: u.uid,
          email: u.email,
          displayName: u.displayName,
        });
      } else {
        setCurrentUser(null);
      }
    });

    return () => unsub();
  }, []);

  // Load Dashboard Data
  useEffect(() => {
    if (!currentUser) return;

    async function load() {
      setLoading(true);
      try {
        const [appts, docs, recs] = await Promise.all([
          apiGet(`/api/appointments/${currentUser.uid}`),
          apiGet("/api/doctors"),
          apiGet(`/api/records/${currentUser.uid}`),
        ]);

        setAppointments(appts || []);
        setDoctors(docs || []);
        setRecords(recs || []);
      } catch (err) {
        setNotification({ type: "error", text: "Failed to load dashboard" });
      }
      setLoading(false);
    }

    load();
  }, [currentUser]);

  // Stats
  const stats = useMemo(() => {
    const todayKey = format(new Date(), "yyyy-MM-dd");

    return {
      upcoming: appointments.filter((a) => new Date(a.scheduledAt) > new Date()).length,
      completed: appointments.filter((a) => a.status === "completed").length,
      total: appointments.length,
      today: appointments.filter(
        (a) => format(new Date(a.scheduledAt), "yyyy-MM-dd") === todayKey
      ).length,
    };
  }, [appointments]);

  // Appointment Filters
  const filteredAppointments = useMemo(() => {
    const now = new Date();
    const todayKey = format(now, "yyyy-MM-dd");

    if (filter === "today")
      return appointments.filter(
        (a) => format(new Date(a.scheduledAt), "yyyy-MM-dd") === todayKey
      );

    if (filter === "upcoming")
      return appointments.filter((a) => new Date(a.scheduledAt) > now);

    if (filter === "past")
      return appointments.filter((a) => new Date(a.scheduledAt) < now);

    return appointments;
  }, [appointments, filter]);

  // CRUD: Create Appointment
  const handleCreateAppt = async (form) => {
    try {
      const newAppt = await apiPost("/api/appointments", {
        ...form,
        userId: currentUser.uid,
      });

      setAppointments((s) => [newAppt, ...s]);
      setFormOpen(false);

      setNotification({ type: "success", text: "Appointment created successfully!" });
    } catch (err) {
      setNotification({ type: "error", text: "Failed to create appointment" });
    }
  };

  // Update Appointment
  const handleUpdateAppt = async (form) => {
    try {
      const updated = await apiPatch(`/api/appointments/${selectedAppt._id}`, form);

      setAppointments((s) =>
        s.map((a) => (a._id === updated._id ? updated : a))
      );

      setFormOpen(false);
      setNotification({ type: "success", text: "Appointment updated!" });
    } catch (err) {
      setNotification({ type: "error", text: "Failed to update" });
    }
  };

  // Cancel Appointment
  const handleCancelAppt = async (appt) => {
    if (!window.confirm("Cancel appointment?")) return;

    try {
      const updated = await apiPost(`/api/appointments/${appt._id}/cancel`);

      setAppointments((s) =>
        s.map((a) => (a._id === updated._id ? updated : a))
      );

      setNotification({ type: "success", text: "Appointment cancelled!" });
    } catch (err) {
      setNotification({ type: "error", text: "Failed to cancel" });
    }
  };

  // Join Queue
  const handleJoinQueue = async (doctor) => {
    try {
      const res = await apiPost("/api/join-queue", {
        doctorId: doctor._id,
        userId: currentUser.uid,
        displayName: currentUser.displayName,
      });

      setAppointments((s) => [res.appointment, ...s]);
      setNotification({ type: "success", text: "Joined the queue!" });
      setJoinModalOpen(false);
    } catch (err) {
      setNotification({ type: "error", text: "Failed to join queue" });
    }
  };
  const openQueueModal = () => setJoinModalOpen(true);
  const closeQueueModal = () => setJoinModalOpen(false);

  return (
    <>
      {/* Views */}
      {activeView === "overview" && (
        <div className="space-y-6">
          <StatsSection stats={stats} />
          <MiniCalendar />
        </div>
      )}

      {activeView === "appointments" && (
        <AppointmentsSection
          filter={filter}
          setFilter={setFilter}
          list={filteredAppointments}
          onCancel={handleCancelAppt}
          onUpdate={(a) => {
            setSelectedAppt(a);
            setFormOpen(true);
          }}
        />
      )}

      {activeView === "records" && <RecordsSection list={records} />}

      {activeView === "doctors" && <DoctorsSection doctors={doctors} />}

      {activeView === "settings" && <SettingsSection user={currentUser} />}

      {/* Modals */}
      {isFormOpen && (
        <AppointmentForm
          initial={selectedAppt}
          doctors={doctors}
          onSave={selectedAppt ? handleUpdateAppt : handleCreateAppt}
          onCancel={() => setFormOpen(false)}
        />
      )}

      {isJoinModalOpen && (
        < JoinQueueModal
          open={isJoinModalOpen}
          doctors={doctors}
          onClose={closeQueueModal}
          onJoin={handleJoinQueue}
        />
      )}

      {/* Notification */}
      {notification && <NotificationToast data={notification} />}
    </>
  );

}
