export const WORDS = [
  "apple", "banana", "bicycle", "blanket", "bridge", "butterfly", "camera",
  "candle", "castle", "cheese", "circus", "compass", "desert", "diamond",
  "dolphin", "elephant", "engine", "forest", "garden", "giraffe", "guitar",
  "hammer", "harbor", "island", "jacket", "jungle", "kitchen", "ladder",
  "lantern", "library", "mango", "market", "mirror", "monkey", "mountain",
  "notebook", "ocean", "orange", "painter", "pencil", "penguin", "pillow",
  "planet", "pocket", "puzzle", "rabbit", "rainbow", "river", "rocket",
  "saddle", "school", "shadow", "silver", "spider", "sunflower", "teacher",
  "thunder", "tiger", "tunnel", "umbrella", "village", "violin", "volcano",
  "wallet", "window", "winter", "wizard", "yellow", "zebra",
];

// Picks a random word, never the same one twice in a row.
export function randomWord(previous) {
  const pool = WORDS.filter((w) => w !== previous);
  return pool[Math.floor(Math.random() * pool.length)];
}
