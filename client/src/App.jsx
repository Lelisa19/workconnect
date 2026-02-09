import { Routes, Route, Link } from "react-router-dom";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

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
          <img src="/logo.png" alt="Logo" className="w-10 h-10 object-contain" />
          <span className="text-xl font-bold">WorkConnect</span>
        </Link>
        <nav className="space-x-4">
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/jobs" className="hover:underline">Browse Jobs</Link>
          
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
