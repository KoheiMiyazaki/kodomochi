# こどもっち｜0〜1歳向け知育ミニゲーム集 PWA

0〜1歳の赤ちゃんが直感的にタッチ・スワイプして遊べる9つの知育ミニゲーム集PWAです。  
GitHubリポジトリのルート直下にそのまま配置して、GitHub Pages で公開できます。

## ファイル構成

```text
.
├── index.html                  # アプリ本体HTML
├── style.css                   # スタイルシート（リセットCSS・モバイル最適化）
├── app.js                      # 可変データ定義（GAME_CONFIG）とゲームロジック
├── manifest.json               # PWAマニフェスト
├── sw.js                       # Service Worker（オフライン対応・自動クリーン更新）
├── icon.svg                    # アプリアイコン
├── icon-maskable.svg           # マスカブルアイコン
├── audio/                      # 音声ファイル（軽量MP3 × 17本）
├── .github/workflows/deploy.yml # GitHub Pages 自動デプロイ設定
└── .gitignore                  # Git除外設定（node_modules, dist, .aistudio 等）
```

> **開発・プレビュー用ファイルについて**  
> `package.json`, `vite.config.ts`, `tsconfig.json`, `metadata.json`, `.env.example` はビルド確認および開発プレビュー環境用の構成ファイルです。静的ファイル一式（`index.html`, `style.css`, `app.js`, `manifest.json`, `sw.js`, `icon*.svg`, `audio/`）はビルド不要でそのまま動作します。

## GitHub Pages へのデプロイ手順

1. リポジトリの `main`（または `master`）ブランチへプッシュします。
2. `.github/workflows/deploy.yml` が自動実行され、GitHub Pages へデプロイされます。
   - 初回のみ、GitHubリポジトリの **Settings → Pages → Build and deployment → Source** が **GitHub Actions** になっているか確認してください（ワークフロー内の `enablement: true` により自動有効化も試みます）。

## カスタマイズ方法

`app.js` 先頭の `AGE_GROUPS` / `GAME_CONFIG` / `MINI_GAMES_DATA` 内の `/* TODO: 画像・音声差し替え用パス */` 箇所を書き換えることで、イラスト（SVG/画像）や音声ファイルを簡単に差し替えられます。
