// GUEST PROFILE — duplicate this file to create another account.
export default {
  // Identity
  id: "deserve",
  username: "deserve",
  displayName: "deserve",
  avatar: "assets/images.jpg",  
  profileBackground: "assets/dersev.gif", // Optional image URL/path shown behind the profile card.
  bio: "",

  // Name badge (set badge to "" to hide it)
  badge: "Co-worker,verified",
  badgeImage: "Artist,",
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
  musicName: "Made Us.",

  // Account permissions and limits
  canPost: true,
  canEditOwn: false,
  maxPosts: 10,
  maxComments: 10,
  followers: 875789,
  profileCardEffects: { moonydays: false, festiveBatHood: false, angelicLight: false, deadRose: false },
  presence: "random",
  usernameEffect: { enabled: true, colors: ["#ff4d4d", "#101116", "#ffffff"] }
};
