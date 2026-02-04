import React from "react";

export default function JobCard({ job }) {
  return (
    <div className="border p-4 rounded-lg shadow hover:shadow-lg transition mb-4">
      <h2 className="text-xl font-semibold">{job.title}</h2>
      <p className="text-gray-600">{job.company}</p>
      <p className="text-gray-500">{job.location}</p>
    </div>
  );
}
