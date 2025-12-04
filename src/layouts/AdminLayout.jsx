import { useEffect } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/admin-dashboard/Sidebar";
import { setAuthToken, setUserRole } from "../components/admin-dashboard/api";

export default function AdminLayout() {
    useEffect(() => {
        const token = localStorage.getItem("token");
        const role = localStorage.getItem("role");

        if (token) setAuthToken(token);
        if (role) setUserRole(role);
    }, []);

    return (
        <div className="min-h-screen bg-gray-50 flex">
            <Sidebar />

            {/* Main Content Area */}
            <div className="flex-1 p-6">
                <Outlet />
            </div>
        </div>
    );
}
