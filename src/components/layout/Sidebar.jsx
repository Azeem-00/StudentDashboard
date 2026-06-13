import { useContext } from "react";
import { motion } from "framer-motion";
import { AppContext } from "../../context/AppContext";
import { getAvatarColor } from "../../utils/helpers";

const NAV = [
  { id: "dashboard", label: "Dashboard", icon: "🏠" },
  { id: "profile", label: "Profile", icon: "👤" },
  { id: "results", label: "Results", icon: "📊" },
  { id: "assignments", label: "Assignments", icon: "📝" },
  { id: "attendance", label: "Attendance", icon: "📅" },
  { id: "announcements", label: "Announcements", icon: "📢" },
  { id: "settings", label: "Settings", icon: "⚙️" },
];

export default function Sidebar({ isMobile = false }) {
  const { activePage, setActivePage, setSidebarOpen, currentUser } =
    useContext(AppContext);
  const avatarColor = currentUser
    ? getAvatarColor(currentUser.avatar)
    : "bg-indigo-600";

  return (
    <aside className="w-64 h-full bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col">
      {/* Brand */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-slate-200 dark:border-slate-800 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white font-black text-base flex items-center justify-center">
            S
          </div>
          <span className="font-black text-slate-800 dark:text-white text-sm">
            SchoolPortal
          </span>
        </div>
        {isMobile && (
          <button
            onClick={() => setSidebarOpen(false)}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-white p-2"
          >
            ✕
          </button>
        )}
      </div>

      {/* User info */}
      {currentUser && (
        <div className="px-3 py-3 shrink-0">
          <div className="px-3 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-full ${avatarColor} text-white font-bold text-sm flex items-center justify-center shrink-0`}
            >
              {currentUser.avatar}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-slate-800 dark:text-white truncate">
                {currentUser.name}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                {currentUser.class}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 px-3 pb-2 space-y-0.5 overflow-y-auto">
        <p className="px-3 py-2 text-xs font-bold text-slate-400 dark:text-slate-500 uppercase">
          Main Menu
        </p>
        {NAV.map((item) => {
          const isActive = activePage === item.id;
          return (
            <motion.button
              key={item.id}
              onClick={() => {
                setActivePage(item.id);
                if (isMobile) setSidebarOpen(false);
              }}
              whileHover={{ x: 3 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                isActive
                  ? "bg-indigo-600 text-white shadow-lg"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-800 dark:hover:text-white"
              }`}
            >
              <span className="text-base w-5 text-center shrink-0">
                {item.icon}
              </span>
              <span className="truncate">{item.label}</span>
            </motion.button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-3 py-3 shrink-0 border-t border-slate-100 dark:border-slate-800">
        <div className="px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
          <p className="text-xs text-slate-400 dark:text-slate-500 font-medium text-center">
            Need help?
          </p>
          <p className="text-xs text-indigo-600 dark:text-indigo-400 font-bold text-center mt-0.5">
            support@schoolportal.com
          </p>
        </div>
      </div>
    </aside>
  );
}
