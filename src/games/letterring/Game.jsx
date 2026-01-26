import React, { useEffect, useMemo, useState } from 'react';
import { validateWord, calculateScore, isPangram } from './logic';
import { puzzles } from './puzzles';

const HIGHSCORE_KEY = 'letterring-highscore';

export default function Game() {
  const [currentPuzzleIndex, setCurrentPuzzleIndex] = useState(0);
  const [currentWord, setCurrentWord] = useState('');
  const [foundWords, setFoundWords] = useState([]);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState(''); // 'success' | 'error' | 'pangram'

  const puzzle = puzzles[currentPuzzleIndex];
  const { centerLetter, outerLetters, validWords } = puzzle;

  // 文字の「集合」として使う（順序は不問）
  const allLetters = useMemo(() => [centerLetter, ...outerLetters], [centerLetter, outerLetters]);

  // 表示用：外周の並びはstateで管理（shuffleで確実に再描画させる）
  const [displayOuterLetters, setDisplayOuterLetters] = useState(outerLetters);

  useEffect(() => {
    setDisplayOuterLetters(outerLetters);
  }, [currentPuzzleIndex, outerLetters]);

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

  const addLetter = (letter) => {
    setCurrentWord((prev) => prev + letter);
    setMessage('');
  };

  const deleteLetter = () => {
    setCurrentWord((prev) => prev.slice(0, -1));
    setMessage('');
  };

  const shuffleLetters = () => {
    const shuffled = [...displayOuterLetters].sort(() => Math.random() - 0.5);
    setDisplayOuterLetters(shuffled);
  };

  const showMessage = (msg, type) => {
    setMessage(msg);
    setMessageType(type);
    setTimeout(() => setMessage(''), 2000);
  };

  const submitWord = () => {
    const word = currentWord.toLowerCase();

    if (word.length < 4) {
      showMessage('4文字以上必要です', 'error');
      return;
    }

    if (!word.includes(centerLetter.toLowerCase())) {
      showMessage(`中央の文字 "${centerLetter}" を使ってください`, 'error');
      return;
    }

    if (foundWords.includes(word)) {
      showMessage('既に見つけた単語です', 'error');
      return;
    }

    if (!validateWord(word, allLetters, validWords)) {
      showMessage('無効な単語です', 'error');
      return;
    }

    // 正解
    const wordScore = calculateScore(word, allLetters);
    setFoundWords((prev) => [...prev, word]);
    setScore((prev) => prev + wordScore);

    if (isPangram(word, allLetters)) {
      showMessage(`パングラム! +${wordScore}点`, 'pangram');
    } else {
      showMessage(`正解! +${wordScore}点`, 'success');
    }

    setCurrentWord('');
  };

  const resetGame = () => {
    setCurrentWord('');
    setFoundWords([]);
    setScore(0);
    setMessage('');
  };

  const nextPuzzle = () => {
    const nextIndex = (currentPuzzleIndex + 1) % puzzles.length;
    setCurrentPuzzleIndex(nextIndex);
    resetGame();
  };

  const prevPuzzle = () => {
    const prevIndex = currentPuzzleIndex === 0 ? puzzles.length - 1 : currentPuzzleIndex - 1;
    setCurrentPuzzleIndex(prevIndex);
    resetGame();
  };

  // 六角形の配置（周囲6個）
  const hexPositions = [
    { top: '0%', left: '50%' },   // 上
    { top: '25%', left: '75%' },  // 右上
    { top: '75%', left: '75%' },  // 右下
    { top: '100%', left: '50%' }, // 下
    { top: '75%', left: '25%' },  // 左下
    { top: '25%', left: '25%' },  // 左上
  ];

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Letter Ring</h1>
        <div style={styles.scoreBoard}>
          <div>スコア: <strong>{score}</strong></div>
          <div>ハイスコア: <strong>{highScore}</strong></div>
          <div>見つけた単語: <strong>{foundWords.length}</strong> / {validWords.length}</div>
        </div>
      </div>

      <div style={styles.puzzleControls}>
        <button onClick={prevPuzzle} style={styles.puzzleButton}>← 前の問題</button>
        <span>問題 {currentPuzzleIndex + 1} / {puzzles.length}</span>
        <button onClick={nextPuzzle} style={styles.puzzleButton}>次の問題 →</button>
      </div>

      {message && (
        <div
          style={{
            ...styles.message,
            ...(messageType === 'success' ? styles.messageSuccess : {}),
            ...(messageType === 'error' ? styles.messageError : {}),
            ...(messageType === 'pangram' ? styles.messagePangram : {}),
          }}
        >
          {message}
        </div>
      )}

      <div style={styles.currentWord}>
        {currentWord || '単語を作成してください'}
      </div>

      <div style={styles.ringContainer}>
        {/* 中央の文字 */}
        <button
          onClick={() => addLetter(centerLetter)}
          style={{ ...styles.hexButton, ...styles.hexCenter }}
        >
          {centerLetter.toUpperCase()}
        </button>

        {/* 周囲の文字（表示順はシャッフル対象） */}
        {displayOuterLetters.map((letter, index) => (
          <button
            key={`${letter}-${index}`}
            onClick={() => addLetter(letter)}
            style={{
              ...styles.hexButton,
              ...styles.hexOuter,
              top: hexPositions[index].top,
              left: hexPositions[index].left,
            }}
          >
            {letter.toUpperCase()}
          </button>
        ))}
      </div>

      <div style={styles.controls}>
        <button onClick={deleteLetter} style={styles.controlButton}>削除</button>
        <button onClick={shuffleLetters} style={styles.controlButton}>シャッフル</button>
        <button onClick={submitWord} style={{ ...styles.controlButton, ...styles.submitButton }}>
          決定
        </button>
      </div>

      <div style={styles.foundWords}>
        <h3>見つけた単語:</h3>
        <div style={styles.wordList}>
          {foundWords.map((word, index) => (
            <span
              key={index}
              style={{
                ...styles.wordBadge,
                ...(isPangram(word, allLetters) ? styles.pangramBadge : {}),
              }}
            >
              {word}
              {isPangram(word, allLetters) && ' 🌟'}
            </span>
          ))}
        </div>
      </div>

      <button onClick={resetGame} style={styles.resetButton}>リセット</button>
    </div>
  );
}

