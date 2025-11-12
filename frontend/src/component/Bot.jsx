import React, { useEffect, useRef, useState } from "react";
import axios from "axios";
import { FaUserCircle } from "react-icons/fa";

function Bot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim()) return;
    setLoading(true);
    try {
      const res = await axios.post("http://localhost:4002/bot/v1/message", {
        text: input,
      });
      if (res.status === 200) {
        setMessages([
          ...messages,
          { text: res.data.userMessage, sender: "user" },
          { text: res.data.botMessage, sender: "bot" },
        ]);
      }
    } catch (error) {
      console.error("Error sending message:", error);
    } finally {
      setInput("");
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSendMessage();
  };

  return (
    <div className="flex flex-col min-h-screen bg-darkBg text-textLight">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full bg-darkCard border-b border-darkAccent shadow-lg z-10">
        <div className="container mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-3xl font-bold text-textLight tracking-widest">
            GAMBHERA
          </h1>
          <FaUserCircle
            size={30}
            className="cursor-pointer text-textLight hover:text-gray-400 transition-colors duration-300"
          />
        </div>
      </header>

      {/* Chat area */}
      <main className="flex-1 overflow-y-auto pt-20 pb-24 flex items-center justify-center">
        <div className="w-full max-w-4xl mx-auto px-4 flex flex-col space-y-3">
          {messages.length === 0 ? (
            <div className="text-center text-textMuted text-3xl font-medium">
              👋 HELLO , I'm{" "}
              <span className="text-textLight font-semibold">
                GAMBHEERA Chat Assistant
              </span>
            </div>
          ) : (
            <>
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`px-4 py-2 rounded-xl max-w-[75%] ${
                    msg.sender === "user"
                      ? "bg-darkAccent text-textLight self-end"
                      : "bg-darkCard text-textMuted self-start"
                  }`}
                >
                  {msg.text}
                </div>
              ))}

              {loading && (
                <div className="bg-darkCard text-textMuted px-4 py-2 rounded-xl max-w-[60%] self-start">
                  Bot is typing...
                </div>
              )}
              <div ref={messagesEndRef} />
            </>
          )}
        </div>
      </main>

      {/* Input & Footer */}
      <footer className="fixed bottom-0 left-0 w-full bg-darkCard border-t border-darkAccent">
        <div className="max-w-4xl mx-auto flex justify-center px-4 py-3">
          <div className="w-full flex items-center bg-darkAccent rounded-full px-4 py-2 shadow-md">
            <input
              type="text"
              className="flex-1 bg-transparent outline-none text-textLight placeholder-textMuted px-2"
              placeholder="Type a message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
            />
            <button
              onClick={handleSendMessage}
              className="bg-gray-700 hover:bg-gray-600 px-4 py-1 rounded-full text-textLight font-medium transition-colors"
            >
              Send
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Bot;
