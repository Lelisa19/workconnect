import React, { useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { Outlet, useNavigate, useLocation } from "react-router-dom";

export default function Dashboard() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  // 🔒 EXISTING LOGIC — unchanged
  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    if (location.pathname !== "/dashboard") return;

    navigate(`/dashboard/${user.role}`);
  }, [user, navigate, location.pathname]);

  // 🎨 NEW: background based on dashboard route (SAFE ADD)
  useEffect(() => {
    let bg = "bg-slate-100";

    if (location.pathname.includes("/dashboard/admin")) {
      bg = "bg-gradient-to-br from-red-50 to-rose-100";
    } else if (location.pathname.includes("/dashboard/employer")) {
      bg = "bg-gradient-to-br from-emerald-50 to-teal-100";
    } else if (location.pathname.includes("/dashboard/skilled")) {
      bg = "bg-gradient-to-br from-blue-50 to-indigo-100";
    } else if (location.pathname.includes("/dashboard/nonskilled")) {
      bg = "bg-gradient-to-br from-yellow-50 to-orange-100";
    }

    document.body.className = `${bg} min-h-screen`;

    return () => {
      document.body.className = "";
    };
  }, [location.pathname]);

  if (!user) return null;

  return <Outlet />;
}
