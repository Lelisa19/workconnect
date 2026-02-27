import React, { useState, useEffect, useContext } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";

export default function Register() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const urlRole = searchParams.get("role") || "skilled";
  const urlEmail = searchParams.get("email") || "";

  const [role, setRole] = useState(urlRole);
  const [email, setEmail] = useState(urlEmail);
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [skills, setSkills] = useState("");
  const [company, setCompany] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (urlRole) setRole(urlRole);
    if (urlEmail) setEmail(urlEmail);
  }, [urlRole, urlEmail]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", {
        role,
        email,
        password,
        name,
        skills,
        company,
      });

      login(res.data); // save to AuthContext
      navigate(`/dashboard/${role}`);

    } catch (error) {
      alert(error.response?.data?.message || "Registration failed");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg"
      >
        <h2 className="text-2xl font-bold text-center mb-4">
          Register as {role.charAt(0).toUpperCase() + role.slice(1)}
        </h2>

        <input
          type="text"
          placeholder={role === "employer" ? "Company Name" : "Full Name"}
          value={role === "employer" ? company : name}
          onChange={(e) =>
            role === "employer"
              ? setCompany(e.target.value)
              : setName(e.target.value)
          }
          className="w-full px-4 py-2 mb-3 border rounded-lg"
          required
        />

        {role === "skilled" && (
          <input
            type="text"
            placeholder="Skills (comma separated)"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            className="w-full px-4 py-2 mb-3 border rounded-lg"
            required
          />
        )}

        <input
          type="email"
          placeholder="Email"
          value={email || ""}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-2 mb-3 border rounded-lg"
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password || ""}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-4 py-2 mb-4 border rounded-lg"
          required
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold mb-3"
        >
          {loading ? "Registering..." : "Register"}
        </button>

        <p className="text-center text-sm text-gray-500 mt-2">
          Already have an account?{" "}
          <button
            type="button"
            className="text-blue-600 hover:underline"
            onClick={() =>
              navigate(`/login?role=${role}&email=${email}`)
            }
          >
            Login
          </button>
        </p>
      </form>
    </div>
  );
}