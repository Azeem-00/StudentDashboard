export default function StatCard({
  title,
  value,
  icon,
  sub,
  colorClass = "bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400",
}) {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-4 sm:p-5 flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase">
          {title}
        </p>
        <div
          className={`w-9 h-9 rounded-xl flex items-center justify-center text-lg ${colorClass}`}
        >
          {icon}
        </div>
      </div>
      <p className="text-2xl font-black text-slate-800 dark:text-white">
        {value}
      </p>
      {sub && (
        <p className="text-xs text-slate-400 dark:text-slate-500 -mt-1">
          {sub}
        </p>
      )}
    </div>
  );
}
