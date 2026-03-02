// client/src/services/notificationService.js

export const getNotifications = () => {
  return JSON.parse(localStorage.getItem("notifications") || "[]");
};

export const addNotification = (notification) => {
  const notifications = getNotifications();
  notifications.push(notification);
  localStorage.setItem("notifications", JSON.stringify(notifications));
  return notification;
};

export default { getNotifications, addNotification };