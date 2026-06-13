import { useContext, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AppContext } from "../../context/AppContext";

export default function AnnouncementsPage() {
  const { currentUser } = useContext(AppContext);
  const { announcements } = currentUser;
  const [expanded, setExpanded] = useState(null);
  const [filter, setFilter] = useState("all");

  const typeConfig = {
    urgent: {
      icon: "🚨",
      color: "border-l-red-500",
      bg: "bg-red-50 dark:bg-red-950/20",
    },
    info: {
      icon: "📌",
      color: "border-l-blue-500",
      bg: "bg-blue-50 dark:bg-blue-950/20",
    },
    success: {
      icon: "🎉",
      color: "border-l-emerald-500",
      bg: "bg-emerald-50 dark:bg-emerald-950/20",
    },
  };

  const filtered =
    filter === "all"
      ? announcements
      : announcements.filter((a) => a.type === filter);

  function toggle(id) {
    setExpanded((prev) => (prev === id ? null : id));
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-3 sm:space-y-4 w-full max-w-2xl mx-auto"
    >
      {/* Filter chips */}
      <div className="flex gap-1.5 sm:gap-2 flex-wrap">
        {["all", "urgent", "info", "success"].map((type) => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold capitalize transition-all ${
              filter === type
                ? "bg-indigo-600 text-white shadow-sm"
                : "bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-800"
            }`}
          >
            {type === "all" ? "All" : type}
          </button>
        ))}
      </div>

      <p className="text-xs sm:text-sm font-semibold text-slate-400 dark:text-slate-500 pb-1">
        {filtered.length} announcement{filtered.length !== 1 ? "s" : ""}
      </p>

      <AnimatePresence>
        {filtered.map((a) => {
          const config = typeConfig[a.type] || typeConfig.info;
          const isExpanded = expanded === a.id;
          return (
            <motion.div
              key={a.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              layout
              className={`bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden cursor-pointer transition-all border-l-4 ${config.color} hover:shadow-md`}
              onClick={() => toggle(a.id)}
            >
              <div className="flex items-center gap-3 sm:gap-4 px-4 sm:px-5 py-3 sm:py-4">
                <span className="text-xl sm:text-2xl shrink-0">
                  {config.icon}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-black text-slate-700 dark:text-slate-200 text-xs sm:text-sm truncate">
                      {a.title}
                    </p>
                    {a.type === "urgent" && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-500 text-white font-bold animate-pulse-gentle">
                        URGENT
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-1">
                    <span className="text-[10px] sm:text-xs text-slate-400 dark:text-slate-500">
                      {a.date}
                    </span>
                    <span className="hidden sm:inline text-slate-300 dark:text-slate-600">
                      ·
                    </span>
                    <span className="text-[10px] sm:text-xs text-slate-400 dark:text-slate-500">
                      {a.author}
                    </span>
                  </div>
                </div>
                <motion.span
                  animate={{ rotate: isExpanded ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-slate-300 dark:text-slate-600 text-base sm:text-lg shrink-0"
                >
                  ▼
                </motion.span>
              </div>
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-2 border-t border-slate-100 dark:border-slate-800">
                      <div className={`p-3 sm:p-4 rounded-xl ${config.bg}`}>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {a.body}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </motion.div>
  );
}
