import React, { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";

export default function ProfilePage() {
  const { token, user } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch profile data
  useEffect(() => {
    const fetchProfile = async () => {
      if (!token) return;
      try {
        const res = await axios.get("http://localhost:5000/api/users/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setProfile(res.data);
      } catch (err) {
        console.error("Failed to load profile:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [token]);

  if (loading) return <p>Loading profile...</p>;
  if (!profile) return <p>Profile not found or unauthorized</p>;

  // Example dynamic cards based on role
  const roleCards = () => {
    switch (user.role) {
      case "admin":
        return [
          { label: "Total Users", value: 120 },
          { label: "Active Jobs", value: 45 },
          { label: "Pending Approvals", value: 8 },
        ];
      case "employer":
        return [
          { label: "Posted Jobs", value: 10 },
          { label: "Applications Received", value: 25 },
          { label: "Open Positions", value: 4 },
        ];
      case "skilled":
      case "nonskilled":
        return [
          { label: "Completed Jobs", value: 12 },
          { label: "Pending Applications", value: 3 },
          { label: "Notifications", value: 5 },
        ];
      default:
        return [];
    }
  };

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="bg-white p-6 rounded shadow flex items-center gap-4">
        <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center text-3xl font-bold">
          {profile.name?.[0] || profile.company?.[0]}
        </div>
        <div>
          <h1 className="text-2xl font-bold">{profile.name || profile.company}</h1>
          <p className="text-gray-500">{profile.email}</p>
          <p className="text-sm text-gray-400">Role: {profile.role}</p>
        </div>
      </div>

      {/* Skills Section */}
      {profile.skills && profile.skills.length > 0 && (
        <div className="bg-white p-6 rounded shadow">
          <h2 className="font-semibold text-lg mb-2">Skills</h2>
          <p>{profile.skills.join(", ")}</p>
        </div>
      )}

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {roleCards().map((card) => (
          <div key={card.label} className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold text-gray-600">{card.label}</h3>
            <p className="text-xl font-bold">{card.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}