import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiPaperAirplane, HiX, HiSparkles } from "react-icons/hi";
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
        "Hi! I'm an AI assistant trained on Aryan Patel's background, projects, and skills. Ask me anything to explore his work!",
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
    if (isFocused) {
      scrollToBottom();
    }
  }, [messages, isLoading, isFocused]);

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

  const sendMessageWithText = async (textToSend) => {
    if (!textToSend.trim() || isLoading) return;

    const userMessage = textToSend.trim();
    setInput("");

    // Prepare previous conversation history
    const historyPayload = messages
      .filter((m) => m.type === "user" || m.type === "ai")
      .map((m) => ({
        type: m.type === "user" ? "human" : "ai",
        content: m.content,
      }));

    setMessages((prev) => [...prev, { type: "user", content: userMessage }]);
    setIsLoading(true);
    setIsFocused(true);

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
      let hasStartedAiMessage = false;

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
                  if (!hasStartedAiMessage) {
                    hasStartedAiMessage = true;
                    return [...prev, { type: "ai", content: fullResponse }];
                  } else {
                    const copy = [...prev];
                    const lastIndex = copy.length - 1;
                    if (copy[lastIndex]?.type === "ai") {
                      copy[lastIndex] = { ...copy[lastIndex], content: fullResponse };
                    }
                    return copy;
                  }
                });
              } else if (parsed.error) {
                throw new Error(parsed.error);
              }
            } catch (jsonErr) {
              // Ignore partial JSON parsing fragments
            }
          }
        }
      }
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [
        ...prev,
        {
          type: "error",
          content:
            "Unable to reach Aryan's AI service. If the server was idle, it may be waking up—please try asking again in a few seconds!",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSend = (e) => {
    e.preventDefault();
    sendMessageWithText(input);
  };

  return (
    <>
      {/* Full Screen Chat Overlay */}
      <AnimatePresence>
        {isFocused && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) handleClose();
            }}
            className="fixed inset-0 z-[90] bg-black/95 backdrop-blur-2xl flex flex-col items-center pt-20 pb-32"
          >
            {/* Header */}
            <div className="absolute top-6 left-6 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#a3e635]/15 border border-[#a3e635]/40 flex items-center justify-center text-[#a3e635] shadow-[0_0_15px_rgba(163,230,53,0.3)]">
                <HiSparkles size={18} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-white font-medium text-base">Aryan's AI Assistant</span>
                  <span className="w-2 h-2 rounded-full bg-[#a3e635] animate-pulse" />
                </div>
                <span className="text-white/40 text-xs font-mono">Gemini 2.5 Flash • LangGraph RAG</span>
              </div>
            </div>

            <button
              onClick={handleClose}
              className="fixed top-6 right-6 p-3 bg-white/10 text-white hover:bg-red-500/20 hover:text-red-500 transition-all rounded-full z-[100] backdrop-blur-md group border border-white/10 cursor-pointer"
              aria-label="Close Chat"
            >
              <HiX size={26} className="group-hover:scale-110 transition-transform" />
            </button>

            {/* Messages Area */}
            <div
              ref={messagesContainerRef}
              className="w-full max-w-3xl h-full overflow-y-auto px-4 space-y-6 no-scrollbar overscroll-contain"
            >
              {messages.map((msg, index) => {
                if (msg.type === "user") {
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex justify-end items-end gap-2.5"
                    >
                      <div className="max-w-[75%] px-5 py-3.5 rounded-2xl rounded-tr-sm text-base leading-relaxed bg-[#a3e635] text-black font-normal shadow-lg shadow-[#a3e635]/10">
                        {msg.content}
                      </div>
                    </motion.div>
                  );
                }

                if (msg.type === "error") {
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex justify-start items-start gap-3"
                    >
                      <div className="w-8 h-8 rounded-full bg-red-500/15 border border-red-500/40 flex items-center justify-center text-red-400 font-bold shrink-0 mt-0.5">
                        !
                      </div>
                      <div className="max-w-[75%] px-5 py-3.5 rounded-2xl rounded-tl-sm text-sm bg-red-500/10 text-red-200 border border-red-500/30">
                        {msg.content}
                      </div>
                    </motion.div>
                  );
                }

                // AI Message
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-start items-start gap-3"
                  >
                    {/* AI Avatar */}
                    <div className="w-8 h-8 rounded-full bg-[#a3e635]/10 border border-[#a3e635]/40 flex items-center justify-center text-[#a3e635] shrink-0 shadow-[0_0_12px_rgba(163,230,53,0.25)] mt-0.5">
                      <HiSparkles size={16} />
                    </div>

                    <div className="max-w-[80%] px-5 py-4 rounded-2xl rounded-tl-sm text-base leading-relaxed bg-white/[0.04] text-white/90 border border-white/10 shadow-xl backdrop-blur-md">
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={{
                          p: ({ node, ...props }) => (
                            <p className="mb-2.5 last:mb-0" {...props} />
                          ),
                          a: ({ node, ...props }) => (
                            <a
                              className="text-[#a3e635] hover:underline font-medium"
                              target="_blank"
                              rel="noopener noreferrer"
                              {...props}
                            />
                          ),
                          ul: ({ node, ...props }) => (
                            <ul
                              className="list-disc list-inside mb-2.5 space-y-1 text-white/80"
                              {...props}
                            />
                          ),
                          ol: ({ node, ...props }) => (
                            <ol
                              className="list-decimal list-inside mb-2.5 space-y-1 text-white/80"
                              {...props}
                            />
                          ),
                          li: ({ node, ...props }) => (
                            <li className="ml-1" {...props} />
                          ),
                          code: ({ node, inline, className, children, ...props }) => {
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
                            <strong className="font-semibold text-[#a3e635]" {...props} />
                          ),
                        }}
                      >
                        {msg.content}
                      </ReactMarkdown>

                      {/* Blinking streaming cursor */}
                      {isLoading && index === messages.length - 1 && (
                        <span className="inline-block w-1.5 h-4 ml-1.5 align-middle bg-[#a3e635] animate-pulse" />
                      )}
                    </div>
                  </motion.div>
                );
              })}

              {/* Realistic Thinking / Generating Indicator */}
              {isLoading && messages[messages.length - 1]?.type === "user" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-start gap-3 justify-start"
                >
                  <div className="w-8 h-8 rounded-full bg-[#a3e635]/15 border border-[#a3e635]/40 flex items-center justify-center text-[#a3e635] shrink-0 shadow-[0_0_15px_rgba(163,230,53,0.3)] mt-0.5">
                    <HiSparkles size={16} className="animate-spin" style={{ animationDuration: "3s" }} />
                  </div>

                  <div className="bg-white/[0.05] border border-white/10 px-5 py-3.5 rounded-2xl rounded-tl-sm flex items-center gap-3 backdrop-blur-md shadow-xl">
                    <span className="text-white/40 text-xs font-mono tracking-wider">Thinking</span>
                    <div className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#a3e635] animate-bounce [animation-delay:-0.3s]" />
                      <span className="w-2 h-2 rounded-full bg-[#a3e635] animate-bounce [animation-delay:-0.15s]" />
                      <span className="w-2 h-2 rounded-full bg-[#a3e635] animate-bounce" />
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Suggested Questions (Chips) for visitors */}
              {messages.length === 1 && !isLoading && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="flex flex-wrap gap-2.5 pt-2 pl-11"
                >
                  {[
                    "🚀 Tell me about Aryan's top projects",
                    "⚡ What is his tech stack & experience?",
                    "🎯 Why should we hire Aryan?",
                  ].map((prompt, idx) => (
                    <button
                      key={idx}
                      onClick={() => sendMessageWithText(prompt.replace(/^[^\s]+\s/, ""))}
                      className="text-xs px-3.5 py-2 rounded-full bg-white/[0.04] border border-white/10 hover:border-[#a3e635]/60 hover:bg-[#a3e635]/10 hover:text-[#a3e635] text-white/70 transition-all cursor-pointer backdrop-blur-sm"
                    >
                      {prompt}
                    </button>
                  ))}
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Input Bar (Fixed Bottom Center) */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-3xl z-[100]">
        <form onSubmit={handleSend} className="relative group">
          <div
            className={`absolute inset-0 bg-gradient-to-r from-[#a3e635]/20 to-blue-500/20 rounded-2xl blur-xl transition-opacity duration-300 pointer-events-none ${
              isFocused ? "opacity-100" : "opacity-0 group-hover:opacity-50"
            }`}
          />
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onClick={() => setIsFocused(true)}
            onFocus={() => setIsFocused(true)}
            placeholder="Ask anything about Aryan's projects, experience, skills..."
            className="w-full bg-black/85 backdrop-blur-xl border border-white/20 rounded-2xl py-4 pl-6 pr-14 text-white placeholder-white/50 focus:outline-none focus:border-[#a3e635] focus:ring-1 focus:ring-[#a3e635] transition-all shadow-2xl text-base sm:text-lg relative z-10"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 bg-[#a3e635] text-black rounded-xl hover:bg-[#8cc629] disabled:opacity-40 disabled:cursor-not-allowed transition-all z-20 hover:scale-105 active:scale-95 cursor-pointer shadow-md"
            aria-label="Send message"
          >
            <HiPaperAirplane size={20} className="transform rotate-90" />
          </button>
        </form>
      </div>
    </>
  );
};

export default Chatbot;
