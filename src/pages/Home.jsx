import { Link } from "react-router-dom";
import games from "../data/games";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 p-4">
      <div className="mx-auto max-w-3xl">
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-slate-900">カカゲーム（試作置き場）</h1>
          <p className="mt-1 text-slate-600">
            テストゲームを増殖させて遊ぶためのメニュー。真面目に不真面目。
          </p>
        </header>

        <div className="grid gap-3 sm:grid-cols-2">
          {games.map((g) => (
            <Link
              key={g.path}
              to={g.path}
              className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 transition hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-lg font-bold text-slate-900">{g.title}</div>
                  <div className="mt-1 text-sm text-slate-600">{g.desc}</div>
                </div>
                <span className="shrink-0 rounded-full bg-slate-100 px-2 py-1 text-xs text-slate-700">
                  {g.tag}
                </span>
              </div>
            </Link>
          ))}
        </div>

        <footer className="mt-8 text-xs text-slate-500">
          追加方法：
          <code className="rounded bg-slate-100 px-1 py-0.5">src/games</code> にフォルダ追加 →
          <code className="rounded bg-slate-100 px-1 py-0.5">App.jsx</code> に Route 1行追加 →
          <code className="rounded bg-slate-100 px-1 py-0.5">src/data/games.js</code> に1行追加。
        </footer>
      </div>
    </div>
  );
}
