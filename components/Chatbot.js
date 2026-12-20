
"use client";

import { useState } from "react";

export default function Chatbot() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hi! I'm your Home Energy Saver assistant. Ask me how to save electricity or reduce your bill!",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const sendMessage = async (e) => {
    e.preventDefault();

    const message = input.trim();
    if (!message || loading) return;

    const updatedMessages = [
      ...messages,
      { role: "user", content: message },
    ];

    setMessages(updatedMessages);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to get a response.");
      }

      setMessages([
        ...updatedMessages,
        { role: "assistant", content: data.reply },
      ]);
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto my-8 w-full max-w-3xl rounded-xl border border-green-200 bg-white p-4 shadow-md sm:p-6">
      <h2 className="mb-1 text-xl font-bold text-green-800">
        🌱 Energy Saving Assistant
      </h2>
      <p className="mb-4 text-sm text-gray-600">
        Ask questions about electricity usage and energy-saving tips.
      </p>

      <div
        className="mb-4 h-80 space-y-3 overflow-y-auto rounded-lg bg-gray-50 p-3"
        aria-live="polite"
      >
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex ${
              msg.role === "user" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-[85%] whitespace-pre-wrap rounded-xl px-4 py-3 text-sm ${
                msg.role === "user"
                  ? "bg-green-600 text-white"
                  : "border bg-white text-gray-800"
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}

        {loading && (
          <p className="text-sm text-gray-500">
            Assistant is thinking...
          </p>
        )}
      </div>

      {error && (
        <p className="mb-3 text-sm text-red-600" role="alert">
          {error}
        </p>
      )}

      <form onSubmit={sendMessage} className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about saving electricity..."
          className="min-w-0 flex-1 rounded-lg border px-3 py-3 text-sm text-gray-900 outline-none focus:border-green-600"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="rounded-lg bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Send
        </button>
      </form>
    </section>
  );
}
