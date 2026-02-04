import React from "react";
import ChatWindow from "../components/chat/ChatWindow";

export default function ChatPage() {
  return (
    <div className="min-h-screen p-6 bg-gray-100">
      <h1 className="text-3xl font-bold mb-4">Chat</h1>
      <ChatWindow room="global" />
    </div>
  );
}
