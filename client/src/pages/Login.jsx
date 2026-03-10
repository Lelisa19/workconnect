import React, { useState, useContext } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

const ADMIN_EMAIL = "admin@gmail.com";
const ADMIN_PASSWORD = "admin123";

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const urlRole = searchParams.get("role") || "skilled";
  const [role, setRole] = useState(urlRole);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Admin shortcut
      if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        login({ email, role: "admin", name: "System Admin" }, "admin-token");
        navigate("/dashboard/admin");
        return;
      }

      // Backend login
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      const { user, token } = res.data; // backend must return { user, token }
      login(user, token);
      navigate(`/dashboard/${user.role}`);
    } catch (err) {
      console.error("Login failed:", err);
      alert(err.response?.data?.message || "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-bold text-center mb-4">
          Login as {role.charAt(0).toUpperCase() + role.slice(1)}
        </h2>

       <input
  type="email"
  placeholder="Email"
  className="w-full p-3 mb-4 border rounded-lg"
  required
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  autoComplete="username"   // ✅ Add this
/>

        <input
  type="password"
  placeholder="Password"
  className="w-full p-3 mb-4 border rounded-lg"
  required
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  autoComplete="current-password"
/>
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-3 rounded-lg font-semibold text-white ${
            loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading ? "Logging in..." : "Login"}
        </button>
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