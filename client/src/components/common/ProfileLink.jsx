import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";

const ProfileLink = () => {
  const { user } = useContext(AuthContext);
  if (!user) return null;

  const path = `/dashboard/${user.role}/profile`; // ✅ correct nested route

  return (
    <Link to={path} className="block px-4 py-2 hover:bg-gray-50">
      Profile
    </Link>
  );
};

export default ProfileLink;