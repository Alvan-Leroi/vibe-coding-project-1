const passions = [
  {
    tag: "01",
    title: "Marvel Rivals — Competitive Play",
    description:
      "Climbing ranks, learning hero matchups, and obsessing over team comps. The same instinct I bring to a clutch teamfight goes into every interface I ship.",
  },
  {
    tag: "02",
    title: "Game Feel & Interaction",
    description:
      "Frame-perfect feedback, satisfying micro-animations, snappy input response. Great UI should feel as good as landing a perfect combo.",
  },
  {
    tag: "03",
    title: "Visual Effects & Motion",
    description:
      "Particle trails, ability VFX, screen shake on impact. I love translating that energy into web motion — subtle, purposeful, alive.",
  },
];

const projects = [
  { tag: "01", name: "Rivals Tracker", role: "Frontend · UI/UX", year: "2025",
    description: "A stat-tracking dashboard for Marvel Rivals — hero win rates, role synergy heatmaps, and live match overlays built for clarity at a glance.",
    stack: ["React", "TanStack Query", "Framer Motion"] },
  { tag: "02", name: "Combo Lab", role: "Frontend · Motion", year: "2025",
    description: "An interactive playground for fighting-game combos. Frame-data scrubber, input visualizer, and shareable combo cards with cinematic transitions.",
    stack: ["TypeScript", "Canvas", "GSAP"] },
  { tag: "03", name: "LFG Lobby", role: "Full-stack · Realtime", year: "2024",
    description: "A looking-for-group platform with live lobbies, voice-room hooks, and rank-based matching. Designed to feel less like a form and more like a game.",
    stack: ["React", "WebSockets", "Tailwind"] },
  { tag: "04", name: "Pixel Press", role: "Frontend · Editorial", year: "2024",
    description: "A long-form gaming magazine template — typography-first, generous whitespace, and reading-progress motion that respects the writing.",
    stack: ["Astro", "MDX", "View Transitions"] },
];

// Render passion cards
const passionEl = document.getElementById("passion-cards");
passionEl.innerHTML = passions.map(p => `
  <article class="card">
    <div class="card-blur"></div>
    <span class="tag">${p.tag}</span>
    <h3>${p.title}</h3>
    <p>${p.description}</p>
  </article>
`).join("");

// Render projects
const projectEl = document.getElementById("project-list");
projectEl.innerHTML = projects.map(p => `
  <li class="project">
    <span class="tag">${p.tag}</span>
    <div>
      <h3>${p.name}</h3><span class="role">${p.role}</span>
      <p class="desc">${p.description}</p>
      <div class="stack">${p.stack.map(s => `<span class="chip-sm">${s}</span>`).join("")}</div>
    </div>
    <span class="year">${p.year}</span>
  </li>
`).join("");

// Year
document.getElementById("year").textContent = new Date().getFullYear();
