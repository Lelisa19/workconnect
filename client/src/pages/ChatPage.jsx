import React, { useState, useEffect } from "react";
import chatService from "../services/chatService";
import ChatList from "../components/chat/ChatList";
import ChatWindow from "../components/chat/ChatWindow";
import ChatInput from "../components/chat/ChatInput";

const ChatPage = () => {
  const [chats, setChats] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [messages, setMessages] = useState([]);

  // Load chats
  useEffect(() => {
    const fetchChats = async () => {
      const data = await chatService.getChats();
      setChats(data);
      if (data.length > 0) setSelectedChat(data[0]);
    };
    fetchChats();
  }, []);

  // Load messages when chat changes
  useEffect(() => {
    if (!selectedChat) return;
    const fetchMessages = async () => {
      const data = await chatService.getMessages(selectedChat.id);
      setMessages(data);
    };
    fetchMessages();
  }, [selectedChat]);

  // Send message
  const handleSend = async (text) => {
    if (!selectedChat || !text) return;
    const newMsg = await chatService.sendMessage(selectedChat.id, { text });
    setMessages((prev) => [...prev, newMsg]);
  };

  return (
    <div className="flex h-full max-w-6xl mx-auto bg-white shadow rounded mt-4 overflow-hidden">
      <div className="w-1/4 border-r">
        <ChatList chats={chats} selectedChat={selectedChat} onSelect={setSelectedChat} />
      </div>
      <div className="flex-1 flex flex-col">
        <ChatWindow messages={messages} />
        <ChatInput onSend={handleSend} />
      </div>
    </div>
  );
};

export default ChatPage;