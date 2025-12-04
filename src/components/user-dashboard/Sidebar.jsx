import React from "react";
import { Calendar, Clock, User, Stethoscope, Settings, Menu, X, ListOrdered, Ticket } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

function clsx(...parts) {
  return parts.filter(Boolean).join(" ");
}

const items = [
  { id: "/user-dashboard", label: "Overview", icon: Calendar },
  { id: "/user-dashboard/appointments", label: "Appointments", icon: Clock },
  { id: "/user-dashboard/records", label: "Records", icon: User },
  { id: "/user-dashboard/queue", label: "Queue", icon: ListOrdered },
  { id: "/user-dashboard/tokens", label: "Tokens", icon: Ticket },
  { id: "/user-dashboard/doctors", label: "Doctors", icon: Stethoscope },
  // { id: "/user-dashboard/settings", label: "Settings", icon: Settings },
];

export default function Sidebar({ collapsed, mobileOpen, setMobileOpen }) {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <>
      {/* 🔵 MOBILE BACKDROP */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 md:hidden z-40"
          onClick={() => setMobileOpen(false)}
        ></div>
      )}

      {/* 🔵 SIDEBAR */}
      <div
        className={clsx(
          "h-full border-r bg-white shadow-sm flex flex-col transition-all duration-300 z-50",
          collapsed ? "w-20" : "w-64",
          "md:relative",
          "fixed md:flex top-0 left-0 h-screen",
          mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        )}
      >
        {/* MOBILE CLOSE BUTTON */}
        <div className="absolute top-4 right-4 md:hidden">
          <button onClick={() => setMobileOpen(false)}>
            <X className="w-6 h-6 text-gray-700" />
          </button>
        </div>

        {/* LOGO */}
        <div className="p-5 flex items-center gap-3 border-b">
          <img
            src="/quick_apoint_logo_no_padding.png"
            alt="QuickApoint"
            className="w-10 h-10"
          />
          {!collapsed && (
            <h1 className="text-xl font-semibold text-[#005fa8]">
              QuickApoint
            </h1>
          )}
        </div>

        {/* NAV */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-2">
          {items.map((it) => {
            const isActive = location.pathname === it.id;

            return (
              <button
                key={it.id}
                onClick={() => {
                  navigate(it.id);
                  setMobileOpen(false); // auto close on mobile
                }}
                className={clsx(
                  "w-full flex items-center gap-4 px-4 py-3 rounded-xl text-gray-700 font-medium transition",
                  "hover:bg-[#eaf5ff]",
                  isActive && "bg-[#e0f0ff] text-[#005fa8]"
                )}
              >
                <it.icon className={clsx("w-5 h-5", isActive && "text-[#005fa8]")} />
                {!collapsed && <span>{it.label}</span>}
              </button>
            );
          })}
        </div>

        {/* FOOTER */}
        <div className="p-4 text-xs text-gray-500 border-t">
          v1.0 — QuickApoint
        </div>
      </div>
    </>
  );
}
