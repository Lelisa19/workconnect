import React from "react";

const JobDetails = ({ job }) => {
  if (!job) return <p>Loading...</p>;

  return (
    <div className="p-4 border rounded">
      <h2 className="text-xl font-bold">{job.title}</h2>
      <p className="text-gray-600">{job.location}</p>
      <p className="mt-2">{job.description}</p>
    </div>
  );
};

export default JobDetails;