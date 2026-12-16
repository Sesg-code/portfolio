"use strict";

// Smena previews are screenshots of the localised prototype.
function asset(file) {
  const localPreview = document.documentElement.lang === "en" && file.startsWith("smena-");
  return (localPreview ? "smena/" : "../assets/") + file;
}

const drive = {
  archive: "https://drive.google.com/drive/folders/1GD7richAuVzquZEyoKCftZpjn0hucLtD",
  piermont: "https://drive.google.com/drive/folders/1JPRvVuV0tZ7Y-0Tm8hJKCE-KzDk681cR",
  quarters: "https://drive.google.com/drive/folders/14Mmk68gjmIv_rKiJSDbaXtwifzkUnjTv",
  uncovered: "https://drive.google.com/drive/folders/1UVioJlYtgHmXjTcjFcrV5Nk6jdJIOAsi",
  banners: "https://drive.google.com/drive/folders/1yxUJ4zopBJJn9NZVqRQVPq3YZWJylfTu",
  plans: "https://drive.google.com/drive/folders/1m6F9QmaT6fv-OzVgDILQnTlmzCjepYFr",
  editorial: "https://drive.google.com/drive/folders/1KfHLdiZ7hUtb2SbYm8jNWS2oXA5aFLUu",
  social: "https://drive.google.com/drive/folders/1ThYZNukZW0AZG7SFNTZOfN4LvDTt3s_T",
  presentations: "https://drive.google.com/file/d/1-rJeHsimYKq2jqjbaaveE7kh1vyrmZpr/view?usp=drivesdk",
  commerce: "https://drive.google.com/file/d/1PS9D9flzxfQ4TiqVQx1voV3jumfzoF3D/view?usp=drivesdk",
  deck: "https://drive.google.com/file/d/1_tan_sy0XNmAxqtqLvBGDpUf9Jay_pat/view?usp=drivesdk",
  ufa: "https://drive.google.com/file/d/1cGiSSdA1Kkt5AIT0A5OdvMnjRAcRf-fs/view?usp=drivesdk",
  wipe: "https://drive.google.com/file/d/1dJKMsgDzSYFRI9nBd-xv2YtQ8QwTttSV/view?usp=drivesdk",
  posts: "https://drive.google.com/drive/folders/1oISeFQpZb22yWyqfYnKO_35WwFjpxIob",
};
const mail = "enikeev.alfred77@mail.ru";
const telegram = "https://t.me/iashka228";
const profiles = {
  nissan: [drive.uncovered, "Stills on Google Drive"],
  healthform: [drive.deck, "Presentation on Google Drive"],
  wipe: ["https://vk.ru/wipe.esports", "WIPE on VK"],
  wipeInstagram: ["https://www.instagram.com/wipe.inst/", "WIPE on Instagram"],
  profburo: ["https://vk.com/pb_ip", "Student union on VK"],
  aurora: ["https://xn--80az8a.xn--d1aqf.xn--p1ai/%D1%81%D0%B5%D1%80%D0%B2%D0%B8%D1%81%D1%8B/%D0%BA%D0%B0%D1%82%D0%B0%D0%BB%D0%BE%D0%B3-%D0%BD%D0%BE%D0%B2%D0%BE%D1%81%D1%82%D1%80%D0%BE%D0%B5%D0%BA/%D0%BE%D0%B1%D1%8A%D0%B5%D0%BA%D1%82/62296", "Property listing on DOM.RF"],
};

const projects = [
  {
    id: "piermont",
    year: 2025,
    title: "Piermont",
    category: "graphics",
    type: "Team project",
    short: "Outdoor advertising",
    summary: "Making a payment offer easy to read on a billboard and a building facade.",
    image: "piermont.webp",
    spreads: [["piermont-street.webp", "Piermont · campaign in the city"]],
    alt: "Piermont billboard mockup",
    notes: [
      ["Brief", "Make the instalment plan clear to people passing by."],
      ["My role", "At Marten, I created the key visual and adapted it for billboards and a large wall banner."],
      ["Approach", "I made the offer and monthly payment the two most prominent elements, then adjusted the layout to fit each format."],
      ["Outcome", "The campaign ran on billboards and a building facade. The photo below shows one of the placements."],
    ],
    href: drive.piermont,
  },
  {
    id: "landing",
    year: 2026,
    title: "Smena 01",
    category: "interface",
    type: "Interactive concept",
    short: "Landing page and 3D",
    image: "smena-day.jpg",
    alt: "Smena 01 desk lamp landing page in day and evening modes",
    href: "smena/index.html",
  },
  {
    id: "quarters",
    year: 2025,
    title: "Quiet Quarters",
    category: "interface",
    type: "UX/UI concept",
    short: "Design system and UX test",
    summary: "A mobile app concept for people buying a new apartment.",
    notes: [
      ["Brief", "Help buyers track construction, find an apartment and book a viewing on their phone."],
      ["My role", "I mapped the buyer’s journey and designed three key screens."],
      ["Approach", "Construction progress sits on the home screen. Listings show the details people need to compare apartments, and the booking action sits next to the floor plan."],
      ["Deliverables", "Three screens covering the home page, apartment search and a listing with a floor plan and viewing times."],
    ],
    href: drive.quarters,
  },
  {
    id: "packaging",
    year: 2026,
    title: "Vitok",
    category: "graphics",
    type: "Personal concept",
    short: "Label and packaging",
    image: "vitok.png",
    alt: "Vitok hand wash bottle and carton with an oval pattern",
    href: "packaging/index.html",
  },
  {
    id: "uncovered",
    year: 2026,
    title: "Nissan 350Z",
    category: "motion",
    type: "Personal web concept",
    short: "Interactive 3D scene",
    summary: "Click to uncover the car and switch on the headlights, then rotate it to explore the details.",
    image: "350z.jpg",
    alt: "Green Nissan 350Z in a dark garage",
    notes: [
      ["Brief", "Recreate the anticipation of a car unveiling in a short interactive web experience."],
      ["My role", "I refined the headlights and materials of an existing model in Blender. I created the fabric cover, lighting and lettering for the web scene."],
      ["Approach", "The viewer controls the reveal and can then explore the car from different angles."],
      ["Outcome", "An interactive demo with the original model credit and licence on the project page."],
    ],
    href: drive.uncovered,
    demo: "350z/index.html",
    profiles: ["nissan"],
    link: "Launch 3D demo",
  },
  {
    id: "trest",
    year: 2026,
    title: "Pervy Trest",
    category: "graphics",
    type: "Team project",
    short: "Digital ads, floor plans and social media",
    summary: "As part of the property developer’s design team, I created ads for the Yandex Advertising Network, drew vector floor plans and designed social posts.",
    image: "ostrov-wide.webp",
    alt: "Wide banner for Pervy Ostrov with an orange arc around the apartment buildings",
  },
  {
    id: "identity",
    year: 2022,
    title: "Institute of Law Student Union",
    category: "graphics",
    type: "Brand identity and print design",
    cardTitle: "Student Union",
    short: "Identity and print",
    image: "profburo.webp",
    alt: "Student union emblem featuring Themis and the scales of justice",
    summary: "I chaired the student union’s communications committee and led its design team. I created the emblem and a visual identity for posters, social posts and merchandise.",
    mainProfile: "profburo",
    spreads: [
      ["profburo-casting.webp", "Casting call poster"],
      ["profburo-brand-you.webp", "Brand You poster"],
      ["profburo-feedback.webp", "Social post inviting feedback"],
      ["profburo-tote.webp", "Student union tote bag"],
    ],
  },
  {
    id: "logos",
    title: "Logos",
    collection: "Freelance 2023–2024",
    category: "graphics",
    type: "Three logo concepts",
    alt: "Logo concepts for a print studio, a florist and a recording studio",
  },
  {
    id: "editorial",
    year: 2025,
    title: "Aurora",
    category: "graphics",
    type: "Print brochure · Marten",
    short: "Print brochure",
    image: "aurora.webp",
    alt: "Aurora brochure spread with architectural photography",
    summary: "A brochure for Aurora, a premium residential building with 96 apartments in Noyabrsk, Russia, developed by RK-Sodruzhestvo.",
    profiles: ["aurora"],
    spreads: [
      ["aurora-cover.webp", "Aurora brochure cover"],
      ["aurora-grounds.webp", "Courtyard landscaping · AI mockup"],
      ["aurora-interiors.webp", "Entrances and interiors · AI mockup"],
    ],
    notes: [
      ["Brief", "Give prospective residents a tour from the street into the courtyard and through the front door."],
      ["My role", "I designed the cover and laid out the spreads as part of the team at Marten."],
      ["Layout", "Full-size images show the architecture, while smaller photographs highlight details. I used a consistent grid for body text and captions."],
      ["Inside", "Architecture, courtyard landscaping, entrance halls and corridors."],
    ],
    href: drive.editorial,
  },
  {
    id: "social",
    year: 2026,
    title: "DARK",
    category: "graphics",
    type: "Social media design",
    image: "dark.webp",
    alt: "Cover of a social carousel for DARK gaming lounge",
    summary: "Social media graphics for a gaming lounge.",
    notes: [
      ["Brief", "Give the lounge a recognisable look in a busy social feed."],
      ["Deliverables", "A carousel of portrait slides designed in Figma."],
    ],
    href: drive.social,
  },
  {
    id: "presentations",
    year: 2025,
    title: "Gagarin Immersive",
    category: "graphics",
    type: "Corporate presentation",
    image: "gagarin.webp",
    alt: "Title slide of the Gagarin Immersive presentation",
    summary: "A company deck for a VR and AR studio.",
    notes: [["Design focus", "Slide composition, typography and visual storytelling."]],
    href: drive.presentations,
    link: "Slides on Google Drive",
  },
  {
    id: "commerce",
    year: 2026,
    title: "HealthForm",
    category: "motion",
    type: "Ozon product listing · 3D and motion",
    short: "Product video for Ozon",
    image: "healthform.webp",
    video: "healthform.mp4",
    profiles: ["healthform"],
    spreads: [["healthform-process.webp", "From 3D model to product listing"]],
    alt: "HealthForm magnesium bottle surrounded by capsules",
    summary: "A 3D video thumbnail for a marketplace product listing.",
    notes: [
      ["Brief", "Help the product stand out in search results while keeping the message legible on a phone."],
      ["My role", "I modelled the bottle and animated the capsules in Blender, rendered the scene in Cycles and designed the product slides in Figma."],
      ["Deliverables", "A cover image, two infographic slides and an eight-second animation."],
    ],
    href: drive.commerce,
    link: "Video on Google Drive",
  },
  {
    id: "ufa",
    year: 2022,
    title: "A Walk Through Ufa",
    category: "motion",
    type: "Motion concept",
    image: "ufa.webp",
    video: "ufa-motion.mp4",
    alt: "Final frame of A Walk Through Ufa",
    summary: "An animated city poster.",
    notes: [["Format", "A ten-second intro in 16:9. The project includes the animation and its final frame."]],
    href: drive.ufa,
    link: "Animation on Google Drive",
  },
  {
    id: "wipe",
    year: 2023,
    title: "WIPE",
    category: "motion",
    type: "Team project · Designer",
    short: "Graphics and video editing",
    image: "wipe-cover.webp",
    video: "wipe.mp4",
    alt: "WIPE logo in the final frame of the event recap",
    summary: "Social graphics and an event recap for WIPE, an esports startup, filmed at Winstrike.",
    profiles: ["wipe", "wipeInstagram"],
    notes: [
      ["My role", "I adapted the brand graphics for social posts and edited the footage."],
      ["Investor recap", "I cut the venue, gameplay and crowd reactions into a 51-second film."],
    ],
    href: drive.wipe,
  },
];

