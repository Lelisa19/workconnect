import React from "react";

const RequestCard = ({ request }) => {
  return (
    <div className="border p-3 rounded flex justify-between items-center">
      <div>
        <p className="font-bold">{request.userName}</p>
        <p>{request.jobTitle}</p>
        <p className="text-gray-500">{request.status}</p>
      </div>
      <div>
        <button className="bg-green-600 text-white p-1 rounded mr-2">Approve</button>
        <button className="bg-red-600 text-white p-1 rounded">Reject</button>
      </div>
    </div>
  );
};

export default RequestCard;