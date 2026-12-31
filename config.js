// Edit everything here. Put your pictures in an "images" folder.
window.SITE = {
  name: "London Croydon Roleplay", short: "UKCR", logo: "images/logo.png",
  discord: "https://discord.gg/ukcr", joinCode: "ukcrA/B", since: "2025", uptime: "7 Days A Week",
  tagline: "Premier UK Roleplay",
  intro: "The largest European ER:LC Server. Fair staff, clear rules and scenes you can be apart of",
  about: "London Croydon Roleplay is the largest UK-themed roleplay server in all of ER:LC, dedicated to providing a realistic environment for every player. We bring the Croydon Borough to life with hundreds of custom uniforms and liveries, innersive roleplay, constant server events and realistic well-regulated departments like the Metropolitan Police Service and London Fire Brigade backed by daily full sessions.",
  socials: { Discord: "https://discord.gg/ukcr", Roblox: "#", TikTok: "https://www.tiktok.com/@ukcr.rp", YouTube: "#" },
  hero: "images/hero.jpg",
  features: [["Automated voice dispatch","Describe your dispatch system here."],["Automated support","Describe your support tools here."]],
  gallery: [
    ["images/1.jpg", "On duty staff", "Trained staff and mod calls that get answered."],
    ["images/2.jpg", "A day in the city", "Events that bring everyone outside."],
    ["images/3.jpg", "Every role has a story", "Police, civilians and criminals share one city."]],
  departments: [
    ["MET", "Metropolitan Police Service", "Arrest criminals, keep the streets of Croydon safe.", "Open", "images/police.jpg"],
    ["LFB", "London Fire Brigade", "Respond to fires and save lives.", "Open", "images/fire.jpg"],
    ["NH", "National Highways", "Traffic control, roadworks and towing.", "Open", "images/nh.jpg"],
    ["CIV", "Civilian Businesses", "Run a business or work in the city.", "Open", "images/civ.jpg"]],
  members: "Amount",
  banner: { image: "images/banner.jpg", title: "Our latest partnership and membership", text: "Announce your news here." },
  ways: [["Apply for staff","Join the team that runs the server.","https://discord.gg/ukcr"],
         ["Appeal a Discord action","Muted or banned? Ask management to review it.","https://discord.gg/ukcr"]],
  perks: { title: "Community perks", sub: "Rewards for our boosters and active members.", intro: "Unlocked through activity or by supporting the community on Discord.", heading: "Earned, not purchased",
    cards: [
      { icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23d946ef'%3E%3Cpath d='M12 2 19 9 12 22 5 9Z'/%3E%3C/svg%3E", name: "Server Booster", badge: "Discord Boost", color: "#d946ef", text: "Your boost helps keep the community running.",
        list: ["Priority release for applications and events","Access to the VIP lounge","Image and stream permissions","Posting in media channels"], more: ["Add another perk here"],
        extra: [["Boosted once","What one boost unlocks."],["Boosted twice","What two boosts unlock."]] },
      { icon: "", name: "Active Roleplayer", badge: "In-game hours", color: "#34d399", text: "Earned by playing on our server.",
        list: ["Request game events","Exclusive chats"], more: ["Add another perk here"], extra: [["How to check","Explain how members see their hours."]] } ] },
  footerText: "Stress-free ER:LC roleplay with professional moderation.", credit: "",
  team: [{photo:"images/staff1.jpg",name:"Your name",role:"Management",bio:"Short bio."}],
  terms: { summary: "Plain-language summary of your terms.", sections: [["Acceptance","By using this site and our server you agree to these terms."],["Conduct","Follow our rules, Discord’s and Roblox’s."],["Purchases","Add your refund rules here."],["Contact","Open a ticket in our Discord."]] },
  privacy: { summary: "This site has no accounts or forms.", sections: [["What is collected","Our host may keep standard server logs, and fonts load from Google."],["Other services","Discord, Roblox and payment pages have their own policies."],["Contact","Open a ticket in our Discord."]] },
  faq: [["How do I join?", "Join the Discord and follow the welcome channel."],
        ["When is the server open?", "Put your hours here."]],
  links: { "Apply for staff": "https://discord.gg/yourcode", "Appeal a Discord action": "https://discord.gg/yourcode", "Share feedback": "https://discord.gg/yourcode", "Partnership": "https://discord.gg/yourcode" }
};

// Home, About and Departments extras
Object.assign(SITE, {
  aboutImage: "images/about.jpg",
  deptIntro: "Each managed and monitored by server management.",
  deptLinks: Object.fromEntries(SITE.departments.map(d => [d[0], [["Department Guidebook", SITE.discord], ["Department Discord", SITE.discord]]])),
  bannerButtons: [["See the partnership", SITE.discord], ["Explore our perks", "#store"]],
  waysIntro: "Join the team, check the logs or appeal an action.",
  handles: { Discord: "discord.gg/yourcode", Roblox: "Your group", TikTok: "@yourcity", YouTube: "@yourcity" },
  story: "Join the Discord to get your roles, meet the community and jump into a scene tonight.",
  questionsIntro: "The things new members ask most. Anything else, ask in our Discord.",
  teamIntro: "A small team that keeps the community thriving.",
  help: { title: "Help run the city", text: "Members who meet our standards are invited to join the team.", button: "Apply for staff", url: SITE.discord }
});

// Legal pages: each new line in a section becomes a numbered clause
Object.assign(SITE, { legalImage: "images/legal.jpg", updated: "31 December 2026" });
