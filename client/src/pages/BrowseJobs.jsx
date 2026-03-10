import React from "react";
import { useJobs } from "../context/JobsContext";
import JobCard from "../components/job/JobCard"; // optional: display each job nicely

const BrowseJobs = () => {
  const { jobs, loading } = useJobs();

  if (loading) return <p>Loading jobs...</p>;

  if (jobs.length === 0) return <p>No jobs found.</p>;

  return (
    <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {jobs.map((job) => (
        <JobCard key={job.id} job={job} />
      ))}
    </div>
  );
};

export default BrowseJobs;