const projectById = new Map(projects.map(project => [project.id, project]));
const quartersChapters = [
  { id: "quarters", title: "Screens", href: projectById.get("quarters").href, year: 2025 },
  { id: "design-system", title: "Design system", href: "quarters/index.html", year: 2026 },
  { id: "ux-test", title: "UX test", href: "quarters/study.html", year: 2026 },
];

const taskGroups = [
  { title: "Campaigns and branding", rows: [
    ["packaging", "Design a product label and packaging", "Vitok · bottle, label and carton dieline"],
    ["piermont", "Create a campaign visual and adapt it across formats", "Piermont · billboards and facade"],
    ["trest", "Design display ads and adapt banners across formats", "Pervy Trest · ads, floor plans and social media"],
    ["identity", "Refresh a visual identity and apply it across touchpoints", "Institute of Law Student Union"],
    ["logos", "Design a logo for different formats", "Three concepts · symbol and two lockups"],
    ["social", "Design a social media series", "DARK · carousel"],
  ] },
  { title: "Interfaces and prototypes", rows: [
    ["landing", "Design a landing page and prepare a developer handoff", "Smena 01 · demo, responsive layouts and specs"],
    ["quarters", "Map a user journey", "Quiet Quarters · three screens"],
    ["design-system", "Build a design system", "Quiet Quarters · components and states across three flows"],
    ["ux-test", "Plan a usability test and propose an improvement", "Quiet Quarters · two apartment selection flows and a test script"],
    ["uncovered", "Create an interactive web presentation", "Nissan 350Z · live demo"],
  ] },
  { title: "Content, motion and sales materials", rows: [
    ["commerce", "Create a product video for a marketplace", "HealthForm · Ozon product listing"],
    ["ufa", "Animate a poster", "A Walk Through Ufa · motion concept"],
    ["wipe", "Edit an event recap", "WIPE · investor video"],
    ["presentations", "Design a company or product presentation", "Gagarin Immersive · VR and AR"],
    ["editorial", "Lay out a brochure or catalogue", "Aurora · printed brochure"],
  ] },
];

const categories = [
  { id: "all", title: "All" },
  { id: "graphics", title: "Graphic design" },
  { id: "interface", title: "Interfaces" },
  { id: "motion", title: "3D & motion" },
];

const icon = (name) => `<svg aria-hidden="true"><use href="#i-${name}"/></svg>`;
const projectYear = ({ year, collection }) => collection
  ? `<span class="project-period">${collection}</span>`
  : `<time class="project-year" datetime="${year}">${year}</time>`;
const actionLink = (href, label) => `<a class="action-link" href="${href}" target="_blank" rel="noopener">${label} ${icon("arrow")}</a>`;
const backButton = (id, label) => `<button type="button" class="back-link" data-open="${id}">${icon("back")} ${label}</button>`;

const screens = [
  ["home", "Home screen with construction updates"],
  ["search", "Apartment search"],
  ["apartment", "Floor plan and viewing request"],
];

