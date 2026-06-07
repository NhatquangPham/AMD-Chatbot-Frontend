import { Bot, UserRound } from "lucide-react";

export default function ChatBubble({ role, content, timestamp }) {
  const isBot = role === "bot";
  return (
    <div className={`flex gap-2 ${isBot ? "" : "flex-row-reverse"}`}>
      <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-xl ${isBot ? "bg-acid text-ink" : "bg-cyan-600 text-white"}`}>
        {isBot ? <Bot size={13} /> : <UserRound size={12} />}
      </span>
      <div className={`max-w-[82%] rounded-2xl px-3 py-2.5 ${isBot ? "rounded-tl-sm bg-slate-100 text-slate-700" : "rounded-tr-sm bg-cyan-600 text-white"}`}>
        <p className="text-xs leading-5">{content}</p>
        <p className={`mt-1 text-[9px] ${isBot ? "text-slate-400" : "text-cyan-100"}`}>{timestamp}</p>
      </div>
    </div>
  );
}

