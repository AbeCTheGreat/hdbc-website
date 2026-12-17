// ===== THE PRINTERS BADGES =====
// All the badges you can earn in the Paper Airplane Game.
// game.html gives them out, and badges.html shows them all.
// To add a badge: add a line here, then give it out in game.html with earn("your-id").
//   group = which section it shows up in on the Achievements page
const BADGES = [
  { id: "takeoff",   icon: "🛫", name: "Takeoff",        how: "Pass your first stack" },
  { id: "nightowl",  icon: "🦉", name: "Night Owl",      how: "Make it to night (20 points)" },
  { id: "coins",     icon: "🪙", name: "Coin Collector", how: "Grab 10 coins in one game" },
  { id: "powered",   icon: "⚡", name: "Powered Up",     how: "Grab 2 power-ups in one game" },
  { id: "loop",      icon: "🔄", name: "Loop Master",    how: "Score 20 with Looper" },
  { id: "fin",       icon: "🪽", name: "Fin-tastic",     how: "Score 20 with Sky Fin" },
  { id: "speed",     icon: "🚀", name: "Speed Demon",    how: "Score 40 with Sky Fin+" },
  { id: "allplanes", icon: "✈️", name: "Full Hangar",    how: "Unlock all 5 planes" },
  { id: "boss",      icon: "🐶", name: "Dog Dodger",     how: "Survive Biscuit the boss" },
  { id: "donut",     icon: "🍩", name: "Donut Dodger",   how: "Survive the Not Smart Cops" },
  { id: "challenge", icon: "📅", name: "Challenger",     how: "Finish a daily challenge" },
  { id: "skin",      icon: "🎨", name: "Fashion Flyer",  how: "Fly with a new skin" },
  { id: "antis",     icon: "🦗", name: "Bug Off!",       how: "Survive PrayingAntis" },
  { id: "shopper",   icon: "🛒", name: "Big Spender",    how: "Buy something in the Coin Shop" },
  { id: "storm",     icon: "⛈️", name: "Storm Chaser",   how: "Dodge 3 lightning bolts in one game" },
  { id: "space",     icon: "🚀", name: "Space Cadet",    how: "Find the secret level" },
  { id: "longshot",  icon: "🎯", name: "Long Shot",      how: "Score 50 in one game" },
  { id: "snowman",   icon: "⛄", name: "Snow Way!",      how: "Survive the giant snowman (winter only)" },
  { id: "rush",      icon: "👾", name: "Boss Rusher",    how: "Beat every boss in Boss Rush" },
  { id: "designer",  icon: "✏️", name: "Plane Designer", how: "Fly a plane you designed" },
  { id: "story",     icon: "📖", name: "Story Hero",     how: "Finish Chapter 1 of Story Mode" },
  { id: "buddy",     icon: "🐶", name: "Best Friends",   how: "Get a flying buddy" },
  { id: "dj",        icon: "🎶", name: "DJ",             how: "Pick a song in the jukebox" },
  { id: "turbo",     icon: "⚡", name: "Turbo Charged",  how: "Use 3 turbo boosts in one game" },
  { id: "diver",     icon: "🌊", name: "Deep Diver",     how: "Find the secret underwater world" },
  { id: "shark",     icon: "🦈", name: "Shark Bait",     how: "Survive the shark" },
  { id: "mission",   icon: "📋", name: "Mission Done",   how: "Finish a mission" },
  { id: "secret",    icon: "🤫", name: "Secret Agent",   how: "Find the website's secret code" },
  { id: "advent",    icon: "🎁", name: "Door Opener",    how: "Open a door on the Advent Calendar" },
  { id: "bandit",    icon: "🦝", name: "Gift Saver",     how: "Get your coins back from Bandit" },
  { id: "upgrade",   icon: "⬆️", name: "Upgraded",       how: "Buy an upgrade in the Coin Shop" },
  { id: "newyear",   icon: "🎆", name: "Happy New Year", how: "Play during New Year's week" },
  { id: "lava",      icon: "🌋", name: "Lava Lander",    how: "Find the secret volcano world" },
  { id: "rocks",     icon: "🪨", name: "Rock Dodger",    how: "Survive the volcano eruption" },
  { id: "ruby",      icon: "💎", name: "Ruby Rich",      how: "Grab 5 rubies in one game" },
  { id: "daily",     icon: "🎁", name: "Daily Visitor",  how: "Claim a daily reward" },
  { id: "streak3",   icon: "🔥", name: "On Fire",        how: "Come back 3 days in a row" },
  { id: "streak7",   icon: "📆", name: "Full Week",      how: "Come back 7 days in a row" },
  { id: "race",      icon: "🏁", name: "Checkered Flag", how: "Finish a race" },
  { id: "champ",     icon: "🥇", name: "Champion",       how: "Win a race" },
  { id: "legend",    icon: "🏆", name: "Race Legend",    how: "Win 5 races" },
  { id: "snowpro",   icon: "❄️", name: "Snow Pro",       how: "Score 15 in the Snowball Fight" },
  { id: "chapter2",  icon: "📗", name: "Chapter 2 Hero", how: "Finish Chapter 2 of Story Mode" },
  { id: "poo",       icon: "💩", name: "Poo Power",      how: "Hit a boss with the Poo Blaster" },
  { id: "lightson",  icon: "💡", name: "Lights On!",     how: "Beat Dr. Blackout" }
];

// Which section each badge goes in on the Achievements page
const BADGE_GROUPS = [
  { name: "✈️ Flying", ids: ["takeoff", "nightowl", "longshot", "coins", "powered", "storm", "turbo", "loop", "fin", "speed", "allplanes", "designer"] },
  { name: "👾 Bosses", ids: ["boss", "donut", "antis", "snowman", "bandit", "shark", "rocks", "lightson", "poo", "rush"] },
  { name: "🤫 Secrets", ids: ["space", "diver", "lava", "ruby", "secret"] },
  { name: "📖 Story and Racing", ids: ["story", "chapter2", "race", "champ", "legend"] },
  { name: "🛒 Shop and Style", ids: ["shopper", "upgrade", "buddy", "skin", "dj"] },
  { name: "📅 Come Back Often", ids: ["challenge", "mission", "daily", "streak3", "streak7"] },
  { name: "🎉 Specials", ids: ["advent", "newyear", "snowpro"] }
];
// Extra tips for the tricky ones
const BADGE_TIPS = {
  space: "Keep flying past 200 points...",
  diver: "A swirly portal 🌀 sometimes shows up after 30 points. Fly into it!",
  lava: "There are TWO secret portals. Keep looking!",
  secret: "Type the name of our company on your keyboard, on any page...",
  rush: "Beat every boss in Boss Rush without crashing.",
  poo: "Grab the 💩 power-up during a boss fight.",
  snowman: "Only in winter! Score 75.",
  bandit: "Only in winter! Score 125 and throw ❄️ snowballs at him.",
  advent: "Only in December!",
  newyear: "Only during New Year's week!",
  designer: "Draw your own plane in the Plane Designer, then fly it.",
  streak7: "Claim the Daily Reward 7 days in a row."
};
