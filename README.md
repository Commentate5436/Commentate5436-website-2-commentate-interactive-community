# Commentate for GitHub

A self-contained, script-controlled neon community feed prototype. The visual design is intentionally kept as-is.

## Run it
Install the project's npm dependencies (there are currently none):
- `npm install`

Start the local server:
- `npm start`
- Then visit `http://localhost:8000`

## Easy customization

### Accounts — one file per account
Edit `profiles/viewer.js` or `profiles/morning.js`. Each file has clearly separated sections for identity, avatar, profile background, badge, music/artist details, permissions, and limits. To add an account, duplicate a profile file, edit its values, then add its import and profile entry near the top of `app.js`.

- `profileBackground`: optional image URL or path, such as `assets/my-profile-bg.jpg`.
- `badge` and `badgeImage`: badge text and icon shown beside the account name and on its comments. Set `badge: ""` to hide it. Set `verified: true` to show the verification image from `assets/verified.png`.
- `musicName`: the artist / music owner label used by the music player.
- `usernameEffect`: set `enabled: true` to animate the username through the listed color shades.
- `presence`: use `"random"` for occasional online/offline changes, `"online"` to stay online, or `"offline"` to stay offline. The floating People Online panel lists every registered account with its badges.

### Vibe color
Edit the `name` and `color` values at the top of `vibe.js` to change the site's Vibe. The script applies it automatically when the page loads; there is no website setting or extra button. For an immediate change in the browser console, call `applyVibe("NEON BLUE", "#168bff")` with your own name and 3- or 6-digit hex color.

### Posts — each post has its own settings
Edit `data/content.js`. Each post contains its own text, media, reactions, comments, and a `settings` section:
- `visibleComments`: number of comments shown to spectators.
- `commentsEnabled`: set to `false` to turn comments off for that post.
- `reactionsEnabled`: reserved per-post switch for post reactions.

Each comment has its own `profileId`, text, optional image, and `reactions` object. Use the plus reaction buttons on posts or comments to pick a GIF or image from `reacts/`; existing reaction totals remain visible. Add new image filenames to `reacts/reactions.js` to make them selectable.

Posts created in the local `npm start` preview are added to the top of `data/content.js`. New comments and reactions are saved in `data/activity.json`. Commit and publish both files to include them on the public static website; the public static site cannot save new activity itself.

### Clubs
Club names, background and profile images, verification, members, following, likes, and reaction totals are configured in `clubs/clubs.js`. The images are in `clubs png/`. Following and other large counts display in compact form (for example `890K` or `9.8B`).

Feed videos include seeking, rewind, stop/reset, playback speed, and fullscreen controls.

### General feed settings
At the bottom of `data/content.js`, change the default feed limits, admin PIN, site name, and other feed settings.

## Spectator and admin access
- Visitors have no account and are spectators: they can view the feed and profiles but cannot post or comment.
- Select People Online below Clubs, or use the people icon in the top bar, to open the draggable, resizable account roster.
- To add an account, duplicate a profile file, then add its import and profile entry near the top of `app.js`.
- After unlocking admin access, use the rotating-arrow button beside the star to choose an account. The star posts as that account, and new comments use it too; the plus button still posts as the site owner.
- Admin PIN: `723X`.

## Important security note
This is a front-end prototype. The PIN and content are shipped to the browser, so this is not secure authentication. For a public GitHub Pages deployment, use a backend (for example Supabase/Firebase) with server-side authorization before allowing real users to post, edit, follow, or moderate.
Keep the `npm start` preview port private: its local save endpoint uses the same PIN that is visible in the site source.

## Music
The music owner / artist name comes from `profiles/viewer.js` (`musicName`). Track files and titles are listed in `app.js` in the `tracks` array.

Posts, new comments, and emoji reactions are saved when using `npm start`. Editing or deleting existing posts or comments, and post likes, still last only for the current browser session.


## Publishing an update notice
Whenever you publish a new website update, change the `version` value in
`version.json` (for example, from `1.0.1` to `1.0.2`) before committing to GitHub.
Visitors who already have Commentate open are checked every 60 seconds and see
the blue-and-white update notice when the version changes. They can click
**REFRESH WEBSITE** to load the newest version. The website never forces a
refresh without their consent.

 {
    id: "p1795288136126",
    profileId: "geekbar",
    text: "JIP JIP SANWITCH",
    date: "2026-11-21T20:00:00.000Z",
    image: "memes/JIPPOST.jpeg",
    video: "",
    likes: 9800000000,
    reactions: { "💀": 3400000000, "😂": 2300000000, "🔥": 1800000000, "😭": 1200000000, "😳": 1100000000 },
    settings: { visibleComments: 20, commentsEnabled: true, reactionsEnabled: true },
    comments: [
      { id: "c145", profileId: "kuya", text: "WTF IS GOING ON IN COMMENTATE.", image: "", likes: 980000000, reactions: { "💀": 620000000, "😂": 240000000 } },
    ]
  },


