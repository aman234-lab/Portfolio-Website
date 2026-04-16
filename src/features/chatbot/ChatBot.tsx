"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquareText, X, Send } from "lucide-react";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState("");
  const [sessionId, setSessionId] = useState<string | null>(null);
  
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  // Initialize session ID and greet
  useEffect(() => {
    let savedSession = localStorage.getItem("chat_session_id");
    if (!savedSession) {
      savedSession = crypto.randomUUID();
      localStorage.setItem("chat_session_id", savedSession);
    }
    setSessionId(savedSession);
    
    // Initial greeting if no messages yet
    const savedMessages = localStorage.getItem(`chat_history_${savedSession}`);
    if (savedMessages) {
      try {
        setMessages(JSON.parse(savedMessages));
      } catch (e) {
        setMessages([{ id: "init", role: "assistant", content: "Hi! I'm Aman's AI assistant. How can I help you today?" }]);
      }
    } else {
      setMessages([{ id: "init", role: "assistant", content: "Hi! I'm Aman's AI assistant. How can I help you today?" }]);
    }
  }, []);

  useEffect(() => {
    if (sessionId && messages.length > 0) {
      localStorage.setItem(`chat_history_${sessionId}`, JSON.stringify(messages));
    }
    // Scroll to bottom
    endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, sessionId]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMessage: Message = { id: crypto.randomUUID(), role: "user", content: inputText };
    setMessages(prev => [...prev, userMessage]);
    setInputText("");

    // Simulate AI response (since Supabase Edge Functions aren't wired up yet)
    // Replace with real API call later
    setTimeout(() => {
      const aiMessage: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: "That's an interesting point! I'm currently a prototype, but my backend will soon be powered by Supabase Edge Functions."
      };
      setMessages(prev => [...prev, aiMessage]);
    }, 1000);
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        <AnimatePresence>
          {!isOpen && (
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              onClick={() => setIsOpen(true)}
              className="w-14 h-14 bg-foreground text-background rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
            >
              <MessageSquareText className="w-6 h-6" />
            </motion.button>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.9, transition: { duration: 0.2 } }}
              className="absolute bottom-0 right-0 w-[350px] max-w-[calc(100vw-3rem)] h-[500px] max-h-[calc(100vh-6rem)] glass-panel bg-white/70 dark:bg-black/70 backdrop-blur-2xl border border-black/5 dark:border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-black/5 dark:border-white/10 bg-white/50 dark:bg-black/50">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="font-medium text-sm">Aman's AI</span>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded-md hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Chat Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 flex flex-col">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] px-4 py-2 rounded-2xl text-sm ${
                        msg.role === "user"
                          ? "bg-foreground text-background rounded-br-sm"
                          : "bg-black/5 dark:bg-white/10 rounded-bl-sm"
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                ))}
                <div ref={endOfMessagesRef} />
              </div>

              {/* Input Area */}
              <div className="p-3 border-t border-black/5 dark:border-white/10 bg-white/50 dark:bg-black/50">
                <form onSubmit={handleSend} className="relative flex items-center">
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Ask me anything..."
                    className="w-full bg-black/5 dark:bg-white/10 border-transparent rounded-full pl-4 pr-12 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-foreground/20 placeholder:text-foreground/40 transition-colors"
                  />
                  <button
                    type="submit"
                    disabled={!inputText.trim()}
                    className="absolute right-1 w-8 h-8 rounded-full bg-foreground text-background flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 transition-transform"
                  >
                    <Send className="w-4 h-4 -ml-0.5" />
                  </button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
