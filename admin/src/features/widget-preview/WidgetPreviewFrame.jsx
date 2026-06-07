import { useState } from "react";
import { Bot, Minus, ShieldCheck } from "lucide-react";
import ChatBubble from "../../components/chatbot/ChatBubble";
import ChatInput from "../../components/chatbot/ChatInput";
import TypingIndicator from "../../components/chatbot/TypingIndicator";

const now = () => new Intl.DateTimeFormat("vi-VN", { hour: "2-digit", minute: "2-digit" }).format(new Date());

export default function WidgetPreviewFrame({ settings }) {
  const [messages, setMessages] = useState([{ role: "bot", content: settings.welcome_message, timestamp: now() }]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const send = () => {
    const content = input.trim();
    if (!content) return;
    setMessages((current) => [...current, { role: "user", content, timestamp: now() }]);
    setInput("");
    setTyping(true);
    window.setTimeout(() => {
      setMessages((current) => [...current, { role: "bot", content: "Cảm ơn anh/chị. AMD có thể tư vấn sâu hơn sau khi biết quy mô và timeline dự kiến.", timestamp: now() }]);
      setTyping(false);
    }, 700);
  };

  return (
    <div className="flex h-[520px] w-full max-w-[365px] flex-col overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_26px_80px_rgba(8,21,34,0.22)]">
      <header className="flex items-center justify-between bg-ink p-4 text-white">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-acid text-ink"><Bot size={19} /></span>
          <div><p className="text-sm font-extrabold">{settings.bot_name}</p><p className="mt-0.5 flex items-center gap-1 text-[10px] text-cyan-200"><span className="h-1.5 w-1.5 rounded-full bg-acid" /> Online · phản hồi ngay</p></div>
        </div>
        <button className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10"><Minus size={17} /></button>
      </header>
      <div className="flex-1 space-y-3 overflow-y-auto bg-white p-4">
        <div className="mb-3 flex items-center justify-center gap-1.5 text-[9px] font-bold uppercase tracking-wider text-slate-400"><ShieldCheck size={11} /> Preview mode</div>
        {messages.map((message, index) => <ChatBubble key={`${index}-${message.content}`} {...message} />)}
        {typing ? <div className="flex gap-2"><span className="flex h-7 w-7 items-center justify-center rounded-xl bg-acid text-ink"><Bot size={13} /></span><TypingIndicator /></div> : null}
      </div>
      <ChatInput disabled={typing} value={input} onChange={setInput} onSend={send} />
    </div>
  );
}

