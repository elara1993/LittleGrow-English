import { ProgressBar } from "./ProgressBar";

interface LearningProgressCardProps {
  vocabularyLearned: number;
  vocabularyTotal: number;
  percent: number;
  readingLevel: string;
  speakingLevel: string;
}

const speakingLabels: Record<string, string> = {
  beginner: "启蒙级",
  elementary: "基础级",
  intermediate: "进阶级",
};

export function LearningProgressCard({
  vocabularyLearned,
  vocabularyTotal,
  percent,
  readingLevel,
  speakingLevel,
}: LearningProgressCardProps) {
  return (
    <div className="bg-gradient-to-br from-mint/30 to-sky/30 rounded-3xl p-5 card-shadow border-4 border-mint/50">
      <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
        <span className="text-2xl">📈</span>
        学习进度
      </h2>
      <ProgressBar percent={percent} color="#4ECDC4" height="lg" label={`已学 ${vocabularyLearned}/${vocabularyTotal} 个单词`} />
      <div className="grid grid-cols-2 gap-3 mt-4">
        <div className="bg-white/80 rounded-2xl p-3 text-center">
          <p className="text-2xl mb-1">🎤</p>
          <p className="text-xs text-foreground/60">口语等级</p>
          <p className="font-bold text-sm">{speakingLabels[speakingLevel] ?? speakingLevel}</p>
        </div>
        <div className="bg-white/80 rounded-2xl p-3 text-center">
          <p className="text-2xl mb-1">📖</p>
          <p className="text-xs text-foreground/60">阅读等级</p>
          <p className="font-bold text-sm">Level {readingLevel}</p>
        </div>
      </div>
    </div>
  );
}
