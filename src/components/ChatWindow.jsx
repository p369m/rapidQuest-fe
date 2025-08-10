import React, { useState, useEffect } from "react";
import MessageBubble from "./MessageBubble";

export default function ChatWindow({ chat }) {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    fetch(`http://localhost:4000/api/messages/${chat.wa_id}`)
      .then((res) => res.json())
      .then((data) => setMessages(data))
      .catch((err) => console.error(err));
  }, [chat]);

  return (
    <div className="chat-window">
      <div className="chat-header">
        <div className="chat-header-name">{chat.name}</div>
        <div className="chat-header-number">{chat.wa_id}</div>
      </div>
      <div className="chat-messages">
        {messages.map((msg) => (
          <MessageBubble key={msg.message_id} message={msg} />
        ))}
      </div>
    </div>
  );
}
