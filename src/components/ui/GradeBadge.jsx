import { getGradeColor } from "../../utils/helpers";

export default function GradeBadge({ grade, size = "sm" }) {
  const sizeClasses = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-3 py-1 text-sm",
    lg: "px-4 py-1.5 text-base",
  };
  const { bg, text } = getGradeColor(grade);

  return (
    <span
      className={`inline-flex items-center ${sizeClasses[size]} rounded-lg font-bold ${bg} ${text}`}
    >
      {grade || "N/A"}
    </span>
  );
}
