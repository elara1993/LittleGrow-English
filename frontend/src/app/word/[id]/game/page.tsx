import Link from "next/link";

export default function WordGamePage() {
  return (
    <main className="max-w-lg mx-auto px-4 py-6 text-center space-y-6">
      <span className="text-6xl">🎮</span>
      <h1 className="text-2xl font-bold">小游戏即将上线</h1>
      <p className="text-foreground/60">敬请期待更多趣味互动！</p>
      <Link href="/" className="inline-block font-bold text-sky min-h-[48px] leading-[48px]">
        ← 返回首页
      </Link>
    </main>
  );
}
