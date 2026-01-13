import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import SudokuPage from "./games/sudoku/SudokuPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/games/sudoku" element={<SudokuPage />} />
      {/* 将来: ここにゲームを増やすだけ */}
      {/* <Route path="/games/hit-and-blow" element={<HitAndBlowPage />} /> */}
    </Routes>
  );
}
