export function getGradeColor(grade) {
  if (!grade) {
    return {
      bg: "bg-slate-100 dark:bg-slate-800",
      text: "text-slate-500 dark:text-slate-400",
    };
  }
  const firstChar = grade.charAt(0).toUpperCase();
  switch (firstChar) {
    case "A":
      return {
        bg: "bg-emerald-100 dark:bg-emerald-900/30",
        text: "text-emerald-700 dark:text-emerald-300",
      };
    case "B":
      return {
        bg: "bg-sky-100 dark:bg-sky-900/30",
        text: "text-sky-700 dark:text-sky-300",
      };
    case "C":
      return {
        bg: "bg-amber-100 dark:bg-amber-900/30",
        text: "text-amber-700 dark:text-amber-300",
      };
    case "D":
      return {
        bg: "bg-orange-100 dark:bg-orange-900/30",
        text: "text-orange-700 dark:text-orange-300",
      };
    case "E":
    case "F":
      return {
        bg: "bg-red-100 dark:bg-red-900/30",
        text: "text-red-700 dark:text-red-300",
      };
    default:
      return {
        bg: "bg-slate-100 dark:bg-slate-800",
        text: "text-slate-500 dark:text-slate-400",
      };
  }
}

export function getScoreBarColor(score, maxScore = 100) {
  const pct = (score / maxScore) * 100;
  if (pct >= 90) return "bg-gradient-to-r from-emerald-400 to-emerald-500";
  if (pct >= 80) return "bg-gradient-to-r from-emerald-400 to-emerald-400";
  if (pct >= 70) return "bg-gradient-to-r from-sky-400 to-sky-500";
  if (pct >= 60) return "bg-gradient-to-r from-amber-400 to-amber-500";
  return "bg-gradient-to-r from-red-400 to-red-500";
}

export function getGreeting(name) {
  const hour = new Date().getHours();
  if (hour < 12) return `Good morning, ${name} ☀️`;
  if (hour < 17) return `Good afternoon, ${name} 👋`;
  return `Good evening, ${name} 🌙`;
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function getAvatarColor(initials) {
  const colors = [
    "bg-indigo-600",
    "bg-violet-600",
    "bg-purple-600",
    "bg-pink-600",
    "bg-rose-600",
    "bg-orange-600",
    "bg-amber-600",
    "bg-emerald-600",
    "bg-cyan-600",
    "bg-blue-600",
  ];
  const hash = initials.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return colors[hash % colors.length];
}
