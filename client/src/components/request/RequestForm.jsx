import React, { useState } from "react";

const RequestForm = ({ onSubmit }) => {
  const [jobId, setJobId] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ jobId });
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded">
      <h2 className="text-lg font-bold mb-2">Request Job</h2>
      <input
        type="text"
        placeholder="Job ID"
        value={jobId}
        onChange={(e) => setJobId(e.target.value)}
        className="border p-2 w-full mb-2"
      />
      <button type="submit" className="bg-indigo-600 text-white p-2 rounded">
        Submit Request
      </button>
    </form>
  );
};

export default RequestForm;