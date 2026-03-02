import React from "react";
import { useNotifications } from "../../context/NotificationContext";

const NotificationBell = () => {
  const { unreadCount } = useNotifications();

  return (
    <div className="relative cursor-pointer">
      <span role="img" aria-label="notifications">
        🔔
      </span>
      {unreadCount > 0 && (
        <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
          {unreadCount}
        </span>
      )}
    </div>
  );
};

export default NotificationBell;