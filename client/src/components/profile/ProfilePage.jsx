import React from "react";
import ProfileForm from "./ProfileForm";

const ProfilePage = ({ user, onUpdate }) => {
  if (!user) return <p>Loading...</p>;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">My Profile</h1>
      <ProfileForm user={user} onUpdate={onUpdate} />
    </div>
  );
};

export default ProfilePage;