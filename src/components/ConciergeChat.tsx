/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, Send, X, User, Sparkles, Phone, HelpCircle } from "lucide-react";
import { receptionistReplies } from "../data";

interface ChatMessage {
  id: string;
  sender: "receptionist" | "guest";
  text: string;
  timestamp: string;
}

interface ConciergeChatProps {
  lang: "bn" | "en";
}

export default function ConciergeChat({ lang }: ConciergeChatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize with welcome message on mount or language switch
  useEffect(() => {
    setMessages([
      {
        id: "welcome",
        sender: "receptionist",
        text: lang === "bn" ? receptionistReplies.welcome.bn : receptionistReplies.welcome.en,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      }
    ]);
  }, [lang]);

  // Scroll to bottom helper
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const guestId = `msg-guest-${Date.now()}`;
    const newGuestMsg: ChatMessage = {
      id: guestId,
      sender: "guest",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };

    setMessages((prev) => [...prev, newGuestMsg]);
    setInputText("");
    setIsTyping(true);

    // Dynamic pattern response logic
    setTimeout(() => {
      let replyWord = "default";
      const cleanedText = textToSend.toLowerCase();

      if (
        cleanedText.includes("room") ||
        cleanedText.includes("রুম") ||
        cleanedText.includes("ভাড়া") ||
        cleanedText.includes("rent") ||
        cleanedText.includes("সুইট") ||
        cleanedText.includes("suite") ||
        cleanedText.includes("deluxe") ||
        cleanedText.includes("ডিলাক্স")
      ) {
        replyWord = "rooms";
      } else if (
        cleanedText.includes("location") ||
        cleanedText.includes("ম্যাপ") ||
        cleanedText.includes("কোথায়") ||
        cleanedText.includes("যাতায়াত") ||
        cleanedText.includes("map") ||
        cleanedText.includes("address") ||
        cleanedText.includes("ঠিকানা") ||
        cleanedText.includes("ক্যাম্পাস") ||
        cleanedText.includes("স্মৃতিসৌধ")
      ) {
        replyWord = "location";
      } else if (
        cleanedText.includes("খাবার") ||
        cleanedText.includes("food") ||
        cleanedText.includes("ব্রেকফাস্ট") ||
        cleanedText.includes("breakfast") ||
        cleanedText.includes("বুফে") ||
        cleanedText.includes("dinner") ||
        cleanedText.includes("ভাত")
      ) {
        replyWord = "food";
      } else if (
        cleanedText.includes("ফোন") ||
        cleanedText.includes("যোগাযোগ") ||
        cleanedText.includes("contact") ||
        cleanedText.includes("phone") ||
        cleanedText.includes("নাম্বার") ||
        cleanedText.includes("number") ||
        cleanedText.includes("কল") ||
        cleanedText.includes("email")
      ) {
        replyWord = "contact";
      }

      const rawReply = (receptionistReplies as any)[replyWord] || receptionistReplies.default;
      const finalReplyText = lang === "bn" ? rawReply.bn : rawReply.en;

      const replyId = `msg-reply-${Date.now()}`;
      setMessages((prev) => [
        ...prev,
        {
          id: replyId,
          sender: "receptionist",
          text: finalReplyText,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        }
      ]);
      setIsTyping(false);
    }, 1000); // 1s organic delay
  };

  const quickQuestionsBn = [
    { text: "রুম ভাড়া ও বিবরণ", q: "রুমের বিবরণ ও ভাড়া দেখতে চাই" },
    { text: "লোকেশন ও যাতায়াত", q: "দুবাই গেস্ট হাউসের লোকেশন কোথায়?" },
    { text: "খাবার ও শাহী বুফে", q: "খাবারের সুবিধা কেমন রয়েছে?" },
    { text: "জরুরি যোগাযোগের নম্বর", q: "আপনাদের যোগাযোগের মোবাইল নাম্বার দিন" }
  ];

  const quickQuestionsEn = [
    { text: "Room Rates & Choices", q: "What are your room rates & choices?" },
    { text: "Location & Guide", q: "Where is the guest house located?" },
    { text: "Dining & Buffet", q: "Is breakfast complimentary?" },
    { text: "Hotline Context", q: "What are your hotline contact numbers?" }
  ];

  const quickQuestions = lang === "bn" ? quickQuestionsBn : quickQuestionsEn;

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(true)}
        id="concierge-floating-trigger"
        className="fixed bottom-6 right-6 bg-[#B45309] hover:bg-[#92400E] text-[#FDFCF7] p-4 rounded-full shadow-2xl flex items-center justify-center gap-2 group transition duration-300 z-50 animate-bounce cursor-pointer"
        aria-label="Toggle Online Receptionist Chat"
      >
        <MessageSquare className="w-6 h-6 group-hover:rotate-6 transition duration-200" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-in-out text-sm font-semibold whitespace-nowrap">
          {lang === "bn" ? "অনলাইন অ্যাসিস্ট্যান্ট" : "Chat with us"}
        </span>
        <span className="absolute -top-1 -right-1 bg-red-500 w-3 h-3 rounded-full animate-ping pointer-events-none" />
        <span className="absolute -top-1 -right-1 bg-red-600 w-3 h-3 rounded-full pointer-events-none" />
      </button>

      {/* Floating Chat Modal Panel */}
      {isOpen && (
        <div 
          id="concierge-chat-panel"
          className="fixed bottom-6 right-6 w-[360px] md:w-[410px] h-[550px] bg-white border border-[#E7DDCB] shadow-2xl rounded-2xl flex flex-col z-50 overflow-hidden"
        >
          {/* Header styling */}
          <div className="bg-[#1C1917] p-4 text-[#FDFCF7] flex items-center justify-between border-b border-[#E7DDCB]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#B45309] flex items-center justify-center relative">
                <Sparkles className="w-5 h-5 text-yellow-300" />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-[#1C1917]" />
              </div>
              <div>
                <h4 className="font-serif text-sm md:text-base font-semibold leading-none text-white flex items-center gap-1.5">
                  {lang === "bn" ? "দুবাই রিসিভশনিস্ট (লাইভ)" : "Dubai Desk Assistant"}
                </h4>
                <p className="text-[10.5px] text-amber-400 mt-1 font-mono uppercase tracking-wider">
                  {lang === "bn" ? "● সাভারে আরামদায়ক আবাসন" : "● Luxury Savar Host"}
                </p>
              </div>
            </div>
            
            <button
              onClick={() => setIsOpen(false)}
              className="text-stone-400 hover:text-white p-1 rounded-lg transition duration-150 cursor-pointer"
              aria-label="Close Chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Notice Panel */}
          <div className="bg-[#FAF8F5] px-4 py-2 border-b border-[#E7DDCB] text-[11px] text-gray-600 flex items-center justify-between gap-2 font-light">
            <span className="text-amber-800 bg-amber-100 rounded-xs px-1.5 py-0.5 text-[9.5px] font-semibold shrink-0">
              01304-964077 (শুভ)
            </span>
            <div className="flex items-center gap-2">
              <a 
                href="tel:+8801304964077" 
                className="text-amber-800 hover:underline flex items-center gap-1 font-semibold text-[10.5px]"
                title="Call Supervisor"
              >
                <Phone className="w-3 h-3" />
                <span>{lang === "bn" ? "কল দিন" : "Call"}</span>
              </a>
              <span className="text-stone-300">|</span>
              <a 
                href="https://wa.me/8801304964077" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-emerald-700 hover:underline flex items-center gap-1 font-semibold text-[10.5px]"
                title="Chat on WhatsApp"
              >
                <MessageSquare className="w-3 h-3 fill-emerald-700 text-emerald-700" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Message Thread Feed */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#FDFCF7]">
            {messages.map((msg) => {
              const isGuest = msg.sender === "guest";
              return (
                <div key={msg.id} className={`flex ${isGuest ? "justify-end" : "justify-start"} items-start gap-2.5`}>
                  {/* Avatar left */}
                  {!isGuest && (
                    <div className="w-7 h-7 rounded-full bg-amber-100 text-[#854D0E] flex items-center justify-center shrink-0 text-xs font-semibold font-mono">
                      D
                    </div>
                  )}
                  
                  <div className="flex flex-col max-w-[80%]">
                    <div className={`p-3 rounded-2xl shadow-2xs text-xs md:text-sm leading-relaxed ${
                      isGuest 
                        ? "bg-[#B45309] text-[#FDFCF7] rounded-tr-none" 
                        : "bg-stone-100 text-stone-900 rounded-tl-none border border-stone-200"
                    }`}>
                      {msg.text}
                    </div>
                    <span className="text-[9.5px] text-stone-400 mt-1 align-self-end font-mono px-1">
                      {msg.timestamp}
                    </span>
                  </div>

                  {/* Avatar right */}
                  {isGuest && (
                    <div className="w-7 h-7 rounded-full bg-stone-900 text-white flex items-center justify-center shrink-0">
                      <User className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              );
            })}

            {/* Simulated typing status */}
            {isTyping && (
              <div className="flex justify-start items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center text-xs font-mono">
                  D
                </div>
                <div className="bg-stone-100 border border-stone-200 rounded-2xl p-3 text-sm flex gap-1 items-center">
                  <span className="w-1.5 h-1.5 rounded-full bg-stone-400 animate-bounce [animation-delay:-0.3s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-stone-400 animate-bounce [animation-delay:-0.15s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-stone-400 animate-bounce" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Click Queries Grid */}
          <div className="p-2 bg-stone-50 border-t border-[#E7DDCB] flex flex-wrap gap-1.5 justify-center max-h-24 overflow-y-auto">
            {quickQuestions.map((item, index) => (
              <button
                key={index}
                onClick={() => handleSendMessage(item.q)}
                id={`chat-quick-question-${index}`}
                className="bg-white hover:bg-[#FAF1E3] hover:border-amber-400 transition-colors text-[10.5px] text-stone-700 py-1 px-2 border border-stone-200 rounded-full cursor-pointer text-center"
              >
                {item.text}
              </button>
            ))}
          </div>

          {/* Entry Message Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputText);
            }}
            id="chat-input-form"
            className="p-3 bg-white border-t border-[#E7DDCB] flex gap-2"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={lang === "bn" ? "রুমের ভাড়া কত? বা লোকেশন জিজ্ঞেস করুন..." : "Type custom query here..."}
              className="flex-1 border border-stone-300 rounded-lg px-3 py-2 text-xs md:text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500"
            />
            <button
              type="submit"
              className="bg-[#B45309] hover:bg-[#92400E] text-white p-2 rounded-lg transition duration-200 cursor-pointer flex items-center justify-center shrink-0"
              aria-label="Send Message"
            >
              <Send className="w-4 h-4 md:w-5 md:h-5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
