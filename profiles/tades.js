// GUEST PROFILE — duplicate this file to create another account.
export default {
  // Identity
  id: "tades",
  username: "ashentades",
  displayName: "A-SHEN-TADES",
  avatar: "assets/tades.jpg",
  profileBackground: "assets/", // Optional image URL/path shown behind the profile card.
  bio: "",

  // Name badge (set badge to "" to hide it)
  badge: "verified",
  badgeImage: "",
  verified: true,
  verifiedImage: "Badges/verified.png",
  
  // Member badges: replace an id or image path to display a badge next to verified.
  badges: [
    { id: "you-been-here", name: "You Been Here Long Enough", image: "Badges/You Been Here Long Enough.webp" },
    { id: "in-your-prime", name: "IN YOU'RE PRIME", image: "Badges/IN YOU'RE PRIME.webp" },
    { id: "moony-lights", name: "Moony Lights", image: "Badges/MoonyLights.png" },
    { id: "festive-bat-hood", name: "Festive Bat Hood", image: "Badges/FeestiveBatHood.png" },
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
  followers: 1875442,
  profileCardEffects: { moonydays: false, festiveBatHood: false, angelicLight: false, deadRose: false },
  presence: "online",
  usernameEffect: { enabled: true, badgeOfHonor: false, colors: ["#FAF0BE", "#101116", "#ffffff"] }
};
