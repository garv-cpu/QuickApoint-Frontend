import React, { useEffect, useState } from "react";
import axios from "axios";
import { API_BASE } from "../../utils/constants";
import { auth } from "../../utils/firebase";
import QueueList from "../../components/user-dashboard/QueueList";
import DoctorCard from "../../components/user-dashboard/DoctorCard";
import { UserPlus } from "lucide-react";

// helper to get auth header
async function authHeader() {
    const user = auth.currentUser;
    if (!user) return {};
    const token = await user.getIdToken();
    return { Authorization: `Bearer ${token}` };
}

export default function QueueSystem() {
    const [doctors, setDoctors] = useState([]);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [queue, setQueue] = useState([]);
    const [loading, setLoading] = useState(true);
    const [joining, setJoining] = useState(false);

    useEffect(() => {
        async function load() {
            try {
                const res = await axios.get(`${API_BASE}/api/doctors`);
                setDoctors(res.data || []);
            } catch (err) {
                console.error(err);
            }
        }
        load();
    }, []);

    useEffect(() => {
        if (!selectedDoctor) {
            setQueue([]);
            setLoading(false);
            return;
        }

        let mounted = true;
        setLoading(true);

        async function loadQueue() {
            try {
                const res = await axios.get(`${API_BASE}/api/queue/${selectedDoctor._id}`);
                if (mounted) setQueue(res.data || []);
            } catch (err) {
                console.error("load queue", err);
                if (mounted) setQueue([]);
            } finally {
                if (mounted) setLoading(false);
            }
        }

        loadQueue();
        const t = setInterval(loadQueue, 8000);

        return () => {
            mounted = false;
            clearInterval(t);
        };
    }, [selectedDoctor]);

    const handleJoin = async () => {
        if (!selectedDoctor) return alert("Select a doctor first");
        const user = auth.currentUser;
        if (!user) return alert("You must be logged in");

        try {
            setJoining(true);
            const res = await axios.post(
                `${API_BASE}/api/join-queue`,
                {
                    doctorId: selectedDoctor._id,
                    userId: user.uid,
                    displayName: user.displayName || user.email,
                },
                { headers: await authHeader() }
            );

            alert(`Joined queue — token #${res.data.token}`);

            setQueue((s) => [res.data.appointment, ...s]);
        } catch (err) {
            console.error("join failed", err);
            alert("Failed to join queue");
        } finally {
            setJoining(false);
        }
    };

    return (
        <div className="space-y-6">

            {/* TITLE */}
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold tracking-tight">Queue System</h2>
            </div>

            {/* GRID */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:grid-flow-col auto-cols-fr">

                {/* LEFT COLUMN - DOCTOR LIST */}
                <div className="lg:col-span-1 space-y-4 min-w-[260px]">
                    <div className="text-sm text-gray-500 font-medium">Select a doctor</div>

                    <div className="space-y-4">
                        {doctors.map((d) => (
                            <div
                                key={d._id}
                                onClick={() => setSelectedDoctor(d)}
                                role="button"
                                className={`transition transform hover:-translate-y-1 
                                ${selectedDoctor?._id === d._id ? "scale-[1.02]" : ""}`}
                            >
                                <DoctorCard doctor={d} onView={() => setSelectedDoctor(d)} />
                            </div>
                        ))}
                    </div>
                </div>

                {/* RIGHT COLUMN */}
                <div className="lg:col-span-2 space-y-6 min-w-0">

                    {/* SELECTED DOCTOR CARD (GLASS STYLE) */}
                    <div className="bg-white/80 backdrop-blur-xl p-6 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100">
                        <div className="flex items-center justify-between w-full">

                            {/* Doctor Info */}
                            <div className="flex-1 min-w-0">
                                <div className="text-xl font-semibold truncate text-gray-800">
                                    {selectedDoctor?.name || "Select a doctor"}
                                </div>
                                <div className="text-sm text-gray-500 truncate">
                                    {selectedDoctor?.specialization || "Choose a doctor from the left"}
                                </div>
                            </div>

                            {/* Join Button */}
                            <div className="flex-shrink-0 ml-4">
                                <button
                                    disabled={!selectedDoctor || joining}
                                    onClick={handleJoin}
                                    className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white 
                                    px-5 py-2.5 rounded-xl font-medium transition disabled:opacity-50 shadow-sm"
                                >
                                    <UserPlus size={18} />
                                    {joining ? "Joining..." : "Join Queue"}
                                </button>
                            </div>

                        </div>
                    </div>

                    {/* QUEUE LIST */}
                    <div className="space-y-3">
                        <h3 className="text-xl font-semibold text-gray-800">Live Queue</h3>

                        <div className="bg-white/80 backdrop-blur-xl p-5 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-gray-100">
                            {loading ? (
                                <div className="py-4 text-center text-gray-500">Loading queue…</div>
                            ) : (
                                <QueueList queue={queue} />
                            )}
                        </div>

                    </div>

                </div>
            </div>
        </div>
    );
}
