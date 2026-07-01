import { ReactNode } from "react";

interface BigButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  color?: "coral" | "grass" | "sky" | "sun" | "lavender" | "mint";
  size?: "md" | "lg" | "xl";
  className?: string;
  disabled?: boolean;
}

const colorMap = {
  coral: "bg-coral hover:bg-coral/90 border-[#E55555]",
  grass: "bg-grass hover:bg-grass/90 border-[#5FA838]",
  sky: "bg-sky hover:bg-sky/90 border-[#5BAFD4]",
  sun: "bg-sun hover:bg-sun/90 border-[#E5C235]",
  lavender: "bg-lavender hover:bg-lavender/90 border-[#9B87F5]",
  mint: "bg-mint hover:bg-mint/90 border-[#3DBDB5]",
};

const sizeMap = {
  md: "px-6 py-3 text-lg min-h-[52px]",
  lg: "px-8 py-4 text-xl min-h-[64px]",
  xl: "px-10 py-5 text-2xl min-h-[76px]",
};

export function BigButton({
  children,
  onClick,
  color = "coral",
  size = "lg",
  className = "",
  disabled = false,
}: BigButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`
        ${colorMap[color]} ${sizeMap[size]}
        w-full rounded-3xl font-bold text-white
        border-b-[6px] btn-press transition-all
        disabled:opacity-50 disabled:cursor-not-allowed
        flex items-center justify-center gap-3
        ${className}
      `}
    >
      {children}
    </button>
  );
}
