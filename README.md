# Kakagame (Vite + React)

このリポジトリは、もともと **1枚HTML（React CDN + Babel + Tailwind CDN）** で動いていた数独を、
**Vite + React（ビルドあり）** に移植したものです。

## 1) ローカル起動（開発）
```bash
npm install
npm run dev
```
表示されたURL（例: http://localhost:5173 ）を開きます。

## 2) 本番ビルド（Cloudflare Pages用）
```bash
npm run build
npm run preview
```
- ビルド成果物は `dist/` に出ます。

## 3) Cloudflare Pages 設定
- Build command: `npm run build`
- Build output directory: `dist`

## 4) ルーティング
- `/` : メニュー
- `/games/sudoku` : 数独

## 5) ゲームの追加（手順の型）
1. `src/games/<slug>/` を作り、`<Game>Page.jsx` を追加
2. `src/App.jsx` に Route を 1行追加
3. `src/pages/Home.jsx` の `games` 配列に 1行追加

## 移植メモ
- 元の数独ロジックは `src/games/sudoku/SudokuGame.jsx` に移植しています。
- 旧 `ReactDOM.render(...)` は Vite では `src/main.jsx` の `createRoot` に置き換えています。
