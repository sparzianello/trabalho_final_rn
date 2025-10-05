import { useChat } from "@/hooks/UseChat";
import React, { useEffect, useRef, useState } from "react";

export const ChatScreen: React.FC = () => {
  const { messages, sendUserMessage, isLoading } = useChat([
    {
      id: "init",
      author: "bot",
      text: "🎵 Olá! Me diga como você está se sentindo e seus gêneros ou bandas favoritas (opcional).",
    },
  ]);

  const [text, setText] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  const onSend = async () => {
    if (!text.trim()) return;
    await sendUserMessage(text.trim());
    setText("");
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  return (
    <div
      style={{
        height: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#fafafa",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <div
        style={{
          padding: "12px 20px",
          borderBottom: "1px solid #e5e5e5",
          background: "#ffffff",
          fontWeight: 600,
          color: "#111",
        }}
      >
        🎧 Chat Musical
      </div>

      <div
        ref={scrollRef}
        style={{
          flex: 1,
          overflowY: "auto",
          padding: "16px",
          display: "flex",
          flexDirection: "column",
          gap: "8px",
          scrollBehavior: "smooth",
        }}
      >
        {messages.map((msg) => (
          <div
            key={msg.id}
            style={{
              alignSelf: msg.author === "user" ? "flex-end" : "flex-start",
              background: msg.author === "user" ? "#6366F1" : "#e5e7eb",
              color: msg.author === "user" ? "#fff" : "#111",
              padding: "10px 14px",
              borderRadius: "16px",
              maxWidth: "70%",
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
              fontSize: "15px",
              lineHeight: "1.4",
            }}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <div
        style={{
          display: "flex",
          padding: "12px",
          borderTop: "1px solid #e5e5e5",
          backgroundColor: "#fff",
          gap: "8px",
        }}
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Digite como está se sentindo..."
          onKeyDown={(e) => e.key === "Enter" && onSend()}
          style={{
            flex: 1,
            padding: "12px 16px",
            borderRadius: "24px",
            border: "1px solid #ddd",
            outline: "none",
            fontSize: "15px",
          }}
        />
        <button
          onClick={onSend}
          disabled={isLoading}
          style={{
            backgroundColor: "#6366F1",
            color: "#fff",
            border: "none",
            borderRadius: "24px",
            padding: "0 20px",
            fontSize: "15px",
            cursor: "pointer",
            opacity: isLoading ? 0.7 : 1,
          }}
        >
          {isLoading ? "..." : "Enviar"}
        </button>
      </div>
    </div>
  );
};