const KEY = "tvc_reading";
const MAX = 20;

export type ReadingEntry = { id: string; chapter: number; readAt: number };

export function getReadingHistory(): ReadingEntry[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]");
  } catch {
    return [];
  }
}

export function saveReadingProgress(storyId: string, chapterNum: number) {
  if (typeof window === "undefined") return;
  const list = getReadingHistory().filter((e) => e.id !== storyId);
  list.unshift({ id: storyId, chapter: chapterNum, readAt: Date.now() });
  localStorage.setItem(KEY, JSON.stringify(list.slice(0, MAX)));
}

export function removeReadingEntry(storyId: string) {
  if (typeof window === "undefined") return;
  const list = getReadingHistory().filter((e) => e.id !== storyId);
  localStorage.setItem(KEY, JSON.stringify(list));
}

export function formatReadAt(ms: number): string {
  const diff = Math.floor((Date.now() - ms) / 86_400_000);
  if (diff <= 0) return "Hôm nay";
  if (diff === 1) return "Hôm qua";
  if (diff < 30) return `${diff} ngày trước`;
  return new Date(ms).toLocaleDateString("vi-VN");
}