// The symbols use a 100 × 100 grid. Lettering is drawn in paths to keep
// spacing identical in the portfolio, standalone SVGs and the gallery.
const brands = [
  {
    name: "Plast", field: "Print studio",
    idea: "Three curved sheets of paper form a symbol that fits on a catalogue spine without the wordmark.",
    base: "#293CEA", ink: "#F5F5FF", tint: "#D4DDFF", accent: "#293CEA",
    mark: [0, 27, 54].map(y =>
      `<path transform="translate(0 ${y})" d="M2 25C24 -2 65 28 98 0V20C69 49 27 18 2 46Z"/>`
    ).join(""),
    width: 234, height: 50,
    word: `<path d="M0 1H43V49H30V12H13V49H0Z
      M46 38C51 38 53 36 54 28L57 1H95V49H82V12H68L66 31C65 44 59 50 46 49Z"/>
      <path fill-rule="evenodd" d="M97 49L114 1H131L148 49H134L131.5 41H113L110.5 49ZM116.5 30H128L122.25 12Z"/>
      <path d="M193 30C191 42 183 50 170 50C155 50 146 40 146 25S156 0 170 0C183 0 191 8 193 20H180C179 14 175 11 170 11C163 11 159 17 159 25S163 39 170 39C175 39 179 36 180 30Z"
        transform="translate(6 0) scale(.96 1)"/>
      <path d="M193 1H234V12H220V49H207V12H193Z"/>`,
  },
  {
    name: "mori", field: "Flower studio",
    idea: "The flower sits beside the name on a bouquet ribbon and stands alone on a round sticker.",
    base: "#FFB698", ink: "#50152C", tint: "#FFF1DD",
    mark: `<g transform="rotate(12 55 31)">
      ${Array.from({ length: 8 }, (_, i) =>
        `<ellipse cx="55" cy="12.5" rx="9.3" ry="12.1" transform="rotate(${i * 45} 55 31)"/>`
      ).join("")}
      </g>
      <path d="M54 39C57 60 49 82 35 98L29 98C43 81 53 60 51 39Z
        M43 83C8 89 2 55 2 48C29 47 43 62 43 83Z
        M40 91C52 65 72 61 98 66C92 83 66 103 40 91Z"/>`,
    width: 188, height: 68,
    word: `<path d="M0 67V65Q6 65 6 59V31Q6 26 0 26V24L18 20V29Q25 20 34 20Q44 20 46 30Q53 20 63 20Q76 20 76 36V59Q76 65 82 65V67H58V65Q64 65 64 59V36Q64 26 57 26Q51 26 46 33V59Q46 65 52 65V67H28V65Q34 65 34 59V36Q34 26 27 26Q22 26 18 33V59Q18 65 24 65V67Z"/>
      <path fill-rule="evenodd" d="M103 20C132 20 132 68 103 68C74 68 74 20 103 20ZM101 22.5C87 22.5 91 65.5 105 65.5C119 65.5 115 22.5 101 22.5Z"/>
      <path d="M124 67V65Q130 65 130 59V31Q130 26 124 26V24L142 20V32Q146 20 154 20C164 20 163 34 155 34C149 34 151 29 148 29Q145 29 142 37V59Q142 65 150 65V67Z"/>
      <path d="M164 67V65Q170 65 170 59V31Q170 26 164 26V24L182 20V59Q182 65 188 65V67Z"/>
      <circle cx="176" cy="7" r="7"/>`,
  },
  {
    name: "Takt", field: "Recording studio",
    idea: "Five bars trace a sound wave. The symbol and lettering both lean at 14°.",
    base: "#D0FA48", ink: "#151918", tint: "#F4F5ED",
    mark: `<g transform="translate(24 0) skewX(-14)">
      <path d="M0 38H13V68H0Z M16 17H29V83H16Z M32 0H45V100H32Z M48 24H61V76H48Z M64 9H77V65H64Z"/>
      </g>`,
    width: 206, height: 50,
    word: `<g transform="translate(12.5 0) skewX(-14)">
      <path d="M0 0H46V12H30V50H16V12H0Z"/>
      <path transform="translate(3 0)" fill-rule="evenodd" d="M34 50L50 0H73L88 50H73L71 41H51L48 50ZM54 30H68L63 12H60Z"/>
      <path transform="translate(6 0)" d="M89 0H103V19H111L122 0H138L123 25L138 50H121L111 31H103V50H89ZM141 0H187V12H171V50H157V12H141Z"/>
      </g>`,
  },
];

const logoCover = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 346">
  ${brands.map(({base, ink, mark}, i) => `<g transform="translate(${i * 200} 0)">
    <rect width="200" height="346" fill="${base}"/>
    <g transform="translate(43 116) scale(1.14)" fill="${ink}">${mark}</g>
  </g>`).join("")}</svg>`;
const logoCoverURL = "data:image/svg+xml," + encodeURIComponent(logoCover);

function logoArt(brand, layout, color) {
  const { mark, word, width, height, name } = brand;
  const vertical = layout === "vertical";
  const sign = layout === "sign";
  const size = vertical ? 192 : 245;
  const scale = size / width;
  const box = sign ? "100 100" : vertical ? `220 ${134 + height * scale}` : "370 100";
  const x = vertical ? (220 - size) / 2 : 125;
  const y = vertical ? 134 : (100 - height * scale) / 2;
  const style = vertical ? "translate(53 0) scale(1.14)" : "translate(0 0)";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${box}" style="fill:${color};stroke:none" role="img" aria-label="${name}">
    <g transform="${style}">${mark}</g>
    ${sign ? "" : `<g transform="translate(${x} ${y}) scale(${scale})">${word}</g>`}
  </svg>`;
}

function logoSheet(brand, i) {
  const { name, field, idea, base, ink, tint } = brand;
  const samples = [
    ["vertical", "Stacked", base, ink],
    ["horizontal", "Horizontal", tint, brand.accent || ink],
    ["sign", "Symbol", ink, base],
  ];
  return `<article class="logo-sheet" tabindex="0" role="tabpanel" id="sheet-${i}" aria-labelledby="brand-${i}" ${i ? "hidden" : ""}>
    <div class="logo-board">
      ${samples.map(([layout, label, bg, fg]) => `<figure class="specimen ${layout}" style="background:${bg};color:${fg}">
        ${logoArt(brand, layout, fg)}
        <figcaption>${label}</figcaption>
      </figure>`).join("")}
    </div>
    <footer class="logo-caption">
      <div><h2>${field} “${name}”</h2><p>${idea}</p></div>
      <span class="logo-index">0${i + 1} / 0${brands.length}</span>
    </footer>
  </article>`;
}

function logosPage(project) {
  return `<div class="logo-book">
    <header class="logo-tools">
      ${backButton("works", "Back to work")}
      <div class="logo-tabs" role="tablist" aria-label="Logos">
        ${brands.map((brand, i) => `<button type="button" role="tab" id="brand-${i}" data-tab="${i}" aria-controls="sheet-${i}" aria-selected="${i === 0}" tabindex="${i ? -1 : 0}">
          <span style="background:${brand.base}" aria-hidden="true">${logoArt(brand,"sign",brand.ink)}</span>${brand.name}
        </button>`).join("")}
      </div>
    </header>
    ${brands.map(logoSheet).join("")}
    <p class="collection-note">Series “${projectYear(project)}” · ${project.type.toLowerCase()}</p>
  </div>`;
}

function selectTab(panel, index, focus = true) {
  const tabs = panel.querySelectorAll('[role="tab"]');
  tabs.forEach((tab, i) => {
    const active = i === index;
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !active;
  });
  if (panel.dataset.window === "quarters") {
    const chapter = quartersChapters[index];
    panel.dataset.chapter = chapter.id;
    const expand = panel.querySelector(".landing-expand");
    expand.href = chapter.href;
    expand.querySelector("span").textContent = chapter.id === "quarters" ? "On Google Drive" : "In a new tab";
    const frame = panel.querySelector('[role="tabpanel"]:not([hidden]) iframe');
    if (frame && !frame.hasAttribute("src")) frame.src = chapter.href;
    if (focus) setRoute(chapter.id, "push");
  }
  if (focus) tabs[index].focus({ preventScroll: true });
}

function cover(project, detailed = false) {
  if (project.id === "logos") return `<img src="${logoCoverURL}" alt="">`;
  if (detailed && project.video) {
    return `<video controls playsinline preload="none" poster="${asset(project.image)}" aria-label="${project.title} · ${project.short || project.type}" src="../assets/${project.video}"></video>`;
  }
  if (project.id === "quarters") {
    return screens.slice(0, detailed ? 3 : 2).map(([name, description]) =>
      `<img src="../assets/quarters-${name}.webp" alt="${detailed ? description : ""}">`
    ).join("");
  }
  return `<img src="${asset(project.image)}" alt="${detailed ? project.alt : ""}">`;
}

function thumbnail(project) {
  return `<span class="project-cover ${project.id}">${cover(project)}</span>`;
}

function projectCard(project) {
  const quarters = project.id === "quarters";
  return `<button type="button" class="project-card" data-open="${quarters ? "design-system" : project.id}" data-category="${project.category}">
      ${thumbnail(project)}
      <span class="card-text"><span class="card-title">${project.cardTitle || project.title}</span>${quarters ? '<span class="project-year">2025–26</span>' : project.collection ? "" : projectYear(project)}
      <span class="project-tag">${project.collection ? projectYear(project) : project.short || project.type}</span></span>
    </button>`;
}

function worksPage() {
  const filters = categories.map(({ id, title }) =>
    `<button type="button" data-filter="${id}" aria-pressed="${id === "all"}">${title}</button>`
  ).join("");
  return `<section class="file-main">
      <header class="file-head">
        <div class="filter-list" role="group" aria-label="Filter work">${filters}</div>
        <span id="project-count" role="status">${projectCount(projects.length)}</span>
      </header>
      <div class="project-grid">${projects.map(projectCard).join("")}</div>
      <div class="files-footer"><a href="${drive.archive}" target="_blank" rel="noopener">Work archive on Google Drive ↗</a></div>
    </section>`;
}

