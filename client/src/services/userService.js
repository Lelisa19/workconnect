// services/userService.js

const API_URL = "/api"; // Replace with your backend API base URL

const userService = {
  // Get current user's general profile
  getUserProfile: async (userId) => {
    const res = await fetch(`${API_URL}/users/${userId}`);
    if (!res.ok) throw new Error("Failed to fetch user profile");
    return res.json();
  },

  // Get employer profile
  getEmployerProfile: async (userId) => {
    const res = await fetch(`${API_URL}/employers/${userId}`);
    if (!res.ok) throw new Error("Failed to fetch employer profile");
    return res.json();
  },

  // Get worker profile (skilled or nonskilled)
  getWorkerProfile: async (userId) => {
    const res = await fetch(`${API_URL}/workers/${userId}`);
    if (!res.ok) throw new Error("Failed to fetch worker profile");
    return res.json();
  },

  // Update functions
  updateUserProfile: async (userId, data) => {
    const res = await fetch(`${API_URL}/users/${userId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Failed to update user profile");
    return res.json();
  },

  updateEmployerProfile: async (userId, data) => {
    const res = await fetch(`${API_URL}/employers/${userId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Failed to update employer profile");
    return res.json();
  },

  updateWorkerProfile: async (userId, data) => {
    const res = await fetch(`${API_URL}/workers/${userId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Failed to update worker profile");
    return res.json();
  },
};

export default userService;