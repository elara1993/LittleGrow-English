import Link from "next/link";
import { notFound } from "next/navigation";
import { getVocabularyByTheme } from "@/lib/api";
import { THEME_INFO, WORD_EMOJIS, type VocabularyTheme } from "@/lib/types";

const VALID_THEMES: VocabularyTheme[] = ["animals", "fruits", "colors", "family", "numbers"];

interface PageProps {
  params: Promise<{ theme: string }>;
}

export default async function ThemeLearnPage({ params }: PageProps) {
  const { theme } = await params;

  if (!VALID_THEMES.includes(theme as VocabularyTheme)) {
    notFound();
  }

  const themeKey = theme as VocabularyTheme;
  const info = THEME_INFO[themeKey];
  const words = await getVocabularyByTheme(theme);

  return (
    <main className="max-w-lg mx-auto px-4 py-6 space-y-5">
      <header className="text-center">
        <Link href="/" className="inline-flex items-center gap-1 text-sm font-semibold text-foreground/60 mb-4 min-h-[44px]">
          ← 返回地图
        </Link>
        <div
          className="inline-flex items-center gap-3 rounded-3xl px-6 py-3 card-shadow border-4 border-white mb-3"
          style={{ backgroundColor: `${info.color}33` }}
        >
          <span className="text-4xl">{info.emoji}</span>
          <h1 className="text-2xl font-bold">{info.name}</h1>
        </div>
        <p className="text-foreground/60">点击单词开始学习</p>
      </header>

      <div className="grid grid-cols-2 gap-4">
        {words.map((word) => (
          <Link
            key={word.id}
            href={`/word/${word.id}`}
            className="bg-white rounded-3xl p-5 card-shadow border-4 border-white active:scale-95 transition-transform text-center min-h-[140px] flex flex-col items-center justify-center"
            style={{ borderColor: `${info.color}44` }}
          >
            <span className="text-5xl mb-2">{WORD_EMOJIS[word.word] ?? "📚"}</span>
            <p className="text-xl font-bold">{word.word}</p>
            <p className="text-sm text-foreground/50">{word.translation}</p>
          </Link>
        ))}
      </div>

      {words.length === 0 && (
        <p className="text-center text-foreground/50 py-12">该主题暂无词汇</p>
      )}
    </main>
  );
}