const trestSeries = [
  {
    id: "ads", href: drive.banners, tab: "Advertising", title: "“Easy Start” campaign for Pervy Ostrov",
    text: "The orange arc frames the buildings across all three formats. I placed the copy to the left in the wide banner and moved the offer to the bottom and the logo to the top in the vertical version.",
    items: [
      ["ostrov-wide", "16:9", "Pervy Ostrov · landscape banner", 1080, 607],
      ["ostrov-square", "1:1", "Pervy Ostrov · square banner", 600, 600],
      ["ostrov-tall", "9:16", "Pervy Ostrov · portrait banner", 607, 1080],
    ],
  },
  {
    id: "plans", href: drive.plans, tab: "Floor plans", title: "From architectural drawings to property listings",
    text: "I redrew the floor plans as vectors for brochures and social posts. On cards for estate agents, I placed the details beside narrow plans and below wide ones to keep the plan legible on a phone.",
    items: [
      ["trest-plan-14", "14Zh · 52.30 m²", "Apartment 14Zh · 52.30 m² · floor 4", 1080, 1920],
      ["trest-plan-50", "50G · 52.01 m²", "Apartment 50G · 52.01 m² · floor 10", 1080, 1920],
      ["trest-plan-27", "27B · 46.10 m²", "Apartment 27B · 46.10 m² · floor 5", 1080, 1920],
    ],
  },
  {
    id: "posts", href: drive.posts, tab: "Social media", title: "Three stories for social media",
    text: "I used a swing above the clouds to announce a new phase of sales at 8 Nebo. A facade photo introduces a selection of apartments. The construction diary cover highlights the series title and month.",
    items: [
      ["trest-eight-nebo", "8 Nebo", "8 Nebo · new phase on sale", 1800, 900],
      ["trest-lesnoe", "Lesnoye Ozherelye", "Lesnoye Ozherelye · three unusual apartments", 1080, 1080],
      ["trest-diary", "Construction diary", "Construction diary · April", 1080, 1080],
    ],
  },
];

const photos = projects.flatMap(({ id, title, year, collection, alt, image }) => {
  const photo = (src, caption) => ({ id, src, caption: `${caption} · ${collection || year}` });
  if (id === "trest") return trestSeries.flatMap((series, tab) => series.items.map(([file, , caption]) =>
    ({ ...photo(`../assets/${file}.webp`, `${title} · ${caption}`), tab })));
  if (id === "quarters") return screens.map(([name, description]) =>
    photo(`../assets/quarters-${name}.webp`, `${title} · ${description}`));
  return [photo(id === "logos" ? logoCoverURL : asset(image), alt)];
});

function galleryPage() {
  return `<figure class="gallery">
    <button type="button" class="gallery-image" data-open="${photos[0].id}" style="--photo: url('${photos[0].src}')" aria-label="Open project “${projects[0].title}”"><img src="${photos[0].src}" alt="${photos[0].caption}" draggable="false"></button>
    <figcaption class="gallery-footer">
      <button type="button" class="gallery-step" data-action="prev" aria-label="Previous slide">${icon("next")}</button>
      <div aria-live="polite">
        <span class="gallery-caption">${photos[0].caption}</span>
        <span class="gallery-counter">1 / ${photos.length}</span>
      </div>
      <button type="button" class="gallery-step" data-action="next" aria-label="Next slide">${icon("next")}</button>
    </figcaption>
  </figure>`;
}

function changePhoto(panel, step) {
  showPhoto(panel, (Number(panel.dataset.slide || 0) + step + photos.length) % photos.length);
}

function showPhoto(panel, index) {
  const { src, caption, id, tab } = photos[index];
  panel.dataset.slide = index;
  const target = panel.querySelector(".gallery-image");
  target.dataset.open = id;
  if (tab === undefined) delete target.dataset.trestTab;
  else target.dataset.trestTab = tab;
  target.style.setProperty("--photo", `url("${src}")`);
  target.setAttribute("aria-label", `Open project “${views.get(id).title}”`);
  const image = panel.querySelector(".gallery-image img");
  image.src = src;
  image.alt = caption;
  panel.querySelector(".gallery-caption").textContent = caption;
  panel.querySelector(".gallery-counter").textContent = `${index + 1} / ${photos.length}`;
}

function enableGallerySwipe(panel) {
  const target = panel.querySelector(".gallery-image");
  let startX, swiped;
  // Keep a fast horizontal swipe from swallowing the next tap. Allow pinch zoom.
  target.addEventListener("touchmove", (event) => {
    if (event.cancelable && event.touches.length === 1 && Math.abs(event.touches[0].clientX - startX) > 6) {
      event.preventDefault();
    }
  }, { passive: false });
  target.addEventListener("pointerdown", (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    startX = event.clientX;
    swiped = false;
    target.setPointerCapture(event.pointerId);
  });
  target.addEventListener("pointerup", (event) => {
    if (!event.isPrimary || event.button !== 0) return;
    const dx = event.clientX - startX;
    swiped = Math.abs(dx) > 40;
    if (swiped) changePhoto(panel, dx > 0 ? -1 : 1);
  });
  target.addEventListener("click", (event) => {
    if (swiped && event.detail) event.stopPropagation();
  });
}

function taskRow(id, title, caption) {
  const chapter = quartersChapters.find(item => item.id === id);
  const project = projectById.get(chapter ? "quarters" : id);
  return `<button type="button" class="task-row" data-open="${id}">
    ${thumbnail(project)}
    <span><span class="task-title">${title}</span>
    <span class="task-caption">${caption} · ${projectYear(chapter || project)}</span></span>${icon("arrow")}
  </button>`;
}

function tasksPage() {
  const groups = taskGroups.map(({ title, rows }) =>
    `<section class="task-group"><h3>${title}</h3><div class="task-list">${rows.map(([id, name, proof]) => taskRow(id, name, proof)).join("")}</div></section>`
  ).join("");
  return `<div class="detail">
    <header class="detail-heading"><h2>What I do</h2></header>
    ${groups}
  </div>`;
}

function identityGuide(project) {
  const [vk] = profiles.profburo;
  return `<section class="pb-guide" aria-label="Student union identity">
    <div class="pb-board">
      <figure class="pb-sign identity">${cover(project, true)}</figure>
      <div class="pb-swatch pb-lilac"><span>University</span><strong>#BEBFFE</strong></div>
      <div class="pb-swatch pb-cobalt"><span>Institute of Law</span><strong>#3334E8</strong></div>
      <div class="pb-type">
        <p>Montserrat</p>
        <div><b>Aa</b>Bold 700</div>
        <div><span>Aa</span>Regular 400</div>
      </div>
    </div>
    <h3 class="identity-heading">Two colours, one student union</h3>
    <p>Students already associated purple with the university and blue with the Institute of Law. I blended lavender and deep blue into a gradient to give the posters a younger feel while keeping both colours recognisable. It was a popular approach in ${project.year}.</p>
    <p>The emblem depicts Themis holding the scales of justice. I chose Montserrat Bold for headings and Montserrat Regular for captions and body copy.</p>
    <div class="pb-print">
      <figure class="pb-desk" aria-label="Both sides of the bookmark">
        <div class="bookmark bookmark-front">
          <svg class="pb-emblem" aria-hidden="true"><use href="#pb-emblem"/></svg>
          <strong>Law<br>students<br>lead!</strong>
          <svg aria-hidden="true"><use href="#pb-pages"/></svg>
        </div>
        <div class="bookmark bookmark-back">
          <svg aria-hidden="true"><use href="#pb-pages"/></svg>
          <b>Institute<br>of Law</b>
          <span>Events and news<br>Student union<br>on VK</span>
          <a href="${vk}" target="_blank" rel="noopener" aria-label="Institute of Law student union on VK">
            <svg aria-hidden="true"><use href="#pb-qr"/></svg>
            ${vk.replace("https://", "")}
          </a>
        </div>
        <button type="button" class="pb-enlarge" data-action="bookmark" aria-label="View both sides of the bookmark" aria-haspopup="dialog">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5M7.5 10.5h6M10.5 7.5v6"/></svg>
        </button>
      </figure>
      <dialog class="pb-preview" aria-label="Student union bookmark, front and back">
        <form method="dialog"><button type="submit" autofocus>Close</button></form>
        <div class="pb-desk"></div>
      </dialog>
      <div class="pb-print-copy">
        <h3 class="identity-heading">Bookmark</h3>
        <p>The front features the slogan from the tote bag. A QR code on the back links to the student union’s events and news.</p>
        <small>50 × 160 mm · Double-sided print</small>
      </div>
    </div>
  </section>`;
}

