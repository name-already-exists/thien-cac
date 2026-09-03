"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { Story } from "@/lib/data";
import { Header } from "@/components/tvc/header";
import { Home } from "@/components/tvc/home";
import { Library } from "@/components/tvc/library";
import { Ranking } from "@/components/tvc/ranking";
import { Classify } from "@/components/tvc/classify";

type Screen = "home" | "library" | "ranking" | "classify";

function isScreen(s: string | null): s is Screen {
  return s === "home" || s === "library" || s === "ranking" || s === "classify";
}

// useSearchParams đòi hỏi Suspense boundary khi page có thể được prerender tĩnh
function ScreenFromQuery({ onResolve }: { onResolve: (s: Screen) => void }) {
  const searchParams = useSearchParams();
  useEffect(() => {
    const s = searchParams.get("screen");
    if (isScreen(s)) onResolve(s);
  }, [searchParams, onResolve]);
  return null;
}

export default function Page() {
  const router = useRouter();
  const [screen, setScreen] = useState<Screen>("home");
  const [query, setQuery] = useState("");

  const goDetail = (s: Story) => router.push(`/${s.id}`);
  const goRead = (s: Story, num = 1) => router.push(`/${s.id}/chuong-${num}`);

  return (
    <div className="tvc-app">
      <Suspense fallback={null}>
        <ScreenFromQuery onResolve={setScreen} />
      </Suspense>
      <Header
        screen={screen}
        onNav={(target) => {
          if (isScreen(target.screen)) setScreen(target.screen);
        }}
        query={query}
        setQuery={setQuery}
        onSearchPick={goDetail}
      />

      <main style={{ flex: 1 }}>
        {screen === "home"     && <Home onPick={goDetail} onRead={goRead} />}
        {screen === "library"  && <Library onPick={goDetail} onRead={goRead} />}
        {screen === "ranking"  && <Ranking onPick={goDetail} />}
        {screen === "classify" && <Classify onPick={goDetail} />}
      </main>

      <footer className="tvc-footer">
        <div className="tvc-divider-orn" style={{ margin: "0 auto 16px" }}>
          <div className="line" />
          <div className="dot" />
          <div className="diamond" />
          <div className="dot" />
          <div className="line" />
        </div>
        <div
          style={{
            fontFamily: "var(--font-serif-han)",
            letterSpacing: ".5em",
            color: "var(--fg-2)",
            marginBottom: 4,
          }}
        >
          天 閣
        </div>
        <div>Thiên Các · Nơi vạn quyển hội tụ</div>
        <div style={{ marginTop: 10, display: "flex", justifyContent: "center", gap: 16 }}>
          <a href="/dieu-khoan-su-dung" style={{ color: "var(--fg-3)" }}>Điều khoản sử dụng</a>
          <a href="/chinh-sach-bao-mat" style={{ color: "var(--fg-3)" }}>Chính sách bảo mật</a>
        </div>
      </footer>
    </div>
  );
}
