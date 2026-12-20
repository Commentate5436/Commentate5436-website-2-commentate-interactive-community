// GUEST PROFILE — duplicate this file to create another account.
export default {
  // Identity
  id: "vamper",
  username: "Vamper_cause",
  displayName: "V4mper",
  avatar: "assets/Vamper.jpg",
  profileBackground: "assets/Vamper_background_image.webp",
  bio: "",

  // Name badge (set badge to "" to hide it)
  badge: "",
  badgeImage: "",
  verified: false,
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
  canEditOwn: true,
  maxPosts: 10,
  maxComments: 10,
  followers: 3896,
  profileCardEffects: { moonydays: false, festiveBatHood: false, angelicLight: false, deadRose: false },
  presence: "random",
  usernameEffect: { enabled: false, colors: ["#ff3158", "#101116", "#ffffff"] }
};
