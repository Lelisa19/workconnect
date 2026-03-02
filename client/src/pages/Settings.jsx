import React, { useState, useEffect } from "react";
import io from "socket.io-client";

const socket = io("http://localhost:5000"); // connect to backend

export default function Settings({ userId }) {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" }); // {text, type: 'success'|'error'}
  const [profile, setProfile] = useState({
    email: "", name: "", notifications: true, theme: "light", profilePic: ""
  });
  const [passwords, setPasswords] = useState({ current: "", new: "" });
  const [avatarFile, setAvatarFile] = useState(null);

  useEffect(() => {
    if (!userId) return;
    const fetchProfile = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/users/${userId}`);
        const data = await res.json();
        setProfile(data);
      } catch {
        setMessage({ text: "Failed to load profile", type: "error" });
      }
    };
    fetchProfile();

    // Socket.IO for live notifications toggle
    socket.on("notificationUpdate", (data) => {
      if (data.userId === userId) setProfile(prev => ({ ...prev, notifications: data.notifications }));
    });

    return () => socket.off("notificationUpdate");
  }, [userId]);

  // Utility to display success/error messages
  const showMessage = (text, type = "success") => {
    setMessage({ text, type });
    setTimeout(() => setMessage({ text: "", type: "" }), 5000); // hide after 5s
  };

  // Profile update
  const handleUpdateProfile = async () => {
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:5000/api/users/${userId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile)
      });
      const data = await res.json();
      if (res.ok) showMessage(data.message || "Profile updated successfully", "success");
      else showMessage(data.message || "Failed to update profile", "error");

      // Emit socket event for notifications change
      socket.emit("notificationChange", { userId, notifications: profile.notifications });
    } catch {
      showMessage("Failed to update profile", "error");
    } finally { setLoading(false); }
  };

  // Change password
  const handleChangePassword = async () => {
    if (!passwords.current || !passwords.new) return showMessage("Fill both password fields", "error");
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:5000/api/users/${userId}/change-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(passwords)
      });
      const data = await res.json();
      if (res.ok) showMessage(data.message || "Password changed successfully", "success");
      else showMessage(data.message || "Failed to change password", "error");
      setPasswords({ current: "", new: "" });
    } catch {
      showMessage("Failed to change password", "error");
    } finally { setLoading(false); }
  };

  // Deactivate account
  const handleDeactivate = async () => {
    if (!window.confirm("Are you sure?")) return;
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:5000/api/users/${userId}/deactivate`, { method: "POST" });
      const data = await res.json();
      if (res.ok) showMessage(data.message || "Account deactivated successfully", "success");
      else showMessage(data.message || "Failed to deactivate account", "error");
    } catch {
      showMessage("Failed to deactivate account", "error");
    } finally { setLoading(false); }
  };

  // Upload profile picture
  const handleUploadAvatar = async () => {
    if (!avatarFile) return showMessage("Select a file first", "error");
    const formData = new FormData();
    formData.append("avatar", avatarFile);
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:5000/api/users/${userId}/upload-avatar`, {
        method: "POST",
        body: formData
      });
      const data = await res.json();
      if (res.ok) {
        setProfile(prev => ({ ...prev, profilePic: data.avatarUrl }));
        showMessage(data.message || "Profile picture uploaded", "success");
      } else showMessage(data.message || "Failed to upload avatar", "error");
    } catch {
      showMessage("Failed to upload avatar", "error");
    } finally { setLoading(false); }
  };

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <h1 className="text-2xl font-semibold">Settings</h1>

      {/* Profile Section */}
      <div className="bg-white p-4 rounded shadow border space-y-4">
        <h2 className="font-medium">Profile</h2>
        {profile.profilePic && (
          <img src={`http://localhost:5000${profile.profilePic}`} alt="avatar" className="w-20 h-20 rounded-full mb-2"/>
        )}
        <input type="file" onChange={e => setAvatarFile(e.target.files[0])} />
        <button onClick={handleUploadAvatar} disabled={loading} className="text-blue-600 hover:underline">Upload Avatar</button>
        <input type="text" placeholder="Name" value={profile.name} onChange={e => setProfile({...profile, name: e.target.value})} className="border px-2 py-1 w-full"/>
        <input type="email" placeholder="Email" value={profile.email} onChange={e => setProfile({...profile, email: e.target.value})} className="border px-2 py-1 w-full mt-1"/>
        <label className="flex items-center mt-1">
          <input type="checkbox" checked={profile.notifications} onChange={() => setProfile({...profile, notifications: !profile.notifications})}/>
          <span className="ml-2">Notifications</span>
        </label>
        <select value={profile.theme} onChange={e => setProfile({...profile, theme: e.target.value})} className="border px-2 py-1 mt-1">
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
        <button onClick={handleUpdateProfile} disabled={loading} className="mt-2 text-blue-600 hover:underline">Update Profile</button>
      </div>

      {/* Change Password Section */}
      <div className="bg-white p-4 rounded shadow border space-y-4">
        <h2 className="font-medium">Change Password</h2>
        <input type="password" placeholder="Current Password" value={passwords.current} onChange={e => setPasswords({...passwords, current: e.target.value})} className="border px-2 py-1 w-full"/>
        <input type="password" placeholder="New Password" value={passwords.new} onChange={e => setPasswords({...passwords, new: e.target.value})} className="border px-2 py-1 w-full mt-1"/>
        <button onClick={handleChangePassword} disabled={loading} className="mt-2 text-blue-600 hover:underline">Change Password</button>
      </div>

      {/* Danger Zone */}
      <div className="bg-red-50 p-4 rounded border">
        <h2 className="font-medium text-red-700">Danger Zone</h2>
        <button onClick={handleDeactivate} disabled={loading} className="text-red-600 hover:underline">Deactivate Account</button>
      </div>

      {/* Message display */}
      {message.text && (
        <div className={`p-2 rounded ${message.type === "success" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
          {message.text}
        </div>
      )}
    </div>
  );
}