function landingPage(project) {
  const sections = ["Landing page", "Overview", "Handoff"];
  return `<article class="landing-case">
    <header class="landing-tools">
      ${backButton("works", "Back to work")}
      <div class="filter-list" role="tablist" aria-label="Smena 01">
        ${sections.map((label, i) => `<button type="button" role="tab" data-tab="${i}" id="landing-tab-${i}" aria-controls="landing-pane-${i}" aria-selected="${i === 0}" tabindex="${i ? -1 : 0}">${label}</button>`).join("")}
      </div>
      <a class="landing-expand" target="_blank" rel="noopener" href="${project.href}">In a new tab ${icon("arrow")}</a>
    </header>
    <section class="landing-live" id="landing-pane-0" role="tabpanel" aria-labelledby="landing-tab-0">
      <iframe title="Smena 01 — an interactive landing page for a desk lamp" src="${project.href}"></iframe>
    </section>
    <section class="landing-pane" tabindex="0" role="tabpanel" id="landing-pane-1" aria-labelledby="landing-tab-1" hidden>
      <div class="detail">
        <header class="detail-heading">
          <p class="eyebrow">${project.type} · ${projectYear(project)}</p>
          <h2>One lamp for work and reading</h2>
          <p>A customer needs a lamp for a desk under a shelf. Before pre-ordering, they want to check the fit and see what the light looks like in the evening.</p>
        </header>
        <figure class="case-cover landing"><img src="smena/smena-eve.jpg" alt="Evening mode with warm light on the desk" width="1440" height="900" loading="lazy"></figure>
        <dl class="case-notes">
          <div><dt>Lighting in context</dt><dd>I rendered the same Blender scene with four lighting setups. The lamp stays in place as you switch modes, making it easy to compare the light.</dd></div>
          <div><dt>Checking the fit</dt><dd>The diagram shows the lamp height, shade width and base diameter. A shelf 40 cm above the desk rules out a 42 cm lamp at a glance.</dd></div>
          <div><dt>On mobile</dt><dd>The lamp takes centre stage. The light mode and brightness controls sit within thumb’s reach just above the pre-order button.</dd></div>
          <div><dt>Prototype scope</dt><dd>Luch is a fictional brand. Pricing and delivery are illustrative. The form validates the email locally and sends nothing.</dd></div>
        </dl>
        <div class="landing-phones">
          <img src="smena/smena-phone.jpg" alt="Day mode on mobile" width="390" height="844" loading="lazy">
          <img src="smena/smena-night.jpg" alt="Evening mode on mobile" width="390" height="844" loading="lazy">
        </div>
      </div>
    </section>
    <section class="landing-pane" tabindex="0" role="tabpanel" id="landing-pane-2" aria-labelledby="landing-tab-2" hidden>
      <div class="detail">
        <header class="detail-heading">
          <p class="eyebrow">Smena 01 · ${projectYear(project)}</p>
          <h2>Developer handoff</h2>
          <p>Screens, states and interaction rules. The specification covers motion, colours and spacing.</p>
        </header>
        <a class="action-link" href="smena/HANDOFF.md" download="Smena-01.md">${icon("file")} Download specification · MD</a>
        <dl class="case-notes">
          <div><dt>Responsive layout</dt><dd>At 1440 × 900 the text sits to the left of the lamp. At 390 × 844 the title moves to the top, with price and pre-order together at the bottom.</dd></div>
          <div><dt>Day and evening</dt><dd>Switching between 4,000 K and 2,700 K takes 720 ms. With reduced motion enabled, the image changes instantly.</dd></div>
          <div><dt>Brightness</dt><dd>Defaults to 85% with 5% steps. At zero the light turns off. Brightness persists across mode changes and dialogs.</dd></div>
          <div><dt>Pre-order</dt><dd>On error, keep the address, show a hint below the field and return focus to it. Confirm the request once the address is valid.</dd></div>
        </dl>
        <div class="landing-phones">
          <img src="smena/smena-dimensions.jpg" alt="Lamp dimensions dialog" width="375" height="812" loading="lazy">
          <img src="smena/smena-error.jpg" alt="Pre-order form error state" width="375" height="812" loading="lazy">
        </div>
      </div>
    </section>
  </article>`;
}

function trestPage(project) {
  return `<article class="detail trest-case">
    <div class="trest-tools">
      ${backButton("works", "Back to work")}
      <div class="filter-list" role="tablist" aria-label="Work for Pervy Trest">
        ${trestSeries.map(({ tab }, i) => `<button type="button" role="tab" data-tab="${i}" id="trest-tab-${i}" aria-controls="trest-pane-${i}" aria-selected="${i === 0}" tabindex="${i ? -1 : 0}">${tab}</button>`).join("")}
      </div>
    </div>
    <header class="detail-heading"><p class="eyebrow">${project.type} · ${projectYear(project)}</p>
      <h2>${project.title} Group</h2><p>${project.summary}</p>
    </header>
    ${trestSeries.map(({id, title, text, items, href}, i) => `<section id="trest-pane-${i}" role="tabpanel" aria-labelledby="trest-tab-${i}" ${i ? "hidden" : ""}>
      <div class="trest-grid trest-${id}">
        ${items.map(([file, label, caption, w, h]) => `<button type="button" data-photo="../assets/${file}.webp" aria-label="Enlarge artwork. ${caption}">
          <img src="../assets/${file}.webp" alt="${caption}" width="${w}" height="${h}">
          <span>${label}</span>
        </button>`).join("")}
      </div>
      <h3>${title}</h3><p>${text}</p>
      <div class="case-links">${actionLink(href, "Open on Google Drive")}</div>
    </section>`).join("")}
  </article>`;
}

function quartersPage(project) {
  return `<article class="landing-case">
    <header class="landing-tools">
      ${backButton("works", "Back to work")}
      <div class="filter-list" role="tablist" aria-label="Quiet Quarters">
        ${quartersChapters.map(({title}, i) => `<button type="button" role="tab" data-tab="${i}" id="chapter-${i}" aria-controls="quarter-pane-${i}" aria-selected="${i===0}" tabindex="${i?-1:0}">${title}</button>`).join("")}
      </div>
      <a class="landing-expand" target="_blank" rel="noopener" href="${quartersChapters[0].href}"><span>On Google Drive</span> ${icon("arrow")}</a>
    </header>
    <section role="tabpanel" class="landing-pane" tabindex="0" aria-labelledby="chapter-0" id="quarter-pane-0">
      <div class="detail">
        <header class="detail-heading"><p class="eyebrow">${project.type} · ${projectYear(project)}</p><h2>${project.title}</h2><p>${project.summary}</p></header>
        <figure class="case-cover quarters">${cover(project, true)}</figure>
        <dl class="case-notes">${project.notes.map(([label, text])=>`<div><dt>${label}</dt><dd>${text}</dd></div>`).join("")}</dl>
      </div>
    </section>
    ${quartersChapters.slice(1).map(({title}, i) => `<section class="landing-live" id="quarter-pane-${i+1}" role="tabpanel" aria-labelledby="chapter-${i+1}" hidden>
      <iframe title="Quiet Quarters · ${title}"></iframe></section>`).join("")}
  </article>`;
}

