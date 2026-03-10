// client/src/services/api.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api", // adjust your server port
  withCredentials: true,
});

// Optional: add auth token if using JWT in localStorage
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("workconnect_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;