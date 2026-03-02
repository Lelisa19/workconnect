import React from "react";

const NotificationItem = ({ notification }) => {
  return (
    <div className="border p-2 rounded bg-gray-100">
      <p>{notification.message}</p>
      <small className="text-gray-500">{notification.date}</small>
    </div>
  );
};

export default NotificationItem;