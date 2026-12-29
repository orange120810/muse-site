# める — パーソナルエージェント紹介サイト

AIパーソナルエージェント「める」自身を紹介する、1ページのWebサイトです。
Next.js（App Router）+ React + TypeScript + Tailwind CSS で作られており、
GitHub Pages に無料で公開できるよう静的エクスポートに対応しています。

## 技術スタック

- Next.js 16（App Router、静的エクスポート `output: "export"`）
- React 19 / TypeScript
- Tailwind CSS v4
- Motion（スクロールアニメーション）
- GitHub Actions + GitHub Pages（デプロイ）

## ローカル開発

```bash
npm install
npm run dev
```

ブラウザで http://localhost:3000 を開いてください。

型チェック:

```bash
npm run typecheck
```

本番ビルド（`out/` に静的ファイルが生成されます）:

```bash
npm run build
```

## デプロイ（GitHub Pages・無料）

1. このプロジェクトを GitHub リポジトリに push します（ブランチは `main`）。
2. リポジトリの **Settings → Pages** で、Source を **GitHub Actions** に設定します。
3. `main` への push で `.github/workflows/deploy.yml` が自動実行され、
   ビルドとデプロイが行われます。
4. 公開URLは `https://<ユーザー名>.github.io/<リポジトリ名>/` です。

GitHub Pages のサブパス配信に対応するため、ワークフロー内で
`NEXT_PUBLIC_BASE_PATH=/<リポジトリ名>` を設定し、`next.config.ts` の
`basePath` に反映しています。ローカル開発時は未設定（空）で問題ありません。

カスタムドメインを使う場合は、Pages の設定でドメインを指定し、
ワークフローの `NEXT_PUBLIC_BASE_PATH` を空にしてください。

## 構成

```
src/
  app/
    layout.tsx    # メタデータと土台
    page.tsx      # 1ページ全体（ヒーロー〜FAQ〜フッター）
    globals.css   # Tailwind とアニメーション定義
    icon.svg      # ファビコン
  components/
    Reveal.tsx    # スクロールでふわっと現れるラッパー
    MouseGlow.tsx # マウスに追従する光
    Counter.tsx   # 数字カウントアップ
.github/workflows/deploy.yml  # GitHub Pages デプロイ
```

アニメーションは `prefers-reduced-motion` 設定に配慮し、
動きを減らす設定の環境では無効化されます。
