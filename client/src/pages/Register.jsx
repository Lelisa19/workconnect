import React, { useState, useContext, useEffect } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Register() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // ✅ READ ROLE FROM URL
  const urlRole = searchParams.get("role");
  const [role, setRole] = useState(urlRole || "skilled");

  // form states
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [skills, setSkills] = useState("");
  const [company, setCompany] = useState("");

  // ✅ SYNC ROLE IF URL CHANGES
  useEffect(() => {
    if (urlRole) {
      setRole(urlRole);
    }
  }, [urlRole]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("workconnect_users")) || [];

    if (users.find((u) => u.email === email)) {
      alert("User already registered");
      return;
    }

    const newUser = {
      role,
      email,
      password,
      name: role === "employer" ? company : name,
      skills: role === "skilled"
        ? skills.split(",").map((s) => s.trim())
        : [],
    };

    users.push(newUser);
    localStorage.setItem("workconnect_users", JSON.stringify(users));

    // ✅ CREATE DEFAULT PROFILES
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
    }

    if (role === "nonskilled") {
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
    }

    if (role === "employer") {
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

    // ✅ LOGIN IMMEDIATELY
    login(newUser);

    // ✅ REDIRECT CORRECTLY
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

        {/* ROLE SWITCH (optional but kept) */}
        <div className="flex justify-between mb-4">
          {["skilled", "nonskilled", "employer"].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRole(r)}
              className={`px-3 py-2 rounded-lg text-sm font-semibold ${
                role === r
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200"
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        {/* NAME / COMPANY */}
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

        {/* SKILLS */}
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

        {/* EMAIL */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-2 mb-3 border rounded-lg"
          required
        />

        {/* PASSWORD */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-4 py-3 mb-4 border rounded-lg"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700"
        >
          Register
        </button>

        <p className="text-center text-sm text-gray-500 mt-5">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 hover:underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
