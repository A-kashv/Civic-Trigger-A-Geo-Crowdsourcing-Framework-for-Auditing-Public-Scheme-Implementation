// App.jsx
import React, { useState, useEffect } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import { Moon, Sun, Bell, LogOut, Loader2 } from "lucide-react";
import { useTheme } from "./context/ThemeContext";
import { apiFetch, clearAuthSession } from "./api/client";
import RTI from "./pages/RTI";
import MapPage from "./pages/MapPage";
// Page imports
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Admin from "./pages/Admin";
import Report from "./pages/Report";
import Analytics from "./pages/Analytics";
/* ---------- LOADER COMPONENT ---------- */
function Loader() {
  const { darkMode } = useTheme();
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setFadeOut(true), 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`fixed inset-0 flex flex-col items-center justify-center transition-all duration-700 ease-in-out ${
        fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"
      } ${
        darkMode
          ? "bg-gradient-to-b from-[#0b132b] via-[#1c2541] to-[#3a506b] text-white"
          : "bg-gradient-to-b from-[#caf0f8] via-[#ade8f4] to-[#90e0ef] text-[#023047]"
      }`}
    >
      <div
        className={`p-6 rounded-full shadow-2xl backdrop-blur-md border animate-glow ${
          darkMode ? "bg-[#1c2541]/80 border-[#3a506b]" : "bg-white/40 border-white/60"
        }`}
      >
        <Loader2 className={`animate-spin ${darkMode ? "text-[#5bc0be]" : "text-[#0077b6]"}`} size={48} />
      </div>
      <p className={`mt-6 text-lg font-semibold tracking-wide animate-pulse ${darkMode ? "text-[#e0fbfc]" : "text-[#023047]/80"}`}>
        Loading CivicTrigger...
      </p>
    </div>
  );
}