function projectPage(project) {
  if (project.id === "quarters") return quartersPage(project);
  if (project.id === "packaging") return `<article class="landing-case">
    <header class="landing-tools packaging-tools">
      ${backButton("works", "Back to work")}
      <a class="landing-expand" target="_blank" rel="noopener" href="${project.href}">In a new tab ${icon("arrow")}</a>
    </header>
    <div class="landing-live"><iframe title="Vitok · label and packaging" src="${project.href}"></iframe></div>
  </article>`;
  if (project.id === "trest") return trestPage(project);
  if (project.id === "landing") return landingPage(project);
  const primaryLink = project.mainProfile
    ? actionLink(...profiles[project.mainProfile])
    : actionLink(project.demo || project.href, project.link || "On Google Drive");
  const notes = project.notes?.map(([label, content]) => `<div><dt>${label}</dt><dd>${content}</dd></div>`).join("");
  const links = project.profiles?.map(key => actionLink(...profiles[key])).join("");
  const spreads = project.spreads?.map(([file, caption]) =>
    `<figure class="case-spread"><img src="../assets/${file}" alt="${caption}" loading="lazy" width="1600" height="900"><figcaption>${caption}</figcaption></figure>`
  ).join("");
  return `<article class="detail">
    <div class="project-actions">
      ${backButton("works", "Back to work")}
      ${primaryLink}
    </div>
    <header class="detail-heading"><p class="eyebrow">${project.type} · ${projectYear(project)}</p><h2>${project.title}</h2><p>${project.summary}</p></header>
    ${project.id === "identity" ? identityGuide(project) : `<figure class="case-cover ${project.id}">${cover(project, true)}</figure>`}
    ${notes ? `<dl class="case-notes">${notes}</dl>` : ""}
    ${links ? `<div class="case-links">${links}</div>` : ""}
    ${project.id === "identity" ? '<h3 class="identity-heading">Posters, social posts and merchandise</h3>' : ""}
    ${spreads ? `<div class="case-spreads">${spreads}</div>` : ""}
  </article>`;
}

function resumePage() {
  const profileLink = (key) => {
    const [url, label] = profiles[key];
    return `<a href="${url}" target="_blank" rel="noopener">${label}</a>`;
  };
  const projectLink = (id, name) => {
    const project = projectById.get(id);
    return `<a href="${project.href}" target="_blank" rel="noopener">${name || project.title}</a>${name ? "" : ` (${projectYear(project)})`}`;
  };
  return `<article class="detail resume">
    <header class="resume-header">
      <svg class="print-mark" aria-hidden="true"><use href="#i-mark"/></svg>
      <div class="detail-heading">
        <p class="eyebrow">Graphic Designer</p>
        <h2>Alfred Enikeev</h2>
      </div>
      <div class="resume-actions"><a class="action-link" href="Alfred-Enikeev-CV-${document.documentElement.lang.toUpperCase()}.pdf" download>${icon("file")} Download CV · PDF</a></div>
      <div class="resume-contacts">
        <a href="mailto:${mail}">${mail}</a>
        <a href="${telegram}" target="_blank" rel="noopener">Telegram</a>
        <a href="https://sesg-code.github.io/portfolio/en/" target="_blank" rel="noopener">Portfolio</a>
        <a href="${drive.archive}" target="_blank" rel="noopener">Google Drive archive ${icon("arrow")}</a>
      </div>
    </header>
    <section class="resume-section">
      <h3>About me</h3>
      <p>I’ve worked in design for five years, starting as a freelancer in 2021. In 2022 I chaired the communications committee of the Institute of Law student union. I joined Marten as a junior designer in 2025 and worked as a designer at Pervy Trest in 2026.</p>
      <p>I design brand identities, campaigns and print materials. I also use 3D and animation to showcase products.</p>
    </section>
    <section class="resume-section">
      <h3>Pervy Trest Group <span>Designer · 2026</span></h3>
      <p>I worked across all the developer’s projects, creating social media graphics and ads for the Yandex Advertising Network. I adapted <a href="${drive.banners}" target="_blank" rel="noopener">Pervy Ostrov banners</a> for three formats and redrew <a href="${drive.plans}" target="_blank" rel="noopener">apartment floor plans</a> as vectors for brochures and social posts.</p>
    </section>
    <section class="resume-section">
      <h3>Marten <span>Junior Designer · April – July 2025</span></h3>
      <p><strong>Trety Trest Group.</strong> Our team designed all the developer’s advertising campaigns, including Imperial, Kultura and Yarkiy Eco-City. I created ads for the Yandex Advertising Network.</p>
      <p>I co-designed the Rodina Park brand guide, adapted outdoor ads and prepared print files for Novy Imperial, and designed campaign banners for Edison.</p>
      <p><strong>Blesco.</strong> I worked with the team on the name, logo and visual identity for a terrazzo flooring company.</p>
      <p><strong>HART Development.</strong> For ${projectLink("piermont", "Piermont")} I created the key visual and adapted it for billboards and a building facade.</p>
      <p><strong>Brig Development.</strong> I contributed to the name and logo for the Geos residential development.</p>
      <p><strong>RK-Sodruzhestvo.</strong> I designed the cover and brochure layout for ${projectLink("editorial", "Aurora")}, a premium residential building in Noyabrsk. The brochure features the architecture, courtyard and lobby interiors.</p>
    </section>
    <section class="resume-section">
      <h3>WIPE <span>Design and video editing · ${projectYear(projectById.get("wipe"))}</span></h3>
      <p>I adapted graphics for an esports startup’s social channels and edited an ${projectLink("wipe", "event recap for investors")} filmed at Winstrike.</p>
      <div class="resume-contacts">${profileLink("wipe")}${profileLink("wipeInstagram")}</div>
    </section>
    <section class="resume-section">
      <h3>Institute of Law Student Union <span>Brand identity · ${projectYear(projectById.get("identity"))}</span></h3>
      <p>I led a team of designers and managed student communications. I created the student union’s visual identity, posters, social posts and tote bag.</p>
      <div class="resume-contacts">${profileLink("profburo")}</div>
    </section>
    <section class="resume-section resume-extras">
      <h3>Tools</h3>
      <p>Figma, Blender, ChatGPT, Claude, Claude Code, Codex, Higgsfield, Notion, Bitrix24.</p>
      <p><strong>More work</strong> · ${projectLink("commerce")} · ${projectLink("quarters")} · ${projectLink("uncovered")}</p>
    </section>
    <section class="resume-section">
      <h3>References</h3>
      <p>On request, I can contact Pervy Trest, Marten and the former chair of the Institute of Law student union for references.</p>
    </section>
  </article>`;
}

const views = new Map([
  ["works", { title: "My work", icon: "folder", content: worksPage }],
  ["gallery", { title: "Gallery", icon: "photo", content: galleryPage }],
  ["tasks", { title: "Skills", icon: "tasks", content: tasksPage }],
  ["lab", { title: "Lab", icon: "spark", content: () => `<div class="detail">
    <header class="detail-heading"><h2>Experiments</h2><p>Personal projects in 3D, animation and interaction.</p></header>
    <div class="project-grid">
      ${projects.filter(({ id }) => ["landing", "uncovered", "ufa"].includes(id)).map(projectCard).join("")}
    </div></div>` }],
  ["resume", { title: "CV", icon: "user", content: resumePage }],
  ["contact", { title: "Contact", icon: "mail", content: () => `<div class="detail contact-detail">
    <header class="detail-heading"><h2>Get in touch</h2><p>Alfred Enikeev · available for design roles.</p></header>
    <div class="contact-actions">
      <a class="action-link email" href="mailto:${mail}">${icon("mail")} ${mail}</a>
      ${actionLink(telegram, "Telegram")}
    </div>
    </div>` }],
  ...projects.map((project) => [project.id, project.id === "logos"
    ? { title: project.title, icon: "pen", content: () => logosPage(project) }
    : { title: project.title, icon: "file", content: () => projectPage(project) }]),
]);

