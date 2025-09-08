import "../style/Chat.css";

interface MessageProps {
  role: "user" | "agent";
  content: React.ReactNode;
  timestamp?: Date;
}

function Message({ role, content, timestamp }: MessageProps) {
  const time = timestamp
    ? new Date(timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    : "";

  return (
    <div className={`message ${role}`}>
      <div className="bubble">
        <p>{content}</p>
        {timestamp && <span className="timestamp">{time}</span>}
      </div>
    </div>
  );
}

export default Message;
