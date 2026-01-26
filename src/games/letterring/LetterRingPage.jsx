import { Link } from "react-router-dom";
import LetterRingGame from "./LetterRingGame.jsx";

export default function LetterRingPage() {
  return (
    <div className="min-h-screen bg-slate-50 p-4">
      <div className="mx-auto max-w-3xl">
        <header className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Letter Ring</h1>
            <p className="mt-1 text-sm text-slate-600">Spelling Bee風：7文字で英単語を作る</p>
          </div>
          <Link
            to="/"
            className="rounded-xl bg-white px-3 py-2 text-sm ring-1 ring-slate-200 hover:bg-slate-100"
          >
            ← メニューへ
          </Link>
        </header>

        <LetterRingGame />
      </div>
    </div>
  );
}
