// EDIT YOUR WEBSITE HERE. Change only the text inside "quotes".
// Keep the quotes, commas and brackets. Pictures go in the "images" folder.

window.SITE = {

  // ==================== 1. BASICS ====================

  // Full server name
  name: "London Croydon Roleplay",

  // Short name (top left and footer)
  short: "UKCR",

  // Logo picture
  logo: "images/brand/ukcr-logo.webp",

  // Discord invite link
  discord: "https://discord.gg/ukcr",

  // ER:LC join code
  joinCode: "ukcrA/B",

  // Year started
  since: "2025",

  // Uptime stat
  uptime: "7 Days A Week",

  // Discord member count
  members: "13500",

  // Seasonal visual effect. Toggle enabled and choose winter, spring, summer, autumn, or none.
  seasonalEffect: { enabled: true, theme: "winter", density: 35 },

  // ==================== 2. HOME PAGE: top screen ====================

  // Big background picture
  hero: "images/home/home-hero.webp",

  // Line under the server name
  tagline: "Premier UK Roleplay",

  // Large text that lights up on scroll
  intro: "The largest European ER:LC Server. Fair staff, clear rules and scenes you can be apart of",

  // ==================== 3. HOME PAGE: photo gallery ====================

  // Each box has its OWN picture path: [picture, title, description].
  // Change the first value in any row to give that box a different image.
  gallery: [
    ["images/home/gallery-01-staff-on-duty.webp","On duty staff","Trained staff and mod calls that get answered."],
    ["images/home/gallery-02-life-in-croydon.webp","A day in the city","Events that bring everyone outside."],
    [
      "images/home/gallery-03-roleplay-scenes.webp",
      "Every role has a story",
      "Police, civilians and criminals share one city."
    ],
    [
      "images/home/gallery-04-civilian-life.webp",
      "Beyond the patrol",
      "Businesses, hangouts and late nights for civilian roleplay."
    ]
  ],

  // ==================== 4. HOME PAGE: banner and links ====================

  // Announcement picture, title and text
  banner: {
    "image": "images/home/announcement-banner.webp",
    "title": "Our latest partnership",
    "text": "UKCR x Melonly"
  },

  // Each: [button text, link]
  bannerButtons: [["See the partnership","#partnership"],["Explore our perks","#store"]],

  // Text under "Three ways in"
  waysIntro: "Join the team, check the logs or appeal an action.",

  // Each: [title, description, link]
  ways: [
    ["Apply for staff","Join the team that runs the server.","https://discord.gg/ukcr"],
    [
      "Appeal a Discord action",
      "Muted or banned?",
      "https://melonly.com/forms/7544402171924582400"
    ]
  ],

  // Social links ("#" = not set yet)
  socials: {
    "Discord": "https://discord.gg/ukcr",
    "Roblox": "https://www.roblox.com/communities/32429714/UKCR-UK-London-Croydon-Roleplay#!/about",
    "TikTok": "https://www.tiktok.com/@ukcr.rp",
  },

  // Name shown under each social
  handles: {"Discord":"discord.gg/ukcr","Roblox":"Official UKCR Roblox community","TikTok":"@ukcr.rp"},

  // Closing text at the bottom
  story: "Join the Discord to get your roles, meet the community and jump into a scene at anytime.",

  // ==================== 5. DEPARTMENTS ====================

  // Intro line
  deptIntro: "Each managed and monitored by server management.",

  // Each: [short code, name, description, status, picture]
  departments: [
    [
      "MET",
      "Metropolitan Police Service",
      "Arrest criminals, keep the streets of Croydon safe.",
      "Open",
      "images/departments/met-metropolitan-police.webp"
    ],
    ["LFB","London Fire Brigade","Respond to fires and save lives.","Open","images/departments/lfb-london-fire-brigade.jpg.webp"],
    [
      "NH",
      "National Highways",
      "Traffic control, roadworks and towing.",
      "Open",
      "images/departments/nh-national-highways.webp"
    ],
    [
      "CIV",
      "Civilian Businesses",
      "Run a business or work in the city.",
      "Open",
      "images/departments/civ-civilian-businesses.webp"
    ],
    [
      "MODP",
      "Ministry of Defence Police",
      "A specialist police service protecting the UK’s defence community, sites and assets.",
      "Open",
      "images/departments/modp-ministry-of-defence-police.webp"
    ],
    [
      "LAS",
      "London Ambulance Service",
      "Provide emergency medical response and patient care across London.",
      "Open",
      "images/departments/las-london-ambulance-service.webp"
    ],
    [
      "DVSA",
      "Driver & Vehicle Standards Agency",
      "Support road safety through vehicle standards, inspections and driver testing.",
      "Open",
      "images/departments/dvsa-driver-vehicle-standards-agency.webp"
    ],
    [
      "MRT",
      "Mountain Rescue Team",
      "Specialist search and rescue support in challenging environments.",
      "Open",
      "images/departments/mrt-mountain-rescue-team.webp"
    ],
    [
      "TFL",
      "Transport For London",
      "Support transport services and keep London moving.",
      "Open",
      "images/departments/tfl-transport-for-london.webp"
    ]
  ],

  // Optional custom square icon images for department cards (PNG, JPG or WebP).
  // Upload each image to the matching path. Leave "" to use the built-in symbol.
  departmentIcons: {
    "MET": "images/departments/icons/met-icon.webp",
    "LFB": "images/departments/icons/lfb-icon.webp",
    "NH": "images/departments/icons/nh-icon.webp",
    "CIV": "images/departments/icons/civ-icon.webp",
    "MODP": "images/departments/icons/modp-icon.webp",
    "LAS": "images/departments/icons/las-icon.webp",
    "DVSA": "images/departments/icons/dvsa-icon.webp",
    "MRT": "images/departments/icons/mrt-icon.webp",
    "TFL": "images/departments/icons/tfl-icon.webp"
  },

  // Set a separate Discord application link for each department.
  // Replace the new department URLs when their application links are ready.
  departmentApplyLinks: {
    "MET": "https://discord.gg/ukcrmet",
    "LFB": "https://discord.gg/jCJPWbY9A6",
    "NH": "https://discord.gg/mV4uj7VvuS",
    "CIV": "https://discord.gg/vmSvZymqxF",
    "MODP": "",
    "LAS": "",
    "DVSA": "",
    "MRT": "",
    "TFL": ""
  },

  // Optional public Discord/server links, one per department.
  // Leave blank until the department server link is ready.
  departmentServerLinks: {
    "MET": "",
    "LFB": "",
    "NH": "",
    "CIV": "",
    "MODP": "",
    "LAS": "",
    "DVSA": "",
    "MRT": "",
    "TFL": ""
  },

  // ==================== 6. ABOUT PAGE ====================

  // Top picture
  aboutImage: "images/about/about-hero.jpg.webp",

  // About your server
  about: "London Croydon Roleplay is the largest UK-themed roleplay server in all of ER:LC, dedicated to providing a realistic environment for every player. We bring the Croydon Borough to life with hundreds of custom uniforms and liveries, immersive roleplay, constant server events and realistic well-regulated departments like the Metropolitan Police Service and London Fire Brigade backed by daily full sessions.",

  // Each: [title, description]
  features: [
    ["Accounts", ["Discord login and Roblox verification", "Roleplay profiles with character switching", "DVLA licence lookup."]],
    ["Shifts", ["Start, pause and end shifts, with weekly quotas and leaderboards", "Auto shifts from in-game commands", "Leave of Absence, and quota strikes (MET & LFB)", "Mass and service shifts, with reminders"]],
    ["Staff and HR", ["Promotions, demotions, infractions and revokes", "Role backups and role-change logs", "Command and staff reviews, trainee pipeline", "Chain of command"]],
    ["Databases", ["Officer databases (MET, LFB) with warrant and collar numbers"]],
    ["Support", ["Multi-department tickets with web transcripts", "Applications portal and community config"]],
    ["Operations", ["CAD/FMS console with 999 call sync (MET & LFB only)", "Live map, units list with Green/Amber/Red status", "PNC search, warrants, BOLO and ANPR", "LFB radio and crewing, autopager, incident reports", "Dispatch, MDT and mafias are currently off"]],
    ["Game link", ["Live players and calls, in-game commands"]]
  ],

  // Text above the team
  teamIntro: "A small team that keeps the community thriving.",

  // One block per staff member
  team: [{"photo":"images/team/staff-01-ace-chairman.jpg","name":"Ace","role":"Chairman","bio":"Short bio."}],

  // "Help run the city" box
  help: {
    "title": "Help run the city",
    "text": "Members who meet our standards are invited to join the team.",
    "button": "Apply for staff",
    "url": "https://discord.gg/ukcr"
  },

  // ==================== 7. PERKS PAGE ====================

  // Headings and free perk cards
  perks: {
    "title": "Community perks",
    "sub": "Rewards for our boosters and active members.",
    "intro": "Unlocked through activity or by supporting the community on Discord.",
    "heading": "Earned, not purchased",
    "cards": [
      {
        "icon": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23d946ef'%3E%3Cpath d='M12 2 19 9 12 22 5 9Z'/%3E%3C/svg%3E",
        "name": "Server Booster",
        "badge": "Discord Boost",
        "color": "#d946ef",
        "text": "Your boost helps keep the community running.",
        "list": ["Exotic Car Permissions","Pistol Permissions","Image & GIF permissions","Early Previews","VC Soundboard Access","Exclusive Channels"],
        "more": ["Access to the VIP lounge"],
        "extra": []
      },
      {
        "icon": "",
        "name": "Active Roleplayer",
        "badge": "250 In-game hours",
        "color": "#34d399",
        "text": "Earned by playing on our server.",
        "list": ["Perk 1", "Perk 2"],
        "more": ["Add another perk here"],
        "extra": [["How to check", "Check yours with /playtime-me."]]
      }
    ]
  },

  // Store products: names match the Roblox store listings.
  ads: {
    "title": "Promote your community",
    "intro": "Choose the advertising service you want to purchase.",
    "items": [
      {
        "name": "Instant Post",
        "text": "Get a standard promotional post published in the advertisements channel.",
        "color": "#d63cf0",
        "link": "https://www.roblox.com/catalog/140610117935498/UKCR-Instant-Post"
      },
      {
        "name": "Priority Queue",
        "text": "Give your promotional post priority in the posting queue.",
        "color": "#7ef23a",
        "link": "https://www.roblox.com/catalog/89190580270734/UKCR-Priority-Queue"
      },
      {
        "name": "Custom Channel",
        "text": "Get a dedicated custom channel for your community promotion.",
        "color": "#38c8f0",
        "link": "https://www.roblox.com/catalog/73883062843564/UKCR-Custom-Channel"
      },
      {
        "name": "Here Ping",
        "text": "Promote your post with an @here notification.",
        "color": "#f0b84b",
        "link": "https://www.roblox.com/catalog/75843629310069/UKCR-Here-Ping"
      },
      {
        "name": "Everyone Ping",
        "text": "Promote your post with an @everyone notification.",
        "color": "#0a84ff",
        "link": "https://www.roblox.com/catalog/97380532917707/UKCR-Everyone-Ping"
      }
    ]
  },

  // Sponsored giveaway product.
  giveaways: {
    "title": "Sponsored Giveaway",
    "intro": "Sponsor a community giveaway to promote your community.",
    "items": [
      {
        "name": "Sponsored Giveaway",
        "text": "Sponsor a giveaway. You supply the prize and rules.",
        "color": "#0a84ff",
        "link": "https://www.roblox.com/catalog/125815439198337/UKCR-Sponsored-Giveaway"
      }
    ]
  },

  // "How claiming works" box. Each step: [title, description]
  claim: {
    "title": "How claiming works",
    "intro": "Every purchase is handled through a Discord ticket.",
    "steps": [
      ["Open a ticket","After buying the gamepass, open an ownership ticket in our Discord."],
      ["Share proof of purchase","Send a screenshot of the gamepass in your inventory."],
      ["Receive your purchase","The team then will set it up for you."]
    ]
  },

  // ==================== 8. PARTNERSHIP PAGE ====================

  partner: {
    name: "Melonly",
    image: "images/partners/melonly-feature-image.jp.webp",
    logo: "images/partners/melonly-logo.webp",
    subtitle: "Proud partners of London Croydon Roleplay.",
    intro: "We're proud to partner with Melonly, a platform built to help Roblox and ER:LC communities organise their teams, support their members and manage day-to-day server operations. Its connected tools bring moderation, staff activity, departments and community applications together, helping teams work from one organised place.",
    about: "Melonly combines a live Moderator Panel, Discord integration and ER:LC tools with resources for staff and community management. Staff can review player information, create and search moderation logs, view live game activity when the ER:LC integration is connected, and access key team tools without having to jump between multiple systems. Community members can also use supported features for verification, applications, appeals and playtime information.",
    highlights: [
      ["Moderation and player records", "The Moderator Panel brings player profiles, moderation logs and staff tools together. Teams can create, search and review records, helping staff keep decisions organised and easier to follow."],
      ["Staff activity and shifts", "Staff can start and end shifts, take breaks and review their activity. Melonly can track shift duration and activity requirements, with reports and leaderboards helping teams understand how their staff are contributing."],
      ["Applications and appeals", "Communities can build tailored application forms, review responses and manage their application process. Melonly also supports ban appeal forms, with configurable review stages and role actions."],
      ["Departments and roleplay tools", "Custom department rosters and department announcements help organise different teams. Its roleplay CAD and ER:LC tools can bring useful server information and staff workflows into the same platform."],
      ["Discord and ER:LC integration", "The Melonly Discord bot connects community workflows with Discord, including supported moderation, shift, verification and playtime commands. When an ER:LC server is connected, staff can access live player information, game logs and permitted server commands."]
    ],
    featureNote: "Available tools depend on the community's setup, connected integrations, permissions and Melonly plan. Not every feature is enabled on every server.",
    buttons: [
      ["Visit Melonly", "https://melonly.xyz"],
      ["More information", "https://discord.com/channels/1299037598500655145/1551173121502089246"]
    ],
    extraTitle: "Using Melonly with us",
    extraText: "Muted or banned? You can appeal a Discord action through our Melonly form.",
    signName: "Ace",
    signRole: "Community Owner"
  },

  // ==================== 9. FOOTER ====================

  // Text under the logo
  footerText: "Premier ER:LC roleplay with professional moderation.",

  // Extra credit line
  credit: "",

  // "Get involved" links
  links: {
    "Apply for staff": "https://discord.gg/ukcr",
    "Appeal a Discord action": "https://melonly.com/forms/7544402171924582400",
    "Partnership": "#partnership"
  },

  // Official policy pages: these links are the source of truth.
  legalUrls: { privacy: "https://api.ukcroydon.co.uk/privacy", terms: "https://api.ukcroydon.co.uk/terms" },

  // ==================== 10. LEGAL PAGES ====================

  // Top picture
  legalImage: "images/legal/legal-page-hero.jpg",

  // Date last updated
  updated: "31 December 2026",

  // Terms of Service. \n starts a new numbered line
  terms: {
    "summary": "The current Terms of Service are published at the official UKCR policy link below.",
    "sections": []
  },

  // Privacy Policy
  privacy: {
    "summary": "The current Privacy Policy is published at the official UKCR policy link below.",
    "sections": []
  },
};
