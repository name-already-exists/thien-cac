"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import type { Story } from "@/lib/data";
import { fetchAllStories } from "@/lib/db";
import { getReadingHistory, removeReadingEntry, type ReadingEntry } from "@/lib/reading-history";
import { getBookmarks, removeBookmark } from "@/lib/bookmarks";
import { StoryCover } from "./story-cover";
import { StoryProgressRow } from "./story-progress-row";
import { Icon } from "./icons";

type Props = {
  onPick: (s: Story) => void;
  onRead: (s: Story, chapterNumber?: number) => void;
};

type Tab = "reading" | "saved" | "history" | "finished";

function EmptyState({ message }: { message: string }) {
  return (
    <div style={{ background: "var(--bg-card)", borderRadius: 12, padding: "64px 32px", textAlign: "center", boxShadow: "var(--shadow-sm)" }}>
      <Image src="/seal.svg" alt="" width={64} height={64} style={{ opacity: 0.35, marginBottom: 16 }} />
      <div style={{ fontFamily: "var(--font-serif-vn)", fontSize: 18, fontWeight: 600, color: "var(--fg-2)", marginBottom: 6 }}>
        Mục này chưa có gì
      </div>
      <div style={{ fontSize: 13, color: "var(--fg-3)" }}>{message}</div>
    </div>
  );
}

export function Library({ onPick, onRead }: Props) {
  const [tab, setTab] = useState<Tab>("reading");
  const [stories, setStories] = useState<Story[]>([]);
  const [history, setHistory] = useState<ReadingEntry[]>([]);
  const [bookmarks, setBookmarks] = useState<string[]>([]);

  useEffect(() => {
    fetchAllStories().then(setStories);
    setHistory(getReadingHistory());
    setBookmarks(getBookmarks());
  }, []);

  const storyMap = new Map(stories.map((s) => [s.id, s]));
  const historyEntries = history
    .map((e) => ({ story: storyMap.get(e.id), chapter: e.chapter, readAt: e.readAt }))
    .filter((e): e is { story: Story; chapter: number; readAt: number } => e.story !== undefined);

  const readingEntries = historyEntries.filter(({ story, chapter }) => chapter < story.chapters);
  const finishedEntries = historyEntries.filter(({ story, chapter }) => chapter >= story.chapters);
  const savedStories = stories.filter((s) => bookmarks.includes(s.id));

  const handleRemoveHistory = (storyId: string) => {
    removeReadingEntry(storyId);
    setHistory(getReadingHistory());
  };

  const handleRemoveBookmark = (storyId: string) => {
    removeBookmark(storyId);
    setBookmarks(getBookmarks());
  };

  const tabs: { id: Tab; label: string }[] = [
    { id: "reading",  label: "Đang đọc"     },
    { id: "saved",    label: "Đã đánh dấu"  },
    { id: "history",  label: "Lịch sử"      },
    { id: "finished", label: "Đã hoàn thành" },
  ];

  return (
    <div className="tvc-container" style={{ paddingTop: 32, paddingBottom: 64 }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 18, marginBottom: 8 }}>
        <h1 style={{ fontFamily: "var(--font-serif-vn)", fontSize: 36, fontWeight: 700, margin: 0, color: "var(--fg-ink)" }}>
          Tàng Kinh Các
        </h1>
        <span style={{ fontFamily: "var(--font-serif-han)", fontSize: 16, color: "var(--fg-3)", letterSpacing: ".3em" }}>
          藏 經 閣
        </span>
      </div>
      <p style={{ color: "var(--fg-2)", fontSize: 14, margin: "0 0 28px" }}>
        Tủ truyện của đạo hữu — nơi cất giữ những quyển đáng đọc.
      </p>

      <div className="tvc-library-tabs">
        {tabs.map((t) => (
          <button key={t.id} className={tab === t.id ? "on" : ""} onClick={() => setTab(t.id)}>
            {t.label}
          </button>
        ))}
      </div>

      {tab === "reading" && (
        readingEntries.length > 0 ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {readingEntries.map(({ story: s, chapter }) => (
              <StoryProgressRow
                key={s.id}
                story={s}
                chapter={chapter}
                onPick={onPick}
                onRead={onRead}
                onRemove={handleRemoveHistory}
                removeTitle="Xóa khỏi danh sách đang đọc"
              />
            ))}
          </div>
        ) : (
          <EmptyState message="Đạo hữu chưa đọc dở quyển nào. Ghé Bảng Phong Vân để bắt đầu." />
        )
      )}

      {tab === "saved" && (
        savedStories.length > 0 ? (
          <div className="tvc-cover-grid">
            {savedStories.map((s) => (
              <div className="tvc-cover-card" key={s.id} style={{ position: "relative" }}>
                <button
                  className="tvc-btn tvc-btn-primary"
                  style={{ position: "absolute", top: 8, right: 8, zIndex: 1, padding: "6px 8px", lineHeight: 1 }}
                  onClick={(e) => { e.stopPropagation(); handleRemoveBookmark(s.id); }}
                  title="Bỏ đánh dấu"
                >
                  <Icon name="trash" size={16} />
                </button>
                <div onClick={() => onPick(s)}>
                  <StoryCover story={s} size="md" />
                  <div className="ti">{s.title}</div>
                  <div className="au">{s.author}</div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <EmptyState message={'Bấm "Thêm vào tủ" ở trang chi tiết truyện để lưu lại đây.'} />
        )
      )}

      {tab === "history" && (
        historyEntries.length > 0 ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {historyEntries.map(({ story: s, chapter, readAt }) => (
              <StoryProgressRow
                key={s.id}
                story={s}
                chapter={chapter}
                readAt={readAt}
                onPick={onPick}
                onRead={onRead}
                onRemove={handleRemoveHistory}
                removeTitle="Xóa khỏi lịch sử"
              />
            ))}
          </div>
        ) : (
          <EmptyState message="Lịch sử đọc của đạo hữu sẽ hiện ở đây." />
        )
      )}

      {tab === "finished" && (
        finishedEntries.length > 0 ? (
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            {finishedEntries.map(({ story: s, chapter }) => (
              <StoryProgressRow
                key={s.id}
                story={s}
                chapter={chapter}
                onPick={onPick}
                onRead={onRead}
                readChapter={1}
                readLabel="Đọc lại từ đầu"
                onRemove={handleRemoveHistory}
                removeTitle="Xóa khỏi lịch sử"
              />
            ))}
          </div>
        ) : (
          <EmptyState message="Tiếp tục khám phá Bảng Phong Vân để tìm quyển hợp ý đạo hữu." />
        )
      )}
    </div>
  );
}
