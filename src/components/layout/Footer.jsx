export default function Footer() {
  return (
    <footer className="relative mt-auto border-t border-slate-200/60 dark:border-slate-800/60 bg-white dark:bg-slate-950 overflow-hidden">
      {/* Decorative background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-400/5 dark:bg-blue-500/5 rounded-full blur-2xl" />
        <div className="absolute -top-6 -left-6 w-32 h-32 bg-purple-400/5 dark:bg-purple-500/5 rounded-full blur-2xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-400/3 dark:bg-indigo-500/3 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-6 py-5 flex items-center justify-center">
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 tracking-wide">
          Student Dashboard © {new Date().getFullYear()} · All rights reserved
        </p>
      </div>

      {/* Soft gradient divider */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-slate-300/40 dark:via-slate-700/40 to-transparent" />

      {/* Subtle watermark */}
      <div className="absolute bottom-1.5 right-5">
        <span className="text-[9px] tracking-[0.3em] text-slate-400/25 dark:text-slate-500/20 select-none font-light">
          AbdulAzeem
        </span>
      </div>
    </footer>
  );
}
