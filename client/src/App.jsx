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
  return (
    <div className="flex flex-col min-h-screen">

      {/* ---------- Header / Logo ---------- */}
      <header className="bg-blue-600 text-white p-4 flex items-center justify-between shadow-md">
        <Link to="/" className="flex items-center gap-2">
<img
  src="/logo.jpg"
  alt="Logo"
  className="
    w-16 h-16              /* size */
    rounded-full           /* circle */
    object-cover object-top
    border-2 border-gray-300
    shadow-lg
    transition-transform    /* smooth animation */
    duration-500           /* animation duration */
    hover:scale-110         /* grow on hover */
    hover:rotate-12         /* slight rotation on hover */
  "
/>          <span className="text-xl font-bold">WorkConnect</span>
        </Link>

        {/* ---------- Navbar Links ---------- */}
        <nav className="space-x-4">
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/jobs" className="hover:underline">Browse Jobs</Link>
          <Link to="/about" className="hover:underline">About</Link>
          <Link to="/contact" className="hover:underline">Contact</Link>
          <Link to="/login" className="hover:underline">Login</Link>
          <Link to="/register" className="hover:underline">Register</Link>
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
