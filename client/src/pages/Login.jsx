import React, { useState, useContext } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const ADMIN_EMAIL = "admin@gmail.com";
const ADMIN_PASSWORD = "admin123";

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // ✅ Get role from URL (Landing passes it)
  const urlRole = searchParams.get("role") || "skilled";
  const [role, setRole] = useState(urlRole);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Admin login
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      login({ email, role: "admin", name: "System Admin" });
      navigate("/dashboard/admin");
      return;
    }

    // ✅ Check existing users
    const users = JSON.parse(localStorage.getItem("workconnect_users")) || [];
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      // ✅ User exists → go to their dashboard
      login(user);
      navigate(`/dashboard/${user.role}`);
    } else {
      // ✅ User doesn't exist → redirect to register with same role and email
      navigate(`/register?role=${role}&email=${email}`);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg"
      >
        <h2 className="text-2xl font-bold text-center mb-4">
          Login as {role.charAt(0).toUpperCase() + role.slice(1)}
        </h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-3 mb-4 border rounded-lg"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 mb-4 border rounded-lg"
          required
        />

        <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold">
          Login
        </button>

        {/* ✅ Manual Register Button */}
        <p className="text-sm text-gray-500 text-center mt-6">
          Don’t have an account?{" "}
          <button
            type="button"
            className="text-blue-600 hover:underline"
            onClick={() => navigate(`/register?role=${role}`)}
          >
            Register
          </button>
        </p>
      </form>
    </div>
  );
}
