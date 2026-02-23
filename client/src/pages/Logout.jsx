import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    // Clear auth data
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    // Redirect to landing
    navigate("/");
  }, [navigate]);

  return (
    <div className="p-6 text-center">
      <p className="text-sm text-gray-500">Logging out...</p>
    </div>
  );
}