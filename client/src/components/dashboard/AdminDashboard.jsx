import React, { useEffect, useState } from "react";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    // Fetch all users and jobs from localStorage (simulate database)
    const storedUsers = JSON.parse(localStorage.getItem("workconnect_users")) || [];
    const storedJobs = JSON.parse(localStorage.getItem("workconnect_jobs")) || [];
    setUsers(storedUsers);
    setJobs(storedJobs);
  }, []);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>

      <section>
        <h2 className="text-2xl font-semibold mb-2">Users</h2>
        {users.length === 0 ? (
          <p className="text-gray-500">No users registered yet.</p>
        ) : (
          <ul className="border rounded p-4 space-y-2">
            {users.map((user, i) => (
              <li key={i} className="flex justify-between">
                <span>{user.email} ({user.role})</span>
                <span>Status: {user.active ? "Active" : "Suspended"}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-2">Jobs</h2>
        {jobs.length === 0 ? (
          <p className="text-gray-500">No job postings yet.</p>
        ) : (
          <ul className="border rounded p-4 space-y-2">
            {jobs.map((job, i) => (
              <li key={i} className="flex justify-between">
                <span>{job.title} ({job.category})</span>
                <span>Posted by: {job.employerEmail}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
