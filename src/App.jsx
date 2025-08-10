import React, { useState, useEffect, useRef } from "react";

// Helper Func
const formatTime = (dateString) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

// Icons

const BackIcon = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/>
    </svg>
);

const CheckIcon = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

const DoubleCheckIcon = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 6 7 17l-5-5" />
    <path d="m22 6-11 11-4-4" />
  </svg>
);

const SendIcon = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>
    </svg>
);


// Components 


// Comp: Message Bubble
function MessageBubble({ message }) {
  const isOutgoing = message.from === "918329446654";

  const statusIcons = {
    sent: <CheckIcon className="inline-block" />,
    delivered: <DoubleCheckIcon className="inline-block" />,
    read: <DoubleCheckIcon className="inline-block text-blue-500" />,
  };

  return (
    <div className={`flex ${isOutgoing ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-xs md:max-w-md rounded-lg px-3 py-2 my-1 shadow ${
          isOutgoing
            ? "bg-emerald-200 text-gray-800"
            : "bg-white text-gray-800"
        }`}
      >
        <p className="text-sm break-words">{message.text}</p>
        <div className="text-right text-xs text-gray-500 mt-1 flex items-center justify-end space-x-1">
          <span>{formatTime(message.timestamp)}</span>
          {isOutgoing && statusIcons[message.status]}
        </div>
      </div>
    </div>
  );
}

// Comp: Message Input

function MessageInput({ onSendMessage }) {
  const [text, setText] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      onSendMessage(text);
      setText("");
    }
  };

  return (
    <div className="bg-gray-100 p-2 sm:p-4 border-t border-gray-200">
      <form onSubmit={handleSubmit} className="flex items-center space-x-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message..."
          className="flex-grow p-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
        <button
          type="submit"
          className="bg-emerald-500 text-white rounded-full p-3 hover:bg-emerald-600 transition-colors focus:outline-none"
        >
          <SendIcon />
        </button>
      </form>
    </div>
  );
}

// Comp: Chat Window

function ChatWindow({ chat, messages, loading, onSendMessage, onBack }) {
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (!chat) {
    return (
      <div className="hidden md:flex flex-1 items-center justify-center bg-gray-100 text-gray-500">
        <p>Select a chat to start messaging</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-gray-200">
      <header className="bg-white p-3 sm:p-4 border-b border-gray-300 shadow-sm flex items-center space-x-3">
        <button onClick={onBack} className="md:hidden p-1 text-gray-600 hover:text-gray-900">
            <BackIcon />
        </button>
        <div>
            <h2 className="text-lg font-semibold text-gray-800">{chat.name || "Unknown User"}</h2>
            <p className="text-sm text-gray-500">{chat.wa_id}</p>
        </div>
      </header>
      <div className="flex-1 p-4 overflow-y-auto">
        {loading ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-gray-500">Loading messages...</p>
          </div>
        ) : (
          messages.map((msg) => (
            <MessageBubble key={msg.message_id || msg._id} message={msg} />
          ))
        )}
        <div ref={messagesEndRef} />
      </div>
      <MessageInput onSendMessage={onSendMessage} />
    </div>
  );
}

function ChatList({ conversations, onSelectChat, selectedChat, loading }) {
  return (
    <div className="w-full flex-col bg-white border-r border-gray-300 overflow-y-auto">
       <header className="p-4 border-b border-gray-300 sticky top-0 bg-white z-10">
            <h1 className="text-xl font-bold text-gray-800">Chats</h1>
       </header>
      <div className="flex-grow">
        {loading ? (
            <div className="p-4 text-center text-gray-500">Loading chats...</div>
        ) : (
            conversations.map((conv) => (
            <div
                key={conv.wa_id}
                className={`p-4 cursor-pointer border-b border-gray-200 hover:bg-gray-50 ${
                selectedChat?.wa_id === conv.wa_id ? "bg-emerald-100" : ""
                }`}
                onClick={() => onSelectChat(conv)}
            >
                <div className="flex justify-between items-center">
                <h3 className="font-semibold text-gray-800">{conv.name || "Unknown User"}</h3>
                <span className="text-xs text-gray-500">{formatTime(conv.last_message_time)}</span>
                </div>
                <div className="flex justify-between items-center mt-1">
                    <p className="text-sm text-gray-600 truncate">{conv.last_message}</p>
                    {conv.unread_count > 0 && (
                        <span className="bg-emerald-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                            {conv.unread_count}
                        </span>
                    )}
                </div>
            </div>
            ))
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [conversations, setConversations] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loadingChats, setLoadingChats] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const businessPhoneNumber ="918329446654";

  const fetchConversations = () => {
    fetch("https://rapidquest-be.onrender.com/api/conversations")
      .then((res) => res.json())
      .then((data) => {
        setConversations(data);
      })
      .catch((err) => {
        console.error("Failed to refresh conversations:", err);
      })
      .finally(() => {
        setLoadingChats(false);
      });
  };

  useEffect(() => {
    setLoadingChats(true);
    fetchConversations();
  }, []);

  useEffect(() => {
    if (selectedChat) {
      setLoadingMessages(true);
      fetch(`https://rapidquest-be.onrender.com/api/messages/${selectedChat.wa_id}`)
        .then((res) => res.json())
        .then((data) => {
          setMessages(data);
          setLoadingMessages(false);
        })
        .catch((err) => {
          console.error("Failed to fetch messages:", err);
          setLoadingMessages(false);
        });
    }
  }, [selectedChat]);

  const handleSelectChat = (chat) => {
    setSelectedChat(chat);
  };

  // ✅ NEW: Handler for the back button on mobile
  const handleBackToList = () => {
    setSelectedChat(null);
  }

  const handleSendMessage = async (text) => {
    if (!selectedChat) return;

    const tempId = `temp-${Date.now()}`;
    const newMessage = {
      _id: tempId,
      message_id: tempId,
      text: text,
      timestamp: new Date().toISOString(),
      status: 'sent',
      from: businessPhoneNumber,
      contact_wa_id: selectedChat.wa_id,
    };

    setMessages(prevMessages => [...prevMessages, newMessage]);

    try {
      const response = await fetch('https://rapidquest-be.onrender.com/api/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
            to: selectedChat.wa_id, 
            text: text,
            name: selectedChat.name
        })
      });

      if (!response.ok) throw new Error('Network response was not ok');

      const savedMessage = await response.json();
      setMessages(prevMessages => 
        prevMessages.map(msg => (msg._id === tempId ? savedMessage : msg))
      );
      fetchConversations();
    } catch (error) {
      console.error("Failed to send message:", error);
      setMessages(prevMessages => prevMessages.filter(msg => msg._id !== tempId));
      alert("Failed to send message. Please try again.");
    }
  };

  return (
    <div className="flex h-screen font-sans bg-gray-100 overflow-hidden">
        <div className={`w-full md:w-1/3 lg:w-1/4 flex-col ${selectedChat ? 'hidden' : 'flex'} md:flex`}>
            <ChatList
                conversations={conversations}
                onSelectChat={handleSelectChat}
                selectedChat={selectedChat}
                loading={loadingChats}
            />
        </div>
        <div className={`w-full flex-1 flex-col ${selectedChat ? 'flex' : 'hidden'} md:flex`}>
            <ChatWindow
                chat={selectedChat}
                messages={messages}
                loading={loadingMessages}
                onSendMessage={handleSendMessage}
                onBack={handleBackToList}
            />
        </div>
    </div>
  );
}
