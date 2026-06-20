"use client";

import { useEffect, useRef, useState } from "react";

type Message = {
sender: "user" | "bot";
text: string;
time: string;
};

const quickReplies = [
"Track my order",
"Return policy",
"Shipping information",
"Payment methods",
];

function getTime() {
return new Date().toLocaleTimeString([], {
hour: "2-digit",
minute: "2-digit",
});
}

export default function CustomerChatbot() {
const [messages, setMessages] = useState<Message[]>(([
{
sender: "bot",
text:
"👋 Welcome to SupportSphere AI\n\nI can help with:\n\n📦 Order Tracking\n↩️ Returns & Refunds\n🚚 Shipping Information\n💳 Payment Queries",
time: getTime(),
},
]));

const [input, setInput] = useState("");
const [typing, setTyping] = useState(false);

const bottomRef = useRef<HTMLDivElement>(null);

useEffect(() => {
const saved = localStorage.getItem("chat");


if (saved) {
  setMessages(JSON.parse(saved));
}


}, []);

useEffect(() => {
localStorage.setItem("chat", JSON.stringify(messages));
}, [messages]);

useEffect(() => {
bottomRef.current?.scrollIntoView({
behavior: "smooth",
});
}, [messages, typing]);

const sendMessage = async (messageText?: string) => {
const text = (messageText || input).trim();

if (!text) return;

const userMessage: Message = {
  sender: "user",
  text,
  time: getTime(),
};

setMessages((prev) => [...prev, userMessage]);

setInput("");
setTyping(true);

try {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
  message: text,
  history: messages,
}),
  });

  const data = await response.json();

  const botMessage: Message = {
    sender: "bot",
    text: data.response,
    time: getTime(),
  };

  setMessages((prev) => [...prev, botMessage]);
} catch {
  setMessages((prev) => [
    ...prev,
    {
      sender: "bot",
      text: "⚠️ Sorry, something went wrong.",
      time: getTime(),
    },
  ]);
}

setTyping(false);


};

const resetChat = () => {
localStorage.removeItem("chat");


setMessages([
  {
    sender: "bot",
    text: "👋 Welcome back! How can I help you today?",
    time: getTime(),
  },
]);


};

return ( <div className="w-full max-w-5xl mx-auto">
{/* Header */} <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-3xl border border-white/10 bg-white/[0.03] px-4 sm:px-6 py-5 backdrop-blur-xl"> <div className="flex items-center gap-4"> <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-purple-600 to-fuchsia-600 text-lg">
🤖 </div>


      <div>
        <h2 className="text-xl font-bold text-white">
          SupportSphere AI
        </h2>

        <p className="text-sm text-green-400">
          ● Online & Ready
        </p>
      </div>
    </div>

    <button
      onClick={resetChat}
      className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm transition hover:bg-white/10"
    >
      Reset
    </button>
  </div>

  {/* Chat */}
  <div className="h-[55vh] sm:h-[65vh] overflow-y-auto rounded-3xl border border-white/10 bg-black/30 p-4 sm:p-6 backdrop-blur-xl">
    {messages.map((msg, index) => (
      <div
        key={index}
        className={`mb-6 flex ${
          msg.sender === "user"
            ? "justify-end"
            : "justify-start"
        }`}
      >
        <div className="max-w-[90%] sm:max-w-[70%]">
          <div
            className={`rounded-3xl px-5 py-4 whitespace-pre-line ${
              msg.sender === "user"
                ? "bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow-lg"
                : "border border-white/10 bg-white/5 text-white backdrop-blur-xl"
            }`}
          >
            {msg.text}
          </div>

          <p
            className={`mt-2 text-xs text-zinc-500 ${
              msg.sender === "user"
                ? "text-right"
                : "text-left"
            }`}
          >
            {msg.time}
          </p>
        </div>
      </div>
    ))}

    {typing && (
      <div className="flex justify-start">
        <div className="rounded-3xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-xl">
          <div className="flex gap-2">
            <span className="h-2 w-2 animate-bounce rounded-full bg-zinc-400"></span>
            <span
              className="h-2 w-2 animate-bounce rounded-full bg-zinc-400"
              style={{ animationDelay: "150ms" }}
            ></span>
            <span
              className="h-2 w-2 animate-bounce rounded-full bg-zinc-400"
              style={{ animationDelay: "300ms" }}
            ></span>
          </div>
        </div>
      </div>
    )}

    <div ref={bottomRef} />
  </div>

  {/* Quick Replies */}
  <div className="mt-5 flex flex-wrap gap-2 sm:gap-3">
    {quickReplies.map((item) => (
      <button
        key={item}
        onClick={() => sendMessage(item)}
        className="rounded-full border border-white/10 bg-white/5 px-3 sm:px-4 py-2 text-xs sm:text-sm text-zinc-300 transition hover:bg-white/10"
      >
        {item}
      </button>
    ))}
  </div>

  {/* Input */}
  <div className="mt-5 flex flex-col sm:flex-row gap-3">
    <input
      value={input}
      onChange={(e) => setInput(e.target.value)}
      onKeyDown={(e) =>
        e.key === "Enter" && sendMessage()
      }
     placeholder="Ask about orders, shipping, refunds..."
      className="flex-1 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white backdrop-blur-xl outline-none focus:border-purple-500"
    />
    

    <button
      onClick={() => sendMessage()}
      className="w-full sm:w-auto rounded-2xl bg-gradient-to-r from-purple-600 to-fuchsia-600 px-8 py-4 font-semibold text-white shadow-lg hover:scale-105 transition">
      Send
    </button>
    
  </div>
<p className="mt-5 text-center text-sm text-zinc-400">
  ✨ Powered by NLP & Gemini • Crafted by Pragati 💜
</p>
</div>


);
}
