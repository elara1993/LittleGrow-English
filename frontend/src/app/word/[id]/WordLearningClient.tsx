"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { BigButton } from "@/components/BigButton";
import { WORD_EMOJIS, THEME_INFO, type Vocabulary } from "@/lib/types";
import { recordLearningClient } from "@/lib/api-client";

interface WordLearningClientProps {
  word: Vocabulary;
  childId: number;
}

export function WordLearningClient({ word, childId }: WordLearningClientProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordScore, setRecordScore] = useState<number | null>(null);

  const emoji = WORD_EMOJIS[word.word] ?? "📚";
  const themeInfo = THEME_INFO[word.theme];

  const playPronunciation = useCallback(() => {
    setIsPlaying(true);
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(word.word);
      utterance.lang = "en-US";
      utterance.rate = 0.8;
      utterance.onend = () => setIsPlaying(false);
      window.speechSynthesis.speak(utterance);
    } else {
      setTimeout(() => setIsPlaying(false), 1000);
    }
  }, [word.word]);

  const startRepeat = useCallback(async () => {
    setIsRecording(true);
    setRecordScore(null);

    // Simulate recording & scoring (Web Speech API recognition can be added later)
    setTimeout(async () => {
      const score = Math.floor(Math.random() * 20) + 80;
      setRecordScore(score);
      setIsRecording(false);
      await recordLearningClient({
        childId,
        vocabularyId: word.id,
        activityType: "word_repeat",
        durationSec: 30,
        score,
      });
    }, 2000);
  }, [childId, word.id]);

  const markLearned = useCallback(async () => {
    await recordLearningClient({
      childId,
      vocabularyId: word.id,
      activityType: "word_learn",
      durationSec: 60,
    });
  }, [childId, word.id]);

  return (
    <main className="max-w-lg mx-auto px-4 py-4 space-y-5">
      {/* Back nav */}
      <div className="flex items-center justify-between">
        <Link
          href={`/learn/${word.theme}`}
          className="flex items-center gap-2 bg-white rounded-full px-4 py-2 card-shadow font-semibold text-sm active:scale-95 transition-transform min-h-[44px]"
        >
          ← 返回
        </Link>
        <span
          className="text-sm font-bold px-3 py-1 rounded-full text-white"
          style={{ backgroundColor: themeInfo.color }}
        >
          {themeInfo.emoji} {themeInfo.name}
        </span>
      </div>

      {/* Word image */}
      <div className="bg-white rounded-[2rem] p-8 card-shadow border-4 border-sky/40 text-center">
        <div className="w-48 h-48 mx-auto rounded-3xl bg-gradient-to-br from-sky/30 to-mint/30 flex items-center justify-center mb-4 border-4 border-white card-shadow">
          <span className="text-[7rem] leading-none select-none">{emoji}</span>
        </div>

        <h1 className="text-5xl font-bold text-foreground tracking-wide mb-1">
          {word.word}
        </h1>
        {word.phonetic && (
          <p className="text-lg text-foreground/50 font-medium mb-1">{word.phonetic}</p>
        )}
        <p className="text-2xl font-semibold text-coral">{word.translation}</p>
      </div>

      {/* Audio buttons */}
      <div className="grid grid-cols-2 gap-4">
        <BigButton
          color="sky"
          onClick={playPronunciation}
          disabled={isPlaying}
          className="!w-auto"
        >
          <span className="text-2xl">{isPlaying ? "🔊" : "🔈"}</span>
          {isPlaying ? "播放中..." : "听发音"}
        </BigButton>
        <BigButton
          color="grass"
          onClick={startRepeat}
          disabled={isRecording}
          className="!w-auto"
        >
          <span className="text-2xl">{isRecording ? "🎙️" : "🎤"}</span>
          {isRecording ? "录音中..." : "跟读"}
        </BigButton>
      </div>

      {/* Repeat score */}
      {recordScore !== null && (
        <div className="bg-grass/20 rounded-3xl p-4 text-center border-2 border-grass/40 animate-bounce-gentle">
          <p className="text-lg font-bold text-grass">
            🌟 太棒了！得分 {recordScore} 分
          </p>
        </div>
      )}

      {/* Example sentence */}
      {(word.exampleEn || word.exampleZh) && (
        <div className="bg-white rounded-3xl p-5 card-shadow border-4 border-lavender/40">
          <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
            <span>💬</span> 例句
          </h2>
          {word.exampleEn && (
            <p className="text-xl font-semibold text-foreground mb-2">{word.exampleEn}</p>
          )}
          {word.exampleZh && (
            <p className="text-base text-foreground/60">{word.exampleZh}</p>
          )}
          <button
            type="button"
            onClick={() => {
              if (typeof window !== "undefined" && word.exampleEn) {
                const u = new SpeechSynthesisUtterance(word.exampleEn);
                u.lang = "en-US";
                u.rate = 0.75;
                window.speechSynthesis.speak(u);
              }
            }}
            className="mt-3 text-sm font-semibold text-sky flex items-center gap-1 min-h-[44px]"
          >
            🔈 播放例句
          </button>
        </div>
      )}

      {/* Game entry */}
      <Link href={`/word/${word.id}/game`} className="block">
        <div className="bg-gradient-to-r from-sun to-peach rounded-3xl p-5 card-shadow border-4 border-sun/60 active:scale-[0.98] transition-transform">
          <div className="flex items-center gap-4">
            <span className="text-5xl">🎮</span>
            <div>
              <p className="text-xl font-bold text-white drop-shadow">趣味小游戏</p>
              <p className="text-white/80 text-sm">边玩边记，快乐学习！</p>
            </div>
            <span className="ml-auto text-3xl text-white">→</span>
          </div>
        </div>
      </Link>

      {/* Complete button */}
      <BigButton color="lavender" size="xl" onClick={markLearned}>
        ✨ 我学会啦！
      </BigButton>
    </main>
  );
}
