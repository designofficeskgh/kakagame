import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home.jsx";
import SudokuPage from "./games/sudoku/SudokuPage.jsx";
import LetterRingPage from "./games/letterring/LetterRingPage.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/games/sudoku" element={<SudokuPage />} />
      <Route path="/games/letterring" element={<LetterRingPage />} />
    </Routes>
  );
}
