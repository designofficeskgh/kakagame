import { Link } from "react-router-dom";
import { games } from "../data/games";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 p-4">
      <div className="mx-auto max-w-3xl">
        <div className="grid gap-3 sm:grid-cols-2">
          {games.map((g) => (
            <Link key={g.path} to={g.path}>
              {g.title}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
