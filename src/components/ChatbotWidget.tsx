"use client";
import { useEffect, useState } from "react";

export default function ChatbotWidget() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isOpen) {
      // Create iframe element only when chat is opened
      const iframe = document.createElement("iframe");
      iframe.src = "https://preview--chat-flow-ai-d60b119a.base44.app/widget";

      // Responsive iframe styles - centered on mobile with proper margins
      const isMobile = window.innerWidth < 768;
      iframe.style.cssText = isMobile
        ? "position:fixed;bottom:80px;left:50%;transform:translateX(-50%);width:calc(100vw - 32px);max-width:360px;height:520px;border:none;z-index:999998;border-radius:16px;box-shadow:0 10px 40px rgba(0,0,0,0.3);"
        : "position:fixed;bottom:100px;right:20px;width:450px;height:600px;border:none;z-index:999998;border-radius:16px;box-shadow:0 10px 40px rgba(0,0,0,0.2);";

      iframe.id = "chatbot-widget-iframe";
      iframe.title = "SDK Bar & Restaurant Chatbot";
      document.body.appendChild(iframe);
    } else {
      // Remove iframe when closed
      const existingIframe = document.getElementById("chatbot-widget-iframe");
      if (existingIframe) {
        existingIframe.remove();
      }
    }

    return () => {
      const existingIframe = document.getElementById("chatbot-widget-iframe");
      if (existingIframe) {
        existingIframe.remove();
      }
    };
  }, [isOpen]);

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 right-4 z-[999999] flex h-14 w-14 items-center justify-center rounded-full bg-green-600 shadow-lg transition-all hover:scale-110 hover:shadow-xl md:bottom-6 md:right-6"
        aria-label={isOpen ? "Close chat" : "Open chat"}
      >
        {isOpen ? (
          // Close icon (X)
          <svg
            className="h-6 w-6 text-white"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          // Message icon
          <svg
            className="h-6 w-6 text-white"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        )}
      </button>
    </>
  );
}
