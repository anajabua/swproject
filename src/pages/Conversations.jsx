import React, { useState } from "react";
import "../style.css";

const Conversations = () => {
  const [messages, setMessages] = useState([
    { text: "Hey, can you check the new UI flow?", from: "them" },
    { text: "Sure! I’ll test it and get back soon.", from: "me" },
    { text: "Great, thanks 🙌", from: "them" },
  ]);

  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (input.trim() === "") return;

    setMessages([...messages, { text: input, from: "me" }]);
    setInput(""); // clear input
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      sendMessage();
    }
  };

  return (
    <section className="chat-container">
      <div className="chat-list">
        <h2>Messages</h2>
        <ul>
          <li className="active">
            <strong>UX Team</strong>
            <p>Can you review the new layout?</p>
          </li>
          <li>
            <strong>Dev Group</strong>
            <p>Backend updates pushed ✅</p>
          </li>
          <li>
            <strong>Partner Project</strong>
            <p>We’ll meet tomorrow.</p>
          </li>
        </ul>
      </div>

      <div className="chat-window">
        <div className="messages">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`message ${msg.from === "me" ? "from-me" : "from-them"}`}
            >
              {msg.text}
            </div>
          ))}
        </div>

        <div className="message-input">
          <input
            type="text"
            placeholder="Type a message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyPress}
          />
          <button onClick={sendMessage}>📤</button>
        </div>
      </div>
    </section>
  );
};

export default Conversations;