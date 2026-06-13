import { useContext, useState, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AppContext } from "../../context/AppContext";

const statusConfig = {
  pending: {
    bg: "bg-amber-100 dark:bg-amber-950/30",
    text: "text-amber-700 dark:text-amber-300",
    border: "border-amber-200 dark:border-amber-900/40",
    dot: "bg-amber-400",
    label: "Pending",
    icon: "⏳",
  },
  submitted: {
    bg: "bg-emerald-100 dark:bg-emerald-950/30",
    text: "text-emerald-700 dark:text-emerald-300",
    border: "border-emerald-200 dark:border-emerald-900/40",
    dot: "bg-emerald-500",
    label: "Submitted",
    icon: "✅",
  },
  overdue: {
    bg: "bg-red-100 dark:bg-red-950/30",
    text: "text-red-700 dark:text-red-300",
    border: "border-red-200 dark:border-red-900/40",
    dot: "bg-red-500",
    label: "Overdue",
    icon: "⚠️",
  },
};

export default function AssignmentsPage() {
  const { currentUser } = useContext(AppContext);
  const [filter, setFilter] = useState("all");
  const [localStatuses, setLocalStatuses] = useState({});
  const [submitting, setSubmitting] = useState(null);

  const getStatus = useCallback(
    (a) => localStatuses[a.id] ?? a.status,
    [localStatuses],
  );

  const markSubmitted = async (id) => {
    setSubmitting(id);
    await new Promise((resolve) => setTimeout(resolve, 600));
    setLocalStatuses((prev) => ({ ...prev, [id]: "submitted" }));
    setSubmitting(null);
  };

  const tabs = [
    { id: "all", label: "All", icon: "📋" },
    { id: "pending", label: "Pending", icon: "⏳" },
    { id: "submitted", label: "Submitted", icon: "✅" },
    { id: "overdue", label: "Overdue", icon: "⚠️" },
  ];

  const filtered = useMemo(() => {
    const assignments = currentUser.assignments;
    if (filter === "all") return assignments;
    return assignments.filter((a) => getStatus(a) === filter);
  }, [filter, currentUser.assignments, getStatus]);

  const counts = useMemo(() => {
    return currentUser.assignments.reduce((acc, a) => {
      const s = getStatus(a);
      acc[s] = (acc[s] ?? 0) + 1;
      acc.all = (acc.all ?? 0) + 1;
      return acc;
    }, {});
  }, [currentUser.assignments, getStatus]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-4 sm:space-y-6 w-full"
    >
      {/* Filter Tabs */}
      <div className="flex gap-1.5 sm:gap-2 flex-wrap">
        {tabs.map((tab) => (
          <motion.button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 sm:gap-2 ${
              filter === tab.id
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-indigo-900"
                : "bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700"
            }`}
          >
            <span className="hidden sm:inline">{tab.icon}</span>
            {tab.label}
            <span
              className={`text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 rounded-full font-black ${
                filter === tab.id
                  ? "bg-indigo-500/50 text-white"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
              }`}
            >
              {counts[tab.id] ?? 0}
            </span>
          </motion.button>
        ))}
      </div>

      {/* Assignments List */}
      <AnimatePresence mode="wait">
        {filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="text-center py-12 sm:py-16"
          >
            <span className="text-4xl sm:text-6xl block mb-3 sm:mb-4">🎉</span>
            <p className="text-base sm:text-lg font-bold text-slate-600 dark:text-slate-300">
              All caught up!
            </p>
            <p className="text-sm text-slate-400 dark:text-slate-500 mt-1">
              No assignments in this category
            </p>
          </motion.div>
        ) : (
          <div className="space-y-2 sm:space-y-3">
            {filtered.map((a, index) => {
              const status = getStatus(a);
              const config = statusConfig[status] || statusConfig.pending;
              return (
                <motion.div
                  key={a.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: index * 0.05 }}
                  className={`bg-white dark:bg-slate-900 rounded-2xl border ${config.border} p-3 sm:p-5 hover:shadow-md transition-all duration-300`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4">
                    <div className="flex items-start gap-3 sm:gap-4 min-w-0">
                      <div
                        className={`w-2.5 h-2.5 rounded-full shrink-0 mt-1.5 sm:mt-2 ${config.dot}`}
                      />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <p className="font-bold text-slate-700 dark:text-slate-200 text-xs sm:text-sm truncate">
                            {a.title}
                          </p>
                          <span
                            className={`text-[10px] sm:text-xs px-2 py-0.5 rounded-lg font-bold shrink-0 ${config.bg} ${config.text}`}
                          >
                            {config.label}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                          {a.description}
                        </p>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2 sm:mt-3">
                          <span className="text-[10px] sm:text-xs text-slate-400 dark:text-slate-500 font-medium">
                            📚 {a.subject}
                          </span>
                          <span className="hidden sm:inline text-slate-300 dark:text-slate-600">
                            ·
                          </span>
                          <span className="text-[10px] sm:text-xs text-slate-400 dark:text-slate-500 font-medium">
                            📅 Due {a.due}
                          </span>
                          <span className="hidden sm:inline text-slate-300 dark:text-slate-600">
                            ·
                          </span>
                          <span className="text-[10px] sm:text-xs text-slate-400 dark:text-slate-500 font-medium">
                            📊 {a.maxScore} pts
                          </span>
                        </div>
                        {status === "submitted" && a.score && (
                          <div className="mt-2 sm:mt-3 flex items-center gap-2">
                            <span className="text-[10px] sm:text-xs font-bold text-emerald-600 dark:text-emerald-400">
                              Score: {a.score}/{a.maxScore}
                            </span>
                            <span className="text-[10px] sm:text-xs px-1.5 py-0.5 rounded font-bold bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300">
                              {a.grade}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                    {status === "pending" && (
                      <motion.button
                        onClick={() => markSubmitted(a.id)}
                        disabled={submitting === a.id}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`shrink-0 text-[10px] sm:text-xs px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl font-bold transition-all self-start sm:self-auto ${
                          submitting === a.id
                            ? "bg-slate-300 dark:bg-slate-700 text-slate-500 cursor-wait"
                            : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-200 dark:shadow-indigo-900"
                        }`}
                      >
                        {submitting === a.id ? (
                          <span className="flex items-center gap-1">
                            <svg
                              className="animate-spin h-3 w-3"
                              viewBox="0 0 24 24"
                            >
                              <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                                fill="none"
                              />
                              <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                              />
                            </svg>
                            ...
                          </span>
                        ) : (
                          "Submit"
                        )}
                      </motion.button>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
