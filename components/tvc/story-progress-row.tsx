"use client";

import React from "react";
import type { Story } from "@/lib/data";
import { StoryCover } from "./story-cover";
import { Icon } from "./icons";
import { formatReadAt } from "@/lib/reading-history";

type Props = {
  story: Story;
  /** Chương hiển thị trong badge tiến độ */
  chapter: number;
  onPick: (s: Story) => void;
  onRead: (s: Story, chapterNumber: number) => void;
  /** Chương thực sự mở khi bấm nút đọc — mặc định bằng `chapter` */
  readChapter?: number;
  readLabel?: string;
  onRemove?: (storyId: string) => void;
  removeTitle?: string;
  /** Nếu có, hiển thị mốc thời gian đọc gần nhất (epoch ms) — dùng cho tab Lịch sử */
  readAt?: number;
};

export function StoryProgressRow({
  story: s,
  chapter,
  onPick,
  onRead,
  readChapter,
  readLabel,
  onRemove,
  removeTitle,
  readAt,
}: Props) {
  const pct = s.chapters > 0 ? Math.round((chapter / s.chapters) * 100) : 0;
  const statusCls = s.status === "completed" ? "tvc-b-completed" : s.status === "paused" ? "tvc-b-paused" : "tvc-b-ongoing";
  const statusDot = s.status === "completed" ? "#4A6FA5" : s.status === "paused" ? "#C9842C" : "#4A7C59";
  const statusLabel = s.status === "completed" ? "Hoàn thành" : s.status === "paused" ? "Tạm ngưng" : "Đang ra";
  const target = readChapter ?? chapter;

  return (
    <div className="tvc-story-row" onClick={() => onPick(s)} style={{ position: "relative" }}>
      {onRemove && (
        <button
          className="tvc-btn tvc-btn-primary"
          style={{ position: "absolute", top: 6, right: 6, padding: "6px 8px", lineHeight: 1 }}
          onClick={(e) => { e.stopPropagation(); onRemove(s.id); }}
          title={removeTitle ?? "Xóa"}
        >
          <Icon name="trash" size={20} />
        </button>
      )}
      <StoryCover story={s} size="sm" />
      <div className="info">
        <div className="title">{s.title}</div>
        <div className="author">
          {s.author} · <span style={{ color: "var(--brand-primary)" }}>{s.genre}</span>
          {readAt !== undefined && (
            <span style={{ color: "var(--fg-4)" }}> · Đọc gần nhất {formatReadAt(readAt)}</span>
          )}
        </div>
        <div className="meta">
          <span className={`tvc-badge ${statusCls}`}>
            <span className="dot" style={{ background: statusDot }} />
            {statusLabel}
          </span>
          <span style={{ color: "var(--brand-primary)", fontWeight: 600 }}>
            Chương {chapter.toLocaleString("vi-VN")}
          </span>
          <span style={{ color: "var(--fg-4)" }}>/ {s.chapters.toLocaleString("vi-VN")}</span>
          <span>· {s.rating}★</span>
        </div>
        <div className="tvc-reading-bar">
          <div className="fill" style={{ width: `${pct}%` }} />
        </div>
        <div className="desc">{s.desc}</div>
        <button
          className="tvc-btn tvc-btn-primary tvc-btn-sm"
          style={{ marginTop: 10, alignSelf: "flex-start" }}
          onClick={(e) => { e.stopPropagation(); onRead(s, target); }}
        >
          <Icon name="bookOpen" size={13} /> {readLabel ?? `Đọc tiếp ch.${target}`}
        </button>
      </div>
    </div>
  );
}
