// GH uses emojis like :white_check_mark: for a variety of purposes
// which cannot be directly mapped to Unicode emojis
// This is just a rough mapping of GitHub emoji shortcodes to their Unicode counterparts

// Common GitHub emoji shortcodes mapping found online
const emojiMap: Record<string, string> = {
  // Checkmarks and crosses
  white_check_mark: "✅",
  heavy_check_mark: "✔️",
  x: "❌",
  heavy_multiplication_x: "✖️",
  negative_squared_cross_mark: "❎",

  // Hearts
  heart: "❤️",
  blue_heart: "💙",
  green_heart: "💚",
  yellow_heart: "💛",
  purple_heart: "💜",
  black_heart: "🖤",
  orange_heart: "🧡",
  white_heart: "🤍",
  sparkling_heart: "💖",

  // Common symbols
  star: "⭐",
  rocket: "🚀",
  fire: "🔥",
  sparkles: "✨",
  zap: "⚡",
  bulb: "💡",
  tada: "🎉",
  warning: "⚠️",
  construction: "🚧",
  pencil2: "✏️",
  pencil: "✏️",
  memo: "📝",
  book: "📖",
  books: "📚",
  link: "🔗",
  art: "🎨",
  bug: "🐛",
  hammer: "🔨",
  wrench: "🔧",
  gear: "⚙️",
  package: "📦",
  lock: "🔒",
  unlock: "🔓",
  key: "🔑",
  shield: "🛡️",

  // Tech and code
  computer: "💻",
  keyboard: "⌨️",
  globe_with_meridians: "🌐",
  satellite: "🛰️",
  chart_with_upwards_trend: "📈",
  chart_with_downwards_trend: "📉",

  // People and gestures
  wave: "👋",
  raised_hands: "🙌",
  clap: "👏",
  point_right: "👉",
  point_left: "👈",
  point_up: "☝️",
  thumbsup: "👍",
  "+1": "👍",
  thumbsdown: "👎",
  "-1": "👎",

  // Faces
  smile: "😄",
  grin: "😁",
  joy: "😂",
  wink: "😉",
  thinking: "🤔",
  sunglasses: "😎",

  // Nature
  seedling: "🌱",
  evergreen_tree: "🌲",
  deciduous_tree: "🌳",
  palm_tree: "🌴",
  cactus: "🌵",
  herb: "🌿",
  shamrock: "☘️",
  four_leaf_clover: "🍀",
};

// Converts GitHub emoji shortcodes (e.g., :white_check_mark:) to actual emojis
export const parseEmojis = (text: string | null): string => {
  if (!text) return "";

  return text.replace(/:([a-z0-9_+-]+):/g, (match, code) => {
    return emojiMap[code] || match;
  });
};
