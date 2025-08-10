import React from "react";

export default function MessageBubble({ message }) {
  const isOutgoing =
    message.status === "sent" ||
    message.status === "delivered" ||
    message.status === "read";
  const statusIcon = {
    sent: "✅",
    delivered: "✅✅",
    read: "✅✅", // We can make it blue via CSS
  };

  return (
    <div className={`message-bubble ${isOutgoing ? "outgoing" : "incoming"}`}>
      <div className="message-text">{message.text}</div>
      <div className="message-meta">
        <span className="message-time">
          {new Date(message.timestamp * 1000).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
        {isOutgoing && (
          <span className={`status ${message.status}`}>
            {statusIcon[message.status]}
          </span>
        )}
      </div>
    </div>
  );
}
