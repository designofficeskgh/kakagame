/**
 * ゲーム台帳（メニュー表示用マスタ）
 * Home.jsx がそのまま使えるキー（path/title/desc/tag）で揃えています。
 */

export const games = [
  {
    id: "sudoku",
    path: "/games/sudoku",
    title: "数独",
    desc: "待ち時間に気楽にチャレンジ",
    tag: "1人用 / ロジック",
  },
  {
    id: "letterring",
    path: "/games/letterring",
    title: "Letter Ring",
    desc: "Spelling Bee風：7文字で英単語を作る",
    tag: "1人用 / ワード",
  },
];

// 便利関数（不要なら消してOK）
export const getGameById = (id) => games.find((g) => g.id === id);

export default games;
