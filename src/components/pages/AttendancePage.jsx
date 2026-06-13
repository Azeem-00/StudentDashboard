import { useContext } from "react";
import { motion } from "framer-motion";
import { AppContext } from "../../context/AppContext";
import SectionCard from "../ui/SectionCard";

export default function AttendancePage() {
  const { currentUser } = useContext(AppContext);
  const { attendance } = currentUser;

  const pct = Math.round((attendance.present / attendance.total) * 100);
  const absPct = Math.round((attendance.absent / attendance.total) * 100);
  const latePct = Math.round((attendance.late / attendance.total) * 100);

  const r = 60;
  const circ = 2 * Math.PI * r;
  const offset = circ - (circ * pct) / 100;

  const bars = [
    {
      label: "Present",
      pct,
      color: "bg-gradient-to-r from-emerald-400 to-emerald-500",
      days: attendance.present,
      icon: "✅",
    },
    {
      label: "Absent",
      pct: absPct,
      color: "bg-gradient-to-r from-red-400 to-red-500",
      days: attendance.absent,
      icon: "❌",
    },
    {
      label: "Late",
      pct: latePct,
      color: "bg-gradient-to-r from-amber-400 to-amber-500",
      days: attendance.late,
      icon: "⏰",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-4 sm:space-y-6 w-full"
    >
      {/* Circular Progress */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 sm:p-8 flex flex-col items-center">
        <div className="relative">
          <svg
            viewBox="0 0 140 140"
            className="w-36 h-36 sm:w-48 sm:h-48"
            aria-label={`${pct}% attendance rate`}
          >
            <circle
              cx="70"
              cy="70"
              r={r}
              fill="none"
              stroke="currentColor"
              strokeWidth="10"
              className="text-slate-100 dark:text-slate-800"
            />
            <motion.circle
              cx="70"
              cy="70"
              r={r}
              fill="none"
              stroke="url(#attendanceGradient)"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circ}
              strokeDashoffset={circ}
              initial={{ strokeDashoffset: circ }}
              animate={{ strokeDashoffset: offset }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              transform="rotate(-90 70 70)"
            />
            <defs>
              <linearGradient
                id="attendanceGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>
            <motion.text
              x="70"
              y="64"
              textAnchor="middle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              style={{
                fontSize: "22px",
                fontWeight: 900,
                fill: "currentColor",
              }}
              className="text-indigo-600 dark:text-indigo-400"
            >
              {pct}%
            </motion.text>
            <text
              x="70"
              y="82"
              textAnchor="middle"
              style={{ fontSize: "9px", fill: "#94a3b8", fontWeight: 600 }}
            >
              attendance rate
            </text>
          </svg>
        </div>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-3 sm:mt-4 font-semibold">
          {attendance.present} of {attendance.total} school days
        </p>
      </div>

      {/* Breakdown */}
      <SectionCard title="📊 Attendance Breakdown">
        <div className="space-y-4 sm:space-y-6">
          {bars.map((b, index) => (
            <motion.div
              key={b.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="space-y-1.5 sm:space-y-2"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="text-sm sm:text-base">{b.icon}</span>
                  <span className="text-xs sm:text-sm font-bold text-slate-600 dark:text-slate-300">
                    {b.label}
                  </span>
                </div>
                <div className="flex items-center gap-3 sm:gap-4">
                  <span className="text-[10px] sm:text-xs text-slate-400 dark:text-slate-500 font-medium">
                    {b.days} days
                  </span>
                  <span className="text-xs sm:text-sm font-black text-slate-700 dark:text-slate-200 w-10 sm:w-12 text-right">
                    {b.pct}%
                  </span>
                </div>
              </div>
              <div className="h-2.5 sm:h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${b.pct}%` }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  className={`h-full ${b.color} rounded-full`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </SectionCard>

      {/* Monthly */}
      {attendance.monthly && (
        <SectionCard title="📅 Monthly Attendance">
          <div className="overflow-x-auto -mx-4 sm:-mx-6">
            <div className="inline-block min-w-100 sm:min-w-125 align-middle px-4 sm:px-6">
              <div className="flex items-end gap-1.5 sm:gap-2 h-32 sm:h-40">
                {attendance.monthly.map((month) => {
                  const total = month.present + month.absent + month.late;
                  const monthPct = Math.round((month.present / total) * 100);
                  return (
                    <div
                      key={month.month}
                      className="flex-1 flex flex-col items-center gap-1 sm:gap-2"
                    >
                      <span className="text-[10px] sm:text-xs font-bold text-slate-500 dark:text-slate-400">
                        {monthPct}%
                      </span>
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${monthPct}%` }}
                        transition={{ duration: 0.5 }}
                        className={`w-full rounded-t-lg max-w-7.5 sm:max-w-10 ${
                          monthPct >= 90
                            ? "bg-emerald-500"
                            : monthPct >= 75
                              ? "bg-amber-500"
                              : "bg-red-500"
                        }`}
                      />
                      <span className="text-[10px] sm:text-xs font-semibold text-slate-400 dark:text-slate-500">
                        {month.month}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </SectionCard>
      )}
    </motion.div>
  );
}
