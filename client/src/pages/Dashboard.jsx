import React, { useContext, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import { Outlet, useNavigate, useLocation } from "react-router-dom";

export default function Dashboard() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    // already inside correct dashboard → do nothing
    if (location.pathname !== "/dashboard") return;

    // redirect only from /dashboard root
    navigate(`/dashboard/${user.role}`);
  }, [user, navigate, location.pathname]);

  if (!user) return null;

  return <Outlet />;
}
