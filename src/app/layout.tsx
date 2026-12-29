import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "める — あなたのパーソナルエージェント",
  description:
    "めるは、ただ話すだけじゃないAIパーソナルエージェント。調べて、作って、届ける。お金の見える化、学習サポート、定期レポート、開発のお手伝いまで、あなたの毎日をそっと軽くします。",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
