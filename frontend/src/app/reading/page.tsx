import { getReadingBooks } from "@/lib/api";
import { ReadingPageClient } from "./ReadingPageClient";

export default async function ReadingPage() {
  const books = await getReadingBooks();
  return <ReadingPageClient books={books} />;
}