const stage = document.querySelector(".window-stage");
const compactView = window.matchMedia("(max-width: 850px)");
const phoneView = window.matchMedia("(max-width: 640px), (pointer: coarse) and (max-width: 960px) and (max-height: 500px)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const windows = new Map();
const dock = document.querySelector(".dock");
const dockButtons = Array.from(dock.querySelectorAll(":scope > button"));
const desktopButton = document.querySelector(".signature");
const desktop = document.querySelector(".desktop");
const clock = document.querySelector("#clock");
const lockButton = desktop.querySelector(".lock-open");
const homeButton = desktop.querySelector(".phone-home");
let unlocked = false;
let stack = [];
let tuckedAway = [];

function updateClock() {
  const now = new Date();
  const day = now.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" });
  const hour = now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  clock.dateTime = now.toISOString();
  clock.innerHTML = `<span>${day[0].toUpperCase() + day.slice(1)}</span><b>${hour}</b>`;
  const date = desktop.querySelector(".lock-date");
  const time = desktop.querySelector(".lock-hour");
  date.textContent = now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
  date.dateTime = time.dateTime = clock.dateTime;
  time.textContent = hour;
  setTimeout(updateClock, 60000 - now.getSeconds() * 1000 - now.getMilliseconds());
}

function setupFeatured() {
  const strip = dock.querySelector(".featured-strip");
  if (strip.childElementCount) return;
  const picks = ["packaging", "landing", "piermont", "uncovered"].map(id => projectById.get(id));
  strip.innerHTML = picks.map(({id, image, title, short}) => `
    <button type="button" class="feature" data-open="${id}">
      <img src="${asset(image)}" alt="" draggable="false">
      <span><strong>${title}</strong>${short}</span>
    </button>`).join("");
  const dots = dock.querySelector(".featured-dots");
  dots.innerHTML = picks.map(() => "<i></i>").join("");
  dots.firstElementChild.classList.add("current");
  dots.addEventListener("click", () => {
    const next = (Math.round(strip.scrollLeft / strip.clientWidth) + 1) % picks.length;
    strip.scrollTo({ left: next * strip.clientWidth, behavior: reducedMotion.matches ? "auto" : "smooth" });
  });
  strip.addEventListener("scroll", () => {
    const active = Math.round(strip.scrollLeft / strip.clientWidth);
    Array.from(dots.children).forEach((dot, i) => dot.classList.toggle("current", i === active));
  }, { passive: true });
}

function syncPhone() {
  const active = stack.at(-1);
  if (active) unlocked = true;
  if (phoneView.matches) {
    desktop.dataset.phone = active ? "app" : unlocked ? "home" : "lock";
    if (desktop.dataset.phone === "home") setupFeatured();
  } else delete desktop.dataset.phone;
  dock.setAttribute("aria-label", phoneView.matches ? "Apps" : "Dock");
  desktop.querySelector(".wall-type").inert = !!active;
  const mark = desktop.querySelector(".monogram");
  mark.inert = phoneView.matches;
  mark.setAttribute("aria-hidden", String(phoneView.matches));
  document.querySelector(".skip").href = phoneView.matches && desktop.dataset.phone !== "home" ? "#home" : "#dock";
}

function goHome() {
  const launch = dockGroup(stack.at(-1)) || "works";
  unlocked = true;
  showDesktop();
  setRoute(null, "push");
  dockButtons.find(button => button.dataset.open === launch)?.focus({ preventScroll: true });
}

function phoneBack() {
  if (history.state?.phoneParent) history.back();
  else if (views.get(stack.at(-1))?.icon === "file") openWindow("works", { route: "replace" });
  else goHome();
}

// Listen only on the lock surface and the bottom handle. Case scrolling stays native.
function enableHomeSwipe(target) {
  let start;
  target.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    start = { y: event.clientY, id: event.pointerId };
    target.setPointerCapture(event.pointerId);
  });
  target.addEventListener("pointermove", event => {
    if (start?.id !== event.pointerId || reducedMotion.matches || target !== lockButton) return;
    const displacement = clamp(start.y - event.clientY, 0, 320);
    desktop.style.setProperty("--lift", `${-displacement * .32}px`);
  });
  target.addEventListener("lostpointercapture", () => {
    desktop.style.removeProperty("--lift");
    start = null;
  });
  target.addEventListener("pointerup", event => {
    if (start?.id !== event.pointerId) return;
    if (start.y - event.clientY > 36) {
      desktop.style.removeProperty("--lift");
      goHome();
    }
    start = null;
  });
}
enableHomeSwipe(lockButton);
enableHomeSwipe(homeButton);

function createWindow(id) {
  const view = views.get(id);
  const panel = document.createElement("section");
  panel.className = "app-window";
  panel.dataset.window = id;
  panel.setAttribute("aria-labelledby", `window-title-${id}`);
  if (stack.length) panel.style.setProperty("--offset", stack.length % 2 ? "12px" : "-12px");
  panel.innerHTML = `<header class="window-bar">
    <button class="mobile-only phone-back" type="button" data-action="back" aria-label="Back">${icon("next")}</button>
    <div class="window-controls" role="group" aria-label="Window controls">
      <button type="button" data-action="close" aria-label="Close" title="Close"></button>
      <button type="button" data-action="minimize" aria-label="Minimise" title="Minimise"></button>
      <button type="button" data-action="maximize" aria-label="Maximise" title="Maximise"></button>
    </div>
    <div class="window-title" id="window-title-${id}">${icon(view.icon)}<span>${view.title}</span></div>
    <button class="mobile-only phone-apps" type="button" data-action="home" aria-label="All apps">${icon("apps")}</button>
  </header><div class="window-content" tabindex="0">${view.content()}</div>`;
  stage.append(panel);
  windows.set(id, panel);
  enableWindowDrag(panel);
  if (id === "gallery") enableGallerySwipe(panel);
  return panel;
}

function dockGroup(id) {
  if (views.get(id)?.icon !== "file") return id;
  return "works";
}

function syncWindows() {
  const active = stack.at(-1);
  for (const [id, panel] of windows) {
    if (id !== active) panel.querySelector("video")?.pause();
    panel.hidden = !stack.includes(id);
    panel.dataset.raised = String(id === active);
    panel.style.zIndex = String(stack.indexOf(id) + 1);
  }
  const running = new Set(Array.from(windows.keys(), dockGroup));
  for (const button of dockButtons) {
    const id = button.dataset.open;
    button.classList.toggle("is-open", running.has(id));
    if (id === dockGroup(active)) button.setAttribute("aria-current", "true");
    else button.removeAttribute("aria-current");
  }
  const hint = stack.length ? "Show desktop" : tuckedAway.length ? "Restore windows" : "View work";
  desktopButton.title = hint;
  desktopButton.setAttribute("aria-label", hint);
  desktop.classList.toggle("has-window", !!active);
  desktop.classList.toggle("fullscreen", compactView.matches && !!windows.get(active)?.classList.contains("maximized"));
  syncPhone();
}

function setRoute(id, mode) {
  const hash = id ? `#${windows.get(id)?.dataset.chapter || id}` : phoneView.matches && unlocked ? "#home" : "#desktop";
  if (location.hash === hash) return;
  if (mode === "replace") history.replaceState(null, "", hash);
  else history.pushState(phoneView.matches && id ? { phoneParent: true } : null, "", hash);
}

function animateOpen(panel) {
  if (reducedMotion.matches) return;
  if (phoneView.matches) {
    panel.animate([
      { transform: "translateY(4%) scale(.91)", borderRadius: "38px", opacity: .35 },
      { transform: "none", borderRadius: "0", opacity: 1 },
    ], { duration: 310, easing: "cubic-bezier(.16,.76,.21,1)" });
    return;
  }
  panel.animate([
    { opacity: 0, transform: "translateY(16px) scale(.964)" },
    { opacity: 1, transform: "translateY(0) scale(1)" },
  ], { duration: 270, easing: "cubic-bezier(.16,.76,.21,1)" });
}

function openWindow(id, { route = "push", focus = true } = {}) {
  const chapter = quartersChapters.findIndex(item => item.id === id);
  if (chapter >= 0) id = "quarters";
  if (!views.has(id)) return;
  const wasHidden = !stack.includes(id);
  const panel = windows.get(id) || createWindow(id);
  if (chapter >= 0) selectTab(panel, chapter, false);
  tuckedAway = [];
  stack = stack.filter((item) => item !== id).concat(id);
  syncWindows();
  if (route) setRoute(id, route);
  if (wasHidden) animateOpen(panel);
  if (focus) panel.querySelector(".window-content").focus({ preventScroll: true });
}

function focusTopWindow(fallback) {
  const panel = windows.get(stack.at(-1));
  const launcher = dockButtons.find((button) => button.dataset.open === dockGroup(fallback));
  (panel?.querySelector(".window-content") || launcher || desktopButton).focus({ preventScroll: true });
}

function hideWindow(panel, close) {
  const id = panel.dataset.window;
  stack = stack.filter((item) => item !== id);
  if (close) {
    panel.remove();
    windows.delete(id);
  }
  syncWindows();
  setRoute(stack.at(-1), "replace");
  focusTopWindow(id);
}

