import React from "react";

const MessageItem = ({ message, isOwn }) => {
  return (
    <div className={`p-2 rounded my-1 ${isOwn ? "bg-indigo-200 self-end" : "bg-gray-200 self-start"}`}>
      <p>{message.text}</p>
      <small className="text-gray-500">{message.time}</small>
    </div>
  );
};

export default MessageItem;