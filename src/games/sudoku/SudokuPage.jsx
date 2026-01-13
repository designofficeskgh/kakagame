import { Link } from "react-router-dom";
import SudokuGame from "./SudokuGame.jsx";

export default function SudokuPage() {
  return (
    <div className="min-h-screen bg-slate-50 p-4">
      <div className="mx-auto max-w-4xl">
        <div className="mb-4 flex items-center justify-between gap-3">
          <Link
            to="/"
            className="rounded-xl bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm ring-1 ring-slate-200 hover:bg-slate-50"
          >
            ← メニューに戻る
          </Link>
          <div className="text-sm text-slate-500">/games/sudoku</div>
        </div>

        <SudokuGame />
      </div>
    </div>
  );
}
