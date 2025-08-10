import React, { useState, useEffect } from "react";
import ChatList from "./components/ChatList";
import ChatWindow from "./components/ChatWindow";
import "./index.css";

function App() {
  const [conversations, setConversations] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);

  useEffect(() => {
    // Fetch from your backend API that reads MongoDB processed_messages
    fetch("http://localhost:4000/api/conversations")
      .then((res) => res.json())
      .then((data) => setConversations(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="app-container">
      <ChatList
        conversations={conversations}
        onSelectChat={(chat) => setSelectedChat(chat)}
        selectedChat={selectedChat}
      />
      {selectedChat && <ChatWindow chat={selectedChat} />}
    </div>
  );
}

export default App;
