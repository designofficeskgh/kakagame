import React, { useEffect, useMemo, useState } from "react";
import { validateWord, calculateScore, isPangram } from "./logic";
import { puzzles } from "./puzzles";

const HIGHSCORE_KEY = "letterring-highscore";

export default function LetterRingGame() {
  const [currentPuzzleIndex, setCurrentPuzzleIndex] = useState(0);
  const [currentWord, setCurrentWord] = useState("");
  const [foundWords, setFoundWords] = useState([]);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState(""); // success | error | pangram

  const puzzle = puzzles[currentPuzzleIndex];
  const { centerLetter, outerLetters, validWords } = puzzle;

  const allLetters = useMemo(() => [centerLetter, ...outerLetters], [centerLetter, outerLetters]);

  // 表示用：外周だけシャッフル（state管理）
  const [displayOuterLetters, setDisplayOuterLetters] = useState(outerLetters);
  useEffect(() => setDisplayOuterLetters(outerLetters), [currentPuzzleIndex, outerLetters]);

  // ハイスコア読み込み
  useEffect(() => {
    const saved = localStorage.getItem(HIGHSCORE_KEY);
    if (saved) setHighScore(parseInt(saved, 10));
  }, []);

  // ハイスコア更新
  useEffect(() => {
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem(HIGHSCORE_KEY, score.toString());
    }
  }, [score, highScore]);

  const showMessage = (msg, type) => {
    setMessage(msg);
    setMessageType(type);
    window.setTimeout(() => setMessage(""), 1800);
  };

  const addLetter = (letter) => {
    setCurrentWord((prev) => prev + letter);
    setMessage("");
  };

  const deleteLetter = () => {
    setCurrentWord((prev) => prev.slice(0, -1));
    setMessage("");
  };

  const shuffleLetters = () => {
    setDisplayOuterLetters((prev) => [...prev].sort(() => Math.random() - 0.5));
  };

  const submitWord = () => {
    const word = currentWord.toLowerCase();

    if (word.length < 4) return showMessage("4文字以上必要です", "error");
    if (!word.includes(centerLetter.toLowerCase()))
      return showMessage(`中央の文字 "${centerLetter}" を使ってください`, "error");
    if (foundWords.includes(word)) return showMessage("既に見つけた単語です", "error");
    if (!validateWord(word, allLetters, validWords)) return showMessage("無効な単語です", "error");

    const wordScore = calculateScore(word, allLetters);
    setFoundWords((prev) => [...prev, word]);
    setScore((prev) => prev + wordScore);

    if (isPangram(word, allLetters)) showMessage(`パングラム！ +${wordScore}点`, "pangram");
    else showMessage(`正解！ +${wordScore}点`, "success");

    setCurrentWord("");
  };

  const resetGame = () => {
    setCurrentWord("");
    setFoundWords([]);
    setScore(0);
    setMessage("");
  };

  const nextPuzzle = () => {
    setCurrentPuzzleIndex((prev) => (prev + 1) % puzzles.length);
    resetGame();
  };

  const prevPuzzle = () => {
    setCurrentPuzzleIndex((prev) => (prev === 0 ? puzzles.length - 1 : prev - 1));
    resetGame();
  };

  // 周囲6個の配置
  const hexPositions = [
    { top: "0%", left: "50%" },
    { top: "25%", left: "75%" },
    { top: "75%", left: "75%" },
    { top: "100%", left: "50%" },
    { top: "75%", left: "25%" },
    { top: "25%", left: "25%" },
  ];

  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-sm text-slate-600">
            スコア <span className="font-bold text-slate-900">{score}</span> / ハイスコア{" "}
            <span className="font-bold text-slate-900">{highScore}</span>
          </div>
          <div className="text-sm text-slate-600">
            見つけた単語 <span className="font-bold text-slate-900">{foundWords.length}</span> /{" "}
            {validWords.length}
          </div>
        </div>

        <div className="mt-3 flex items-center justify-center gap-3 text-sm">
          <button
            onClick={prevPuzzle}
            className="rounded-lg bg-slate-100 px-3 py-1.5 ring-1 ring-slate-200 hover:bg-slate-200"
          >
            ← 前
          </button>
          <span className="text-slate-600">
            問題 {currentPuzzleIndex + 1} / {puzzles.length}
          </span>
          <button
            onClick={nextPuzzle}
            className="rounded-lg bg-slate-100 px-3 py-1.5 ring-1 ring-slate-200 hover:bg-slate-200"
          >
            次 →
          </button>
        </div>

        {message && (
          <div
            className={[
              "mt-3 rounded-lg px-3 py-2 text-center font-bold",
              messageType === "success" && "bg-emerald-50 text-emerald-700",
              messageType === "error" && "bg-rose-50 text-rose-700",
              messageType === "pangram" && "bg-amber-50 text-amber-800",
            ]
              .filter(Boolean)
              .join(" ")}
          >
            {message}
          </div>
        )}

        <div className="mt-4 text-center text-2xl font-bold text-slate-900">
          {currentWord || "単語を作成してください"}
        </div>

        <div className="relative mx-auto mt-6 h-[300px] w-[300px]">
          <button
            onClick={() => addLetter(centerLetter)}
            className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-xl border-4 border-amber-400 bg-amber-400 text-2xl font-bold text-white shadow-sm"
          >
            {centerLetter.toUpperCase()}
          </button>

          {displayOuterLetters.map((letter, i) => (
            <button
              key={`${letter}-${i}`}
              onClick={() => addLetter(letter)}
              style={{ top: hexPositions[i].top, left: hexPositions[i].left }}
              className="absolute h-20 w-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-xl border-4 border-slate-200 bg-slate-100 text-2xl font-bold text-slate-900 hover:bg-slate-200"
            >
              {letter.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="mt-4 flex justify-center gap-2">
          <button
            onClick={deleteLetter}
            className="rounded-xl bg-slate-100 px-4 py-2 ring-1 ring-slate-200 hover:bg-slate-200"
          >
            削除
          </button>
          <button
            onClick={shuffleLetters}
            className="rounded-xl bg-slate-100 px-4 py-2 ring-1 ring-slate-200 hover:bg-slate-200"
          >
            シャッフル
          </button>
          <button
            onClick={submitWord}
            className="rounded-xl bg-emerald-600 px-4 py-2 font-bold text-white hover:bg-emerald-700"
          >
            決定
          </button>
        </div>
      </div>

      <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
        <div className="font-bold text-slate-900">見つけた単語</div>
        <div className="mt-2 flex flex-wrap gap-2">
          {foundWords.map((w) => (
            <span
              key={w}
              className={[
                "rounded-lg px-2 py-1 text-sm",
                isPangram(w, allLetters) ? "bg-amber-50 font-bold text-amber-800" : "bg-slate-100 text-slate-700",
              ].join(" ")}
            >
              {w}
              {isPangram(w, allLetters) ? " 🌟" : ""}
            </span>
          ))}
          {foundWords.length === 0 && <div className="text-sm text-slate-500">まだありません</div>}
        </div>

        <button
          onClick={resetGame}
          className="mt-4 rounded-xl bg-rose-600 px-4 py-2 text-sm font-bold text-white hover:bg-rose-700"
        >
          リセット
        </button>
      </div>
    </div>
  );
}
