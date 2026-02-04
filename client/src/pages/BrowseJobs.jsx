import React, { useState, useEffect } from "react";
import JobList from "../components/job/JobList";

export default function BrowseJobs() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    // Replace with real API
    setJobs([
      { id: 1, title: "Frontend Developer", company: "Tech Corp", location: "Addis Ababa" },
      { id: 2, title: "Waiter", company: "Hotel XYZ", location: "Bahir Dar" },
    ]);
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Available Jobs</h1>
      <JobList jobs={jobs} />
    </div>
  );
}
