import React from 'react';
import { Home, Users, FileText, Calendar } from 'lucide-react';
import { NavLink } from 'react-router-dom';


const items = [
    { to: '/admin-dashboard', label: 'Dashboard', icon: Home },
    { to: '/admin-dashboard/doctors', label: 'Doctors', icon: Users },
    { to: '/admin-dashboard/appointments', label: 'Appointments', icon: Calendar },
    { to: '/admin-dashboard/records', label: 'Records', icon: FileText },
];


export default function Sidebar() {
    return (
        <aside className="w-[240px] bg-white border-r p-4">
            <div className="mb-6 font-bold text-xl">Admin</div>


            <nav className="space-y-1">
                {items.map((it) => {
                    const Icon = it.icon;
                    return (
                        <NavLink
                            key={it.to}
                            to={it.to}
                            className={({ isActive }) =>
                                `flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 ${isActive ? 'bg-gray-100 font-medium' : ''}`
                            }
                        >
                            <Icon className="w-4 h-4" />
                            <span>{it.label}</span>
                        </NavLink>
                    );
                })}
            </nav>
        </aside>
    );
}