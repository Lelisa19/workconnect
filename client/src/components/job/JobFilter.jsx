import React from "react";

const JobFilter = ({ onFilterChange }) => {
  return (
    <div className="mb-4">
      <input
        type="text"
        placeholder="Search jobs..."
        onChange={(e) => onFilterChange(e.target.value)}
        className="border p-2 w-full rounded"
      />
    </div>
  );
};

export default JobFilter;