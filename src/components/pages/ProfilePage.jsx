import { useContext, useState } from "react";
import { motion } from "framer-motion";
import { AppContext } from "../../context/AppContext";
import SectionCard from "../ui/SectionCard";
import { getAvatarColor } from "../../utils/helpers";

export default function ProfilePage() {
  const { currentUser } = useContext(AppContext);
  const [editing, setEditing] = useState(false);
  const [phone, setPhone] = useState(currentUser.phone);
  const [bio, setBio] = useState(currentUser.bio || "");
  const [saved, setSaved] = useState(false);

  const avatarColor = getAvatarColor(currentUser.avatar);

  const handleSave = () => {
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const detailFields = [
    { label: "Full Name", value: currentUser.name, icon: "👤" },
    { label: "Student ID", value: currentUser.studentId, icon: "🪪" },
    { label: "Class", value: currentUser.class, icon: "📚" },
    { label: "Email", value: currentUser.email, icon: "📧" },
    { label: "Date of Birth", value: currentUser.dateOfBirth, icon: "🎂" },
    { label: "Guardian", value: currentUser.guardian, icon: "👨‍👧" },
    { label: "Guardian Phone", value: currentUser.guardianPhone, icon: "📱" },
    { label: "Address", value: currentUser.address, icon: "📍" },
    {
      label: "Enrollment Date",
      value: currentUser.enrollmentDate,
      icon: "📅",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto space-y-4 sm:space-y-6 w-full"
    >
      {/* Profile Header */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="h-24 sm:h-32 bg-linear-to-r from-indigo-500 via-violet-500 to-purple-600 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4xKSI+PHBhdGggZD0iTTAgMGg0MHY0MEgweiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />
        </div>
        <div className="-mt-12 sm:-mt-14 px-4 sm:px-6 pb-4 sm:pb-6 relative">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-3 sm:mb-4">
            <div className="ring-4 ring-white dark:ring-slate-900 rounded-full w-fit">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full ${avatarColor} text-white font-black text-2xl sm:text-3xl flex items-center justify-center shadow-lg`}
              >
                {currentUser.avatar}
              </motion.div>
            </div>
            <div className="flex gap-2 self-end sm:self-auto">
              {editing ? (
                <>
                  <button
                    onClick={() => setEditing(false)}
                    className="px-3 sm:px-4 py-2 text-xs sm:text-sm font-bold text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleSave}
                    className="px-3 sm:px-4 py-2 text-xs sm:text-sm font-bold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 transition-colors"
                  >
                    Save
                  </button>
                </>
              ) : (
                <button
                  onClick={() => setEditing(true)}
                  className="px-3 sm:px-4 py-2 text-xs sm:text-sm font-bold text-indigo-600 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800 rounded-xl hover:bg-indigo-50 dark:hover:bg-indigo-950/40 transition-colors"
                >
                  ✏️ Edit Profile
                </button>
              )}
            </div>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-800 dark:text-white">
            {currentUser.name}
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            {currentUser.class} · {currentUser.studentId}
          </p>
          {editing ? (
            <div className="mt-3 sm:mt-4">
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Write a short bio..."
                className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition text-sm resize-none"
                rows={3}
              />
            </div>
          ) : (
            <p className="mt-2 sm:mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {currentUser.bio ||
                "No bio added yet. Click 'Edit Profile' to add one!"}
            </p>
          )}
          {saved && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 inline-flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 px-3 py-1.5 rounded-lg font-semibold"
            >
              ✅ Profile updated!
            </motion.div>
          )}
        </div>
      </div>

      {/* Details */}
      <SectionCard title="📋 Student Details">
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {detailFields.map(({ label, value, icon }) => (
            <div
              key={label}
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-0 py-3 sm:py-4 first:pt-0 last:pb-0"
            >
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="text-base sm:text-lg">{icon}</span>
                <dt className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium">
                  {label}
                </dt>
              </div>
              {label === "Phone" && editing ? (
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="text-sm font-bold bg-indigo-50 dark:bg-indigo-950/30 text-slate-700 dark:text-white border border-indigo-200 dark:border-indigo-800 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-400 w-full sm:w-56"
                />
              ) : (
                <dd className="text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200 sm:text-right">
                  {value}
                </dd>
              )}
            </div>
          ))}
        </div>
      </SectionCard>
    </motion.div>
  );
}
