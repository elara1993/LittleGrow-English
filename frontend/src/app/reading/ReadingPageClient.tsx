"use client";

import { useState } from "react";
import Link from "next/link";
import type { ReadingBook } from "@/lib/types";

const LEVELS = ["A", "B", "C", "D"] as const;

interface ReadingPageClientProps {
  books: ReadingBook[];
}

export function ReadingPageClient({ books }: ReadingPageClientProps) {
  const [activeLevel, setActiveLevel] = useState<string>("A");

  const filtered = books.filter((b) => b.level === activeLevel);

  return (
    <main className="max-w-lg mx-auto px-4 py-6 space-y-5">
      <header className="text-center">
        <h1 className="text-2xl font-bold flex items-center justify-center gap-2">
          <span className="text-3xl">📖</span> 分级阅读
        </h1>
        <p className="text-foreground/60 text-sm mt-1">选择适合的水平开始阅读</p>
      </header>

      {/* Level tabs */}
      <div className="flex gap-2 justify-center">
        {LEVELS.map((level) => (
          <button
            key={level}
            type="button"
            onClick={() => setActiveLevel(level)}
            className={`min-w-[56px] min-h-[56px] rounded-2xl font-bold text-lg transition-all btn-press border-b-4 ${
              activeLevel === level
                ? "bg-sky text-white border-[#5BAFD4] scale-105"
                : "bg-white text-foreground/60 border-foreground/10"
            }`}
          >
            {level}
          </button>
        ))}
      </div>

      {/* Book cards */}
      <div className="space-y-4">
        {filtered.map((book) => (
          <div
            key={book.id}
            className="bg-white rounded-3xl p-4 card-shadow border-4 border-peach/40 flex gap-4"
          >
            <div className="w-20 h-24 rounded-2xl bg-gradient-to-br from-peach/40 to-sun/40 flex items-center justify-center text-4xl shrink-0 border-2 border-white">
              📕
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-bold text-lg truncate">{book.title}</p>
                  {book.titleZh && (
                    <p className="text-sm text-foreground/50">{book.titleZh}</p>
                  )}
                </div>
                <span className="bg-sky/20 text-sky text-xs font-bold px-2 py-1 rounded-full shrink-0">
                  Lv.{book.level}
                </span>
              </div>
              {book.description && (
                <p className="text-xs text-foreground/50 mt-1 line-clamp-1">{book.description}</p>
              )}
              <div className="flex items-center gap-2 mt-2">
                <div className="flex-1 h-2 bg-foreground/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-peach rounded-full"
                    style={{ width: `${book.progressPercent ?? 0}%` }}
                  />
                </div>
                <span className="text-xs font-semibold text-peach">
                  {book.completed ? "已完成 ✅" : `${book.progressPercent ?? 0}%`}
                </span>
              </div>
              <p className="text-[10px] text-foreground/40 mt-1">
                {book.pageCount} 页 · {book.wordCount} 词
              </p>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <p className="text-center text-foreground/50 py-12">该级别暂无绘本</p>
        )}
      </div>

      <Link href="/" className="block text-center py-4 font-bold text-sky min-h-[48px]">
        ← 返回首页
      </Link>
    </main>
  );
}
