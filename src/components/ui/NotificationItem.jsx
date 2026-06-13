export default function NotificationItem({ notif, onDismiss }) {
  const typeIcon = { info: "ℹ️", success: "✅", warning: "⚠️", error: "❌" };

  return (
    <div
      className={`flex items-start gap-3 px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/50 ${
        !notif.read
          ? "border-l-2 border-l-indigo-500"
          : "border-l-2 border-l-transparent"
      }`}
    >
      <span className="mt-0.5 shrink-0">{typeIcon[notif.type] || "ℹ️"}</span>
      <div className="flex-1 min-w-0">
        <p
          className={`text-sm font-semibold truncate ${!notif.read ? "text-slate-800 dark:text-white" : "text-slate-500 dark:text-slate-400"}`}
        >
          {notif.title}
        </p>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">
          {notif.message}
        </p>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
          {notif.time}
        </p>
      </div>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onDismiss();
        }}
        className="shrink-0 text-slate-300 dark:text-slate-600 hover:text-red-500"
      >
        ×
      </button>
    </div>
  );
}
