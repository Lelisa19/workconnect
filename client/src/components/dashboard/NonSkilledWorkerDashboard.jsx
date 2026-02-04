import React, { useEffect, useState } from "react";

export default function NonSkilledWorkerDashboard() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    const storedJobs = JSON.parse(localStorage.getItem("workconnect_jobs")) || [];
    setJobs(storedJobs.filter(job => job.category === "nonskilled"));
  }, []);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">Non-Skilled Worker Dashboard</h1>
      <p>View nearby jobs, accept shifts, and manage your availability.</p>

      <section>
        <h2 className="text-2xl font-semibold mb-2">Available Jobs / Shifts</h2>
        {jobs.length === 0 ? (
          <p className="text-gray-500">No non-skilled jobs available.</p>
        ) : (
          <ul className="border rounded p-4 space-y-2">
            {jobs.map(job => (
              <li key={job.id} className="flex justify-between">
                <span>{job.title}</span>
                <button
                  className="bg-green-500 text-white px-2 rounded hover:bg-green-600"
                  onClick={() => alert(`Accepted shift: ${job.title}`)}
                >
                  Accept
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
