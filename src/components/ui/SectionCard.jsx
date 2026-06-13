export default function SectionCard({
  title,
  children,
  action,
  className = "",
  noPadding = false,
}) {
  return (
    <div
      className={`bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden w-full ${className}`}
    >
      {title && (
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-slate-100 dark:border-slate-800">
          <h3 className="font-bold text-slate-700 dark:text-slate-200 text-sm">
            {title}
          </h3>
          {action && <div>{action}</div>}
        </div>
      )}
      <div className={noPadding ? "" : "p-4 sm:p-6"}>{children}</div>
    </div>
  );
}
