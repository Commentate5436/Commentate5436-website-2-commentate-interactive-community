// GUEST PROFILE — duplicate this file to create another account.
export default {
  // Identity
  id: "pezpez",
  username: "PezPez",
  displayName: "Pezxack",
  avatar: "assets/anime.gif",
  profileBackground: "assets/", // Optional image URL/path shown behind the profile card.
  bio: "Bomb his ass fr.",

  // Name badge (set badge to "" to hide it)
  badge: "verified",
  badgeImage: "KKG!",
  verified: true,
  verifiedImage: "Badges/verified.png",
  
  // Member badges: replace an id or image path to display a badge next to verified.
  badges: [
    { id: "you-been-here", name: "You Been Here Long Enough", image: "Badges/You Been Here Long Enough.webp" },
    { id: "in-your-prime", name: "IN YOU'RE PRIME", image: "Badges/IN YOU'RE PRIME.webp" },
    { id: "", name: "", image: "" },
    { id: "", name: "", image: "" },
    { id: "", name: "", image: "" },
    { id: "", name: "", image: "" },
    { id: "", name: "", image: "" },
    { id: "", name: "", image: "" },
    { id: "", name: "", image: "" },
    { id: "", name: "", image: "" }
  ],

  // Music / artist details
  artist: false,
  musicName: "Loze gaze.",

  // Account permissions and limits
  canPost: true,
  canEditOwn: false,
  maxPosts: 10,
  maxComments: 10,
  followers: 789902,
  profileCardEffects: { moonydays: false, festiveBatHood: false, angelicLight: false, deadRose: false },
  presence: "random",
  usernameEffect: { enabled: false, colors: ["#ff3158", "#101116", "#ffffff"] }
};
