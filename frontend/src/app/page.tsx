import { getDashboard } from "@/lib/api";
import { PetCard } from "@/components/PetCard";
import { DailyTasks } from "@/components/DailyTasks";
import { ThemeMap } from "@/components/ThemeMap";
import { LearningProgressCard } from "@/components/LearningProgressCard";

const CHILD_ID = parseInt(process.env.NEXT_PUBLIC_DEFAULT_CHILD_ID || "1", 10);

export default async function HomePage() {
  const dashboard = await getDashboard(CHILD_ID);
  const { child, pet, streakDays, dailyTasks, learningProgress, mapThemes } = dashboard;

  return (
    <main className="max-w-lg mx-auto px-4 py-6 space-y-5">
      {/* Header */}
      <header className="text-center pt-2 pb-4">
        <div className="inline-flex items-center gap-2 bg-white/80 rounded-full px-5 py-2 card-shadow mb-3">
          <span className="text-2xl">🌱</span>
          <span className="font-bold text-lg bg-gradient-to-r from-grass to-mint bg-clip-text text-transparent">
            LittleGrow English
          </span>
        </div>
        <h1 className="text-3xl font-bold text-foreground">
          你好，{child.name}! 👋
        </h1>
        <p className="text-foreground/60 mt-1">今天也要开心学英语哦~</p>
      </header>

      {/* Pet */}
      <PetCard pet={pet} streakDays={streakDays} />

      {/* Learning Progress */}
      <LearningProgressCard {...learningProgress} />

      {/* Daily Tasks */}
      <DailyTasks tasks={dailyTasks} />

      {/* Theme Map */}
      <ThemeMap themes={mapThemes} />

      {/* Quick actions */}
      <div className="grid grid-cols-2 gap-3 pb-4">
        <a
          href="/reading"
          className="bg-white rounded-3xl p-4 card-shadow border-4 border-peach/50 text-center active:scale-95 transition-transform min-h-[88px] flex flex-col items-center justify-center"
        >
          <span className="text-3xl">📖</span>
          <span className="font-bold mt-1">分级阅读</span>
        </a>
        <a
          href="/word/1"
          className="bg-white rounded-3xl p-4 card-shadow border-4 border-coral/50 text-center active:scale-95 transition-transform min-h-[88px] flex flex-col items-center justify-center"
        >
          <span className="text-3xl">🎯</span>
          <span className="font-bold mt-1">继续学习</span>
        </a>
      </div>
    </main>
  );
}
