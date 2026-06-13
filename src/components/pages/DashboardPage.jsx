import { useContext, useMemo } from "react";
import { motion } from "framer-motion";
import { AppContext } from "../../context/AppContext";
import SectionCard from "../ui/SectionCard";
import StatCard from "../ui/StatCard";
import GradeBadge from "../ui/GradeBadge";
import { getScoreBarColor, getGreeting } from "../../utils/helpers";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
};

export default function DashboardPage() {
  const { currentUser } = useContext(AppContext);
  const { results, attendance, assignments, announcements } = currentUser;

  const avg = useMemo(
    () => Math.round(results.reduce((s, r) => s + r.score, 0) / results.length),
    [results],
  );

  const pending = assignments.filter((a) => a.status === "pending").length;
  const overdue = assignments.filter((a) => a.status === "overdue").length;
  const attendancePct = Math.round(
    (attendance.present / attendance.total) * 100,
  );

  const greeting = getGreeting(currentUser.name.split(" ")[0]);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-4 sm:space-y-6 w-full max-w-full overflow-x-hidden px-3 sm:px-0"
    >
      {/* Welcome Banner */}
      <motion.div
        variants={itemVariants}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-700 p-5 sm:p-8 shadow-xl"
      >
        {/* Decorative circles - hide on mobile for better performance */}
        <div className="hidden sm:block">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-12 -right-12 w-40 h-40 border-2 border-white/10 rounded-full"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute -bottom-8 right-24 w-24 h-24 border-2 border-white/10 rounded-full"
          />
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />

        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xl sm:text-2xl">👋</span>
            <p className="text-white text-sm sm:text-base font-semibold">
              {greeting}
            </p>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight break-words">
            {currentUser.name.split(" ")[0]}
          </h2>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2">
            <span className="text-white/90 text-sm">{currentUser.class}</span>
            <span className="hidden sm:inline text-white/60">·</span>
            <span className="text-white/90 text-sm font-mono">
              {currentUser.studentId}
            </span>
          </div>

          <div className="mt-4 sm:mt-5 flex flex-wrap items-center gap-2 sm:gap-3">
            <span className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-bold text-white">
              📅 Term exams start Monday
            </span>
            {overdue > 0 && (
              <span className="inline-flex items-center gap-2 bg-red-400/40 backdrop-blur-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-bold text-white">
                ⚠️ {overdue} overdue
              </span>
            )}
          </div>
        </div>
      </motion.div>

      {/* Stats Grid - responsive grid */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        <StatCard
          title="Average Score"
          value={`${avg}%`}
          icon="🎯"
          sub="This term"
          trend={avg >= 70 ? "up" : "down"}
          trendValue="5%"
        />
        <StatCard
          title="Attendance"
          value={`${attendancePct}%`}
          icon="✅"
          sub={`${attendance.present}/${attendance.total} days`}
          trend={attendancePct >= 90 ? "up" : "down"}
          trendValue="2%"
        />
        <StatCard
          title="Pending Tasks"
          value={pending}
          icon="📝"
          sub={`${overdue} overdue`}
          colorClass="bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400"
        />
        <StatCard
          title="Subjects"
          value={results.length}
          icon="📚"
          sub="Enrolled"
          colorClass="bg-violet-50 dark:bg-violet-950/40 text-violet-600 dark:text-violet-400"
        />
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Performance */}
        <SectionCard title="📊 Subject Performance">
          <div className="space-y-3 sm:space-y-4">
            {results.slice(0, 5).map((r, index) => (
              <motion.div
                key={r.subject}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex justify-between items-center mb-2 flex-wrap gap-1">
                  <span className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300 break-words max-w-[60%]">
                    {r.subject}
                  </span>
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <span className="text-xs sm:text-sm font-black text-slate-800 dark:text-slate-200">
                      {r.score}%
                    </span>
                    <GradeBadge grade={r.grade} />
                  </div>
                </div>
                <div className="h-2 sm:h-2.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${r.score}%` }}
                    transition={{
                      duration: 1,
                      delay: index * 0.1,
                      ease: "easeOut",
                    }}
                    className={`h-full ${getScoreBarColor(r.score)} rounded-full`}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </SectionCard>

        {/* Announcements */}
        <SectionCard title="📢 Latest Announcements">
          <div className="space-y-2 sm:space-y-3">
            {announcements.slice(0, 3).map((a, index) => (
              <motion.div
                key={a.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`flex gap-2 sm:gap-3 items-start p-3 sm:p-4 rounded-xl ${
                  a.type === "urgent"
                    ? "bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/40"
                    : a.type === "success"
                      ? "bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900/40"
                      : "bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                }`}
              >
                <span className="text-base sm:text-lg mt-0.5 shrink-0">
                  {a.type === "urgent"
                    ? "🚨"
                    : a.type === "success"
                      ? "🎉"
                      : "📌"}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <p className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 break-words">
                      {a.title}
                    </p>
                    {a.type === "urgent" && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-red-500 text-white font-bold whitespace-nowrap">
                        URGENT
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 break-words">
                    {a.body}
                  </p>
                  <div className="flex items-center gap-2 mt-1.5 sm:mt-2 flex-wrap">
                    <span className="text-xs text-slate-500 dark:text-slate-500">
                      {a.date}
                    </span>
                    <span className="text-slate-300 dark:text-slate-600 hidden sm:inline">
                      ·
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-500">
                      {a.author}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </SectionCard>
      </div>

      {/* Recent Results - Improved mobile table */}
      <SectionCard title="📋 Recent Results">
        <div className="overflow-x-auto -mx-4 sm:-mx-6">
          <div className="inline-block min-w-full align-middle px-4 sm:px-6">
            {/* Mobile card view for results */}
            <div className="block sm:hidden space-y-3">
              {results.map((r) => (
                <div
                  key={r.subject}
                  className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 space-y-2"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-slate-800 dark:text-slate-200">
                        {r.subject}
                      </h4>
                      <p className="text-xs text-slate-500 mt-1">
                        Term: {r.term}
                      </p>
                    </div>
                    <GradeBadge grade={r.grade} />
                  </div>
                  <div className="flex justify-between items-center">
                    <div className="flex-1 mr-3">
                      <div className="h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${getScoreBarColor(r.score)} rounded-full`}
                          style={{ width: `${(r.score / r.maxScore) * 100}%` }}
                        />
                      </div>
                    </div>
                    <span className="font-black text-slate-800 dark:text-white">
                      {r.score}
                    </span>
                  </div>
                  <div className="flex justify-between items-center pt-1">
                    <span className="text-xs text-slate-600">Status:</span>
                    {r.score >= 70 ? (
                      <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950/30 px-2 py-1 rounded-lg">
                        Passed
                      </span>
                    ) : (
                      <span className="text-[10px] font-bold text-red-700 dark:text-red-400 bg-red-100 dark:bg-red-950/30 px-2 py-1 rounded-lg">
                        Needs Work
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop table view */}
            <table className="min-w-full text-sm hidden sm:table">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700">
                  {["Subject", "Score", "Grade", "Term", "Status"].map((h) => (
                    <th
                      key={h}
                      className="text-left py-2 sm:py-3 px-2 sm:px-4 text-[10px] sm:text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-wider"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {results.map((r) => (
                  <motion.tr
                    key={r.subject}
                    whileHover={{
                      backgroundColor: "rgba(99, 102, 241, 0.05)",
                    }}
                    className="transition-colors"
                  >
                    <td className="py-2 sm:py-3 px-2 sm:px-4 font-semibold text-slate-800 dark:text-slate-200 text-xs sm:text-sm">
                      {r.subject}
                    </td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4">
                      <div className="flex items-center gap-2 sm:gap-3">
                        <div className="w-12 sm:w-16 h-1.5 sm:h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                          <div
                            className={`h-full ${getScoreBarColor(r.score)} rounded-full`}
                            style={{
                              width: `${(r.score / r.maxScore) * 100}%`,
                            }}
                          />
                        </div>
                        <span className="font-black text-slate-800 dark:text-white text-xs sm:text-sm">
                          {r.score}
                        </span>
                      </div>
                    </td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4">
                      <GradeBadge grade={r.grade} />
                    </td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4 text-slate-600 dark:text-slate-400 text-xs font-medium">
                      {r.term}
                    </td>
                    <td className="py-2 sm:py-3 px-2 sm:px-4">
                      {r.score >= 70 ? (
                        <span className="text-[10px] sm:text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950/30 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-lg whitespace-nowrap">
                          Passed
                        </span>
                      ) : (
                        <span className="text-[10px] sm:text-xs font-bold text-red-700 dark:text-red-400 bg-red-100 dark:bg-red-950/30 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-lg whitespace-nowrap">
                          Needs Work
                        </span>
                      )}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </SectionCard>
    </motion.div>
  );
}
