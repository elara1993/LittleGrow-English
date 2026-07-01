import Link from "next/link";

const NAV_ITEMS = [
  { href: "/", label: "首页", emoji: "🏠" },
  { href: "/learn/animals", label: "学习", emoji: "📚" },
  { href: "/reading", label: "阅读", emoji: "📖" },
  { href: "/parent", label: "家长", emoji: "👪" },
];

export function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-t-4 border-sun card-shadow">
      <div className="max-w-lg mx-auto flex justify-around items-center py-2 px-4">
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex flex-col items-center gap-1 min-w-[72px] min-h-[56px] justify-center rounded-2xl hover:bg-sky/20 active:scale-95 transition-transform"
          >
            <span className="text-2xl">{item.emoji}</span>
            <span className="text-xs font-semibold text-foreground/80">{item.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
