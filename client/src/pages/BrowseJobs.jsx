import React, { useState, useEffect } from "react";
import JobList from "../components/job/JobList";
import { loadAllJobs } from "../utils/storage";

export default function BrowseJobs() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const allJobs = loadAllJobs() || []; // load jobs saved by employers
    setJobs(allJobs);
  }, []);

  return (
    <div className="p-6 min-h-screen bg-slate-50">
      <h1 className="text-3xl font-bold mb-4 text-center">Available Jobs</h1>
      {jobs.length === 0 ? (
        <p className="text-center text-gray-500">No jobs posted yet.</p>
      ) : (
        <JobList jobs={jobs} />
      )}
    </div>
  );
}