const styles = {
  container: {
    padding: '20px',
    maxWidth: '800px',
    margin: '0 auto',
    fontFamily: 'Arial, sans-serif',
  },
  header: {
    textAlign: 'center',
    marginBottom: '20px',
  },
  title: {
    fontSize: '2.5rem',
    marginBottom: '10px',
    color: '#f7ba0b',
  },
  scoreBoard: {
    display: 'flex',
    justifyContent: 'center',
    gap: '20px',
    fontSize: '1.1rem',
  },
  puzzleControls: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '20px',
    marginBottom: '20px',
  },
  puzzleButton: {
    padding: '8px 16px',
    fontSize: '1rem',
    cursor: 'pointer',
    backgroundColor: '#e0e0e0',
    border: '1px solid #ccc',
    borderRadius: '4px',
  },
  message: {
    textAlign: 'center',
    padding: '10px',
    marginBottom: '10px',
    borderRadius: '4px',
    fontWeight: 'bold',
  },
  messageSuccess: {
    backgroundColor: '#d4edda',
    color: '#155724',
  },
  messageError: {
    backgroundColor: '#f8d7da',
    color: '#721c24',
  },
  messagePangram: {
    backgroundColor: '#fff3cd',
    color: '#856404',
    fontSize: '1.2rem',
  },
  currentWord: {
    textAlign: 'center',
    fontSize: '2rem',
    fontWeight: 'bold',
    minHeight: '50px',
    marginBottom: '30px',
    color: '#333',
  },
  ringContainer: {
    position: 'relative',
    width: '300px',
    height: '300px',
    margin: '0 auto 30px',
  },
  hexButton: {
    position: 'absolute',
    width: '80px',
    height: '80px',
    border: '3px solid #ddd',
    borderRadius: '10px',
    fontSize: '2rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    transform: 'translate(-50%, -50%)',
    transition: 'all 0.2s',
  },
  hexCenter: {
    backgroundColor: '#f7ba0b',
    color: 'white',
    top: '50%',
    left: '50%',
    borderColor: '#f7ba0b',
  },
  hexOuter: {
    backgroundColor: '#e0e0e0',
    color: '#333',
  },
  controls: {
    display: 'flex',
    justifyContent: 'center',
    gap: '10px',
    marginBottom: '30px',
  },
  controlButton: {
    padding: '12px 24px',
    fontSize: '1.1rem',
    cursor: 'pointer',
    backgroundColor: '#e0e0e0',
    border: '2px solid #ccc',
    borderRadius: '8px',
    transition: 'all 0.2s',
  },
  submitButton: {
    backgroundColor: '#4CAF50',
    color: 'white',
    borderColor: '#4CAF50',
    fontWeight: 'bold',
  },
  foundWords: {
    marginTop: '30px',
    padding: '20px',
    backgroundColor: '#f9f9f9',
    borderRadius: '8px',
  },
  wordList: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    marginTop: '10px',
  },
  wordBadge: {
    padding: '6px 12px',
    backgroundColor: '#e0e0e0',
    borderRadius: '4px',
    fontSize: '0.9rem',
  },
  pangramBadge: {
    backgroundColor: '#fff3cd',
    fontWeight: 'bold',
  },
  resetButton: {
    display: 'block',
    margin: '20px auto',
    padding: '10px 30px',
    fontSize: '1rem',
    cursor: 'pointer',
    backgroundColor: '#f44336',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
  },
};
