const BADGES = {
  "you-been-here": {
    id: "you-been-here",
    name: "You Been Here Long Enough",
    image: "Badges/You Been Here Long Enough.webp"
  },
  "in-your-prime": {
    id: "in-your-prime",
    name: "IN YOU'RE PRIME",
    image: "Badges/IN YOU'RE PRIME.webp"
  },
  ANCIENT: {
    id: "ANCIENT",
    name: "ANCIENT",
    image: "Badges/ANCIENT.png"
  }
};

const EMPTY_BADGE = { id: "", name: "", image: "" };

export default function createAccount({ id, displayName, badgeId, colors, avatar }) {
  const badge = BADGES[badgeId];
  if (!badge) throw new Error(`Unknown badge: ${badgeId}`);
  if (!Array.isArray(colors) || colors.length !== 2) {
    throw new Error(`Account ${displayName} needs two custom colors.`);
  }

  return {
    id,
    username: displayName,
    displayName,
    avatar,
    profileBackground: "",
    bio: "",
    badge: "",
    badgeImage: "",
    verified: true,
    verifiedImage: "Badges/verified.png",
    badges: [
      badge,
      ...Array.from({ length: 9 }, () => ({ ...EMPTY_BADGE }))
    ],
    artist: false,
    musicName: "",
    canPost: true,
    canEditOwn: false,
    maxPosts: 10,
    maxComments: 10,
    followers: 0,
    profileCardEffects: { moonydays: false, festiveBatHood: false, angelicLight: false, deadRose: false },
    presence: "random",
    usernameEffect: {
      enabled: true,
      duration: 2.8,
      colors: [colors[0], "#101116", colors[1]]
    }
  };
}
