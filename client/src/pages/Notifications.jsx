import React from "react";
import { useNotifications } from "../context/NotificationContext";
import NotificationList from "../components/notifications/NotificationList";

const Notifications = () => {
  const { notifications, markAsRead } = useNotifications();

  if (!notifications) return <p>Loading notifications...</p>;
  if (notifications.length === 0) return <p>No notifications yet.</p>;

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h2 className="text-xl font-semibold mb-4">Notifications</h2>
      <NotificationList
        notifications={notifications}
        onMarkAsRead={markAsRead}
      />
    </div>
  );
};

export default Notifications;