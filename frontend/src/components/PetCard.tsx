import type { Pet } from "@/lib/types";
import { ProgressBar } from "./ProgressBar";

interface PetCardProps {
  pet: Pet;
  streakDays: number;
}

export function PetCard({ pet, streakDays }: PetCardProps) {
  return (
    <div className="bg-white rounded-3xl p-5 card-shadow border-4 border-lavender/50">
      <div className="flex items-center gap-4">
        <div className="relative">
          <div className="text-7xl animate-bounce-gentle">{pet.emoji}</div>
          <span className="absolute -top-1 -right-1 bg-sun text-xs font-bold px-2 py-0.5 rounded-full border-2 border-white">
            Lv.{pet.level}
          </span>
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-bold text-foreground mb-1">我的小伙伴</h3>
          <ProgressBar percent={pet.expPercent} color="#A78BFA" height="sm" label="成长值" />
          <div className="flex items-center gap-2 mt-3">
            <span className="text-xl">🔥</span>
            <span className="font-bold text-coral">连续学习 {streakDays} 天</span>
          </div>
        </div>
      </div>
    </div>
  );
}
