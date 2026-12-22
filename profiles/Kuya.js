// GUEST PROFILE — duplicate this file to create another account.
export default {
  // Identity
  id: "kuya",
  username: "Kuya",
  displayName: "Kuya",
  avatar: "assets/Kuya_pfp.jpg",
  profileBackground: "assets/kuya background.gif", // Optional image URL/path shown behind the profile card.
  bio: "Being yourself is more Attractive than being someone you're not.",

  // Name badge (set badge to "" to hide it)
  badge: "Leader",
  badgeImage: "",
  verified: true,
  verifiedImage: "Badges/verified.png",
  
  // Member badges: replace an id or image path to display a badge next to verified.
  badges: [
    { id: "you-been-here", name: "You Been Here Long Enough", image: "Badges/You Been Here Long Enough.webp" },
    { id: "in-your-prime", name: "IN YOU'RE PRIME", image: "Badges/IN YOU'RE PRIME.webp" },
    { id: "ANCIENT", name: "ANCIENT", image: "Badges/ANCIENT.png" },
    { id: "commentate-admin", name: "commentate-admin", image: "Badges/Commentate_admin.png" },
    { id: "moony-lights", name: "Moony Lights", image: "Badges/MoonyLights.png" },
    { id: "festive-bat-hood", name: "Festive Bat Hood", image: "Badges/FeestiveBatHood.png" },
    { id: "Hons", name: "Hons Member", image: "Badges/Hons.png" },
    { id: "licensed", name: "Licensed Venter", image: "VFX/Correct.png" },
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
  followers: 7890,
  profileCardEffects: { moonydays: false, festiveBatHood: false, angelicLight: false },
  presence: "online",
  usernameEffect: { enabled: true, badgeOfHonor: false, colors: ["#4c6dff", "#101116", "#ffffff"] }
};
