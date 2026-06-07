import { useEffect, useMemo, useRef, useState } from "react";
import { AlertCircle, Bell, BookOpenText, CalendarClock, CheckCheck, Inbox, Settings2, UserRound } from "lucide-react";
import { useNavigate } from "react-router-dom";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import { formatRelativeDate } from "../../utils/dateFormat";
import { listNotifications, markAllNotificationsRead, markNotificationRead } from "./notificationService";

const iconByType = {
  lead: UserRound,
  followup: CalendarClock,
  knowledge: BookOpenText,
  settings: Settings2,
  system: Bell,
};

const toneByType = {
  lead: "bg-cyan-50 text-cyan-700",
  followup: "bg-amber-50 text-amber-700",
  knowledge: "bg-emerald-50 text-emerald-700",
  settings: "bg-violet-50 text-violet-700",
  system: "bg-slate-100 text-slate-600",
};

export default function NotificationBell() {
  const navigate = useNavigate();
  const wrapperRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [pendingId, setPendingId] = useState("");

  const unreadCount = useMemo(() => notifications.filter((item) => !item.read).length, [notifications]);

  const refresh = async () => {
    setLoading(true);
    setError("");
    try {
      setNotifications(await listNotifications());
    } catch (loadError) {
      setError(loadError.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { refresh(); }, []);

  useEffect(() => {
    if (!open) return undefined;
    const closeOnOutside = (event) => {
      if (!wrapperRef.current?.contains(event.target)) setOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", closeOnOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  const handleOpenNotification = async (notification) => {
    setPendingId(notification.id);
    setError("");
    try {
      if (!notification.read) {
        const updated = await markNotificationRead(notification.id);
        setNotifications((items) => items.map((item) => item.id === notification.id ? { ...item, ...updated, read: true } : item));
      }
      setOpen(false);
      if (notification.href) navigate(notification.href);
    } catch (actionError) {
      setError(actionError.message);
    } finally {
      setPendingId("");
    }
  };

  const handleMarkAllRead = async () => {
    setPendingId("all");
    setError("");
    try {
      const updated = await markAllNotificationsRead();
      setNotifications(updated.length ? updated : notifications.map((item) => ({ ...item, read: true })));
    } catch (actionError) {
      setError(actionError.message);
    } finally {
      setPendingId("");
    }
  };

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        aria-label={unreadCount ? `Thông báo, ${unreadCount} chưa đọc` : "Thông báo"}
        aria-expanded={open}
        aria-haspopup="dialog"
        className="relative rounded-xl border border-slate-200 p-2.5 text-slate-500 transition hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus:ring-4 focus:ring-cyan-500/10"
        onClick={() => setOpen((value) => !value)}
      >
        <Bell size={18} />
        {unreadCount ? (
          <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-cyan-500 px-1 text-[10px] font-black text-white ring-2 ring-white">
            {unreadCount}
          </span>
        ) : null}
      </button>

      {open ? (
        <section
          role="dialog"
          aria-label="Thông báo"
          className="absolute right-0 top-12 z-50 w-[min(calc(100vw-2rem),24rem)] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_24px_80px_rgba(8,21,34,0.16)]"
        >
          <div className="flex items-start justify-between gap-4 border-b border-slate-100 p-4">
            <div>
              <h2 className="text-sm font-black text-slate-950">Thông báo</h2>
              <p className="mt-1 text-xs text-slate-400">{unreadCount ? `${unreadCount} thông báo chưa đọc` : "Không có thông báo mới"}</p>
            </div>
            <button
              type="button"
              disabled={!unreadCount || pendingId === "all"}
              className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-2 text-[11px] font-black text-cyan-700 transition hover:bg-cyan-50 disabled:cursor-not-allowed disabled:text-slate-300"
              onClick={handleMarkAllRead}
            >
              <CheckCheck size={14} /> Đọc hết
            </button>
          </div>

          <div className="max-h-[24rem] overflow-y-auto p-2">
            {loading ? (
              <div className="flex min-h-32 items-center justify-center"><LoadingSpinner label="Đang tải thông báo" /></div>
            ) : null}

            {!loading && error ? (
              <div className="m-2 rounded-2xl border border-rose-100 bg-rose-50 p-4 text-sm text-rose-700">
                <div className="flex items-center gap-2 font-extrabold"><AlertCircle size={16} /> Không tải được thông báo</div>
                <p className="mt-1 text-xs leading-5">{error}</p>
                <button type="button" className="mt-3 text-xs font-black text-rose-800 underline" onClick={refresh}>Thử lại</button>
              </div>
            ) : null}

            {!loading && !error && !notifications.length ? (
              <div className="flex min-h-36 flex-col items-center justify-center text-center">
                <span className="rounded-2xl bg-slate-50 p-3 text-slate-400"><Inbox size={22} /></span>
                <p className="mt-3 text-sm font-extrabold text-slate-900">Chưa có thông báo</p>
                <p className="mt-1 max-w-56 text-xs leading-5 text-slate-400">Các lead mới, follow-up đến hạn và trạng thái index sẽ xuất hiện tại đây.</p>
              </div>
            ) : null}

            {!loading && !error && notifications.map((notification) => {
              const Icon = iconByType[notification.type] || iconByType.system;
              return (
                <button
                  key={notification.id}
                  type="button"
                  className={`flex w-full gap-3 rounded-2xl p-3 text-left transition hover:bg-slate-50 ${notification.read ? "opacity-75" : "bg-cyan-50/50"}`}
                  disabled={pendingId === notification.id}
                  onClick={() => handleOpenNotification(notification)}
                >
                  <span className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl ${toneByType[notification.type] || toneByType.system}`}>
                    <Icon size={17} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-start justify-between gap-2">
                      <span className="text-sm font-extrabold text-slate-950">{notification.title}</span>
                      {!notification.read ? <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-cyan-500" /> : null}
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-slate-500">{notification.message}</span>
                    <span className="mt-2 block text-[11px] font-bold text-slate-400">{formatRelativeDate(notification.created_at)}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      ) : null}
    </div>
  );
}
