import Link from "next/link";
import type { MapTheme } from "@/lib/types";

interface ThemeMapProps {
  themes: MapTheme[];
}

export function ThemeMap({ themes }: ThemeMapProps) {
  return (
    <div className="bg-white rounded-3xl p-5 card-shadow border-4 border-sky/50">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <span className="text-2xl">🗺️</span>
        英语冒险地图
      </h2>
      <div className="relative">
        {/* Decorative path */}
        <div className="absolute left-1/2 top-8 bottom-8 w-1 -translate-x-1/2 bg-gradient-to-b from-sky via-grass to-lavender rounded-full opacity-30" />

        <div className="space-y-4 relative z-10">
          {themes.map((theme, index) => (
            <ThemeMapNode key={theme.id} theme={theme} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ThemeMapNode({ theme, index }: { theme: MapTheme; index: number }) {
  const align = index % 2 === 0 ? "ml-0 mr-12" : "ml-12 mr-0";

  if (!theme.unlocked) {
    return (
      <div className={`${align} flex items-center gap-3 opacity-50`}>
        <div className="w-16 h-16 rounded-full bg-foreground/10 flex items-center justify-center text-3xl border-4 border-foreground/20">
          🔒
        </div>
        <div className="flex-1 bg-foreground/5 rounded-2xl p-3">
          <p className="font-bold text-foreground/50">{theme.name}</p>
          <p className="text-xs text-foreground/40">继续学习解锁</p>
        </div>
      </div>
    );
  }

  return (
    <Link href={`/learn/${theme.id}`} className={`${align} block group`}>
      <div className="flex items-center gap-3">
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center text-3xl border-4 border-white card-shadow group-active:scale-95 transition-transform animate-wiggle"
          style={{ backgroundColor: theme.color }}
        >
          {theme.emoji}
        </div>
        <div className="flex-1 bg-white rounded-2xl p-3 border-2 border-foreground/10 group-hover:border-foreground/20 transition-colors">
          <div className="flex justify-between items-center">
            <p className="font-bold">{theme.name}</p>
            <span className="text-sm font-semibold" style={{ color: theme.color }}>
              {theme.progress}%
            </span>
          </div>
          <div className="mt-2 h-2 bg-foreground/10 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all"
              style={{ width: `${theme.progress}%`, backgroundColor: theme.color }}
            />
          </div>
        </div>
      </div>
    </Link>
  );
}
