const KEY = "tvc_bookmarks";

export function getBookmarks(): string[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]");
  } catch {
    return [];
  }
}

export function isBookmarked(storyId: string): boolean {
  return getBookmarks().includes(storyId);
}

export function addBookmark(storyId: string) {
  if (typeof window === "undefined") return;
  const list = getBookmarks();
  if (list.includes(storyId)) return;
  localStorage.setItem(KEY, JSON.stringify([storyId, ...list]));
}

export function removeBookmark(storyId: string) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(getBookmarks().filter((id) => id !== storyId)));
}

/** Bật/tắt đánh dấu, trả về trạng thái mới */
export function toggleBookmark(storyId: string): boolean {
  const bookmarked = isBookmarked(storyId);
  if (bookmarked) removeBookmark(storyId);
  else addBookmark(storyId);
  return !bookmarked;
}
