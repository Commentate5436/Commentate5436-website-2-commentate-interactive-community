// GUEST PROFILE — duplicate this file to create another account.
export default {
  // Identity
  id: "morning",
  username: "MoringShedding_grey",
  displayName: "Morning",
  avatar: "assets/orange-pfp-pinterest-6-1.jpg.webp",
  profileBackground: "assets/thumb-1920-1058375.jpg", // Optional image URL/path shown behind the profile card.
  bio: "Collecting little moments.",

  // Name badge (set badge to "" to hide it)
  badge: "Co-Worker",
  badgeImage: "Artist",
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
  artist: true,
  musicName: "Loze gaze.",

  // Account permissions and limits
  canPost: true,
  canEditOwn: false,
  maxPosts: 10,
  maxComments: 10,
  followers: 934890,
  profileCardEffects: { moonydays: false, festiveBatHood: false, angelicLight: false, deadRose: false },
  presence: "random",
  usernameEffect: { enabled: false, colors: ["#ff3158", "#101116", "#ffffff"] }
};
