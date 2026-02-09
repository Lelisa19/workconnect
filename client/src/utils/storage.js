// utils/storage.js

export const load = (key, defaultValue) => {
  const stored = localStorage.getItem(key);
  return stored ? JSON.parse(stored) : defaultValue;
};

export const save = (key, value) => {
  localStorage.setItem(key, JSON.stringify(value));
};

// For dashboards
export const loadAllUsers = () => load("workconnect_users", []);
export const loadAllJobs = () => load("workconnect_jobs", []);
