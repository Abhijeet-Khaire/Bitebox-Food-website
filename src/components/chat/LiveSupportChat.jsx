import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Send, Bot, Bike, Sparkles, Check, Phone } from "lucide-react";

export function LiveSupportChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("support"); // 'support' | 'rider'
  const [inputMessage, setInputMessage] = useState("");
  const [supportMessages, setSupportMessages] = useState([
    {
      id: 1,
      sender: "bot",
      text: "👋 Hi there! I am BiteBox AI Assistant. How can I help you with your cravings or orders today?",
      time: "Just now",
    },
  ]);

  const [riderMessages, setRiderMessages] = useState([
    {
      id: 101,
      sender: "rider",
      text: "Namaste! I am Raju, your BiteBox delivery partner. I'm picking up your fresh order from the restaurant kitchen right now. 🛵",
      time: "2m ago",
    },
  ]);

  const [hasUnread, setHasUnread] = useState(true);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setHasUnread(false);
    }
  }, [isOpen, supportMessages, riderMessages, activeTab]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userMsg = {
      id: Date.now(),
      sender: "user",
      text: inputMessage.trim(),
      time: "Just now",
    };

    if (activeTab === "support") {
      setSupportMessages((prev) => [...prev, userMsg]);
      const currentQuery = inputMessage.toLowerCase();
      setInputMessage("");

      setTimeout(() => {
        let reply = "I've logged your request. Our support team is verifying your details!";
        if (currentQuery.includes("order") || currentQuery.includes("where") || currentQuery.includes("track")) {
          reply = "Your order #BB-98214 is currently on Stage 4 (Out for Delivery). The delivery rider is arriving in ~8 minutes! 🛵";
        } else if (currentQuery.includes("coupon") || currentQuery.includes("offer") || currentQuery.includes("discount")) {
          reply = "You can use promo code 'BITE50' for 50% OFF up to ₹100 or 'WELCOME20' on your first 3 orders! 🎉";
        } else if (currentQuery.includes("cancel") || currentQuery.includes("refund")) {
          reply = "Orders that are already being prepared cannot be cancelled directly, but our team can assist you with hygiene guarantees and instant refunds if applicable.";
        } else if (currentQuery.includes("spicy") || currentQuery.includes("instruction") || currentQuery.includes("cook")) {
          reply = "Special cooking instructions have been relayed to the kitchen chef: 'Prepare with care & hygiene'!";
        }

        setSupportMessages((prev) => [
          ...prev,
          {
            id: Date.now() + 1,
            sender: "bot",
            text: reply,
            time: "Just now",
          },
        ]);
      }, 700);
    } else {
      setRiderMessages((prev) => [...prev, userMsg]);
      setInputMessage("");

      setTimeout(() => {
        setRiderMessages((prev) => [
          ...prev,
          {
            id: Date.now() + 1,
            sender: "rider",
            text: "Got your message! I am driving safely with your sealed hot bag. See you at your doorstep soon! 📦👍",
            time: "Just now",
          },
        ]);
      }, 900);
    }
  };

  const quickPrompts =
    activeTab === "support"
      ? ["Where is my order?", "Active promo codes", "Contact chef"]
      : ["Please don't ring the bell", "Call upon arrival", "Leave at door"];

  return (
    <div className="fixed bottom-20 sm:bottom-6 right-4 sm:right-6 z-40">
      {/* Floating Chat Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="relative w-14 h-14 rounded-full bg-gradient-to-tr from-[#FF6B35] to-amber-500 text-white shadow-xl shadow-orange-500/30 flex items-center justify-center transition-all hover:scale-110 hover:shadow-orange-500/50 group"
          aria-label="Open Live Chat"
        >
          <MessageSquare size={24} className="group-hover:rotate-6 transition-transform" />
          {hasUnread && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full ring-2 ring-white flex items-center justify-center text-[9px] font-black animate-ping" />
          )}
          {hasUnread && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full ring-2 ring-white flex items-center justify-center text-[9px] font-black">
              1
            </span>
          )}
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="w-[340px] sm:w-[380px] h-[480px] bg-white rounded-3xl shadow-2xl border border-orange-100 flex flex-col overflow-hidden animate-pop">
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-[#171717] to-gray-900 text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#FF6B35] text-white flex items-center justify-center text-sm font-bold">
                {activeTab === "support" ? <Bot size={16} /> : <Bike size={16} />}
              </div>
              <div>
                <h4 className="text-xs font-bold font-display flex items-center gap-1.5">
                  <span>{activeTab === "support" ? "BiteBox Live Support" : "Rider (Raju Shinde)"}</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                </h4>
                <span className="text-[10px] text-gray-300">
                  {activeTab === "support" ? "AI Powered • 24x7 Help" : "Hero Splendor • 4.9 ⭐"}
                </span>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-gray-300 flex items-center justify-center transition-colors text-xs"
            >
              <X size={14} />
            </button>
          </div>

          {/* Chat Mode Tabs */}
          <div className="grid grid-cols-2 p-1.5 bg-orange-50/70 border-b border-orange-100 text-xs font-bold">
            <button
              onClick={() => setActiveTab("support")}
              className={`py-1.5 rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                activeTab === "support"
                  ? "bg-white text-[#FF6B35] shadow-xs"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              <Bot size={13} />
              <span>Support AI</span>
            </button>
            <button
              onClick={() => setActiveTab("rider")}
              className={`py-1.5 rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                activeTab === "rider"
                  ? "bg-white text-[#FF6B35] shadow-xs"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              <Bike size={13} />
              <span>Delivery Rider</span>
            </button>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50/50">
            {(activeTab === "support" ? supportMessages : riderMessages).map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-2xl text-xs leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-[#FF6B35] text-white rounded-br-xs shadow-xs"
                      : "bg-white text-gray-800 border border-gray-100 rounded-bl-xs shadow-2xs"
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-[9px] text-gray-400 mt-1 px-1">{msg.time}</span>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Reply Chips */}
          <div className="px-3 py-1.5 bg-white border-t border-gray-100 flex gap-1.5 overflow-x-auto no-scrollbar">
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => setInputMessage(prompt)}
                className="px-2.5 py-1 rounded-full bg-orange-50 hover:bg-orange-100 text-[10px] font-bold text-gray-700 whitespace-nowrap transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <form
            onSubmit={handleSendMessage}
            className="p-3 bg-white border-t border-gray-100 flex items-center gap-2"
          >
            <input
              type="text"
              placeholder={
                activeTab === "support" ? "Ask a question..." : "Message your delivery partner..."
              }
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              className="flex-1 px-3 py-2 rounded-xl bg-gray-50 border border-gray-200 text-xs focus:outline-none focus:ring-1 focus:ring-[#FF6B35] focus:border-[#FF6B35]"
            />
            <button
              type="submit"
              className="w-9 h-9 rounded-xl bg-[#FF6B35] hover:bg-orange-600 text-white flex items-center justify-center transition-transform hover:scale-105 shadow-sm shrink-0"
            >
              <Send size={14} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
