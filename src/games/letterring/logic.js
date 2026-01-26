/**
 * 単語が有効かチェック
 */
export function validateWord(word, availableLetters, validWords) {
  // 使用可能な文字のみで構成されているかチェック
  const letterSet = new Set(availableLetters.map((l) => l.toLowerCase()));
  for (const char of word) {
    if (!letterSet.has(char)) return false;
  }

  // 有効な単語リストに含まれているかチェック
  return validWords.includes(word.toLowerCase());
}

/**
 * スコア計算
 * 4文字: 1点
 * 5文字以上: 文字数分の点数
 * パングラム（全7文字使用）: +7点ボーナス
 */
export function calculateScore(word, allLetters) {
  const length = word.length;
  let score = length === 4 ? 1 : length;

  if (isPangram(word, allLetters)) score += 7;

  return score;
}

/**
 * パングラム（全文字使用）かチェック
 */
export function isPangram(word, allLetters) {
  const uniqueLettersInWord = new Set(word.toLowerCase().split(''));
  const allLettersSet = new Set(allLetters.map((l) => l.toLowerCase()));

  if (uniqueLettersInWord.size !== allLettersSet.size) return false;

  for (const letter of allLettersSet) {
    if (!uniqueLettersInWord.has(letter)) return false;
  }

  return true;
}
