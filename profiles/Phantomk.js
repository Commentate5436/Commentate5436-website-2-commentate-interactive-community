// GUEST PROFILE — duplicate this file to create another account.
export default {
  // Identity
  id: "Phantomk",
  username: "Phantom K",
  displayName: "Phantomk",
  avatar: "assets/Phantomk.jpg",
  profileBackground: "assets/", // Optional image URL/path shown behind the profile card.
  bio: "Music my heart up",

  // Name badge (set badge to "" to hide it)
  badge: "Co-worker,verified",
  badgeImage: "",
  verified: true,
  verifiedImage: "Badges/verified.png",
  
  // Member badges: replace an id or image path to display a badge next to verified.
  badges: [
    { id: "you-been-here", name: "You Been Here Long Enough", image: "Badges/You Been Here Long Enough.webp" },
    { id: "in-your-prime", name: "IN YOU'RE PRIME", image: "Badges/IN YOU'RE PRIME.webp" },
    { id: "mt", name: "MUSIC-ARTIST", image: "Badges/MT!.png" },
    { id: "", name: "", image: "" },
    { id: "", name: "", image: "" },
    { id: "", name: "", image: "" },
    { id: "", name: "", image: "" },
    { id: "", name: "", image: "" },
    { id: "", name: "", image: "" },
    { id: "", name: "", image: "" }
  ],

  // Music / artist details
  artist: true,
  musicName: "MorningJ-SON, Heartless",

  // Account permissions and limits
  canPost: true,
  canEditOwn: false,
  maxPosts: 10,
  maxComments: 10,
  followers: 890389,
  profileCardEffects: { moonydays: false, festiveBatHood: false, angelicLight: false, deadRose: false },
  presence: "random",
  usernameEffect: { enabled: true, badgeOfHonor: false, duration: 2.4, colors: ["#ffffff", "#101116", "#ffffff"] }
};
