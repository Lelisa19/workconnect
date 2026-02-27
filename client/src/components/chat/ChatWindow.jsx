import React, { useEffect, useState } from "react";
import io from "socket.io-client";

// Create the socket once, outside the component
const socket = io("http://localhost:5000");

export default function ChatWindow({ room }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    // Join the room when component mounts
    socket.emit("joinRoom", room);

    // Listen for messages from the server
    const handleReceive = (msg) => {
      setMessages((prev) => [...prev, msg]);
    };
    socket.on("receiveMessage", handleReceive);

    return () => {
      // Leave the room on cleanup
      socket.emit("leaveRoom", room);
      socket.off("receiveMessage", handleReceive);
      // Do NOT disconnect the socket here
    };
  }, [room]);

  const sendMessage = () => {
    if (input.trim() === "") return;

    const msg = { text: input, self: true };
    setMessages((prev) => [...prev, msg]);
    socket.emit("sendMessage", { room, text: input });
    setInput("");
  };

  return (
    <div className="border p-4 rounded h-96 flex flex-col">
      <div className="flex-1 overflow-auto mb-2">
        {messages.map((msg, idx) => (
          <div key={idx} className={msg.self ? "text-right" : "text-left"}>
            <span className="inline-block p-2 rounded bg-gray-200 mb-1">
              {msg.text}
            </span>
          </div>
        ))}
      </div>
      <div className="flex">
        <input
          className="flex-1 p-2 border rounded"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          onClick={sendMessage}
          className="ml-2 bg-blue-600 text-white px-4 rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
}