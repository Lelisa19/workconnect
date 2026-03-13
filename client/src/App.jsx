import { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";

// Pages
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ProfilePage from "./pages/ProfilePage";
import About from "./pages/About";
import Contact from "./pages/Contact";
import BrowseJobs from "./pages/BrowseJobs";
import ChatPage from "./pages/ChatPage";
import Logout from "./pages/Logout";
import Notifications from "./pages/Notifications";
import Settings from "./pages/Settings";

// Dashboards
import AdminDashboard from "./components/dashboard/AdminDashboard";
import EmployerDashboard from "./components/dashboard/EmployerDashboard";
import SkilledWorkerDashboard from "./components/dashboard/SkilledWorkerDashboard";
import NonSkilledWorkerDashboard from "./components/dashboard/NonSkilledWorkerDashboard";

// Components
import NotificationBell from "./components/common/NotificationBell";
import ProfileLink from "./components/common/ProfileLink"; // New

// Assets
import logo from "./assets/logo.jpg";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">

      {/* ================= HEADER ================= */}
      <header className="bg-white text-gray-900 shadow-md">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="Logo" className="w-10 h-10 rounded-full object-cover object-top border border-gray-300" />
            <span className="text-lg font-semibold tracking-wide">WorkConnect</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden sm:flex items-center gap-6 text-sm">
            <Link to="/" className="hover:text-gray-600 transition">Home</Link>
            <Link to="/jobs" className="hover:text-gray-600 transition">Browse Jobs</Link>
            <Link to="/chat" className="hover:text-gray-600 transition">Chat</Link>
            <Link to="/about" className="hover:text-gray-600 transition">About</Link>
            <Link to="/contact" className="hover:text-gray-600 transition">Contact</Link>
          </nav>

          {/* Right Controls */}
          <div className="hidden sm:flex items-center gap-4">

            {/* Notifications */}
            <Link to="/notifications" className="relative hover:text-gray-600 transition">
              <NotificationBell />
            </Link>

            {/* Auth Links */}
            <Link to="/login" className="text-sm hover:text-gray-600 transition">Login</Link>
            <Link to="/register" className="text-sm hover:text-gray-600 transition">Register</Link>

            {/* Profile Menu */}
            <div className="relative group">
              <div className="w-9 h-9 rounded-full bg-gray-200 flex items-center justify-center cursor-pointer">
                👤
              </div>
              <div className="
                absolute right-0 top-full
                w-44
                bg-white text-gray-700
                rounded-lg shadow-lg
                opacity-0 group-hover:opacity-100
                transition-all duration-200
                pointer-events-none group-hover:pointer-events-auto
              ">
                <ProfileLink />  {/* Dynamic role-based link */}
                <Link to="/settings" className="block px-4 py-2 hover:bg-gray-50">Settings</Link>
                <Link to="/logout" className="block px-4 py-2 hover:bg-gray-50 text-red-500">Logout</Link>
              </div>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="sm:hidden text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="sm:hidden bg-white px-4 pb-3 space-y-2 text-sm border-t border-gray-200">
            <Link to="/" className="block text-gray-700 hover:text-gray-900">Home</Link>
            <Link to="/jobs" className="block text-gray-700 hover:text-gray-900">Browse Jobs</Link>
            <Link to="/chat" className="block text-gray-700 hover:text-gray-900">Chat</Link>
            <Link to="/about" className="block text-gray-700 hover:text-gray-900">About</Link>
            <Link to="/contact" className="block text-gray-700 hover:text-gray-900">Contact</Link>
            <Link to="/login" className="block text-gray-700 hover:text-gray-900">Login</Link>
            <Link to="/register" className="block text-gray-700 hover:text-gray-900">Register</Link>
          </div>
        )}
      </header>

      {/* ================= MAIN ================= */}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="/jobs" element={<BrowseJobs />} />
          <Route path="/chat" element={<ChatPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          {/* Dashboard & Role-based Routes */}
         <Route path="/dashboard" element={<Dashboard />}>
  <Route path="employer" element={<EmployerDashboard />}>
    <Route path="profile" element={<ProfilePage />} />
  </Route>

  <Route path="skilled" element={<SkilledWorkerDashboard />}>
    <Route path="profile" element={<ProfilePage />} />
  </Route>

  <Route path="nonskilled" element={<NonSkilledWorkerDashboard />}>
    <Route path="profile" element={<ProfilePage />} />
  </Route>

  <Route path="admin" element={<AdminDashboard />}>
    <Route path="profile" element={<ProfilePage />} />
  </Route>
</Route>
        </Routes>
      </main>

      {/* ================= FOOTER ================= */}
      <footer className="bg-gray-100 text-gray-700 text-sm py-4 text-center border-t border-gray-200">
        © {new Date().getFullYear()} WorkConnect. All rights reserved.
      </footer>
    </div>
  );
}

export default App;