/* ---------- NAVBAR COMPONENT (Glassy + Hide-on-Scroll) ---------- */
function Navbar() {
  const { darkMode, setDarkMode } = useTheme();
  const navigate = useNavigate();
  const [showAlerts, setShowAlerts] = useState(false);
  const [visible, setVisible] = useState(true);
  const [lastScroll, setLastScroll] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;
      if (currentScroll > lastScroll && currentScroll > 60) {
        setVisible(false);
      } else {
        setVisible(true);
      }
      setLastScroll(currentScroll);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScroll]);

  useEffect(() => {
    // keep tab title simple
    document.title = "CivicTrigger";
  }, []);

  const [alerts, setAlerts] = useState([
    { id: 1, title: "Expected Power Outage", message: "Power outage expected in your area today." },
    { id: 2, title: "Road Work Completed", message: "Pothole repairs in your locality are complete." },
  ]);

  useEffect(() => {
    apiFetch("/api/alerts")
      .then((data) => {
        if (Array.isArray(data.alerts) && data.alerts.length > 0) {
          setAlerts(data.alerts);
        }
      })
      .catch(() => {});
  }, []);

  const handleLogout = async () => {
    clearAuthSession();
    navigate("/login");
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full flex justify-between items-center px-8 md:px-10 py-3 z-50 border-b transition-all duration-500 shadow-lg
        ${visible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"}
        ${darkMode ? "bg-[#1c2541]/60 border-[#3a506b]/50 text-white" : "bg-white/30 border-white/40 text-[#023047]"}`}
      style={{ backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)" }}
    >
      {/* Logo / Home */}
      <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate("/")}>
        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold shadow-sm ${darkMode ? "bg-[#3a506b]" : "bg-white/50"}`}>
          CT
        </div>
        <h1 className="font-semibold text-lg md:text-xl">CivicTrigger</h1>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4 md:gap-6">
        <Link to="/" className={`hidden md:inline transition hover:opacity-80 ${darkMode ? "text-[#e0fbfc]" : "text-[#023047]"}`}>
          Home
        </Link>

        {/* Alerts */}
        <div className="relative">
          <button onClick={() => setShowAlerts(!showAlerts)} className="p-2 rounded-full hover:bg-white/10 transition relative" title="View Alerts">
            <Bell size={18} />
            <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-purple-500 rounded-full animate-pulse"></span>
          </button>

          {showAlerts && (
            <div className={`absolute right-0 mt-3 w-80 p-4 rounded-2xl shadow-xl backdrop-blur-lg animate-fadeIn border
                ${darkMode ? "bg-[#1c2541]/95 border-[#3a506b] text-white" : "bg-white/95 border-white/40 text-[#023047]"}`}>
              <div className="flex justify-between items-center mb-2">
                <h3 className="font-semibold">Alerts</h3>
                <span className="text-xs bg-purple-500 text-white px-2 py-1 rounded-full">{alerts.length} New</span>
              </div>

              <div className="space-y-3">
                {alerts.map((alert) => (
                  <div key={alert.id} className={`p-3 rounded-lg ${darkMode ? "bg-[#3a506b]/60" : "bg-[#e6f7fb]/60"}`}>
                    <p className="font-semibold">{alert.title}</p>
                    <p className="text-sm opacity-80">{alert.message}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Dark mode */}
        <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-full hover:bg-white/10 transition" title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}>
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Logout */}
        <button onClick={handleLogout} className={`flex items-center gap-2 px-3 py-1.5 rounded-md font-medium transition ${darkMode ? "hover:bg-[#3a506b]/80 text-[#e0fbfc]" : "hover:bg-white/40 text-[#023047]"}`} title="Logout">
          <LogOut size={16} />
          <span className="hidden md:inline">Logout</span>
        </button>
      </div>
    </nav>
  );
}

/* ---------- LANDING PAGE ---------- */
function Landing() {
  const { darkMode } = useTheme();
  const [stats, setStats] = useState({
    reportsSubmitted: 8,
    schemesAudited: 8,
    rtisFiled: 1,
  });

  useEffect(() => {
    apiFetch("/api/analytics/public")
      .then((data) => {
        if (data && typeof data.reportsSubmitted === "number") {
          setStats(data);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div
      className={`flex flex-col items-center justify-center text-center min-h-screen px-6 py-20 space-y-10 animate-fadeIn ${
        darkMode ? "bg-gradient-to-b from-[#0b132b] via-[#1c2541] to-[#3a506b] text-white" : "bg-gradient-to-b from-[#caf0f8] via-[#ade8f4] to-[#90e0ef] text-[#023047]"
      }`}
    >
      <h1 className="text-5xl md:text-6xl font-extrabold drop-shadow-lg animate-fadeScale">Empowering Civic Reporting</h1>

      <p className={`max-w-2xl text-lg md:text-xl leading-relaxed animate-slideUp ${darkMode ? "text-[#e0fbfc]/90" : "text-[#023047]/80"}`}>
        <span className={`font-semibold ${darkMode ? "text-[#5bc0be]" : "text-[#023047]"}`}>CivicTrigger</span>{" "}
        helps citizens voice issues, track progress, and strengthen transparency. <br />
        <span className={`${darkMode ? "text-[#3edbf0]" : "text-[#03506f]"}`}>Simple. Smart. Civic.</span>
      </p>

      <div className="flex gap-6 mb-6 animate-fadeScale">
        <Link to="/login" className={`px-8 py-3 rounded-xl font-semibold shadow-lg glow-btn transition-all duration-300 ${darkMode ? "bg-[#3a506b] hover:bg-[#5bc0be] text-white" : "bg-white/40 hover:bg-white/60 text-[#023047]"}`}>
          Login
        </Link>
        <Link to="/signup" className={`px-8 py-3 rounded-xl font-semibold shadow-lg glow-btn transition-all duration-300 ${darkMode ? "bg-[#3a506b] hover:bg-[#5bc0be] text-white" : "bg-white/30 hover:bg-white/50 text-[#023047]"}`}>
          Sign Up
        </Link>
      </div>

      <div className={`flex gap-10 md:gap-20 animate-slideUp ${darkMode ? "text-[#e0fbfc]" : "text-[#023047]"}`}>
        <div className="text-center">
          <div className="text-3xl font-bold">{stats.reportsSubmitted}</div>
          <div className="text-sm">Reports Submitted</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold">{stats.schemesAudited}</div>
          <div className="text-sm">Schemes Audited</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold">{stats.rtisFiled}</div>
          <div className="text-sm">RTIs Filed</div>
        </div>
      </div>

      <p className={`mt-12 italic text-sm max-w-xl animate-fadeIn ${darkMode ? "text-[#5bc0be]" : "text-[#03506f]"}`}>“Empowering citizens. Enabling accountability. Enhancing democracy.”</p>
    </div>
  );
}

/* ---------- APP STRUCTURE ---------- */
export default function App() {
  const { darkMode } = useTheme();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  return (
    <div
      className={`min-h-screen transition-colors duration-700 ${darkMode ? "bg-gradient-to-b from-[#0b132b] via-[#1c2541] to-[#3a506b] text-white" : "bg-gradient-to-b from-[#caf0f8] via-[#ade8f4] to-[#90e0ef] text-[#023047]"}`}
    >
      <Navbar />
      <div className="pt-20">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/report" element={<Report />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/rti" element={<RTI />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/analytics" element={<Analytics />} />
        </Routes>
      </div>
    </div>
  );
}
