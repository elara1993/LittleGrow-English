import Link from "next/link";
import { getParentStats } from "@/lib/api";
import { ProgressBar } from "@/components/ProgressBar";

const CHILD_ID = parseInt(process.env.NEXT_PUBLIC_DEFAULT_CHILD_ID || "1", 10);

const ACTIVITY_LABELS: Record<string, string> = {
  word_learn: "学习单词",
  word_repeat: "跟读练习",
  game: "趣味游戏",
  reading: "阅读绘本",
  daily_task: "每日任务",
};

export default async function ParentPage() {
  const stats = await getParentStats(CHILD_ID);
  const maxWeeklyMinutes = Math.max(...stats.weeklyActivity.map((d) => d.minutes), 1);

  return (
    <main className="max-w-lg mx-auto px-4 py-6 space-y-5">
      <header className="text-center pb-2">
        <div className="inline-flex items-center gap-2 bg-white/80 rounded-full px-5 py-2 card-shadow mb-3">
          <span className="text-2xl">👪</span>
          <span className="font-bold text-lg">家长中心</span>
        </div>
        <h1 className="text-2xl font-bold">{stats.child.name} 的学习报告</h1>
        <p className="text-foreground/60 text-sm mt-1">{stats.child.age} 岁 · 学习概览</p>
      </header>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-3">
        <StatCard
          emoji="📚"
          label="词汇量"
          value={`${stats.vocabularyCount}`}
          unit="个单词"
          color="#FF6B6B"
        />
        <StatCard
          emoji="⏱️"
          label="累计学习"
          value={`${stats.totalMinutes}`}
          unit="分钟"
          color="#4ECDC4"
        />
        <StatCard
          emoji="🔥"
          label="连续学习"
          value={`${stats.streakDays}`}
          unit="天"
          color="#FFB347"
        />
        <StatCard
          emoji="📅"
          label="本周学习"
          value={`${stats.weeklyMinutes}`}
          unit="分钟"
          color="#A78BFA"
        />
      </div>

      {/* Speaking level */}
      <div className="bg-white rounded-3xl p-5 card-shadow border-4 border-coral/40">
        <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
          <span>🎤</span> 口语等级
        </h2>
        <div className="flex items-center gap-4">
          <div className="flex gap-1">
            {Array.from({ length: 3 }).map((_, i) => (
              <span key={i} className="text-2xl">
                {i < stats.speakingLevel.stars ? "⭐" : "☆"}
              </span>
            ))}
          </div>
          <div>
            <p className="font-bold text-lg">{stats.speakingLevel.label}</p>
            <p className="text-sm text-foreground/60">{stats.speakingLevel.description}</p>
          </div>
        </div>
      </div>

      {/* Reading level */}
      <div className="bg-white rounded-3xl p-5 card-shadow border-4 border-sky/40">
        <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
          <span>📖</span> 阅读等级
        </h2>
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-sky/30 flex items-center justify-center text-3xl font-bold text-sky border-4 border-sky/50">
            {stats.readingLevel.level}
          </div>
          <div>
            <p className="font-bold text-lg">{stats.readingLevel.label}</p>
            <p className="text-sm text-foreground/60">{stats.readingLevel.description}</p>
          </div>
        </div>
        <div className="mt-4">
          <ProgressBar
            percent={
              stats.readingLevel.level === "A" ? 25
              : stats.readingLevel.level === "B" ? 50
              : stats.readingLevel.level === "C" ? 75
              : 100
            }
            color="#87CEEB"
            label="阅读进阶"
          />
        </div>
      </div>

      {/* Weekly chart */}
      <div className="bg-white rounded-3xl p-5 card-shadow border-4 border-grass/40">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
          <span>📊</span> 本周学习时长
        </h2>
        <div className="flex items-end justify-between gap-2 h-32">
          {stats.weeklyActivity.map((day) => (
            <div key={day.index} className="flex-1 flex flex-col items-center gap-1">
              <div className="w-full flex items-end justify-center h-24">
                <div
                  className="w-full max-w-[36px] rounded-t-xl bg-gradient-to-t from-grass to-mint transition-all"
                  style={{
                    height: `${Math.max(8, (day.minutes / maxWeeklyMinutes) * 100)}%`,
                    minHeight: day.minutes > 0 ? "12px" : "4px",
                    opacity: day.minutes > 0 ? 1 : 0.3,
                  }}
                />
              </div>
              <span className="text-xs font-semibold text-foreground/60">{day.day}</span>
              {day.minutes > 0 && (
                <span className="text-[10px] text-grass font-bold">{day.minutes}m</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Recent activity */}
      <div className="bg-white rounded-3xl p-5 card-shadow border-4 border-lavender/40">
        <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
          <span>🕐</span> 最近学习
        </h2>
        <div className="space-y-2">
          {stats.recentActivity.length === 0 ? (
            <p className="text-foreground/50 text-center py-4">暂无学习记录</p>
          ) : (
            stats.recentActivity.map((activity) => (
              <div
                key={activity.id}
                className="flex items-center gap-3 p-3 bg-foreground/5 rounded-2xl"
              >
                <span className="text-xl">
                  {activity.type === "word_learn" ? "📚"
                    : activity.type === "word_repeat" ? "🎤"
                    : activity.type === "reading" ? "📖"
                    : "⭐"}
                </span>
                <div className="flex-1">
                  <p className="font-semibold text-sm">
                    {ACTIVITY_LABELS[activity.type] ?? activity.type}
                    {activity.word && ` · ${activity.word}`}
                  </p>
                  <p className="text-xs text-foreground/50">
                    {Math.round(activity.durationSec / 60)} 分钟
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <Link
        href="/"
        className="block text-center py-4 font-bold text-sky min-h-[48px]"
      >
        ← 返回首页
      </Link>
    </main>
  );
}

function StatCard({
  emoji,
  label,
  value,
  unit,
  color,
}: {
  emoji: string;
  label: string;
  value: string;
  unit: string;
  color: string;
}) {
  return (
    <div
      className="bg-white rounded-3xl p-4 card-shadow border-4 text-center"
      style={{ borderColor: `${color}66` }}
    >
      <span className="text-3xl">{emoji}</span>
      <p className="text-xs text-foreground/60 mt-1">{label}</p>
      <p className="text-2xl font-bold mt-0.5" style={{ color }}>{value}</p>
      <p className="text-xs text-foreground/50">{unit}</p>
    </div>
  );
}
