// GUEST PROFILE — duplicate this file to create another account.
export default {
  // Identity
  id: "Spushhhh",
  username: "Spushhhh.",
  displayName: "Spushhhh",
  avatar: "assets/Spushhhh.jpg",
  profileBackground: "assets/", // Optional image URL/path shown behind the profile card.
  bio: "Yeah Im spushing yo body.. yeah.. Im spushhin yo body",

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
  musicName: "Last School, Shadded",

  // Account permissions and limits
  canPost: true,
  canEditOwn: false,
  maxPosts: 10,
  maxComments: 10,
  followers: 889083,
  profileCardEffects: { moonydays: false, festiveBatHood: false, angelicLight: false, deadRose: false },
  presence: "random",
  usernameEffect: { enabled: true, badgeOfHonor: false, duration: 2.4, colors: ["#ff9e4f", "#101116", "#ffffff"] }
};
