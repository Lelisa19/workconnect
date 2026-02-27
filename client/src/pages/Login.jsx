import React, { useState, useContext } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";

const ADMIN_EMAIL = "admin@gmail.com";
const ADMIN_PASSWORD = "admin123";

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Role from URL (default to skilled)
  const urlRole = searchParams.get("role") || "skilled";
  const [role, setRole] = useState(urlRole);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 1️⃣ Admin login
      if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
        login({ email, role: "admin", name: "System Admin" });
        navigate("/dashboard/admin");
        return;
      }

      // 2️⃣ Login via backend API
      const res = await axios.post("/api/auth/login", { email, password });
      const user = res.data.user;

      if (user) {
        login(user);
        navigate(`/dashboard/${user.role}`);
      } else {
        // 3️⃣ User not found → redirect to register
        navigate(`/register?role=${role}&email=${email}`);
      }
    } catch (err) {
      console.error("Login failed:", err);
      alert("Invalid email or password. Please try again.");
    } finally {
      setLoading(false);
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

        <button
          type="submit"
          className={`w-full py-3 rounded-lg font-semibold text-white ${
            loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
          }`}
          disabled={loading}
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

        {/* Role switcher */}
        <div className="flex justify-center mt-4 gap-3">
          {["skilled", "nonskilled", "employer"].map((r) => (
            <button
              key={r}
              type="button"
              className={`px-3 py-1 rounded-full text-sm ${
                role === r ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700"
              }`}
              onClick={() => setRole(r)}
            >
              {r.charAt(0).toUpperCase() + r.slice(1)}
            </button>
          ))}
        </div>
      </form>
    </div>
  );
}