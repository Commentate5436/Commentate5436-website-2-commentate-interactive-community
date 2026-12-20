// GUEST PROFILE — duplicate this file to create another account.
export default {
  // Identity
  id: "sunny",
  username: "SUNNY",
  displayName: "Sunny",
  avatar: "Profiles/SUNNY.jpg",
  profileBackground: "",
  bio: "",

  // Name badge (set badge to "" to hide it)
  badge: "",
  badgeImage: "",
  verified: true,
  verifiedImage: "Badges/verified.png",

  // Member badges: replace an id or image path to display a badge next to verified.
  badges: [
    { id: "mt", name: "MUSIC-ARTIST", image: "Badges/MT!.png" },
    { id: "you-been-here", name: "You Been Here Long Enough", image: "Badges/You Been Here Long Enough.webp" },
    { id: "in-your-prime", name: "IN YOU'RE PRIME", image: "Badges/IN YOU'RE PRIME.webp" },
    { id: "ANCIENT", name: "ANCIENT", image: "Badges/ANCIENT.png" },
    { id: "", name: "", image: "" },
    { id: "", name: "", image: "" },
    { id: "", name: "", image: "" },
    { id: "", name: "", image: "" },
    { id: "", name: "", image: "" },
    { id: "", name: "", image: "" }
  ],
  // Music / artist details
  artist: true,
  musicName: "",

  // Account permissions and limits
  canPost: true,
  canEditOwn: false,
  maxPosts: 10,
  maxComments: 10,
  followers: 0,
  profileCardEffects: { moonydays: false, festiveBatHood: false, angelicLight: false, deadRose: false },
  presence: "random",
  usernameEffect: { enabled: true, badgeOfHonor: false, duration: 2.4, colors: ["#ff9e55", "#101116", "#ffffff"] }
};
