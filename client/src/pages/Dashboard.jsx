import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { Outlet, useNavigate } from "react-router-dom";

export default function Dashboard() {
  const { user } = useContext(AuthContext);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(false);

    // Redirect to the correct nested route based on user role
    if (user) {
      switch (user.role) {
        case "admin":
          navigate("admin");
          break;
        case "employer":
          navigate("employer");
          break;
        case "skilled":
          navigate("skilled");
          break;
        case "nonskilled":
          navigate("nonskilled");
          break;
        default:
          break;
      }
    }
  }, [user, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-500">Loading...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-red-600">Access denied. Please login first.</p>
      </div>
    );
  }

  // Render nested route here
  return <Outlet />;
}
