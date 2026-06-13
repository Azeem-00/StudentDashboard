import { useContext } from "react";
import { motion } from "framer-motion";
import { AppContext } from "../../context/AppContext";
import SectionCard from "../ui/SectionCard";
import ToggleRow from "../ui/ToggleRow";
import { getAvatarColor } from "../../utils/helpers";

export default function SettingsPage() {
  const { dark, setDark, currentUser } = useContext(AppContext);
  const avatarColor = getAvatarColor(currentUser.avatar);

  const handleDownloadData = () => {
    const data = {
      user: {
        name: currentUser.name,
        email: currentUser.email,
        class: currentUser.class,
        studentId: currentUser.studentId,
      },
      results: currentUser.results,
      attendance: currentUser.attendance,
      exportedAt: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${currentUser.name.replace(/\s/g, "_")}_data.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-4 sm:space-y-6 w-full max-w-lg mx-auto"
    >
      {/* Account Info */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm p-4 sm:p-6">
        <div className="flex items-center gap-3 sm:gap-4">
          <div
            className={`w-12 h-12 sm:w-16 sm:h-16 rounded-full ${avatarColor} text-white font-black text-xl sm:text-2xl flex items-center justify-center shrink-0 shadow-lg`}
          >
            {currentUser.avatar}
          </div>
          <div className="min-w-0">
            <p className="font-black text-base sm:text-lg text-slate-800 dark:text-white truncate">
              {currentUser.name}
            </p>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 truncate">
              {currentUser.email}
            </p>
            <p className="text-[10px] sm:text-xs text-slate-400 dark:text-slate-500 font-mono mt-0.5">
              {currentUser.studentId}
            </p>
          </div>
        </div>
      </div>

      {/* Appearance */}
      <SectionCard title="🎨 Appearance">
        <div className="space-y-3 sm:space-y-4">
          <ToggleRow
            label="Dark Mode"
            sub="Switch between light and dark themes"
            value={dark}
            onChange={setDark}
          />
        </div>
      </SectionCard>

      {/* Data */}
      <SectionCard title="📥 Your Data">
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-4">
          Download all your academic data in JSON format.
        </p>
        <button
          onClick={handleDownloadData}
          className="w-full text-left px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex justify-between items-center"
        >
          <span>📥 Download My Data</span>
          <span className="text-slate-300 dark:text-slate-600">›</span>
        </button>
        <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-2">
          Includes profile, results, and attendance records.
        </p>
      </SectionCard>
    </motion.div>
  );
}