{
    id: "p-new-years-awards",
    profileId: "viewer",
    text: `🎉 The New Year's Awards are back! 🎉

After so many years, we're thrilled to bring back this classic tradition! This year, we're celebrating the people who make this community what it is by handing out special trophies based on how long you've been with us.

Just to be clear: these trophies aren't just for show - they are prestigious badges of honor, and each one is super valuable. Thank you for sticking with us through the years. We can't wait to celebrate you!`,
    date: "2026-12-15T18:00:00.000Z",
    image: "",
    video: "",
    likes: 90000,
    reactions: {
      "No copy.gif": 48600,
      "ASSHOLE.webp": 32100,
      "wowwiieee.webp": 27400,
      "Nod.gif": 18900,
      "🥂": 15500
    },
    settings: { visibleComments: 38, commentsEnabled: true, reactionsEnabled: true },
    comments: [
      { id: "nyawards-c2", profileId: "morning", text: "attend", image: "", likes: 3700, reactions: {} },
      { id: "nyawards-c3", profileId: "pezpez", text: "attend", image: "", likes: 3600, reactions: {} },
      { id: "nyawards-c4", profileId: "tades", text: "attend", image: "", likes: 3500, reactions: { "No copy.gif": 350 } },
      { id: "nyawards-c5", profileId: "tozi", text: "attend", image: "", likes: 3400, reactions: {} },
      { id: "nyawards-c6", profileId: "deserve", text: "attend", image: "", likes: 3300, reactions: { "ASSHOLE.webp": 300 } },
      { id: "nyawards-c7", profileId: "kuya", text: "attend", image: "", likes: 3200, reactions: { "Nod.gif": 380 } },
      { id: "nyawards-c8", profileId: "vamper", text: "attend", image: "", likes: 3100, reactions: {} },
      { id: "nyawards-c9", profileId: "geekbar", text: "attend", image: "", likes: 3000, reactions: { "wowwiieee.webp": 310 } },
      { id: "nyawards-c10", profileId: "geenaploy", text: "attend", image: "", likes: 2900, reactions: {} },
      { id: "nyawards-c11", profileId: "onesways", text: "attend", image: "", likes: 2800, reactions: {} },
      { id: "nyawards-c12", profileId: "noteface", text: "attend", image: "", likes: 2700, reactions: { "No copy.gif": 290 } },
      { id: "nyawards-c13", profileId: "lisvi", text: "attend", image: "", likes: 2600, reactions: {} },
      { id: "nyawards-c14", profileId: "advise", text: "attend", image: "", likes: 2500, reactions: {} },
      { id: "nyawards-c15", profileId: "grandna", text: "attend", image: "", likes: 2400, reactions: { "ASSHOLE.webp": 270 } },
      { id: "nyawards-c16", profileId: "xkj", text: "attend", image: "", likes: 2300, reactions: {} },
      { id: "nyawards-c17", profileId: "lovya", text: "attend", image: "", likes: 2200, reactions: { "wowwiieee.webp": 260 } },
      { id: "nyawards-c18", profileId: "no-years", text: "attend", image: "", likes: 2100, reactions: {} },
      { id: "nyawards-c19", profileId: "sorowanai", text: "attend", image: "", likes: 2000, reactions: { "Nod.gif": 240 } },
      { id: "nyawards-c21", profileId: "leinber-mens", text: "attend", image: "", likes: 1800, reactions: {} },
      { id: "nyawards-c22", profileId: "morbidia", text: "attend", image: "", likes: 1700, reactions: {} },
      { id: "nyawards-c23", profileId: "henmaside", text: "attend", image: "", likes: 1600, reactions: {} },
      { id: "nyawards-c24", profileId: "moon", text: "attend", image: "", likes: 1500, reactions: { "No copy.gif": 220 } },
      { id: "nyawards-c25", profileId: "connie", text: "attend", image: "", likes: 1400, reactions: {} },
      { id: "nyawards-c26", profileId: "sports", text: "attend", image: "", likes: 1300, reactions: {} },
      { id: "nyawards-c27", profileId: "flipmoo", text: "attend", image: "", likes: 1200, reactions: { "wowwiieee.webp": 200 } },
      { id: "nyawards-c28", profileId: "pixkurin", text: "attend", image: "", likes: 1100, reactions: {} },
      { id: "nyawards-c29", profileId: "linneyconzi", text: "attend", image: "", likes: 1000, reactions: {} },
      { id: "nyawards-c30", profileId: "plasx", text: "attend", image: "", likes: 950, reactions: {} },
      { id: "nyawards-c31", profileId: "veil-and-vice", text: "attend", image: "", likes: 900, reactions: {} },
      { id: "nyawards-c32", profileId: "anchor", text: "attend", image: "", likes: 850, reactions: {} },
      { id: "nyawards-c33", profileId: "hazelshoneyroom", text: "attend", image: "", likes: 800, reactions: {} },
      { id: "nyawards-c34", profileId: "angel", text: "attend", image: "", likes: 750, reactions: {} },
      { id: "nyawards-c35", profileId: "Spushhhh", text: "attend", image: "", likes: 700, reactions: {} },
      { id: "nyawards-c36", profileId: "Phantomk", text: "attend", image: "", likes: 650, reactions: {} },
      { id: "nyawards-c37", profileId: "donni", text: "attend", image: "", likes: 600, reactions: {} },
      { id: "nyawards-c38", profileId: "Porddie", text: "attend", image: "", likes: 550, reactions: {} }
    ]
  },