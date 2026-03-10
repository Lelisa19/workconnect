import React, { useContext, useState, useEffect } from "react";
import { Outlet, useNavigate, useLocation, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import NotificationBell from "../components/common/NotificationBell";

export default function Dashboard() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Redirect logic
  useEffect(() => {
    if (!user) {
      navigate("/login", { replace: true });
      return;
    }

    // Redirect /dashboard root to role dashboard
    if (location.pathname === "/dashboard") {
      navigate(`/dashboard/${user.role}`, { replace: true });
    }
  }, [user, navigate, location.pathname]);

  if (!user) return <p>Loading...</p>;

  // Sidebar links with correct role-based profile route
  const sidebarLinks = () => [
    { label: "My Profile", path: `/dashboard/${user.role}/profile` },
    { label: "Settings", path: "/settings" },
    { label: "Logout", path: "/logout", color: "text-red-600" },
  ];

  // Background color based on role
  const getBgClass = () => {
    switch (user.role) {
      case "admin":
        return "bg-gradient-to-br from-red-50 to-rose-100";
      case "employer":
        return "bg-gradient-to-br from-emerald-50 to-teal-100";
      case "skilled":
        return "bg-gradient-to-br from-blue-50 to-indigo-100";
      case "nonskilled":
        return "bg-gradient-to-br from-yellow-50 to-orange-100";
      default:
        return "bg-slate-100";
    }
  };

  return (
    <div className={`${getBgClass()} min-h-screen flex flex-col sm:flex-row`}>
      {/* ---------------- SIDEBAR ---------------- */}
      <aside
        className={`bg-white shadow-md sm:w-60 flex flex-col sm:min-h-screen ${
          sidebarOpen ? "block" : "hidden"
        } sm:block`}
      >
        <div className="p-4 text-xl font-bold border-b">WorkConnect</div>
        <nav className="flex flex-col p-4 space-y-2">
          {sidebarLinks().map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`px-3 py-2 rounded hover:bg-blue-100 transition ${link.color || ""}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </aside>

      {/* ---------------- MAIN CONTENT ---------------- */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white shadow-md flex justify-between items-center px-4 h-16">
          <button className="sm:hidden text-2xl" onClick={() => setSidebarOpen(!sidebarOpen)}>
            ☰
          </button>
          <div className="flex items-center gap-4">
            <NotificationBell />
            <span className="hidden sm:block font-semibold">{user.name}</span>
          </div>
        </header>

        {/* Nested routes */}
        <main className="flex-1 p-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
}