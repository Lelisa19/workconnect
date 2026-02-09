import React, { useState, useEffect, useContext } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Register() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Get role & email from URL (Landing or Login redirect)
  const urlRole = searchParams.get("role") || "skilled";
  const urlEmail = searchParams.get("email") || "";

  const [role, setRole] = useState(urlRole);
  const [email, setEmail] = useState(urlEmail);
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [skills, setSkills] = useState("");
  const [company, setCompany] = useState("");

  // Sync role & email if URL changes
  useEffect(() => {
    if (urlRole) setRole(urlRole);
    if (urlEmail) setEmail(urlEmail);
  }, [urlRole, urlEmail]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("workconnect_users")) || [];

    if (users.find((u) => u.email === email)) {
      alert("User already registered");
      return;
    }

    // Create new user
    const newUser = {
      role,
      email,
      password,
      name: role === "employer" ? company : name,
      skills: role === "skilled" ? skills.split(",").map((s) => s.trim()) : [],
    };

    users.push(newUser);
    localStorage.setItem("workconnect_users", JSON.stringify(users));

    // Save default profile by role
    if (role === "skilled") {
      localStorage.setItem(
        `wc_skilled_profile_${email}`,
        JSON.stringify({
          name,
          email,
          skills: newUser.skills,
          avatar: null,
          availability: "Open to work",
          title: "",
          experience: 0,
        })
      );
    } else if (role === "nonskilled") {
      localStorage.setItem(
        `wc_nonskilled_profile_${email}`,
        JSON.stringify({
          name,
          email,
          avatar: null,
          availability: "Available",
          radius: "Local",
          phone: "",
        })
      );
    } else if (role === "employer") {
      localStorage.setItem(
        `wc_employer_profile_${email}`,
        JSON.stringify({
          name: company,
          email,
          industry: "",
          location: "",
          desc: "",
          logo: null,
        })
      );
    }

    // ✅ Login immediately
    login(newUser);

    // ✅ Navigate to the correct dashboard by role
    navigate(`/dashboard/${role}`);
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

        {/* Name / Company */}
        <input
          type="text"
          placeholder={role === "employer" ? "Company Name" : "Full Name"}
          value={role === "employer" ? company : name}
          onChange={(e) =>
            role === "employer" ? setCompany(e.target.value) : setName(e.target.value)
          }
          className="w-full px-4 py-2 mb-3 border rounded-lg"
          required
        />

        {/* Skills only for Skilled */}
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

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-2 mb-3 border rounded-lg"
          required
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-4 py-2 mb-4 border rounded-lg"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold mb-3"
        >
          Register
        </button>

        {/* Login redirect */}
        <p className="text-center text-sm text-gray-500 mt-2">
          Already have an account?{" "}
          <button
            type="button"
            className="text-blue-600 hover:underline"
            onClick={() => navigate(`/login?role=${role}&email=${email}`)}
          >
            Login
          </button>
        </p>
      </form>
    </div>
  );
}
