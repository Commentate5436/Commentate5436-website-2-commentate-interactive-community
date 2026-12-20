// OWNER PROFILE — edit the values in this file to customize this account.
export default {
  // Identity
  id: "viewer",
  username: "Commentate",
  displayName: "Commentate",
  avatar: "assets/Viewer.png",
  profileBackground: "", // Optional image URL/path shown behind the profile card.
  bio: "This is the official Commentate account. This account is used to view the website and interact with the community.",

  // Name badge (set badge to "" to hide it)
  badge: "owner,verified",
  badgeImage: "✦",
  verified: true,
  verifiedImage: "Badges/verified.png",
  
  // Member badges: replace an id or image path to display a badge next to verified.
  badges: [
    { id: "you-been-here", name: "You Been Here Long Enough", image: "Badges/You Been Here Long Enough.webp" },
    { id: "in-your-prime", name: "IN YOU'RE PRIME", image: "Badges/IN YOU'RE PRIME.webp" },
    { id: "commentate-admin", name: "commentate-admin", image: "Badges/Commentate_admin.png" },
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
  musicName: "Commentate Radio",

  // Account permissions and limits
  canPost: false,
  canEditOwn: false,
  maxPosts: 10,
  maxComments: 10,
  followers: 890,
  profileCardEffects: { moonydays: false, festiveBatHood: false, angelicLight: false, deadRose: false },
  presence: "online",
  usernameEffect: { enabled: true, colors: ["#ff0000", "#101116", "#ff0000"] }
};
