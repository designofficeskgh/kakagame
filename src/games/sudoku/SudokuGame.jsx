import { useEffect, useRef, useState } from "react";

// Lucide icons
        const RotateCcw = ({ size = 24 }) => (
            <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
                <path d="M3 3v5h5"/>
            </svg>
        );

        const Lightbulb = ({ size = 24 }) => (
            <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/>
                <path d="M9 18h6"/>
                <path d="M10 22h4"/>
            </svg>
        );

        const Award = ({ size = 24 }) => (
            <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="6"/>
                <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/>
            </svg>
        );

        const TrendingUp = ({ size = 24 }) => (
            <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/>
                <polyline points="16 7 22 7 22 13"/>
            </svg>
        );

        const Copy = ({ size = 24 }) => (
            <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="14" height="14" x="8" y="8" rx="2" ry="2"/>
                <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>
            </svg>
        );

        const Check = ({ size = 24 }) => (
            <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6 9 17l-5-5"/>
            </svg>
        );

        const Pause = ({ size = 24 }) => (
            <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="6" y="4" width="4" height="16"/>
                <rect x="14" y="4" width="4" height="16"/>
            </svg>
        );

        const Play = ({ size = 24 }) => (
            <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="5 3 19 12 5 21 5 3"/>
            </svg>
        );

        const HelpCircle = ({ size = 24 }) => (
            <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
                <path d="M12 17h.01"/>
            </svg>
        );

        const Download = ({ size = 24 }) => (
            <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="7 10 12 15 17 10"/>
                <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
        );

        const storage = {
            get: (key) => {
                try {
                    const value = localStorage.getItem(key);
                    return value ? { value } : null;
                } catch (error) {
                    console.error('Storage get error:', error);
                    return null;
                }
            },
            set: (key, value) => {
                try {
                    localStorage.setItem(key, value);
                    return { value };
                } catch (error) {
                    console.error('Storage set error:', error);
                    return null;
                }
            }
        };

        const SudokuGame = () => {
            const [difficulty, setDifficulty] = useState(null);
            const [board, setBoard] = useState([]);
            const [initialBoard, setInitialBoard] = useState([]);
            const [selected, setSelected] = useState(null);
            const [memoMode, setMemoMode] = useState(false);
            const [memos, setMemos] = useState({});
            const [timer, setTimer] = useState(0);
            const [isRunning, setIsRunning] = useState(false);
            const [isPaused, setIsPaused] = useState(false);
            const [errors, setErrors] = useState(new Set());
            const [stats, setStats] = useState({ easy: 0, medium: 0, hard: 0, bestTimes: {} });
            const [showStats, setShowStats] = useState(false);
            const [showHelp, setShowHelp] = useState(false);
            const [gameWon, setGameWon] = useState(false);
            const [copied, setCopied] = useState(false);
            const resultRef = useRef(null);

            const difficultyConfig = {
                easy: { name: 'サクサク', hints: 46, target: '3-5分', emoji: '⭐' },
                medium: { name: 'ほどよいやりごたえ', hints: 36, target: '8-12分', emoji: '⭐⭐' },
                hard: { name: 'じっくり', hints: 26, target: '15-25分', emoji: '⭐⭐⭐' }
            };

            useEffect(() => {
                loadStats();
            }, []);

            useEffect(() => {
                let interval;
                if (isRunning && !gameWon && !isPaused) {
                    interval = setInterval(() => {
                        setTimer(t => t + 1);
                    }, 1000);
                }
                return () => clearInterval(interval);
            }, [isRunning, gameWon, isPaused]);

            const loadStats = () => {
                try {
                    const result = storage.get('sudoku-stats');
                    if (result) {
                        setStats(JSON.parse(result.value));
                    }
                } catch (error) {
                    console.log('No previous stats found');
                }
            };

            const saveStats = (newStats) => {
                try {
                    storage.set('sudoku-stats', JSON.stringify(newStats));
                } catch (error) {
                    console.error('Failed to save stats:', error);
                }
            };

            const generateSudoku = (level) => {
                const solution = [
                    [5,3,4,6,7,8,9,1,2],
                    [6,7,2,1,9,5,3,4,8],
                    [1,9,8,3,4,2,5,6,7],
                    [8,5,9,7,6,1,4,2,3],
                    [4,2,6,8,5,3,7,9,1],
                    [7,1,3,9,2,4,8,5,6],
                    [9,6,1,5,3,7,2,8,4],
                    [2,8,7,4,1,9,6,3,5],
                    [3,4,5,2,8,6,1,7,9]
                ];

                const shuffled = shuffleSudoku(solution);
                const cellsToRemove = level === 'easy' ? 35 : level === 'medium' ? 45 : 55;
                const puzzle = JSON.parse(JSON.stringify(shuffled));
                
                let removed = 0;
                while (removed < cellsToRemove) {
                    const row = Math.floor(Math.random() * 9);
                    const col = Math.floor(Math.random() * 9);
                    if (puzzle[row][col] !== 0) {
                        puzzle[row][col] = 0;
                        removed++;
                    }
                }
                
                return puzzle;
            };

            const shuffleSudoku = (board) => {
                let newBoard = JSON.parse(JSON.stringify(board));
                
                const mapping = [1,2,3,4,5,6,7,8,9].sort(() => Math.random() - 0.5);
                newBoard = newBoard.map(row => 
                    row.map(cell => mapping[cell - 1])
                );
                
                for (let block = 0; block < 3; block++) {
                    const rows = [0, 1, 2].sort(() => Math.random() - 0.5);
                    const temp = [
                        newBoard[block * 3 + rows[0]],
                        newBoard[block * 3 + rows[1]],
                        newBoard[block * 3 + rows[2]]
                    ];
                    newBoard[block * 3] = temp[0];
                    newBoard[block * 3 + 1] = temp[1];
                    newBoard[block * 3 + 2] = temp[2];
                }
                
                return newBoard;
            };

            const startGame = (level) => {
                const puzzle = generateSudoku(level);
                setBoard(puzzle);
                setInitialBoard(JSON.parse(JSON.stringify(puzzle)));
                setDifficulty(level);
                setSelected(null);
                setMemos({});
                setTimer(0);
                setIsRunning(true);
                setIsPaused(false);
                setErrors(new Set());
                setGameWon(false);
            };

            const togglePause = () => {
                setIsPaused(!isPaused);
            };

            const isValid = (board, row, col, num) => {
                for (let x = 0; x < 9; x++) {
                    if (x !== col && board[row][x] === num) return false;
                }
                
                for (let x = 0; x < 9; x++) {
                    if (x !== row && board[x][col] === num) return false;
                }
                
                const startRow = Math.floor(row / 3) * 3;
                const startCol = Math.floor(col / 3) * 3;
                for (let i = 0; i < 3; i++) {
                    for (let j = 0; j < 3; j++) {
                        const r = startRow + i;
                        const c = startCol + j;
                        if ((r !== row || c !== col) && board[r][c] === num) return false;
                    }
                }
                
                return true;
            };

            const checkErrors = (newBoard) => {
                const errorSet = new Set();
                for (let row = 0; row < 9; row++) {
                    for (let col = 0; col < 9; col++) {
                        const num = newBoard[row][col];
                        if (num !== 0 && !isValid(newBoard, row, col, num)) {
                            errorSet.add(`${row}-${col}`);
                        }
                    }
                }
                setErrors(errorSet);
                return errorSet.size === 0;
            };

            const isBoardComplete = (board) => {
                for (let row = 0; row < 9; row++) {
                    for (let col = 0; col < 9; col++) {
                        if (board[row][col] === 0) return false;
                    }
                }
                return true;
            };

            const handleCellClick = (row, col) => {
                if (initialBoard[row][col] !== 0 || gameWon || isPaused) return;
                setSelected({ row, col });
            };

            const handleNumberClick = (num) => {
                if (!selected || gameWon || isPaused) return;
                const { row, col } = selected;
                
                if (memoMode) {
                    const key = `${row}-${col}`;
                    const currentMemos = memos[key] || [];
                    const newMemos = currentMemos.includes(num)
                        ? currentMemos.filter(n => n !== num)
                        : [...currentMemos, num].sort();
                    
                    setMemos({
                        ...memos,
                        [key]: newMemos
                    });
                } else {
                    const newBoard = board.map(r => [...r]);
                    newBoard[row][col] = num;
                    setBoard(newBoard);
                    
                    const key = `${row}-${col}`;
                    if (memos[key]) {
                        const newMemos = { ...memos };
                        delete newMemos[key];
                        setMemos(newMemos);
                    }
                    
                    const noErrors = checkErrors(newBoard);
                    
                    if (noErrors && isBoardComplete(newBoard)) {
                        setGameWon(true);
                        setIsRunning(false);
                        updateStats();
                    }
                }
            };

            const updateStats = () => {
                const newStats = { ...stats };
                newStats[difficulty] = (newStats[difficulty] || 0) + 1;
                
                const bestKey = `${difficulty}Best`;
                if (!newStats.bestTimes[bestKey] || timer < newStats.bestTimes[bestKey]) {
                    newStats.bestTimes[bestKey] = timer;
                }
                
                setStats(newStats);
                saveStats(newStats);
            };

            const handleClear = () => {
                if (!selected || gameWon || isPaused) return;
                const { row, col } = selected;
                const newBoard = board.map(r => [...r]);
                newBoard[row][col] = 0;
                setBoard(newBoard);
                checkErrors(newBoard);
            };

            const formatTime = (seconds) => {
                const mins = Math.floor(seconds / 60);
                const secs = seconds % 60;
                return `${mins}:${secs.toString().padStart(2, '0')}`;
            };

            const getShareText = () => {
                const config = difficultyConfig[difficulty];
                const isBest = stats.bestTimes[`${difficulty}Best`] === timer;
                return `数独 ${config.name}をクリア！⏱️ ${formatTime(timer)}${isBest ? ' 🏆自己ベスト！' : ''}\n\n～待ち時間に気楽にチャレンジ～ 🧩`;
            };

            const handleCopyShare = async () => {
                try {
                    await navigator.clipboard.writeText(getShareText());
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                } catch (err) {
                    console.error('Failed to copy:', err);
                }
            };

            const downloadResult = () => {
                const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d');
                canvas.width = 600;
                canvas.height = 400;

                const gradient = ctx.createLinearGradient(0, 0, 600, 400);
                gradient.addColorStop(0, '#10b981');
                gradient.addColorStop(1, '#14b8a6');
                ctx.fillStyle = gradient;
                ctx.fillRect(0, 0, 600, 400);

                ctx.fillStyle = 'white';
                ctx.font = 'bold 48px sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText('🎉 クリア！', 300, 100);

                ctx.font = 'bold 36px sans-serif';
                const config = difficultyConfig[difficulty];
                ctx.fillText(`${config.name} ${config.emoji}`, 300, 160);

                ctx.font = 'bold 64px sans-serif';
                ctx.fillText(`⏱️ ${formatTime(timer)}`, 300, 240);

                if (stats.bestTimes[`${difficulty}Best`] === timer) {
                    ctx.font = 'bold 28px sans-serif';
                    ctx.fillText('⚡ 自己ベスト更新！', 300, 290);
                }

                ctx.font = '24px sans-serif';
                ctx.fillText('数独 ～待ち時間に気楽にチャレンジ～', 300, 350);

                canvas.toBlob((blob) => {
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `sudoku-result-${Date.now()}.png`;
                    a.click();
                    URL.revokeObjectURL(url);
                });
            };

            if (showHelp) {
                return (
                    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 p-4">
                        <div className="max-w-md mx-auto bg-white rounded-2xl shadow-lg p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                                    <HelpCircle size={24} className="text-emerald-500" />
                                    遊び方
                                </h2>
                            </div>
                            
                            <div className="space-y-4 text-slate-700">
                                <div className="bg-emerald-50 rounded-lg p-4 border border-emerald-200">
                                    <h3 className="font-bold text-emerald-800 mb-2">🎯 ゲームの目的</h3>
                                    <p className="text-sm">9×9のマスに1〜9の数字を入れて、縦・横・3×3のブロックに同じ数字が重複しないようにします。</p>
                                </div>

                                <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                                    <h3 className="font-bold text-blue-800 mb-2">📱 基本操作</h3>
                                    <ul className="text-sm space-y-1">
                                        <li>• 空いているマスをタップして選択</li>
                                        <li>• 下の数字ボタンで数字を入力</li>
                                        <li>• 間違いは自動で赤く表示されます</li>
                                        <li>• 「消去」ボタンで数字を削除</li>
                                    </ul>
                                </div>

                                <div className="bg-amber-50 rounded-lg p-4 border border-amber-200">
                                    <h3 className="font-bold text-amber-800 mb-2">💡 メモ機能</h3>
                                    <p className="text-sm">「メモON」ボタンを押すと、候補の数字を小さく記入できます。本番の数字を入れると自動で消えます。</p>
                                </div>

                                <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
                                    <h3 className="font-bold text-purple-800 mb-2">⏸️ 一時停止</h3>
                                    <p className="text-sm">タイマー横のボタンで一時停止できます。中断しても大丈夫！</p>
                                </div>

                                <div className="bg-teal-50 rounded-lg p-4 border border-teal-200">
                                    <h3 className="font-bold text-teal-800 mb-2">🏆 難易度とクリア目安</h3>
                                    <ul className="text-sm space-y-1">
                                        <li>• サクサク：3〜5分</li>
                                        <li>• ほどよいやりごたえ：8〜12分</li>
                                        <li>• じっくり：15〜25分</li>
                                    </ul>
                                </div>
                            </div>
                            
                            <button
                                onClick={() => setShowHelp(false)}
                                className="w-full mt-6 bg-emerald-600 text-white py-3 rounded-xl font-medium hover:bg-emerald-700 transition-colors"
                            >
                                閉じる
                            </button>
                        </div>
                    </div>
                );
            }

            if (showStats) {
                return (
                    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 p-4">
                        <div className="max-w-md mx-auto bg-white rounded-2xl shadow-lg p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                                    <Award size={24} className="text-emerald-500" />
                                    統計情報
                                </h2>
                            </div>
                            
                            <div className="space-y-4">
                                <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border border-green-200">
                                    <div className="text-sm text-green-700 mb-1">サクサク ⭐</div>
                                    <div className="text-2xl font-bold text-green-800">{stats.easy || 0}回クリア</div>
                                    {stats.bestTimes?.easyBest && (
                                        <div className="text-sm text-green-600 mt-1">
                                            最速: {formatTime(stats.bestTimes.easyBest)}
                                        </div>
                                    )}
                                </div>
                                
                                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-200">
                                    <div className="text-sm text-blue-700 mb-1">ほどよいやりごたえ ⭐⭐</div>
                                    <div className="text-2xl font-bold text-blue-800">{stats.medium || 0}回クリア</div>
                                    {stats.bestTimes?.mediumBest && (
                                        <div className="text-sm text-blue-600 mt-1">
                                            最速: {formatTime(stats.bestTimes.mediumBest)}
                                        </div>
                                    )}
                                </div>
                                
                                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200">
                                    <div className="text-sm text-purple-700 mb-1">じっくり ⭐⭐⭐</div>
                                    <div className="text-2xl font-bold text-purple-800">{stats.hard || 0}回クリア</div>
                                    {stats.bestTimes?.hardBest && (
                                        <div className="text-sm text-purple-600 mt-1">
                                            最速: {formatTime(stats.bestTimes.hardBest)}
                                        </div>
                                    )}
                                </div>
                                
                                <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-4 border border-amber-200">
                                    <div className="text-sm text-amber-700 mb-1 flex items-center gap-1">
                                        <TrendingUp size={16} />
                                        合計クリア数
                                    </div>
                                    <div className="text-3xl font-bold text-amber-800">
                                        {(stats.easy || 0) + (stats.medium || 0) + (stats.hard || 0)}回
                                    </div>
                                </div>
                            </div>
                            
                            <button
                                onClick={() => setShowStats(false)}
                                className="w-full mt-6 bg-slate-600 text-white py-3 rounded-xl font-medium hover:bg-slate-700 transition-colors"
                            >
                                戻る
                            </button>
                        </div>
                    </div>
                );
            }

            if (!difficulty) {
                return (
                    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 p-4 flex items-center justify-center">
                        <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8">
                            <h1 className="text-3xl font-bold text-center mb-1 text-slate-800">数独</h1>
                            <p className="text-center text-slate-600 mb-8 text-sm">～待ち時間に気楽にチャレンジ～</p>
                            
                            <div className="space-y-4 mb-6">
                                {Object.entries(difficultyConfig).map(([key, config]) => (
                                    <button
                                        key={key}
                                        onClick={() => startGame(key)}
                                        className={`w-full bg-gradient-to-r ${
                                            key === 'easy' ? 'from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600' :
                                            key === 'medium' ? 'from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600' :
                                            'from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600'
                                        } text-white py-4 rounded-xl font-medium text-lg transition-all transform hover:scale-105 shadow-md`}
                                    >
                                        {config.name} {config.emoji}
                                        <div className="text-sm opacity-90">ヒント{config.hints}個 / 目安{config.target}</div>
                                    </button>
                                ))}
                            </div>
                            
                            <div className="flex gap-2">
                                <button
                                    onClick={() => setShowStats(true)}
                                    className="flex-1 bg-slate-100 text-slate-700 py-3 rounded-xl font-medium hover:bg-slate-200 transition-colors flex items-center justify-center gap-2"
                                >
                                    <Award size={20} />
                                    統計
                                </button>
                                <button
                                    onClick={() => setShowHelp(true)}
                                    className="flex-1 bg-emerald-100 text-emerald-700 py-3 rounded-xl font-medium hover:bg-emerald-200 transition-colors flex items-center justify-center gap-2"
                                >
                                    <HelpCircle size={20} />
                                    遊び方
                                </button>
                            </div>
                        </div>
                    </div>
                );
            }

            return (
                <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 p-2 sm:p-4">
                    <div className="max-w-2xl mx-auto">
                        {gameWon && (
                            <div ref={resultRef} className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl p-4 mb-4 shadow-lg">
                                <div className="text-center mb-3">
                                    <div className="text-2xl font-bold mb-1">🎉 クリア！</div>
                                    <div className="text-lg mb-1">{difficultyConfig[difficulty].name} {difficultyConfig[difficulty].emoji}</div>
                                    <div className="text-xl font-bold">⏱️ {formatTime(timer)}</div>
                                    {stats.bestTimes[`${difficulty}Best`] === timer && (
                                        <div className="text-sm mt-1 opacity-90">⚡ 自己ベスト更新！</div>
                                    )}
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        onClick={handleCopyShare}
                                        className="flex-1 bg-white/20 hover:bg-white/30 backdrop-blur py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                                    >
                                        {copied ? <Check size={18} /> : <Copy size={18} />}
                                        {copied ? 'コピー完了！' : '結果をコピー'}
                                    </button>
                                    <button
                                        onClick={downloadResult}
                                        className="flex-1 bg-white/20 hover:bg-white/30 backdrop-blur py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                                    >
                                        <Download size={18} />
                                        画像保存
                                    </button>
                                </div>
                            </div>
                        )}
                        
                        <div className="bg-white rounded-2xl shadow-lg p-3 sm:p-6 mb-4">
                            <div className="flex items-center justify-between mb-4">
                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => setDifficulty(null)}
                                        className="text-slate-600 hover:text-slate-800 font-medium"
                                    >
                                        ← 戻る
                                    </button>
                                    <div className="text-sm text-slate-600">
                                        {difficultyConfig[difficulty].name}
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="text-xl font-bold text-emerald-600">
                                        {formatTime(timer)}
                                    </div>
                                    <button
                                        onClick={togglePause}
                                        className="bg-slate-100 hover:bg-slate-200 p-2 rounded-lg transition-colors"
                                        disabled={gameWon}
                                    >
                                        {isPaused ? <Play size={20} className="text-slate-700" /> : <Pause size={20} className="text-slate-700" />}
                                    </button>
                                </div>
                            </div>

                            {isPaused && (
                                <div className="mb-4 bg-amber-50 border border-amber-200 rounded-lg p-3 text-center">
                                    <div className="text-amber-800 font-medium">⏸️ 一時停止中</div>
                                    <div className="text-sm text-amber-700 mt-1">再開するには再生ボタンを押してください</div>
                                </div>
                            )}
                            
                            <div className="grid grid-cols-9 gap-0 mb-4 border-2 border-slate-400 rounded-lg overflow-hidden" style={{ aspectRatio: '1/1' }}>
                                {board.map((row, rowIndex) => (
                                    row.map((cell, colIndex) => {
                                        const isInitial = initialBoard[rowIndex][colIndex] !== 0;
                                        const isSelected = selected?.row === rowIndex && selected?.col === colIndex;
                                        const hasError = errors.has(`${rowIndex}-${colIndex}`);
                                        const isBlockBorder = colIndex % 3 === 0 && colIndex !== 0;
                                        const isRowBlockBorder = rowIndex % 3 === 0 && rowIndex !== 0;
                                        const memoKey = `${rowIndex}-${colIndex}`;
                                        const cellMemos = memos[memoKey] || [];
                                        
                                        return (
                                            <div
                                                key={`${rowIndex}-${colIndex}`}
                                                onClick={() => handleCellClick(rowIndex, colIndex)}
                                                className={`
                                                    flex items-center justify-center text-2xl sm:text-3xl font-bold cursor-pointer
                                                    ${isInitial ? 'bg-slate-100 text-slate-800' : 'bg-white text-emerald-600'}
                                                    ${isSelected && !isPaused ? 'bg-yellow-100 ring-2 ring-yellow-400' : ''}
                                                    ${hasError ? 'bg-red-50 text-red-600' : ''}
                                                    ${isBlockBorder ? 'border-l-2 border-slate-400' : 'border-l border-slate-200'}
                                                    ${isRowBlockBorder ? 'border-t-2 border-slate-400' : 'border-t border-slate-200'}
                                                    ${!isInitial && !isPaused ? 'hover:bg-yellow-50' : ''} transition-colors
                                                `}
                                                style={{ aspectRatio: '1/1' }}
                                            >
                                                {isPaused ? (
                                                    <div className="text-slate-300">•</div>
                                                ) : cell !== 0 ? cell : (
                                                    cellMemos.length > 0 && (
                                                        <div className="grid grid-cols-3 gap-0 w-full h-full p-0.5 text-xs text-slate-400">
                                                            {[1,2,3,4,5,6,7,8,9].map(num => (
                                                                <div key={num} className="flex items-center justify-center">
                                                                    {cellMemos.includes(num) ? num : ''}
                                                                </div>
                                                            ))}
                                                        </div>
                                                    )
                                                )}
                                            </div>
                                        );
                                    })
                                ))}
                            </div>
                            
                            <div className="grid grid-cols-5 gap-2 mb-4">
                                {[1,2,3,4,5,6,7,8,9].map(num => (
                                    <button
                                        key={num}
                                        onClick={() => handleNumberClick(num)}
                                        disabled={isPaused}
                                        className="bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold py-3 rounded-lg transition-colors text-xl"
                                    >
                                        {num}
                                    </button>
                                ))}
                                <button
                                    onClick={handleClear}
                                    disabled={isPaused}
                                    className="bg-slate-400 hover:bg-slate-500 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold py-3 rounded-lg transition-colors"
                                >
                                    消去
                                </button>
                            </div>
                            
                            <div className="flex gap-2">
                                <button
                                    onClick={() => setMemoMode(!memoMode)}
                                    disabled={isPaused}
                                    className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-medium transition-colors ${
                                        memoMode 
                                            ? 'bg-teal-500 text-white' 
                                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                                    } ${isPaused ? 'opacity-50 cursor-not-allowed' : ''}`}
                                >
                                    <Lightbulb size={20} />
                                    メモ{memoMode ? 'ON' : 'OFF'}
                                </button>
                                
                                <button
                                    onClick={() => startGame(difficulty)}
                                    className="flex-1 flex items-center justify-center gap-2 bg-slate-600 text-white py-3 rounded-lg font-medium hover:bg-slate-700 transition-colors"
                                >
                                    <RotateCcw size={20} />
                                    新しいゲーム
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            );
        };

export default SudokuGame;
