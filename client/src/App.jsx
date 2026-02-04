import { Routes, Route } from "react-router-dom";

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
  );
}

export default App;
