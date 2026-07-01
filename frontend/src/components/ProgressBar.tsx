interface ProgressBarProps {
  percent: number;
  color?: string;
  height?: "sm" | "md" | "lg";
  label?: string;
  showPercent?: boolean;
}

export function ProgressBar({
  percent,
  color = "#7BC74D",
  height = "md",
  label,
  showPercent = true,
}: ProgressBarProps) {
  const heightClass = { sm: "h-3", md: "h-5", lg: "h-7" }[height];
  const clamped = Math.min(100, Math.max(0, percent));

  return (
    <div className="w-full">
      {(label || showPercent) && (
        <div className="flex justify-between items-center mb-2">
          {label && <span className="text-sm font-semibold text-foreground/70">{label}</span>}
          {showPercent && <span className="text-sm font-bold" style={{ color }}>{clamped}%</span>}
        </div>
      )}
      <div className={`w-full ${heightClass} bg-white rounded-full border-2 border-foreground/10 overflow-hidden card-shadow`}>
        <div
          className={`${heightClass} rounded-full transition-all duration-700 ease-out`}
          style={{ width: `${clamped}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}
