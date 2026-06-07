export default function TypingIndicator() {
  return (
    <div className="flex gap-1 rounded-2xl rounded-tl-sm bg-slate-100 px-3 py-3">
      {[0, 1, 2].map((item) => <span key={item} className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-400" style={{ animationDelay: `${item * 120}ms` }} />)}
    </div>
  );
}

