// services/userService.js
import api from "./api.js";

const userService = {
  // Get current user's general profile
  getUserProfile: async () => {
    try {
      const response = await api.get("/users/profile");
      return response.data;
    } catch (error) {
      console.error("Error fetching user profile:", error);
      throw error;
    }
  },

  // Get user by ID
  getUserById: async (userId) => {
    try {
      const response = await api.get(`/users/${userId}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching user:", error);
      throw error;
    }
  },

  // Get all users (optionally filtered by role)
  getAllUsers: async (role = null) => {
    try {
      const params = role ? { role } : {};
      const response = await api.get("/users", { params });
      return response.data;
    } catch (error) {
      console.error("Error fetching users:", error);
      throw error;
    }
  },

  // Get employer profile by email
  getEmployerProfile: async (email) => {
    try {
      const response = await api.get(`/employers/profile/${email}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching employer profile:", error);
      throw error;
    }
  },

  // Get all employers
  getAllEmployers: async () => {
    return userService.getAllUsers("employer");
  },

  // Get all workers
  getAllWorkers: async () => {
    try {
      const response = await api.get("/workers");
      return response.data;
    } catch (error) {
      console.error("Error fetching workers:", error);
      throw error;
    }
  },

  // Update current user profile
  updateUserProfile: async (data) => {
    try {
      const response = await api.put("/users/profile", data);
      return response.data;
    } catch (error) {
      console.error("Error updating user profile:", error);
      throw error;
    }
  },

  // Update employer profile by email
  updateEmployerProfile: async (email, data) => {
    try {
      const response = await api.put(`/employers/profile/${email}`, data);
      return response.data;
    } catch (error) {
      console.error("Error updating employer profile:", error);
      throw error;
    }
  },
};

export default userService;