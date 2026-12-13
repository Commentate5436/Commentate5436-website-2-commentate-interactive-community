// OWNER PROFILE — edit the values in this file to customize this account.
export default {
  // Identity
  id: "viewer",
  username: "You.",
  displayName: "viewer",
  avatar: "assets/Viewer.png",
  profileBackground: "", // Optional image URL/path shown behind the profile card.
  bio: "This is your own private account.",

  // Name badge (set badge to "" to hide it)
  badge: "Just vieewing",
  badgeImage: "✦",
  verified: false,
  verifiedImage: "Badges/verified.png",
  
  // Member badges: replace an id or image path to display a badge next to verified.
  badges: [
    { id: "", name: "", image: "" },
    { id: "", name: "", image: "" },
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
  musicName: "Commentate Radio",

  // Account permissions and limits
  canPost: false,
  canEditOwn: false,
  maxPosts: 10,
  maxComments: 10,
  followers: 890,
  profileCardEffects: { moonydays: false, festiveBatHood: false },
  usernameEffect: { enabled: false, colors: ["#ff3158", "#101116", "#ffffff"] }
};
