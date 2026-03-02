import React from "react";
import NotificationItem from "./NotificationItem";

const NotificationList = ({ notifications }) => {
  if (!notifications || notifications.length === 0) return <p>No notifications.</p>;

  return (
    <div className="space-y-2">
      {notifications.map((n) => (
        <NotificationItem key={n.id} notification={n} />
      ))}
    </div>
  );
};

export default NotificationList;