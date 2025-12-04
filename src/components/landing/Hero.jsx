import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Hero() {
    const [menuOpen, setMenuOpen] = useState(false);
    const navigate = useNavigate();

    return (
        <section
            className="
        min-h-screen w-full 
        flex flex-col 
        bg-gradient-to-br 
        from-[#0078D7] to-[#00A2FF]
        text-white
        font-poppins
      "
        >
            {/* NAVBAR */}
            <nav className="flex items-center justify-between px-6 py-4 md:px-16">
                {/* Logo */}
                <div className="flex items-center gap-2">
                    <img
                        src="/quick_apoint_logo.png"
                        alt="QuickApoint Logo"
                        className="w-20 h-20"
                    />
                    <h1 className="text-xl font-semibold tracking-wide">
                        QuickApoint
                    </h1>
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8 text-white/90 font-medium">
                    <a href="/" className="hover:text-white">Home</a>
                    <a href="/features" className="hover:text-white">Features</a>
                    <a href="/pricing" className="hover:text-white">Pricing</a>
                    <a href="/contact" className="hover:text-white">Contact</a>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden"
                    onClick={() => setMenuOpen(true)}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="28"
                        height="28"
                        stroke="white"
                        fill="none"
                        strokeWidth="2"
                    >
                        <path d="M4 6h20" />
                        <path d="M4 12h20" />
                        <path d="M4 18h20" />
                    </svg>
                </button>
            </nav>

            {/* MOBILE NAV */}
            <div
                className={`
          fixed inset-0 bg-white/20 backdrop-blur-lg z-50
          flex flex-col items-center justify-center gap-8
          text-xl text-white transition-transform duration-300
          ${menuOpen ? "translate-x-0" : "-translate-x-full"}
        `}
            >
                <a href="/" onClick={() => setMenuOpen(false)}>Home</a>
                <a href="/features" onClick={() => setMenuOpen(false)}>Features</a>
                <a href="/pricing" onClick={() => setMenuOpen(false)}>Pricing</a>
                <a href="/contact" onClick={() => setMenuOpen(false)}>Contact</a>

                <button
                    onClick={() => setMenuOpen(false)}
                    className="bg-white/20 p-3 rounded-full"
                >
                    ✕
                </button>
            </div>

            {/* HERO CONTENT */}
            <main className="flex flex-1 flex-col items-center justify-center text-center px-6">

                {/* Logo Circle Like Your Image */}
                <div>
                    <img
                        src="/quick_apoint_logo_no_padding.png"
                        alt="QuickApoint"
                        className="w-44 h-44"
                    />
                </div>

                <h2 className="text-4xl md:text-6xl font-bold mt-10 drop-shadow-lg">
                    QuickApoint
                </h2>

                <p className="mt-4 max-w-lg text-white/90 text-base md:text-lg leading-relaxed">
                    The fastest, simplest, and most reliable queue & appointment
                    management system for clinics and hospitals.
                </p>

                {/* Buttons */}
                <div className="flex gap-4 mt-10 flex-wrap justify-center">
                    <button onClick={() => navigate("/user/login")} className="px-8 py-3 bg-white text-[#0078D7] font-semibold rounded-xl shadow-lg active:scale-95 transition">
                        Get Started
                    </button>

                    <button className="px-8 py-3 border border-white text-white rounded-xl active:scale-95 transition">
                        View Pricing
                    </button>
                </div>
            </main>
        </section>
    );
}
