"use client";
import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Bot } from "lucide-react";

type Message = {
  role: "user" | "model";
  parts: { text: string }[];
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "model",
      parts: [
        {
          text: "Merhaba! Ben Ora, Oralistra Diş Kliniği asistanıyım. 😊 Size hizmetlerimiz, fiyatlarımız veya randevu hakkında yardımcı olabilirim.",
        },
      ],
    },
  ]);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      role: "user",
      parts: [{ text: input }],
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: input,
          history: messages,
        }),
      });

      const data = await response.json();
      setMessages((prev) => [
        ...prev,
        { role: "model", parts: [{ text: data.reply }] },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          parts: [{ text: "Bağlantı hatası, lütfen tekrar deneyin." }],
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className='fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3'>
      {/* Chat Penceresi */}
      {isOpen && (
        <div className='flex h-[480px] w-[340px] flex-col overflow-hidden rounded-2xl border border-[#1E293B] bg-[#111827] shadow-2xl shadow-black/50'>
          {/* Header */}
          <div className='flex items-center justify-between border-b border-[#1E293B] bg-[#0D1421] px-4 py-3'>
            <div className='flex items-center gap-2'>
              <div className='flex h-8 w-8 items-center justify-center rounded-full bg-[#00D4FF]/10'>
                <Bot size={16} className='text-[#00D4FF]' />
              </div>
              <div>
                <p className='text-xs font-semibold text-white'>Ora</p>
                <p className='text-[10px] text-emerald-400'>● Çevrimiçi</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className='rounded-lg p-1 text-slate-400 hover:bg-[#1E293B] hover:text-white transition'
            >
              <X size={16} />
            </button>
          </div>

          {/* Mesajlar */}
          <div className='flex-1 overflow-y-auto p-4 space-y-3'>
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-3 py-2 text-xs leading-relaxed ${
                    msg.role === "user"
                      ? "bg-[#00D4FF] text-black font-medium"
                      : "bg-[#1E293B] text-slate-300"
                  }`}
                >
                  {msg.parts[0].text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className='flex justify-start'>
                <div className='rounded-2xl bg-[#1E293B] px-4 py-2 text-xs text-slate-400'>
                  Yazıyor...
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className='border-t border-[#1E293B] p-3'>
            <div className='flex gap-2'>
              <input
                type='text'
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                placeholder='Mesaj yazın...'
                className='flex-1 rounded-xl border border-[#1E293B] bg-[#0D1421] px-3 py-2 text-xs text-white placeholder:text-slate-600 outline-none focus:border-[#00D4FF] transition'
              />
              <button
                onClick={sendMessage}
                disabled={isLoading || !input.trim()}
                className='flex h-8 w-8 items-center justify-center rounded-xl bg-[#00D4FF] text-black transition hover:bg-[#00D4FF]/90 disabled:opacity-40'
              >
                <Send size={14} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Yüzen Buton */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className='flex h-14 w-14 items-center justify-center rounded-full bg-[#00D4FF] text-black shadow-lg shadow-[#00D4FF]/25 transition-all duration-300 hover:scale-110 hover:shadow-[#00D4FF]/40'
      >
        {isOpen ? <X size={22} /> : <MessageCircle size={22} />}
      </button>
    </div>
  );
}
