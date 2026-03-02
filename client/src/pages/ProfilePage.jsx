import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../context/AuthContext";
import ProfileForm from "../components/profile/ProfileForm";
import userService from "../services/userService";

const ProfilePage = () => {
  const { user, setUser } = useContext(AuthContext); // current logged-in user
  const [loading, setLoading] = useState(true);
  const [profileData, setProfileData] = useState(null);

  // Load user profile
  useEffect(() => {
    if (!user) return;

    const fetchProfile = async () => {
      // Fetch profile based on role
      let data;
      if (user.role === "employer") {
        data = await userService.getEmployerProfile(user.id);
      } else if (user.role === "skilled" || user.role === "nonskilled") {
        data = await userService.getWorkerProfile(user.id);
      } else {
        data = await userService.getUserProfile(user.id);
      }
      setProfileData(data);
      setLoading(false);
    };

    fetchProfile();
  }, [user]);

  // Update profile
  const handleUpdate = async (updatedData) => {
    let updatedUser;
    if (user.role === "employer") {
      updatedUser = await userService.updateEmployerProfile(user.id, updatedData);
    } else if (user.role === "skilled" || user.role === "nonskilled") {
      updatedUser = await userService.updateWorkerProfile(user.id, updatedData);
    } else {
      updatedUser = await userService.updateUserProfile(user.id, updatedData);
    }

    setUser(updatedUser);
    setProfileData(updatedUser);
    alert("Profile updated successfully!");
  };

  if (loading) return <p>Loading profile...</p>;
  if (!profileData) return <p>No profile data found.</p>;

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h2 className="text-xl font-semibold mb-4">My Profile ({user.role})</h2>
      <ProfileForm user={profileData} onUpdate={handleUpdate} />
    </div>
  );
};

export default ProfilePage;