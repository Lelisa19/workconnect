// client/src/services/jobService.js
import api from "./api.js";

export const getJobs = async (employerEmail = null) => {
  try {
    const params = employerEmail ? { employerEmail } : {};
    const response = await api.get("/jobs", { params });
    return response.data;
  } catch (error) {
    console.error("Error fetching jobs:", error);
    throw error;
  }
};

export const createJob = async (jobData) => {
  try {
    const response = await api.post("/jobs", jobData);
    return response.data;
  } catch (error) {
    console.error("Error creating job:", error);
    throw error;
  }
};

export const getJobById = async (jobId) => {
  try {
    const response = await api.get(`/jobs/${jobId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching job:", error);
    throw error;
  }
};

export default { getJobs, createJob, getJobById };