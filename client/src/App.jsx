import { useState } from "react";
import { Routes, Route, Link } from "react-router-dom";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import About from "./pages/About";
import Contact from "./pages/Contact";

import AdminDashboard from "./components/dashboard/AdminDashboard";
import EmployerDashboard from "./components/dashboard/EmployerDashboard";
import SkilledWorkerDashboard from "./components/dashboard/SkilledWorkerDashboard";
import NonSkilledWorkerDashboard from "./components/dashboard/NonSkilledWorkerDashboard";

import BrowseJobs from "./pages/BrowseJobs";
import ChatPage from "./pages/ChatPage";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen">

      {/* ---------- Header / Logo ---------- */}
      <header className="bg-blue-600 text-white p-4 flex items-center justify-between shadow-md">
        <Link to="/" className="flex items-center gap-2">
          <img
            src="/logo.jpg"
            alt="Logo"
            className="
              w-12 h-12 sm:w-16 sm:h-16
              rounded-full
              object-cover object-top
              border-2 border-gray-300
              shadow-lg
              transition-transform
              duration-500
              hover:scale-110
              hover:rotate-12
            "
          />
          <span className="text-lg sm:text-xl font-bold">WorkConnect</span>
        </Link>

        {/* ---------- Hamburger Menu Button ---------- */}
        <button
          className="sm:hidden p-2 rounded-md hover:bg-blue-500 focus:outline-none focus:ring"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>

        {/* ---------- Navbar Links ---------- */}
        <nav
          className={`
           flex-col sm:flex-row sm:flex
    w-full sm:w-auto
    bg-blue-600 sm:bg-transparent
    transition-all duration-300
    ${menuOpen ? "flex" : "hidden"}
    sm:space-x-4
    text-center

          `}
        >
          <Link to="/" className="block px-4 py-2 hover:underline">Home</Link>
          <Link to="/jobs" className="block px-4 py-2 hover:underline">Browse Jobs</Link>
          <Link to="/about" className="block px-4 py-2 hover:underline">About</Link>
          <Link to="/contact" className="block px-4 py-2 hover:underline">Contact</Link>
          <Link to="/login" className="block px-4 py-2 hover:underline">Login</Link>
          <Link to="/register" className="block px-4 py-2 hover:underline">Register</Link>
        </nav>
      </header>

      {/* ---------- Main Content ---------- */}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Dashboard parent route */}
          <Route path="/dashboard" element={<Dashboard />}>
            <Route path="admin" element={<AdminDashboard />} />
            <Route path="employer" element={<EmployerDashboard />} />
            <Route path="skilled" element={<SkilledWorkerDashboard />} />
            <Route path="nonskilled" element={<NonSkilledWorkerDashboard />} />
          </Route>

          <Route path="/jobs" element={<BrowseJobs />} />
          <Route path="/chat" element={<ChatPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      {/* ---------- Footer ---------- */}
      <footer className="bg-blue-700 text-white p-4 text-center mt-auto">
        © {new Date().getFullYear()} WorkConnect. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
