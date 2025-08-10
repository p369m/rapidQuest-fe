import React from "react";

export default function ChatList({
  conversations,
  onSelectChat,
  selectedChat,
}) {
  return (
    <div className="chat-list">
      {conversations.map((conv) => (
        <div
          key={conv.wa_id}
          className={`chat-list-item ${
            selectedChat?.wa_id === conv.wa_id ? "active" : ""
          }`}
          onClick={() => onSelectChat(conv)}
        >
          <div className="chat-name">{conv.name || "Unknown User"}</div>
          <div className="chat-number">{conv.wa_id}</div>
        </div>
      ))}
    </div>
  );
}
