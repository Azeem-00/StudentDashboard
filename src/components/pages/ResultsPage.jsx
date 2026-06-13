import { useContext, useState, useMemo } from "react";
import { motion } from "framer-motion";
import { AppContext } from "../../context/AppContext";
import SectionCard from "../ui/SectionCard";
import StatCard from "../ui/StatCard";
import GradeBadge from "../ui/GradeBadge";
import { getScoreBarColor } from "../../utils/helpers";

export default function ResultsPage() {
  const { currentUser } = useContext(AppContext);
  const { results } = currentUser;
  const [sortBy, setSortBy] = useState("score");
  const [sortOrder, setSortOrder] = useState("desc");

  const avg = useMemo(
    () => Math.round(results.reduce((s, r) => s + r.score, 0) / results.length),
    [results],
  );

  const best = useMemo(
    () => [...results].sort((a, b) => b.score - a.score)[0],
    [results],
  );

  const lowest = useMemo(
    () => [...results].sort((a, b) => a.score - b.score)[0],
    [results],
  );

  const gradeDistribution = useMemo(() => {
    const dist = { A: 0, B: 0, C: 0, D: 0, F: 0 };
    results.forEach((r) => {
      const firstChar = r.grade?.charAt(0).toUpperCase();
      if (dist[firstChar] !== undefined) dist[firstChar]++;
    });
    return dist;
  }, [results]);

  const sorted = useMemo(() => {
    const copy = [...results];
    const multiplier = sortOrder === "desc" ? -1 : 1;
    switch (sortBy) {
      case "score":
        copy.sort((a, b) => (a.score - b.score) * multiplier);
        break;
      case "subject":
        copy.sort((a, b) => a.subject.localeCompare(b.subject) * multiplier);
        break;
      case "grade":
        copy.sort((a, b) => a.grade.localeCompare(b.grade) * multiplier);
        break;
    }
    return copy;
  }, [results, sortBy, sortOrder]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-4 sm:space-y-6 w-full"
    >
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
        <StatCard
          title="Average Score"
          value={`${avg}%`}
          icon="📈"
          sub="Across all subjects"
          colorClass="bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400"
        />
        <StatCard
          title="Best Subject"
          value={best.subject}
          icon="🏆"
          sub={`${best.score}% - Grade ${best.grade}`}
          colorClass="bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400"
        />
        <StatCard
          title="Needs Improvement"
          value={lowest.subject}
          icon="📚"
          sub={`${lowest.score}% - Grade ${lowest.grade}`}
          colorClass="bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400"
        />
      </div>

      {/* Grade Distribution */}
      <SectionCard title="📊 Grade Distribution">
        <div className="flex items-end gap-2 sm:gap-3 h-24 sm:h-32">
          {Object.entries(gradeDistribution).map(([grade, count]) => {
            const maxCount = Math.max(...Object.values(gradeDistribution), 1);
            const height = (count / maxCount) * 100;
            return (
              <div
                key={grade}
                className="flex-1 flex flex-col items-center gap-1 sm:gap-2"
              >
                <span className="text-[10px] sm:text-xs font-bold text-slate-500 dark:text-slate-400">
                  {count}
                </span>
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${height}%` }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="w-full bg-indigo-500 rounded-t-lg max-w-10 sm:max-w-15"
                />
                <span className="text-[10px] sm:text-xs font-bold text-slate-400 dark:text-slate-500">
                  {grade}
                </span>
              </div>
            );
          })}
        </div>
      </SectionCard>

      {/* Results List */}
      <SectionCard
        title="📋 All Results"
        action={
          <div className="flex items-center gap-1 sm:gap-2 flex-wrap">
            <span className="text-[10px] sm:text-xs text-slate-400 dark:text-slate-500 font-semibold hidden sm:inline">
              Sort:
            </span>
            {[
              { id: "score", label: "Score" },
              { id: "subject", label: "Subject" },
              { id: "grade", label: "Grade" },
            ].map((s) => (
              <button
                key={s.id}
                onClick={() => {
                  if (sortBy === s.id) {
                    setSortOrder(sortOrder === "desc" ? "asc" : "desc");
                  } else {
                    setSortBy(s.id);
                    setSortOrder("desc");
                  }
                }}
                className={`px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg text-[10px] sm:text-xs font-bold transition-all ${
                  sortBy === s.id
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700"
                }`}
              >
                {s.label}
                {sortBy === s.id && (
                  <span className="ml-1">
                    {sortOrder === "desc" ? "↓" : "↑"}
                  </span>
                )}
              </button>
            ))}
          </div>
        }
      >
        <div className="space-y-2 sm:space-y-3">
          {sorted.map((r, index) => (
            <motion.div
              key={r.subject}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 p-3 sm:p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-700 hover:border-indigo-200 dark:hover:border-indigo-800 transition-all"
            >
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-2 sm:mb-3">
                  <div>
                    <span className="font-bold text-slate-700 dark:text-slate-200 text-xs sm:text-sm">
                      {r.subject}
                    </span>
                    <p className="text-[10px] sm:text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                      {r.term}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="font-black text-slate-800 dark:text-white text-xs sm:text-sm">
                      {r.score}/{r.maxScore}
                    </span>
                    <GradeBadge grade={r.grade} />
                  </div>
                </div>
                <div className="h-2 sm:h-2.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{
                      width: `${(r.score / r.maxScore) * 100}%`,
                    }}
                    transition={{ duration: 0.8, delay: index * 0.1 }}
                    className={`h-full ${getScoreBarColor(
                      r.score,
                      r.maxScore,
                    )} rounded-full`}
                  />
                </div>
                <div className="flex justify-between mt-1.5 sm:mt-2">
                  <span className="text-[10px] sm:text-xs text-slate-400 dark:text-slate-500">
                    {((r.score / r.maxScore) * 100).toFixed(0)}%
                  </span>
                  <span className="text-[10px] sm:text-xs text-slate-400 dark:text-slate-500">
                    {r.score >= 70 ? "✅ Passed" : "⚠️ Needs work"}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </SectionCard>
    </motion.div>
  );
}
