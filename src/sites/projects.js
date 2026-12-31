const projects = [
  {
    slug: "urbanlabs",
    name: "UrbanLabs",
    type: "App",
    site: "https://urbanlabs.fyi",
    description:
      "Find affordable in-person courses and workshops from local community organizations in Spanish cities.",
    color: "#8fb4ff",
    icon: "M12 21C7 15 5 12 5 9A7 7 0 0 1 19 9C19 12 17 15 12 21ZM12 9H12.1",
    guide: "Find a course near you",
    intro:
      "UrbanLabs gathers courses and workshops from civic and community centres, so you can compare them in one place.",
    highlights: [
      "Covers Barcelona, El Prat de Llobregat, Girona and Zaragoza.",
      "Search by topic, centre, weekday, time of day and price.",
      "Every course links to the organizer’s own listing, where you book.",
      "Available in Spanish and Catalan.",
    ],
    outcome:
      "UrbanLabs is free and open source. It does not take bookings or payments.",
  },
  {
    slug: "feednation",
    name: "FeedNation",
    type: "App",
    closed: true,
    site: "https://feednation.fyi",
    description:
      "Read blogs, news and podcasts in a free RSS reader, and share the best items with friends.",
    color: "#ff8a3d",
    icon: "M5 5a14 14 0 0 1 14 14M5 11a8 8 0 0 1 8 8M6 18h.1",
    guide: "Read the web together",
    intro:
      "FeedNation brings the blogs, news sites and podcasts you follow into one reader, then lets you talk about them with a few friends.",
    highlights: [
      "Paste a site’s address and FeedNation finds its feed.",
      "Sort feeds into folders, use keyboard shortcuts and play podcast episodes.",
      "Share an item with a note, with all your followers or only a group.",
      "Import your feeds from another reader with an OPML file, and export them whenever you like.",
    ],
    outcome:
      "FeedNation is free and invite-only for now. You need an invite link from someone who uses it to create an account.",
  },
  {
    slug: "simroma",
    name: "SimRoma",
    type: "Game",
    repo: "theletterf/annamo",
    site: "https://simroma.com",
    description:
      "Explore the center of Rome in your browser, on foot, by bike, scooter or car.",
    color: "#f0687c",
    icon: "M3 21V11A9 9 0 0 1 21 11V21M8 21V14A4 4 0 0 1 16 14V21M2 21H22",
    guide: "Ride through Rome in your browser",
    intro:
      "SimRoma is a 3D prototype of the center of Rome, made from open data. There is nothing to install.",
    highlights: [
      "Go from St Peter’s to the Colosseum, and on to San Giovanni, the Garbatella, the Appia, Monte Mario, Pigneto and the EUR.",
      "Travel on foot or by bike, scooter or car.",
      "Runs on Annamo, the open source engine behind SimBarna, the original game set in Barcelona.",
    ],
    outcome:
      'Annamo and <a href="https://simbarna.com">SimBarna</a> are by <a href="https://github.com/theletterf">theletterf</a>. SimRoma is independent and not affiliated with the city or its transport operators.',
  },
  {
    slug: "storylined",
    name: "Storylined",
    type: "App",
    closed: true,
    site: "https://storylined.fyi",
    description:
      "Follow films, series, books and comics that share a story in the right order, as a checklist.",
    color: "#8aa8ff",
    icon: "M18 5H9a3.5 3.5 0 0 0 0 7h6a3.5 3.5 0 0 1 0 7H6M18 5h.1M12 12h.1M6 19h.1",
    guide: "Watch big stories in the right order",
    intro:
      "Pick an order, tick off each step as you go, and always know what comes next.",
    highlights: [
      "Sort by recommended order, story time or release date.",
      "Start with Star Wars, the Marvel Cinematic Universe, Discworld and many more.",
      "Write your own order, share it by link or publish it for everyone.",
      "Available in English, Spanish and Catalan.",
    ],
    outcome:
      "Your progress is saved in the browser. Sign in to keep it on every device.",
  },
];

export default {
  title: "Projects",
  label: "APPS AND GAMES",
  intro:
    "Apps and games by 8beets for finding courses, reading the web, exploring Rome and following big stories.",
  footer: "8beets projects",
  columns: 2,
  nav: [{ href: "https://oss.8beets.com", text: "Open source" }],
  // A golden beet, to tell this site apart from the pink one on oss.8beets.com.
  theme: {
    accent: "#ffb52e",
    soft: "#ffc761",
    hero: "#251a12",
    stars: ["#7a5426", "#ffd890", "#b5833f"],
    hills: ["#4a321c", "#3a2719", "#2a1d17", "#1b1514"],
    beet: ["#9a4d08", "#e08512", "#ffae2b", "#ffe0a0"],
  },
  projects,
};
