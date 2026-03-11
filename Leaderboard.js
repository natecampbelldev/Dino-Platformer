const LEADERBOARD_KEY = "dinoPlatformerLeaderboard";
const MAX_ENTRIES = 5;

export function getLeaderboard() {
  const stored = localStorage.getItem(LEADERBOARD_KEY);
  return stored ? JSON.parse(stored) : [];
}

export function saveScore(name, score) {
  const leaderboard = getLeaderboard();
  leaderboard.push({ name: name.trim() || "Anonymous", score });
  leaderboard.sort((a, b) => b.score - a.score);
  const top = leaderboard.slice(0, MAX_ENTRIES);
  localStorage.setItem(LEADERBOARD_KEY, JSON.stringify(top));
  return top.findIndex(entry => entry.score === score && entry.name === name.trim());
}

export function isHighScore(score) {
  const leaderboard = getLeaderboard();
  if (leaderboard.length < MAX_ENTRIES) return true;
  return score > leaderboard[leaderboard.length - 1].score;
}

export function clearLeaderboard() {
  localStorage.removeItem(LEADERBOARD_KEY);
}
