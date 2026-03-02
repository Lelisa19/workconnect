import React from "react";
import RequestCard from "./RequestCard";

const RequestList = ({ requests }) => {
  if (!requests || requests.length === 0) return <p>No requests found.</p>;

  return (
    <div className="space-y-2">
      {requests.map((r) => (
        <RequestCard key={r.id} request={r} />
      ))}
    </div>
  );
};

export default RequestList;