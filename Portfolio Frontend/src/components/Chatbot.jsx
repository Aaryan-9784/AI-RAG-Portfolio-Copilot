import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiPaperAirplane, HiX, HiUser } from "react-icons/hi";
import { RiRobot2Fill } from "react-icons/ri";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

// Backend API URL (defaults to local FastAPI server on port 8000)
const BACKEND_URL =
  import.meta.env.VITE_BACKEND_URL ||
  import.meta.env.VITE_LANGGRAPH_URL ||
  "http://127.0.0.1:8000";

const Chatbot = () => {
  const [messages, setMessages] = useState([
    {
      type: "ai",
      content:
        "Hi! I'm a RAG-powered chatbot created for Aryan Patel. I'm here to help recruiters learn more about his work. Ask me anything!",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const messagesContainerRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  };

  const handleClose = () => {
    setIsFocused(false);
    inputRef.current?.blur();
  };

  useEffect(() => {
    const nav = document.querySelector("nav");
    if (isFocused) {
      document.body.style.overflow = "hidden";
      if (nav) nav.style.display = "none";
    } else {
      document.body.style.overflow = "unset";
      if (nav) nav.style.display = "";
    }
    return () => {
      document.body.style.overflow = "unset";
      if (nav) nav.style.display = "";
    };
  }, [isFocused]);

  useEffect(() => {
    if (isFocused) {
      scrollToBottom();
    }
  }, [messages, isFocused]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };
    if (isFocused) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isFocused]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");

    // Prepare previous messages for conversation history
    const historyPayload = messages
      .filter((m) => m.type === "user" || m.type === "ai")
      .map((m) => ({
        type: m.type === "user" ? "human" : "ai",
        content: m.content,
      }));

    setMessages((prev) => [...prev, { type: "user", content: userMessage }]);
    setIsLoading(true);
    setIsFocused(true);

    // Create a placeholder for the AI response
    setMessages((prev) => [...prev, { type: "ai", content: "" }]);

    try {
      const response = await fetch(`${BACKEND_URL}/api/chat/stream`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMessage,
          history: historyPayload,
        }),
      });

      if (!response.ok) {
        throw new Error(`Server returned status: ${response.status}`);
      }

      if (!response.body) {
        throw new Error("ReadableStream not supported by browser.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let fullResponse = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        const chunkText = decoder.decode(value, { stream: true });
        const lines = chunkText.split("\n\n");

        for (const line of lines) {
          if (line.startsWith("data: ")) {
            const dataStr = line.slice(6).trim();
            if (dataStr === "[DONE]") break;

            try {
              const parsed = JSON.parse(dataStr);
              if (parsed.content) {
                fullResponse += parsed.content;
                setMessages((prev) => {
                  const newMessages = [...prev];
                  const lastMessage = newMessages[newMessages.length - 1];
                  if (lastMessage && lastMessage.type === "ai") {
                    lastMessage.content = fullResponse;
                  }
                  return newMessages;
                });
              } else if (parsed.error) {
                throw new Error(parsed.error);
              }
            } catch (jsonErr) {
              // Ignore partial JSON chunks
            }
          }
        }
      }
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => {
        const newMessages = [...prev];
        const lastMessage = newMessages[newMessages.length - 1];
        if (lastMessage && lastMessage.type === "ai" && lastMessage.content === "") {
          newMessages.pop();
        }
        return [
          ...newMessages,
          {
            type: "error",
            content:
              "Unable to connect to AI assistant. Please check if the backend service is running.",
          },
        ];
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Full Screen Chat Overlay */}
      <AnimatePresence>
        {isFocused && (
          <div
            onClick={(e) => {
              if (e.target === e.currentTarget) handleClose();
            }}
            className="fixed inset-0 z-[200] bg-black flex flex-col items-center pt-4 sm:pt-6 pb-32 overflow-hidden"
          >
            {/* Top Bar with Essential Info Only */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
              className="w-full max-w-3xl px-4 sm:px-6 py-3.5 flex items-center justify-between border border-white/10 mb-4 bg-neutral-900/90 rounded-2xl z-20 shadow-2xl backdrop-blur-xl"
            >
              <div className="flex items-center gap-3.5">
                {/* Glowing AI Emblem with Active Pulse */}
                <div className="relative">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#a3e635]/25 via-emerald-500/15 to-[#a3e635]/10 border border-[#a3e635]/50 flex items-center justify-center text-[#a3e635] shadow-[0_0_16px_rgba(163,230,53,0.3)]">
                    <RiRobot2Fill size={22} />
                  </div>
                  <span className="absolute -top-0.5 -right-0.5 flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#a3e635] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#a3e635]"></span>
                  </span>
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-white font-semibold text-base tracking-tight">
                      Aryan's AI Assistant
                    </h3>
                    <span className="px-2 py-0.5 text-[10px] font-bold bg-[#a3e635]/15 text-[#a3e635] border border-[#a3e635]/30 rounded-full tracking-wider uppercase">
                      Online
                    </span>
                  </div>
                  <p className="text-white/50 text-xs mt-0.5">
                    Ask about projects, skills & experience
                  </p>
                </div>
              </div>

              <button
                onClick={handleClose}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-red-500/20 text-white/80 hover:text-red-400 transition-all rounded-xl border border-white/10 hover:border-red-500/30 text-xs font-medium cursor-pointer group"
                aria-label="Close Chat"
              >
                <span>ESC</span>
                <HiX size={16} className="group-hover:rotate-90 transition-transform duration-200" />
              </button>
            </motion.div>

            {/* Messages Area */}
            <div ref={messagesContainerRef} className="w-full max-w-3xl h-full overflow-y-auto px-4 space-y-6 no-scrollbar overscroll-contain">
              {messages.map((msg, index) => {
                // If it's an AI message with empty content (loading state), skip rendering empty bubble
                if (msg.type === "ai" && !msg.content) {
                  return null;
                }

                const isUser = msg.type === "user";
                const isError = msg.type === "error";

                return (
                  <div
                    key={index}
                    className={`flex items-start gap-3 ${isUser ? "justify-end" : "justify-start"}`}
                  >
                    {/* Assistant Avatar with Chatbot Symbol */}
                    {!isUser && (
                      <div className="relative flex-shrink-0 mt-1">
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#a3e635]/25 via-emerald-500/15 to-[#a3e635]/10 border border-[#a3e635]/50 flex items-center justify-center text-[#a3e635] shadow-[0_0_14px_rgba(163,230,53,0.3)]">
                          <RiRobot2Fill size={19} />
                        </div>
                        <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#a3e635] border-2 border-black rounded-full" />
                      </div>
                    )}

                    {/* Message Bubble */}
                    <div
                      className={`max-w-[78%] p-4 rounded-2xl text-base leading-relaxed shadow-xl ${
                        isUser
                          ? "bg-[#a3e635] text-black font-medium rounded-tr-sm"
                          : isError
                          ? "bg-red-500/10 text-red-300 border border-red-500/20 rounded-tl-sm"
                          : "bg-white/[0.08] text-white border border-white/10 rounded-tl-sm"
                      }`}
                    >
                      {isUser ? (
                        <p className="whitespace-pre-wrap">{msg.content}</p>
                      ) : (
                        <>
                          <ReactMarkdown
                            remarkPlugins={[remarkGfm]}
                            components={{
                              p: ({ node, ...props }) => (
                                <p className="mb-2.5 last:mb-0 leading-relaxed" {...props} />
                              ),
                              a: ({ node, ...props }) => (
                                <a
                                  className="text-[#a3e635] hover:underline font-semibold"
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  {...props}
                                />
                              ),
                              ul: ({ node, ...props }) => (
                                <ul
                                  className="list-disc list-inside mb-2.5 space-y-1.5"
                                  {...props}
                                />
                              ),
                              ol: ({ node, ...props }) => (
                                <ol
                                  className="list-decimal list-inside mb-2.5 space-y-1.5"
                                  {...props}
                                />
                              ),
                              li: ({ node, ...props }) => (
                                <li className="ml-2" {...props} />
                              ),
                              code: ({
                                node,
                                inline,
                                className,
                                children,
                                ...props
                              }) => {
                                return inline ? (
                                  <code
                                    className="bg-black/50 px-1.5 py-0.5 rounded text-sm font-mono text-[#a3e635] border border-white/10"
                                    {...props}
                                  >
                                    {children}
                                  </code>
                                ) : (
                                  <code
                                    className="block bg-black/60 p-3.5 rounded-xl text-sm font-mono text-gray-200 overflow-x-auto my-2.5 border border-white/10"
                                    {...props}
                                  >
                                    {children}
                                  </code>
                                );
                              },
                              strong: ({ node, ...props }) => (
                                <strong
                                  className="font-bold text-[#a3e635]"
                                  {...props}
                                />
                              ),
                            }}
                          >
                            {msg.content}
                          </ReactMarkdown>

                          {/* Streaming blinking cursor on active AI message */}
                          {isLoading && index === messages.length - 1 && (
                            <span className="inline-block w-1.5 h-4 ml-1.5 align-middle bg-[#a3e635] animate-pulse" />
                          )}
                        </>
                      )}
                    </div>

                    {/* User Avatar */}
                    {isUser && (
                      <div className="flex-shrink-0 w-9 h-9 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white/90 mt-1 shadow-md">
                        <HiUser size={18} />
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Realistic AI Typing Indicator with Chatbot Symbol */}
              {isLoading &&
                (!messages[messages.length - 1] ||
                  messages[messages.length - 1].type !== "ai" ||
                  !messages[messages.length - 1].content) && (
                  <div className="flex items-start gap-3 justify-start">
                    <div className="relative flex-shrink-0 mt-1">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#a3e635]/25 via-emerald-500/15 to-[#a3e635]/10 border border-[#a3e635]/50 flex items-center justify-center text-[#a3e635] shadow-[0_0_14px_rgba(163,230,53,0.3)]">
                        <RiRobot2Fill size={19} />
                      </div>
                      <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#a3e635] border-2 border-black rounded-full animate-ping" />
                    </div>

                    <div className="bg-white/[0.08] border border-white/10 px-4 py-3.5 rounded-2xl rounded-tl-sm flex items-center gap-1.5 shadow-xl">
                      <div className="w-2 h-2 bg-[#a3e635] rounded-full animate-bounce [animation-delay:-0.3s]" />
                      <div className="w-2 h-2 bg-[#a3e635]/80 rounded-full animate-bounce [animation-delay:-0.15s]" />
                      <div className="w-2 h-2 bg-[#a3e635]/60 rounded-full animate-bounce" />
                    </div>
                  </div>
                )}
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Input Bar (Fixed Bottom Center - High z-index) */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-3xl z-[220]">
        <form onSubmit={handleSend} className="relative group">
          <div
            className={`absolute inset-0 bg-gradient-to-r from-[#a3e635]/20 to-blue-500/20 rounded-2xl blur-xl transition-opacity duration-300 pointer-events-none ${isFocused ? "opacity-100" : "opacity-0 group-hover:opacity-50"}`}
          />
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onClick={() => setIsFocused(true)}
            onFocus={() => setIsFocused(true)}
            placeholder="Ask anything about me..."
            className="w-full bg-black/80 backdrop-blur-xl border border-white/20 rounded-2xl py-4 pl-6 pr-14 text-white placeholder-white/50 focus:outline-none focus:border-[#a3e635] focus:ring-1 focus:ring-[#a3e635] transition-all shadow-2xl text-lg relative z-10"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-[#a3e635] text-black rounded-xl hover:bg-[#8cc629] disabled:opacity-50 disabled:cursor-not-allowed transition-all z-20 hover:scale-105 active:scale-95 cursor-pointer"
          >
            <HiPaperAirplane size={20} className="transform rotate-90" />
          </button>
        </form>
      </div>
    </>
  );
};

export default Chatbot;
