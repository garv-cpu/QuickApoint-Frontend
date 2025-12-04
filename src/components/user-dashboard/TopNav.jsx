// src/components/dashboard/TopNav.jsx
import React, { useEffect, useState, useRef } from "react";
import { Menu, Plus, User, LogOut } from "lucide-react";
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";

export default function TopNav({ onOpenSidebar, onOpenQueueModal }) {
  const [user, setUser] = useState(null);
  const [showMenu, setShowMenu] = useState(false);
  const auth = getAuth();
  const menuRef = useRef(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
    });
    return () => unsub();
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClick(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    window.location.href = "/user/login";
  };

  return (
    <div className="flex items-center justify-between px-4 py-3 border-b bg-white/60 backdrop-blur-sm relative">

      {/* Mobile Menu */}
      <button
        onClick={onOpenSidebar}
        className="p-2 rounded-md md:hidden hover:bg-gray-100"
      >
        <Menu className="w-6 h-6" />
      </button>

      {/* Title */}
      <h1 className="text-lg md:text-xl font-semibold text-[#005fa8] absolute md:static left-1/2 md:left-auto transform md:transform-none -translate-x-1/2 md:translate-x-0">
        User Dashboard
      </h1>

      {/* Right Side */}
      <div className="flex items-center gap-3">

        {/* Desktop Join Queue */}
        <button
          onClick={onOpenQueueModal}
          className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-[#0078D7] text-white rounded-lg hover:bg-[#005fa8]"
        >
          <Plus className="w-4 h-4" />
          <span className="text-sm">Join Queue</span>
        </button>

        {/* Mobile Join Queue */}
        <button
          onClick={onOpenQueueModal}
          className="sm:hidden p-2 rounded-md bg-[#0078D7] text-white hover:bg-[#005fa8]"
        >
          <Plus className="w-5 h-5" />
        </button>

        {/* Avatar + Info + Dropdown */}
        <div className="relative" ref={menuRef}>
          <div
            className="flex items-center gap-2 cursor-pointer select-none"
            onClick={() => setShowMenu((s) => !s)}
          >
            {/* Avatar */}
            {user?.photoURL ? (
              <img
                src={user.photoURL}
                alt="avatar"
                className="w-10 h-10 rounded-full object-cover"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.target.src = "";
                  e.target.onerror = null;
                }}
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                <User className="w-5 h-5 text-gray-600" />
              </div>
            )}

            {/* User Info */}
            <div className="hidden md:block text-right">
              <div className="text-sm font-medium">{user?.displayName || "User"}</div>
              <div className="text-xs text-gray-500">{user?.email || "No email"}</div>
            </div>
          </div>

          {/* Dropdown Menu */}
          {showMenu && (
            <div className="absolute right-0 mt-2 w-44 bg-white shadow-lg rounded-lg border py-2 z-50">
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-4 py-2 text-left text-sm hover:bg-gray-100"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
 