import React, { useEffect, useState } from "react";
import axios from "axios";
import { auth } from "../../utils/firebase";
import { Calendar, Clock, FileText, Stethoscope } from "lucide-react";

const StatCard = ({ icon: Icon, label, value }) => (
    <div className="bg-white p-6 rounded-2xl shadow-md flex items-center space-x-4 border border-gray-100">
        <div className="p-4 bg-[#00A2FF]/10 rounded-xl">
            <Icon className="text-[#00A2FF]" size={26} />
        </div>
        <div>
            <p className="text-gray-500 text-sm">{label}</p>
            <p className="text-2xl font-semibold">{value}</p>
        </div>
    </div>
);

const StatsSection = () => {
    const [stats, setStats] = useState({
        upcoming: 0,
        waiting: 0,
        records: 0,
        doctors: 0,
    });

    useEffect(() => {
        const unsubscribe = auth.onAuthStateChanged(async (user) => {
            if (!user) return;

            try {
                const res = await axios.get(
                    `https://quickapoint-backend.onrender.com/api/dashboard-stats/${user.uid}`
                );
                setStats(res.data);
            } catch (err) {
                console.log("Stats Fetch Error:", err);
            }
        });

        return () => unsubscribe();
    }, []);

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <StatCard icon={Calendar} label="Upcoming" value={stats.upcoming} />
            <StatCard icon={Clock} label="Waiting" value={stats.waiting} />
            <StatCard icon={FileText} label="Records" value={stats.records} />
            <StatCard icon={Stethoscope} label="Doctors" value={stats.doctors} />
        </div>
    );
};

export default StatsSection;
