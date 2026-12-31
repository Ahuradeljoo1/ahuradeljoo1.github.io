/* =====================================================================
   AHURA PORTFOLIO — SETTINGS
   This is the only file you normally need to edit.

   Rules:
   - Keep text inside quotes "like this".
   - Separate items with commas.
   - Save, then refresh the browser.

   Note: the title and link-preview (LinkedIn) tags live in the <head>
   of index.html, because social networks do not run JavaScript.
   ===================================================================== */

const portfolioConfig = {
  // ---------- Basic information ----------
  name: "Ahura",
  title: "AI Engineer | AI Agent Developer | Cybersecurity Enthusiast",

  // ---------- Hero (top of the page) ----------
  label: "AI Engineer / Problem Solver",
  // Each entry is one line of the big headline. The last line is highlighted.
  headline: ["Building Intelligent Systems.", "Solving Real Problems."],
  description:
    "I build intelligent AI-powered solutions, develop autonomous AI agents, and solve real-world problems using modern AI technologies. My technical interests include LLMs, VLMs, RAG systems, and AI agent architectures. I am also expanding my expertise in cybersecurity, penetration testing, and Red Team operations.",

  // ---------- Profile picture ----------
  // Put your photo in the "assets" folder. Portrait shape (4:5) looks best.
  // Use a relative path (no leading "/"), so it works on GitHub Pages.
  profileImage: "assets/profile.webp",
  profileImageAlt: "Portrait of Ahura",

  // ---------- "Open to opportunities" badge ----------
  availability: {
    enabled: false, // change to true to show it
    text: "Open to opportunities",
  },

  // ---------- About ----------
  about:
    "I'm passionate about building practical technology that solves meaningful problems. My primary focus is artificial intelligence, intelligent automation, and AI-powered agents. I also have a growing focus on offensive security, penetration testing, and Red Team methodologies.",

  // ---------- Expertise cards ----------
  // icon: "ai", "security" or "code". accent: "blue" or "purple".
  expertise: [
    {
      title: "Artificial Intelligence",
      icon: "ai",
      accent: "blue",
      skills: [
        "Large Language Models (LLMs)",
        "Vision Language Models (VLMs)",
        "Retrieval-Augmented Generation (RAG)",
        "AI Agents",
        "AI-powered automation",
        "Intelligent problem solving",
      ],
    },
    {
      title: "Cybersecurity",
      icon: "security",
      accent: "purple",
      skills: [
        "Penetration Testing",
        "Red Team Operations",
        "Security Assessment",
        "Offensive Security",
      ],
    },
  ],

  // ---------- Connect section ----------
  connectText:
    "Interested in AI, intelligent systems, or cybersecurity? Feel free to connect.",

  // ---------- Social links ----------
  // IMPORTANT: these are PLACEHOLDERS. Replace them with your real links.
  //   Add:    copy one { ... } block and edit it
  //   Remove: delete its block
  //   Hide:   set enabled: false
  // "id" picks the icon: github, linkedin, telegram, x, email,
  // youtube, instagram, website. Any other id gets a generic link icon.
  // Links must start with https://  http://  mailto:  or  tel:
  socials: [
    { id: "github",   name: "GitHub",   username: "ahura-git",         url: "https://github.com/ahura-git",                enabled: true },
    { id: "linkedin", name: "LinkedIn", username: "ahura-linkedin",    url: "https://www.linkedin.com/in/ahura-linkedin",  enabled: true },
    { id: "telegram", name: "Telegram", username: "ahura",             url: "https://t.me/ahura",                          enabled: true },
    { id: "x",        name: "X",        username: "ahura",             url: "https://x.com/ahura",                         enabled: true },
    { id: "email",    name: "Email",    username: "hello@example.com", url: "mailto:hello@example.com",                    enabled: true },
  ],

  // ---------- Footer ----------
  footer: {
    text: "© 2026 Ahura. Built with curiosity.",
    showSocials: true,
  },
};
