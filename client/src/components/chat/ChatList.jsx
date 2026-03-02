import React from "react";

const ChatList = ({ chats, onSelectChat }) => {
  return (
    <div className="space-y-1">
      {chats.map((chat) => (
        <div
          key={chat.id}
          onClick={() => onSelectChat(chat)}
          className="p-2 border rounded cursor-pointer hover:bg-gray-100"
        >
          {chat.name}
        </div>
      ))}
    </div>
  );
};

export default ChatList;