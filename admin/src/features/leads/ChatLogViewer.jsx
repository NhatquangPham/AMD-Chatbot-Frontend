import { Bot, UserRound } from "lucide-react";
import { formatDateTime } from "../../utils/dateFormat";

export default function ChatLogViewer({ messages = [] }) {
  return (
    <div className="max-h-[520px] space-y-4 overflow-y-auto rounded-3xl bg-ink p-4 sm:p-5">
      {messages.map((message, index) => {
        const isBot = message.role === "bot";
        return (
          <div key={`${message.timestamp}-${index}`} className={`flex gap-2.5 ${isBot ? "" : "flex-row-reverse"}`}>
            <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${isBot ? "bg-acid text-ink" : "bg-cyan-500 text-white"}`}>
              {isBot ? <Bot size={15} /> : <UserRound size={14} />}
            </span>
            <div className={`max-w-[82%] rounded-2xl px-4 py-3 ${isBot ? "rounded-tl-sm bg-white/[0.09] text-slate-100" : "rounded-tr-sm bg-cyan-500 text-white"}`}>
              <p className="text-sm leading-6">{message.content}</p>
              <p className={`mt-1 text-[10px] ${isBot ? "text-slate-500" : "text-cyan-100"}`}>{formatDateTime(message.timestamp)}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

