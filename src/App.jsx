import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import SudokuPage from "./games/sudoku/SudokuPage.jsx";
import LetterRing from "./games/letterring/index.jsx"; // ← 追加

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/games/sudoku" element={<SudokuPage />} />
      <Route path="/games/letterring" element={<LetterRing />} /> {/* ← 修正 */}
      {/* 将来: ここにゲームを増やすだけ */}
    </Routes>
  );
}
