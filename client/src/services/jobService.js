export const getJobs = () => {
  return JSON.parse(localStorage.getItem("workconnect_jobs") || "[]");
};

export const postJob = (job) => {
  const jobs = getJobs();
  jobs.push(job);
  localStorage.setItem("workconnect_jobs", JSON.stringify(jobs));
  return job;
};