function showDesktop() {
  if (stack.length) tuckedAway = stack;
  stack = [];
  syncWindows();
}

function toggleDesktop() {
  if (stack.length) showDesktop();
  else if (tuckedAway.length) {
    stack = tuckedAway;
    tuckedAway = [];
    syncWindows();
    focusTopWindow();
  } else return openWindow("works");
  setRoute(stack.at(-1), "push");
}

function toggleMaximize(panel) {
  const expanded = panel.classList.toggle("maximized");
  const button = panel.querySelector('[data-action="maximize"]');
  const label = expanded ? "Restore size" : "Maximise";
  button.setAttribute("aria-label", label);
  button.title = label;
  syncWindows();
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(value, max));
}

function enableWindowDrag(panel) {
  const bar = panel.querySelector(".window-bar");
  let drag;
  bar.addEventListener("dblclick", (event) => {
    if (!phoneView.matches && !event.target.closest("button")) toggleMaximize(panel);
  });
  bar.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 || event.target.closest("button") || compactView.matches || phoneView.matches || panel.classList.contains("maximized")) return;
    drag = {
      pointer: event.pointerId,
      x: event.clientX - panel.offsetLeft,
      y: event.clientY - panel.offsetTop,
    };
    bar.setPointerCapture(event.pointerId);
    bar.classList.add("is-dragging");
  });
  bar.addEventListener("pointermove", (event) => {
    if (drag?.pointer !== event.pointerId) return;
    const left = clamp(event.clientX - drag.x, 0, stage.clientWidth - panel.offsetWidth);
    const top = clamp(event.clientY - drag.y, 0, stage.clientHeight - panel.offsetHeight);
    panel.style.setProperty("--x", `${left}px`);
    panel.style.setProperty("--y", `${top}px`);
  });
  bar.addEventListener("lostpointercapture", () => {
    drag = undefined;
    bar.classList.remove("is-dragging");
  });
}

function resetPlacements() {
  for (const panel of windows.values()) {
    panel.style.removeProperty("--x");
    panel.style.removeProperty("--y");
  }
}

const plural = new Intl.PluralRules("en");
function projectCount(count) {
  const form = { one: "project", few: "projects", many: "projects" };
  return `${count} ${form[plural.select(count)]}`;
}

function selectFilter(button) {
  const panel = button.closest(".app-window");
  for (const filter of panel.querySelectorAll("[data-filter]")) {
    filter.setAttribute("aria-pressed", String(filter === button));
  }
  const category = button.dataset.filter;
  const cards = Array.from(panel.querySelectorAll(".project-card"));
  for (const card of cards) card.hidden = category !== "all" && card.dataset.category !== category;
  const count = cards.filter((card) => !card.hidden).length;
  panel.querySelector("#project-count").textContent = projectCount(count);
}

function magnifyDock(event) {
  if (reducedMotion.matches || event.pointerType !== "mouse" || phoneView.matches) return;
  const bounds = dockButtons.map((button) => button.getBoundingClientRect());
  dockButtons.forEach((button, index) => {
    const rect = bounds[index];
    const delta = (event.clientX - rect.x - rect.width / 2) / rect.width;
    const weight = Math.exp(-1.35 * delta * delta);
    button.style.setProperty("--scale", 1 + .43 * weight);
    button.style.setProperty("--shift", (-Math.tanh(delta * 2) * rect.width * .26) + "px");
  });
  const divider = dock.querySelector(".dock-divider");
  const left = dockButtons.indexOf(divider.previousElementSibling);
  const nearDivider = (bounds[left].right + bounds[left + 1].left) / 2;
  const shift = Math.tanh((nearDivider - event.clientX) / bounds[left].width) * bounds[left].width * .20;
  divider.style.transform = `translateX(${shift}px)`;
}

function clearMagnification() {
  dock.querySelector(".dock-divider").style.removeProperty("transform");
  for (const button of dockButtons) {
    button.style.removeProperty("--scale");
    button.style.removeProperty("--shift");
  }
}

dock.addEventListener("pointermove", magnifyDock);
dock.addEventListener("pointerleave", clearMagnification);
reducedMotion.addEventListener("change", clearMagnification);

document.addEventListener("click", (event) => {
  // Return from the gallery to the tab that contains the selected image.
  const link = event.target.closest('.gallery-image[data-trest-tab]');
  if (link && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
    event.preventDefault();
    openWindow("trest");
    const panel = windows.get("trest");
    selectTab(panel, Number(link.dataset.trestTab));
    panel.querySelector(".window-content").scrollTop = 0;
    return;
  }
  const button = event.target.closest("button");
  if (!button) return;
  const { open, filter, action } = button.dataset;
  const panel = button.closest(".app-window");
  if (action === "unlock" || action === "home") return goHome();
  if (action === "back") return phoneBack();
  if (action === "lock") {
    unlocked = false;
    syncPhone();
    setRoute(null, "push");
    lockButton.focus({ preventScroll: true });
    return;
  }
  if (open) openWindow(open);
  if (button.dataset.photo) {
    const index = photos.findIndex(photo => photo.src === button.dataset.photo);
    if (index >= 0) {
      openWindow("gallery");
      showPhoto(windows.get("gallery"), index);
    }
  }
  if (filter) selectFilter(button);
  if (button.matches('[role="tab"]')) selectTab(panel, Number(button.dataset.tab));
  if (action === "minimize" || action === "close") hideWindow(panel, action === "close");
  if (action === "maximize") toggleMaximize(panel);
  if (action === "bookmark") {
    const preview = panel.querySelector(".pb-preview");
    const sheet = preview.querySelector(".pb-desk");
    if (!sheet.childElementCount) {
      button.parentElement.querySelectorAll(".bookmark").forEach(side => sheet.append(side.cloneNode(true)));
      preview.addEventListener("click", e => {
        if (e.target === preview) preview.close();
      });
    }
    preview.showModal();
  }
  if (action === "desktop") toggleDesktop();
  if (action === "next" || action === "prev") changePhoto(panel, action === "next" ? 1 : -1);
});

function raisePanel(event) {
  const panel = event.target.closest(".app-window");
  if (panel && panel.dataset.window !== stack.at(-1)) {
    openWindow(panel.dataset.chapter || panel.dataset.window, { route: "replace", focus: false });
  }
}

stage.addEventListener("pointerdown", raisePanel);
stage.addEventListener("focusin", raisePanel);
document.addEventListener("keydown", (event) => {
  if (document.querySelector(".pb-preview[open]")) return;
  const active = stack.at(-1);
  if (event.key === "Escape" && active) {
    if (phoneView.matches) phoneBack();
    else hideWindow(windows.get(active), false);
  }
  if (["logos", "landing", "trest", "quarters"].includes(active) && !event.altKey && !event.metaKey && !event.ctrlKey) {
    const panel = windows.get(active);
    const count = panel.querySelectorAll('[role="tab"]').length;
    const current = Number(panel.querySelector('[aria-selected="true"]').dataset.tab);
    const keys = {
      ArrowLeft: (current + count - 1) % count,
      ArrowRight: (current + 1) % count,
    };
    if (event.target.closest('[role="tab"]')) {
      keys.Home = 0;
      keys.End = count - 1;
    }
    if (Object.hasOwn(keys, event.key)) {
      event.preventDefault();
      selectTab(panel, keys[event.key]);
    }
  }
  if (active === "gallery" && !event.altKey && !event.metaKey && !event.ctrlKey) {
    if (event.key === "ArrowLeft") changePhoto(windows.get(active), -1);
    if (event.key === "ArrowRight") changePhoto(windows.get(active), 1);
  }
});

window.addEventListener("resize", resetPlacements);
compactView.addEventListener("change", syncWindows);
phoneView.addEventListener("change", syncPhone);
document.querySelector(".workspace").addEventListener("dblclick", (event) => {
  if (event.target.classList.contains("workspace")) resetPlacements();
});

function followRoute() {
  const id = location.hash.slice(1);
  unlocked = id !== "" && id !== "desktop";
  if (views.has(id) || quartersChapters.some(item => item.id === id)) openWindow(id, { route: false, focus: false });
  else if (id !== "dock" || phoneView.matches) showDesktop();
}

window.addEventListener("hashchange", followRoute);
updateClock();
followRoute();
