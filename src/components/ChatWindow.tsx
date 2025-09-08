import { useState, useRef, useEffect } from "react";
import Message from "./Message";
import "../style/Chat.css";
import { sendWeatherReply } from "../api/weatherAgent";

// SVG imports
import clearIcon from "../assets/clearChat.svg";
import exportIcon from "../assets/exportChat.svg";
import darkModeIcon from "../assets/darkMode.svg";
import lightModeIcon from "../assets/lightMode.svg";
import sendIcon from "../assets/sendMsg.svg";

// import sound file
import notificationSound from "../assets/sounds/notification.mp3";

interface ChatMessage {
  role: "user" | "agent";
  content: string;
  timestamp: Date;
}

function ChatWindow() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Scroll to bottom when messages update
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Play sound when a new agent message arrives
  useEffect(() => {
    if (!messages.length) return;
    const lastMsg = messages[messages.length - 1];
    if (lastMsg.role === "agent" && audioRef.current) {
      audioRef.current.play().catch(() => {}); // prevent autoplay block errors
    }
  }, [messages]);

  // Send message
  const handleSend = async () => {
    if (!input.trim()) {
        setError("‼ Type something before hitting send");
      return;
    };
    if (input.length > 500) {
      setError("⚠️ Message too long (max 500 characters).");
      return;
    }

    const userMessage: ChatMessage = {
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((msg) => [...msg, userMessage]);
    setInput("");
    setLoading(true);
    setError(null);

    try {
      const reply = await sendWeatherReply(input);
      const agentMessage: ChatMessage = {
        role: "agent",
        content: reply,
        timestamp: new Date(),
      };
      setMessages((msg) => [...msg, agentMessage]);
    } catch (err) {
      setMessages((msg) => [
        ...msg,
        {
          role: "agent",
          content: "⚠️ Something went wrong.",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Clear chat
  const handleClearChat = () => {
    if (!messages.length) {
        setError("‼ Nothing to clear");
      return;
    };
    setMessages([]);
  };

  // Export chat
  const handleExportChat = () => {
    if (!messages.length) {
        setError("‼ Start a chat to export");
      return;
    };
    const chatText = messages
      .map(
        (msg) =>
          `[${new Date(msg.timestamp).toLocaleTimeString()}] ${msg.role.toUpperCase()}: ${msg.content}`
      )
      .join("\n");

    const blob = new Blob([chatText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "chat_history.txt";
    a.click();
    URL.revokeObjectURL(url); //cleaning up blob creation
  };

  // Toggle theme
  const toggleTheme = () => setDarkMode((selected) => !selected);

  // Highlight search matches
  const highlightText = (text: string) => {
    if (!searchQuery) return text;
    const regex = new RegExp(`(${searchQuery})`, "gi");
    const parts = text.split(regex);
    return parts.map((part, idx) =>
      regex.test(part) ? (
        <mark key={idx} className="highlight">
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  return (
    <div className={`chat-container ${darkMode ? "dark" : ""}`}>
      <audio ref={audioRef} src={notificationSound} preload="auto" />

    {/* Header */}
      <div className="top-controls">
        <input
          type="text"
          placeholder="Search messages..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
        <button onClick={handleClearChat} className="icon-button" title="Clear Chat">
          <img src={clearIcon} alt="Clear Chat" />
        </button>
        <button onClick={handleExportChat} className="icon-button" title="Export Chat">
          <img src={exportIcon} alt="Export Chat" />
        </button>
        <button
          onClick={toggleTheme}
          className="icon-button"
          title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          <img src={darkMode ? lightModeIcon : darkModeIcon} alt="Toggle Theme" />
        </button>
      </div>

      {/* Messages */}
      <div className="messages">
        {messages.map((msg, idx) => (
          <Message
            key={idx}
            role={msg.role}
            content={highlightText(msg.content)}
            timestamp={msg.timestamp}
          />
        ))}
        {loading && <Message role="agent" content="Typing..." />}
        {error && <p className="error">{error}</p>}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="input-container">
        <input
          type="text"
          value={input}
          placeholder="Ask about the weather..."
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          disabled={loading}
        />
        <button onClick={handleSend} className="icon-button" disabled={loading}>
          <img src={sendIcon} alt="Send" />
        </button>
      </div>
    </div>
  );
}

export default ChatWindow;
