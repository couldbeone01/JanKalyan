import { useState } from "react";
import PageWrapper from "../components/PageWrapper";
import { Mic, Send, Bot, User, Paperclip } from "lucide-react";
import { motion } from "framer-motion";

export default function Discover() {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! I'm Jankalyan AI. How can I assist you with government services today?", isUser: false },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = { id: Date.now(), text: input, isUser: true };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:5000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMessage.text }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessages((prev) => [
          ...prev,
          { id: Date.now() + 1, text: data.response, isUser: false }
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          { id: Date.now() + 1, text: "Sorry, I encountered an error. Please try again.", isUser: false }
        ]);
      }
    } catch (error) {
      console.error("Error sending message:", error);
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, text: "Network error. Please ensure the backend is running.", isUser: false }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpload = async () => {
    setIsLoading(true);
    // Simulate file upload delay and response
    try {
      const response = await fetch("http://127.0.0.1:5000/api/upload", {
        method: "POST",
      });
      const data = await response.json();
      setMessages((prev) => [
        ...prev,
        { id: Date.now(), text: "📄 Uploading document...", isUser: true },
        { id: Date.now() + 1, text: data.response, isUser: false }
      ]);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleVoiceInput = () => {
    // Simulate Voice Recognition
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setInput("I am a farmer from Maharashtra and my crops were destroyed by rain.");
    }, 1500);
  };

  return (
    <PageWrapper className="flex flex-col h-[calc(100vh-64px)] max-w-4xl mx-auto px-4">
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex items-start gap-3 ${msg.isUser ? "flex-row-reverse" : "flex-row"}`}
          >
            <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${msg.isUser ? "bg-primary" : "bg-bg-secondary border border-white/10"}`}>
              {msg.isUser ? <User className="w-5 h-5 text-white" /> : <Bot className="w-5 h-5 text-primary" />}
            </div>

            <div
              className={`max-w-[80%] px-5 py-4 rounded-2xl shadow-sm backdrop-blur-sm ${msg.isUser
                ? "bg-primary text-white rounded-tr-none"
                : "bg-surface/50 border border-white/10 text-white rounded-tl-none"
                }`}
            >
              <p className="leading-relaxed">{msg.text}</p>
            </div>
          </motion.div>
        ))}
        {isLoading && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3"
          >
            <div className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center bg-bg-secondary border border-white/10">
              <Bot className="w-5 h-5 text-primary" />
            </div>
            <div className="max-w-[80%] px-5 py-4 rounded-2xl bg-surface/50 border border-white/10 text-text-muted rounded-tl-none flex items-center gap-2">
              <span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></span>
              <span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></span>
              <span className="w-2 h-2 bg-primary/50 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></span>
            </div>
          </motion.div>
        )}
      </div>

      <div className="p-4 pb-8">
        <div className="relative flex items-center gap-3 bg-surface/30 backdrop-blur-md p-2 rounded-2xl border border-white/10 shadow-2xl">
          <button
            onClick={handleUpload}
            disabled={isLoading}
            className="p-3 text-text-muted hover:text-primary transition-colors hover:bg-white/5 rounded-xl disabled:opacity-50"
          >
            <Paperclip className="w-5 h-5" />
          </button>
          <button
            onClick={handleVoiceInput}
            className={`p-3 text-text-muted hover:text-primary transition-colors hover:bg-white/5 rounded-xl ${isLoading ? "animate-pulse text-primary" : ""}`}
          >
            <Mic className="w-5 h-5" />
          </button>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Type your query..."
            className="flex-1 bg-transparent border-none focus:outline-none text-white placeholder-text-muted px-2 py-2"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="p-3 bg-primary text-white rounded-xl hover:bg-blue-600 transition-colors shadow-lg shadow-primary/20 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </PageWrapper>
  );
}
