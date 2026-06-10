const featuredProjects = [
  {
    title: "Eco-Modular Habitation Units",
    category: "Sustainability",
    highlight: "High Impact",
    image: "eco",
    description:
      "A blueprint for rapid-deployment sustainable housing utilizing local biocomposites and circular waste systems.",
    label: "Blueprint V4.2",
  },
  {
    title: "Peer-to-Peer Microgrids",
    category: "Finance",
    image: "microgrid",
    description:
      "Decentralized energy trading platform for rural off-grid communities.",
    label: "Read Case Study",
  },
  {
    title: "Open-Source MedTech",
    category: "Education",
    image: "medtech",
    description:
      "Low-cost diagnostic tools manufactured using 3D printing and open hardware.",
    label: "Read Case Study",
  },
];

const archiveProjects = [
  {
    title: "Solar Irrigation Kit V2",
    category: "Technology",
    region: "Ecuador",
    sdg: "Clean Water and sanitation",
    phase: "Prototype",
    medium: "Physical",
    demographic: "Non-Profit",
    cost: "$15k",
    funding: ["Government", "Foundation"],
    tags: ["Ecuador", "Prototype", "Physical"],
    summary:
      "Scalable PV-driven water pumps designed for high-altitude smallholder farmers in the Andes region.",
    image: "irrigation",
  },
  {
    title: "Modular Plastic Bricks",
    category: "Infrastructure",
    region: "Indonesia",
    sdg: "Responsible consumption",
    phase: "Scaling",
    medium: "Spatial",
    demographic: "Social Enterprise",
    cost: "$62k",
    funding: ["Private", "Crowdfunding"],
    tags: ["Indonesia", "Scaling", "Spatial"],
    summary:
      "Interlocking construction blocks manufactured from 100% non-recyclable ocean waste plastics.",
    image: "bricks",
  },
  {
    title: "Biodiagnostics Kit",
    category: "Health",
    region: "Global South",
    sdg: "Good Health and well-being",
    phase: "Sustaining",
    medium: "Digital",
    demographic: "NGO",
    cost: "$28k",
    funding: ["Foundation", "Private"],
    tags: ["Global South", "Sustaining", "Digital"],
    summary:
      "Low-cost diagnostic platform for rapid detection of endemic diseases in remote tropical regions.",
    image: "diagnostic",
  },
  {
    title: "DataGrid Analytics",
    category: "Software",
    region: "Nairobi",
    sdg: "Innovation and infrastructure",
    phase: "Proposal",
    medium: "Organizational",
    demographic: "Government",
    cost: "$90k",
    funding: ["Government", "Foundation"],
    tags: ["Nairobi", "Proposal", "Organizational"],
    summary:
      "Decentralized platform for mapping informal settlements using high-resolution satellite imagery.",
    image: "datagrid",
  },
  {
    title: "Community Heat Atlas",
    category: "Research",
    region: "India",
    sdg: "Climate Action",
    phase: "Prompt",
    medium: "Digital",
    demographic: "Non-Profit",
    cost: "$12k",
    funding: ["Foundation"],
    tags: ["India", "Prompt", "Digital"],
    summary:
      "Participatory heat-mapping toolkit for coastal neighborhoods facing extreme temperatures.",
    image: "atlas",
  },
  {
    title: "Waste Sorting Exchange",
    category: "Urbanism",
    region: "Kenya",
    sdg: "Sustainable cities",
    phase: "Scaling",
    medium: "Organizational",
    demographic: "Social Enterprise",
    cost: "$31k",
    funding: ["Private", "Government"],
    tags: ["Kenya", "Scaling", "Organizational"],
    summary:
      "Incentive-based recycling marketplace connecting informal collectors with local processors.",
    image: "waste",
  },
  {
    title: "Water Commons Library",
    category: "Civic",
    region: "Brazil",
    sdg: "Clean Water and sanitation",
    phase: "Sustaining",
    medium: "Spatial",
    demographic: "Public Sector",
    cost: "$44k",
    funding: ["Government", "Foundation"],
    tags: ["Brazil", "Sustaining", "Spatial"],
    summary:
      "A neighborhood water literacy hub combining public infrastructure, learning, and monitoring.",
    image: "water",
  },
  {
    title: "Open Clinic Network",
    category: "Health",
    region: "Global South",
    sdg: "Good Health and well-being",
    phase: "Prototype",
    medium: "Digital",
    demographic: "NGO",
    cost: "$56k",
    funding: ["Foundation", "Crowdfunding"],
    tags: ["Global South", "Prototype", "Digital"],
    summary:
      "An interoperable referral network that connects rural clinics with mobile specialists.",
    image: "clinic",
  },
  {
    title: "Solar Lantern Co-op",
    category: "Energy",
    region: "Uganda",
    sdg: "Affordable and clean energy",
    phase: "Prompt",
    medium: "Physical",
    demographic: "Cooperative",
    cost: "$19k",
    funding: ["Private"],
    tags: ["Uganda", "Prompt", "Physical"],
    summary:
      "Local assembly model for repairable solar lighting using a village-owned supply chain.",
    image: "lantern",
  },
  {
    title: "Transit Access Map",
    category: "Mobility",
    region: "Nairobi",
    sdg: "Sustainable cities",
    phase: "Proposal",
    medium: "Digital",
    demographic: "Government",
    cost: "$22k",
    funding: ["Government", "Foundation"],
    tags: ["Nairobi", "Proposal", "Digital"],
    summary:
      "Open mapping tools that improve last-mile route design for informal transit users.",
    image: "transit",
  },
  {
    title: "Food Forest Ledger",
    category: "Agriculture",
    region: "Ecuador",
    sdg: "Zero hunger",
    phase: "Scaling",
    medium: "Organizational",
    demographic: "Non-Profit",
    cost: "$47k",
    funding: ["Foundation", "Private"],
    tags: ["Ecuador", "Scaling", "Organizational"],
    summary:
      "A community bookkeeping system for shared orchards, seed exchange, and harvest planning.",
    image: "forest",
  },
  {
    title: "Public Air Sensor Network",
    category: "Environment",
    region: "India",
    sdg: "Climate Action",
    phase: "Sustaining",
    medium: "Spatial",
    demographic: "Public Sector",
    cost: "$38k",
    funding: ["Government", "Crowdfunding"],
    tags: ["India", "Sustaining", "Spatial"],
    summary:
      "A low-maintenance network of neighborhood air sensors with public dashboards and alerts.",
    image: "air",
  },
];

const imageThemes = {
  eco: {
    sky: "#1f6fbe",
    grass: "#244d17",
    building: "#d8b56a",
    building2: "#4c6f54",
  },
  canopyHero: {
    sky: "#61c7ea",
    grass: "#6d8f52",
    building: "#d9d2c1",
    building2: "#87a7af",
  },
  canopyIntro: {
    sky: "#1c3d5c",
    grass: "#84a94a",
    building: "#e0ce9a",
    building2: "#50798f",
  },
  canopyFoliage: {
    sky: "#e5f1b9",
    grass: "#4f7930",
    building: "#78b145",
    building2: "#d3eab0",
  },
  canopyOutcome: {
    sky: "#d8f800",
    grass: "#b9db00",
    building: "#f2f2f2",
    building2: "#d6f500",
  },
  canopyBalance: {
    sky: "#fff0f0",
    grass: "#f7c0be",
    building: "#ef6868",
    building2: "#c63e3e",
  },
  microgrid: {
    sky: "#eaa26d",
    grass: "#9f6b43",
    building: "#255f85",
    building2: "#f1e9d4",
  },
  medtech: {
    sky: "#0d1620",
    grass: "#3d4a58",
    building: "#8ea5b5",
    building2: "#202327",
  },
  irrigation: {
    sky: "#d5d8de",
    grass: "#a7b15c",
    building: "#6b6d5b",
    building2: "#c8c8c8",
  },
  bricks: {
    sky: "#5c5b5a",
    grass: "#a8a29f",
    building: "#d9d7d3",
    building2: "#c0b5ae",
  },
  diagnostic: {
    sky: "#1c1d1f",
    grass: "#0a0a0a",
    building: "#565656",
    building2: "#a7a7a7",
  },
  datagrid: {
    sky: "#121212",
    grass: "#202020",
    building: "#808080",
    building2: "#444444",
  },
  atlas: {
    sky: "#f2d9ba",
    grass: "#6d8b78",
    building: "#c76f54",
    building2: "#f1efea",
  },
  waste: {
    sky: "#2d3438",
    grass: "#8a8d7d",
    building: "#d9d0c3",
    building2: "#666f77",
  },
  water: {
    sky: "#a0d7f5",
    grass: "#3d90bc",
    building: "#f1f5f7",
    building2: "#557895",
  },
  clinic: {
    sky: "#112233",
    grass: "#37515f",
    building: "#dfe5eb",
    building2: "#90a8bf",
  },
  lantern: {
    sky: "#191d0f",
    grass: "#809234",
    building: "#e5df9b",
    building2: "#3b3d19",
  },
  transit: {
    sky: "#142636",
    grass: "#7f8b95",
    building: "#d2d7dc",
    building2: "#5c6b77",
  },
  forest: {
    sky: "#6f8d45",
    grass: "#314d2d",
    building: "#92bb74",
    building2: "#d8ecb5",
  },
  air: {
    sky: "#2d3f4f",
    grass: "#74848e",
    building: "#c7d2d8",
    building2: "#6f7f8a",
  },
};

function svgArt(themeName, variant = 0) {
  const theme = imageThemes[themeName] || imageThemes.eco;
  const seed = variant * 37 + themeName.length * 11;
  if (themeName === "canopyBalance") {
    const tilt = (seed % 7) - 3;
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 620">
        <defs>
          <linearGradient id="bg" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stop-color="#fff8f7"/>
            <stop offset="100%" stop-color="#fff1f0"/>
          </linearGradient>
          <filter id="soft">
            <feGaussianBlur stdDeviation="1.2"/>
          </filter>
        </defs>
        <rect width="900" height="620" fill="url(#bg)"/>
        <g opacity=".15" filter="url(#soft)">
          <circle cx="170" cy="170" r="92" fill="#ff8080"/>
          <circle cx="700" cy="150" r="70" fill="#e94f4f"/>
          <circle cx="580" cy="420" r="118" fill="#ffd0d0"/>
        </g>
        <g transform="translate(450 305)">
          <g transform="rotate(${tilt - 16}) translate(-250 -125)">
            <rect x="28" y="36" width="170" height="240" rx="12" fill="#fff" stroke="#e53c3c" stroke-width="6"/>
            <rect x="42" y="50" width="142" height="102" rx="8" fill="#ffeaea"/>
            <circle cx="76" cy="100" r="14" fill="#e53c3c"/>
            <path d="M56 178c22-20 55-20 77 0" fill="none" stroke="#e53c3c" stroke-width="10" stroke-linecap="round"/>
            <text x="58" y="214" font-family="Arial, Helvetica, sans-serif" font-size="16" font-weight="700" fill="#e53c3c">20</text>
          </g>
          <g transform="rotate(${tilt + 7}) translate(-85 -140)">
            <rect x="0" y="0" width="220" height="282" rx="14" fill="#fff" stroke="#ff6d6d" stroke-width="6"/>
            <rect x="20" y="22" width="180" height="126" rx="12" fill="#fff0f0"/>
            <circle cx="88" cy="78" r="18" fill="#ff4c4c"/>
            <circle cx="132" cy="78" r="18" fill="#ffb0b0"/>
            <rect x="56" y="148" width="110" height="18" rx="9" fill="#ff4c4c"/>
            <rect x="70" y="180" width="80" height="10" rx="5" fill="#ff9d9d"/>
            <text x="42" y="242" font-family="Arial, Helvetica, sans-serif" font-size="18" font-weight="700" fill="#ff4c4c">Unjust Relations</text>
          </g>
          <g transform="rotate(${tilt + 20}) translate(95 -122)">
            <rect x="0" y="0" width="170" height="240" rx="12" fill="#fff" stroke="#ff6d6d" stroke-width="6"/>
            <rect x="18" y="22" width="134" height="98" rx="10" fill="#fff0f0"/>
            <circle cx="54" cy="78" r="14" fill="#ff7676"/>
            <path d="M40 142h88" stroke="#ff4b4b" stroke-width="10" stroke-linecap="round"/>
            <path d="M44 170h60" stroke="#ffb0b0" stroke-width="8" stroke-linecap="round"/>
            <text x="24" y="214" font-family="Arial, Helvetica, sans-serif" font-size="16" font-weight="700" fill="#ff4b4b">Value</text>
          </g>
        </g>
        <g>
          <text x="450" y="566" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="17" font-weight="700" fill="#ff4b4b" letter-spacing="3">UNJUST RELATIONS | VALUE EROSION | RESOURCE INTENSIVE</text>
        </g>
      </svg>
    `;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }
  const lightX = 15 + ((seed * 13) % 60);
  const lightY = 10 + ((seed * 7) % 35);
  const accent = `hsl(${(seed * 9) % 360} 75% 58%)`;
  const accent2 = `hsl(${(seed * 17) % 360} 68% 72%)`;
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 620">
      <defs>
        <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stop-color="${theme.sky}"/>
          <stop offset="100%" stop-color="${theme.building2}"/>
        </linearGradient>
        <linearGradient id="ground" x1="0" x2="1">
          <stop offset="0%" stop-color="${theme.grass}"/>
          <stop offset="100%" stop-color="${theme.building}"/>
        </linearGradient>
        <radialGradient id="glow" cx="${lightX}%" cy="${lightY}%" r="40%">
          <stop offset="0%" stop-color="${accent2}" stop-opacity="0.75"/>
          <stop offset="40%" stop-color="${accent}" stop-opacity="0.28"/>
          <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
        </radialGradient>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/>
          <feColorMatrix type="saturate" values="0"/>
          <feComponentTransfer>
            <feFuncA type="table" tableValues="0 0.2"/>
          </feComponentTransfer>
        </filter>
      </defs>
      <rect width="900" height="620" fill="url(#sky)"/>
      <rect y="390" width="900" height="230" fill="url(#ground)"/>
      <circle cx="480" cy="310" r="220" fill="url(#glow)"/>
      <ellipse cx="460" cy="560" rx="350" ry="120" fill="#0f2410" opacity="0.3"/>
      <g opacity="0.96">
        <rect x="110" y="250" width="220" height="180" rx="2" fill="${theme.building}"/>
        <rect x="155" y="210" width="250" height="220" rx="2" fill="${theme.building2}"/>
        <rect x="365" y="180" width="150" height="250" rx="4" fill="${theme.building}"/>
        <rect x="520" y="240" width="220" height="170" rx="2" fill="${theme.building2}"/>
        <rect x="610" y="215" width="180" height="195" rx="2" fill="${theme.building}"/>
      </g>
      <g opacity="0.75">
        ${Array.from({ length: 9 }, (_, i) => `<rect x="${125 + i * 22}" y="${270 + (i % 2) * 14}" width="10" height="${120 - (i % 3) * 14}" fill="#fff" opacity="0.16"/>`).join("")}
      </g>
      <g opacity="0.9">
        <path d="M0 470 C120 430 230 450 370 486 C470 512 600 530 900 480 L900 620 L0 620 Z" fill="#0d1808" opacity="0.35"/>
        <path d="M0 505 C150 470 260 485 420 520 C540 548 680 570 900 530" fill="none" stroke="#fff" stroke-opacity="0.14" stroke-width="3"/>
      </g>
      <g filter="url(#grain)" opacity="0.22">
        <rect width="900" height="620" fill="#fff"/>
      </g>
      <g opacity="0.92">
        <circle cx="${180 + (seed % 7) * 18}" cy="${140 + (seed % 5) * 12}" r="8" fill="#fff"/>
        <circle cx="${625 + (seed % 9) * 6}" cy="${160 + (seed % 3) * 12}" r="5" fill="#fff"/>
        <circle cx="${300 + (seed % 11) * 7}" cy="${210 + (seed % 4) * 9}" r="4" fill="#fff"/>
      </g>
      <g opacity="0.5">
        <path d="M648 190 C660 150 684 116 732 98" stroke="#fff" stroke-width="4" fill="none"/>
        <path d="M650 189 l24 -12 l-11 25 z" fill="#fff"/>
      </g>
    </svg>
  `;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const realImageQueries = {
  eco: "sustainable housing,solar roof,green architecture",
  microgrid: "hands smartphone community energy market",
  medtech: "prosthetic hand,medical technology,workbench",
  canopyHero: "glass courtyard modern architecture urban plaza",
  canopyIntro: "steel canopy structure modern courtyard",
  canopyFoliage: "hanging plants,urban greenhouse,vertical garden",
  canopyOutcome: "lush green wall,indoor garden,sunlight",
  canopyBalance: "community workshop,design thinking,people",
  irrigation: "solar irrigation field,agriculture technology",
  bricks: "modular concrete blocks,construction materials,texture",
  diagnostic: "medical device,lab instrument,tablet screen",
  datagrid: "data dashboard,city skyline,analytics screen",
  atlas: "community garden,food forest,urban agriculture",
  waste: "recycling plant,plastic waste,sorting facility",
  water: "public water infrastructure,community fountain,urban water",
  clinic: "rural clinic,healthcare corridor,medical center",
  lantern: "solar lantern,village,clean energy",
  transit: "transit map,urban mobility,street network",
  forest: "orchard,community agriculture,food forest",
  air: "air quality sensor,monitoring device,dashboard",
  default: "modern architecture,editorial photo,city",
};

function buildRealImageUrl(key, index = 0, size = "1600x1200") {
  const query = realImageQueries[key] || realImageQueries.default;
  const seed = Math.abs((key || "default").length * 19 + index * 23) % 99999;
  return `https://source.unsplash.com/featured/${size}/?${encodeURIComponent(query)}&sig=${seed}`;
}

function getImageSrc(key, index = 0) {
  return buildRealImageUrl(key, index);
}

function formatCategoryTitle(text) {
  return text.replace(/([a-z])([A-Z])/g, "$1 $2");
}

function setupHomePage() {
  if (document.body?.dataset.page !== "home") return;
  const searchForm = document.querySelector("[data-home-search]");
  const faqItems = Array.from(document.querySelectorAll("[data-faq-item]"));
  const modal = document.querySelector("[data-modal]");
  const modalImage = modal?.querySelector("[data-modal-image]");
  const modalTitle = modal?.querySelector("[data-modal-title]");
  const modalCopy = modal?.querySelector("[data-modal-copy]");
  const modalTag = modal?.querySelector("[data-modal-tag]");
  const modalClose = modal?.querySelector("[data-modal-close]");
  const featuredButtons = Array.from(document.querySelectorAll("[data-open-project]"));

  searchForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(searchForm);
    const params = new URLSearchParams();
    const query = formData.get("query")?.toString().trim();
    const geography = formData.get("geography")?.toString();
    const sdg = formData.get("sdg")?.toString();
    if (query) params.set("search", query);
    if (geography && geography !== "All Regions") params.set("region", geography);
    if (sdg && sdg !== "All SDGs") params.set("sdg", sdg);
    window.location.href = `archive.html?${params.toString()}`;
  });

  faqItems.forEach((item) => {
    const button = item.querySelector(".faq-question");
    button?.addEventListener("click", () => {
      const open = item.classList.toggle("is-open");
      button.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  function openProject(projectKey) {
    const project = featuredProjects.find((item) => item.image === projectKey);
    if (!project || !modal) return;
    modalImage.src = getImageSrc(project.image, 3);
    modalTitle.textContent = project.title;
    modalCopy.textContent = project.description;
    modalTag.textContent = project.category;
    modal.classList.add("is-open");
  }

  featuredButtons.forEach((button) => {
    button.addEventListener("click", () => openProject(button.dataset.openProject));
  });

  modalClose?.addEventListener("click", () => modal.classList.remove("is-open"));
  modal?.addEventListener("click", (event) => {
    if (event.target === modal) modal.classList.remove("is-open");
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") modal?.classList.remove("is-open");
  });
}

function buildArchiveCard(project, index) {
  const card = document.createElement("article");
  card.className = "archive-card";

  const image = document.createElement("div");
  image.className = "archive-card__image";
  image.innerHTML = `
    <img src="${getImageSrc(project.image, index)}" alt="${project.title}">
    <div class="tag-row">
      <span class="tag tag--dark">${project.category}</span>
    </div>
  `;

  const body = document.createElement("div");
  body.className = "archive-card__body";
  body.innerHTML = `
    <h3 class="archive-card__title">${project.title}</h3>
    <p class="archive-card__copy">${project.summary}</p>
    <div class="meta-row">${project.tags.map((tag) => `<span class="meta">${tag}</span>`).join("")}</div>
    <div class="archive-card__footer">
      <a href="#" data-open-details="${project.title}">Explore Details</a>
      <span aria-hidden="true">→</span>
    </div>
  `;

  card.append(image, body);
  return card;
}

function setupArchivePage() {
  if (document.body?.dataset.page !== "archive") return;
  const cardsWrap = document.querySelector("[data-archive-cards]");
  const countEl = document.querySelector("[data-results-count]");
  const pageButtons = document.querySelectorAll("[data-page-button]");
  const gridBtn = document.querySelector("[data-grid-view]");
  const listBtn = document.querySelector("[data-list-view]");
  const modal = document.querySelector("[data-modal]");
  const modalImage = modal?.querySelector("[data-modal-image]");
  const modalTitle = modal?.querySelector("[data-modal-title]");
  const modalCopy = modal?.querySelector("[data-modal-copy]");
  const modalTag = modal?.querySelector("[data-modal-tag]");
  const modalClose = modal?.querySelector("[data-modal-close]");

  const controls = {
    search: document.querySelector("[name='archiveSearch']"),
    location: document.querySelector("[name='location']"),
    sdg: document.querySelector("[name='sdg']"),
    demographic: document.querySelector("[name='demographic']"),
    agentType: document.querySelector("[name='agentType']"),
    teamSize: document.querySelector("[name='teamSize']"),
    funding: Array.from(document.querySelectorAll("[name='funding']")),
    medium: Array.from(document.querySelectorAll("[data-medium-pill]")),
    phase: Array.from(document.querySelectorAll("[data-phase-pill]")),
  };

  const archiveDefaults = {
    location: "",
    sdg: "Clean Water and sanitation",
    demographic: "",
    agentType: "Non-Profit",
    teamSize: "1",
    medium: "Physical",
    phase: "Prototype",
  };

  const state = {
    page: 1,
    view: "grid",
  };

  function readParams() {
    const params = new URLSearchParams(window.location.search);
    if (controls.search) controls.search.value = params.get("search") ?? "";
    if (controls.location) controls.location.value = params.get("region") ?? "All Regions";
    if (controls.sdg) controls.sdg.value = params.get("sdg") ?? "All SDGs";
    if (controls.demographic) controls.demographic.value = params.get("demographic") ?? "";
    if (controls.agentType) controls.agentType.value = params.get("agentType") ?? "Non-Profit";
    if (controls.teamSize) controls.teamSize.value = params.get("teamSize") ?? "1";
    const medium = params.get("medium");
    if (medium) {
      controls.medium.forEach((pill) => pill.classList.toggle("is-active", pill.dataset.value === medium));
    }
    const phase = params.get("phase");
    if (phase) {
      controls.phase.forEach((pill) => pill.classList.toggle("is-active", pill.dataset.value === phase));
    }
    const funding = (params.get("funding") ?? "").split(",").filter(Boolean);
    controls.funding.forEach((check) => {
      check.checked = funding.includes(check.value);
    });
    state.page = Number(params.get("page") || 1);
  }

  function getActiveMedium() {
    return controls.medium.find((pill) => pill.classList.contains("is-active"))?.dataset.value ?? "";
  }

  function getActivePhase() {
    return controls.phase.find((pill) => pill.classList.contains("is-active"))?.dataset.value ?? "";
  }

  function applyFilters() {
    const query = controls.search?.value.trim().toLowerCase() || "";
    const location = controls.location?.value || "";
    const sdg = controls.sdg?.value || "";
    const demographic = controls.demographic?.value || "";
    const agentType = controls.agentType?.value || "";
    const teamSize = controls.teamSize?.value || "";
    const medium = getActiveMedium();
    const phase = getActivePhase();
    const funding = controls.funding.filter((item) => item.checked).map((item) => item.value);

    const normalizedLocation = location === archiveDefaults.location ? "" : location;
    const normalizedSdg = sdg === archiveDefaults.sdg ? "" : sdg;
    const normalizedDemographic = demographic === archiveDefaults.demographic ? "" : demographic;
    const normalizedAgentType = agentType === archiveDefaults.agentType ? "" : agentType;
    const normalizedTeamSize = teamSize === archiveDefaults.teamSize ? "" : teamSize;
    const normalizedMedium = medium === archiveDefaults.medium ? "" : medium;
    const normalizedPhase = phase === archiveDefaults.phase ? "" : phase;

    let filtered = archiveProjects.filter((project) => {
      const matchesQuery =
        !query ||
        [project.title, project.summary, project.category, project.region, ...project.tags]
          .join(" ")
          .toLowerCase()
          .includes(query);
      const matchesLocation = !normalizedLocation || normalizedLocation === "All Regions" || project.region === normalizedLocation;
      const matchesSdg = !normalizedSdg || normalizedSdg === "All SDGs" || project.sdg === normalizedSdg;
      const matchesDemographic = !normalizedDemographic || project.demographic.toLowerCase().includes(normalizedDemographic.toLowerCase());
      const matchesAgent = !normalizedAgentType || project.demographic === normalizedAgentType;
      const matchesMedium = !normalizedMedium || project.medium === normalizedMedium;
      const matchesPhase = !normalizedPhase || project.phase === normalizedPhase;
      const matchesFunding = !funding.length || funding.every((item) => project.funding.includes(item));
      const matchesTeam = !normalizedTeamSize || Number(normalizedTeamSize) >= 1;
      return (
        matchesQuery &&
        matchesLocation &&
        matchesSdg &&
        matchesDemographic &&
        matchesAgent &&
        matchesMedium &&
        matchesPhase &&
        matchesFunding &&
        matchesTeam
      );
    });

    const params = new URLSearchParams();
    if (query) params.set("search", controls.search.value);
    if (normalizedLocation && normalizedLocation !== "All Regions") params.set("region", normalizedLocation);
    if (normalizedSdg && normalizedSdg !== "All SDGs") params.set("sdg", normalizedSdg);
    if (normalizedDemographic) params.set("demographic", normalizedDemographic);
    if (normalizedAgentType) params.set("agentType", normalizedAgentType);
    if (normalizedTeamSize) params.set("teamSize", normalizedTeamSize);
    if (normalizedMedium) params.set("medium", normalizedMedium);
    if (normalizedPhase) params.set("phase", normalizedPhase);
    if (funding.length) params.set("funding", funding.join(","));
    if (state.page > 1) params.set("page", String(state.page));
    history.replaceState({}, "", `?${params.toString()}`);

    const total = filtered.length;
    if (countEl) {
      const mediumChanged = medium && medium !== "Physical";
      const phaseChanged = phase && phase !== "Prototype";
      const agentChanged = agentType && agentType !== "Non-Profit";
      const teamChanged = teamSize && teamSize !== "1";
      const hasFilters =
        Boolean(
          query ||
          (location && location !== "All Regions" && location !== archiveDefaults.location) ||
          (sdg && sdg !== archiveDefaults.sdg && sdg !== "All SDGs") ||
          (demographic && demographic !== archiveDefaults.demographic) ||
          agentChanged ||
          teamChanged ||
          funding.length ||
          mediumChanged ||
          phaseChanged,
        );
      countEl.textContent = `${hasFilters ? total : 2422} Archived Projects`;
    }

    const perPage = 6;
    const pages = Math.max(1, Math.ceil(filtered.length / perPage));
    state.page = Math.min(Math.max(1, state.page), pages);
    const start = (state.page - 1) * perPage;
    const pageItems = filtered.slice(start, start + perPage);
    renderCards(pageItems);
    updatePagination(pages);
  }

  function renderCards(items) {
    if (!cardsWrap) return;
    cardsWrap.innerHTML = "";
    items.forEach((project, index) => {
      const card = buildArchiveCard(project, index);
      cardsWrap.append(card);
    });
    cardsWrap.classList.toggle("is-list", state.view === "list");
    cardsWrap.querySelectorAll("[data-open-details]").forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        const project = archiveProjects.find((item) => item.title === link.dataset.openDetails);
        if (!project || !modal) return;
        modalImage.src = getImageSrc(project.image, indexSeed(project.title));
        modalTitle.textContent = project.title;
        modalCopy.textContent = project.summary;
        modalTag.textContent = `${project.category} · ${project.region}`;
        modal.classList.add("is-open");
      });
    });
  }

  function indexSeed(text) {
    return text.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0) % 8;
  }

  function updatePagination(totalPages) {
    pageButtons.forEach((button) => {
      const page = Number(button.dataset.pageButton);
      button.classList.toggle("is-active", page === state.page);
      button.disabled = page > totalPages && page !== "prev" && page !== "next";
    });
  }

  controls.search?.addEventListener("input", () => {
    state.page = 1;
    applyFilters();
  });
  controls.location?.addEventListener("change", () => {
    state.page = 1;
    applyFilters();
  });
  controls.sdg?.addEventListener("change", () => {
    state.page = 1;
    applyFilters();
  });
  controls.demographic?.addEventListener("input", () => {
    state.page = 1;
    applyFilters();
  });
  controls.agentType?.addEventListener("change", () => {
    state.page = 1;
    applyFilters();
  });
  controls.teamSize?.addEventListener("input", () => applyFilters());
  controls.funding.forEach((item) => item.addEventListener("change", () => {
    state.page = 1;
    applyFilters();
  }));
  controls.medium.forEach((pill) => {
    pill.addEventListener("click", () => {
      controls.medium.forEach((item) => item.classList.remove("is-active"));
      pill.classList.add("is-active");
      state.page = 1;
      applyFilters();
    });
  });
  controls.phase.forEach((pill) => {
    pill.addEventListener("click", () => {
      controls.phase.forEach((item) => item.classList.remove("is-active"));
      pill.classList.add("is-active");
      state.page = 1;
      applyFilters();
    });
  });

  document.querySelector("[data-execute-search]")?.addEventListener("click", () => {
    state.page = 1;
    applyFilters();
  });

  pageButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const page = button.dataset.pageButton;
      if (page === "prev") state.page -= 1;
      else if (page === "next") state.page += 1;
      else state.page = Number(page);
      applyFilters();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  gridBtn?.addEventListener("click", () => {
    state.view = "grid";
    gridBtn.classList.add("is-active");
    listBtn?.classList.remove("is-active");
    cardsWrap?.classList.remove("is-list");
  });

  listBtn?.addEventListener("click", () => {
    state.view = "list";
    listBtn.classList.add("is-active");
    gridBtn?.classList.remove("is-active");
    cardsWrap?.classList.add("is-list");
  });

  modalClose?.addEventListener("click", () => modal.classList.remove("is-open"));
  modal?.addEventListener("click", (event) => {
    if (event.target === modal) modal.classList.remove("is-open");
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") modal?.classList.remove("is-open");
  });

  readParams();
  applyFilters();
}

function setupCommonMedia() {
  document.querySelectorAll("[data-project-image]").forEach((img) => {
    const key = img.dataset.projectImage;
    const seed = Number(img.dataset.seed || "0");
    img.src = getImageSrc(key, seed);
  });
}

function setupMobileNavigation() {
  document.querySelectorAll(".mobile-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const header = button.closest(".site-header");
      const nav = header?.querySelector(".nav");
      if (!nav) return;
      nav.classList.toggle("open");
    });
  });
}

function setupNewsletterForms() {
  document.querySelectorAll(".newsletter-form").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const button = form.querySelector("button");
      const originalText = button?.textContent;
      if (button) {
        button.textContent = "Subscribed";
        setTimeout(() => {
          button.textContent = originalText;
        }, 1200);
      }
      form.reset();
    });
  });
}

function setupToolsPages() {
  const page = document.body?.dataset.page;
  if (!page || !page.startsWith("tool")) return;

  document.querySelectorAll("[data-tool-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = link.getAttribute("href");
      if (!target || target.startsWith("#")) return;
      if (target.endsWith(".html")) return;
      event.preventDefault();
    });
  });

  const templateCards = Array.from(document.querySelectorAll("[data-template-card]"));
  const templateLabel = document.querySelector("[data-selected-template]");
  const addButton = document.querySelector("[data-add-selected]");
  const pageButtons = Array.from(document.querySelectorAll("[data-tool-page]"));
  const toolPageRoutes = {
    editor: "builder-review.html",
    library: "builder-transcription.html",
    collaborators: "builder-refined.html",
  };

  function selectTemplate(card) {
    templateCards.forEach((item) => item.classList.remove("is-selected"));
    card.classList.add("is-selected");
    if (templateLabel) templateLabel.textContent = card.dataset.templateCard || "Selected template";
  }

  templateCards.forEach((card) => {
    card.addEventListener("click", () => selectTemplate(card));
  });

  if (templateCards[0]) selectTemplate(templateCards[0]);

  addButton?.addEventListener("click", () => {
    window.location.href = "builder-refined.html";
  });

  pageButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const view = button.dataset.toolPage;
      const route = view ? toolPageRoutes[view] : null;
      if (!route) return;
      window.location.href = route;
    });
  });

  const layoutButtons = Array.from(document.querySelectorAll("[data-layout-type]"));
  const activeLayout = document.querySelector("[data-active-layout]");
  layoutButtons.forEach((button) => {
    button.addEventListener("click", () => {
      layoutButtons.forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");
      if (activeLayout) activeLayout.textContent = button.dataset.layoutType || "Editorial";
    });
  });

  const builderBlocks = Array.from(document.querySelectorAll("[data-builder-block]"));
  const blockTitle = document.querySelector("[data-selected-block]");
  builderBlocks.forEach((block) => {
    block.addEventListener("click", () => {
      builderBlocks.forEach((item) => item.classList.remove("is-selected"));
      block.classList.add("is-selected");
      if (blockTitle) blockTitle.textContent = block.dataset.builderBlock || "Selected block";
    });
  });

  const suggestionCards = Array.from(document.querySelectorAll("[data-suggestion-card]"));
  suggestionCards.forEach((card) => {
    const statusLabel = card.querySelector("[data-suggestion-status]");
    const actionButtons = Array.from(card.querySelectorAll("[data-suggestion-action]"));

    actionButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const action = button.dataset.suggestionAction;
        const accepted = action === "accept";

        card.dataset.status = accepted ? "accepted" : "resolved";
        card.classList.toggle("is-accepted", accepted);
        card.classList.toggle("is-resolved", !accepted);

        if (statusLabel) {
          statusLabel.textContent = accepted ? "Accepted" : "Resolved";
        }

        actionButtons.forEach((item) => {
          item.disabled = true;
        });
      });
    });
  });

  const timer = document.querySelector("[data-record-timer]");
  const recordBtn = document.querySelector("[data-record-btn]");
  const finishBtn = document.querySelector("[data-finish-session]");
  const muteBtn = document.querySelector("[data-mute-btn]");
  const smartBtn = document.querySelector("[data-smart-btn]");
  const transcriptStatus = document.querySelector("[data-transcription-status]");
  const transcriptUpload = document.querySelector("[data-transcript-upload]");
  const uploadedFiles = document.querySelector("[data-upload-list]");
  let seconds = 0;
  let recording = false;
  let muted = false;
  let smart = true;
  let timerId = null;

  function formatTime(totalSeconds) {
    const min = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
    const sec = String(totalSeconds % 60).padStart(2, "0");
    return `${min}:${sec}`;
  }

  function syncRecorderUI() {
    if (timer) timer.textContent = formatTime(seconds);
    if (transcriptStatus) transcriptStatus.textContent = recording ? "Recording live" : "Paused";
    if (recordBtn) recordBtn.textContent = recording ? "Stop" : "Record Live";
    if (muteBtn) muteBtn.textContent = muted ? "Unmute" : "Mute";
    if (smartBtn) smartBtn.textContent = smart ? "Smart Format On" : "Smart Format Off";
  }

  function startTimer() {
    if (timerId) return;
    timerId = window.setInterval(() => {
      seconds += 1;
      if (timer) timer.textContent = formatTime(seconds);
    }, 1000);
  }

  function stopTimer() {
    if (!timerId) return;
    window.clearInterval(timerId);
    timerId = null;
  }

  recordBtn?.addEventListener("click", () => {
    recording = !recording;
    if (recording) startTimer();
    else stopTimer();
    syncRecorderUI();
  });

  muteBtn?.addEventListener("click", () => {
    muted = !muted;
    syncRecorderUI();
  });

  smartBtn?.addEventListener("click", () => {
    smart = !smart;
    syncRecorderUI();
  });

  transcriptUpload?.addEventListener("change", () => {
    if (!uploadedFiles) return;

    uploadedFiles.innerHTML = "";
    const files = Array.from(transcriptUpload.files || []);

    if (!files.length) {
      uploadedFiles.innerHTML = '<p class="tool-upload-empty">No files uploaded yet.</p>';
      return;
    }

    files.forEach((file) => {
      const item = document.createElement("div");
      item.className = "tool-upload-item";
      item.innerHTML = `<strong>${file.name}</strong><span>${Math.max(1, Math.round(file.size / 1024))} KB</span>`;
      uploadedFiles.appendChild(item);
    });

    if (transcriptStatus) {
      transcriptStatus.textContent = files.length > 1 ? `${files.length} files ready` : `${files[0].name} ready`;
    }
  });

  finishBtn?.addEventListener("click", () => {
    stopTimer();
    window.location.href = "tools.html";
  });

  syncRecorderUI();
}

function setupSubmissionFlow() {
  if (document.body?.dataset.page !== "submission-flow") return;

  const panels = Array.from(document.querySelectorAll("[data-submission-step-panel]"));
  const progress = Array.from(document.querySelectorAll(".submission-progress span"));
  const stepButtons = Array.from(document.querySelectorAll("[data-step-next]"));
  const stagePills = Array.from(document.querySelectorAll("[data-stage-group] .pill"));
  const caption = document.querySelector(".page-caption");
  const stepCaptions = {
    1: "Builder: In-line Review & Suggestions",
    2: "Builder: In-line Review & Suggestions",
    3: "Builder: In-line Review & Suggestions",
  };

  function getStep() {
    const value = Number(new URLSearchParams(window.location.search).get("step") || "1");
    return Math.min(3, Math.max(1, value || 1));
  }

  function setStep(step) {
    panels.forEach((panel) => panel.classList.toggle("is-active", Number(panel.dataset.submissionStepPanel) === step));
    progress.forEach((item, index) => item.classList.toggle("is-active", index < step));
    if (caption) caption.textContent = stepCaptions[step] || stepCaptions[1];
    const params = new URLSearchParams(window.location.search);
    params.set("step", String(step));
    history.replaceState({}, "", `?${params.toString()}`);
  }

  stagePills.forEach((pill) => {
    pill.addEventListener("click", () => {
      stagePills.forEach((item) => item.classList.remove("is-active"));
      pill.classList.add("is-active");
    });
  });

  stepButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const target = button.dataset.stepNext;
      if (target === "home") {
        window.location.href = "index.html";
        return;
      }
      const nextStep = Number(target);
      if (!Number.isNaN(nextStep)) setStep(nextStep);
    });
  });

  setStep(getStep());
}

function setupReviewerPortal() {
  if (document.body?.dataset.page !== "reviewer-portal") return;

  const navButtons = Array.from(document.querySelectorAll("[data-review-view]"));
  const panels = Array.from(document.querySelectorAll("[data-review-panel]"));
  const caption = document.querySelector("[data-review-caption]");
  const modeButtons = Array.from(document.querySelectorAll("[data-view-mode]"));
  const fileTable = document.querySelector("[data-file-table]");
  const goThreadButtons = Array.from(document.querySelectorAll("[data-go-thread]"));
  const reviewCommentForms = Array.from(document.querySelectorAll("[data-review-comment-form], [data-review-thread-form]"));
  const accordions = Array.from(document.querySelectorAll("[data-accordion] .review-accordion__item"));
  const captions = {
    body: "Body",
    comments: "Comments & Review - V1",
    files: "File Management - V2",
    help: "Help & FAQ - V2",
    queue: "Review Queue",
    thread: "Review Thread",
  };

  function getView() {
    return new URLSearchParams(window.location.search).get("view") || "body";
  }

  function setView(view) {
    navButtons.forEach((button) => button.classList.toggle("is-active", button.dataset.reviewView === view));
    panels.forEach((panel) => panel.classList.toggle("is-active", panel.dataset.reviewPanel === view));
    if (caption) caption.textContent = captions[view] || captions.body;
    const params = new URLSearchParams(window.location.search);
    params.set("view", view);
    history.replaceState({}, "", `?${params.toString()}`);
  }

  navButtons.forEach((button) => {
    button.addEventListener("click", () => setView(button.dataset.reviewView || "body"));
  });

  modeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      modeButtons.forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");
      fileTable?.classList.toggle("is-list", button.dataset.viewMode === "list");
    });
  });

  accordions.forEach((button) => {
    button.addEventListener("click", () => {
      const open = button.classList.toggle("is-open");
      const panel = button.nextElementSibling;
      if (panel) panel.style.display = open ? "block" : "none";
    });
    const panel = button.nextElementSibling;
    if (!button.classList.contains("is-open") && panel) panel.style.display = "none";
  });

  goThreadButtons.forEach((button) => button.addEventListener("click", () => setView("thread")));

  reviewCommentForms.forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const textarea = form.querySelector("textarea");
      const list = form.closest(".review-view")?.querySelector(".review-thread-list");
      if (!textarea || !list || !textarea.value.trim()) return;
      const card = document.createElement("article");
      card.className = "comment-card comment-card--reply";
      card.innerHTML = `<strong>You</strong><p>${textarea.value.trim()}</p>`;
      list.appendChild(card);
      textarea.value = "";
    });
  });

  setView(getView());
}

function setupAuthPage() {
  if (document.body?.dataset.page !== "auth") return;

  const signupPanel = document.querySelector("#signup-panel");
  const openButtons = Array.from(document.querySelectorAll("[data-auth-toggle]"));
  const closeButtons = Array.from(document.querySelectorAll("[data-auth-close]"));
  const forms = Array.from(document.querySelectorAll("[data-auth-form]"));

  function setSignupOpen(open, focusField = false) {
    if (!signupPanel) return;

    signupPanel.hidden = !open;
    signupPanel.classList.toggle("is-open", open);
    openButtons.forEach((button) => {
      button.setAttribute("aria-expanded", String(open));
      button.textContent = open ? "Hide Create Account" : "New here? Create Account";
    });

    if (open && focusField) {
      window.requestAnimationFrame(() => {
        const field = signupPanel.querySelector("input, button");
        field?.focus();
      });
      signupPanel.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  openButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const willOpen = signupPanel?.hidden !== false;
      setSignupOpen(willOpen, true);
    });
  });

  closeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      setSignupOpen(false);
      openButtons[0]?.focus();
    });
  });

  if (window.location.hash === "#signup" || window.location.hash === "#signup-panel") {
    setSignupOpen(true, false);
  }

  forms.forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      window.location.href = "tools.html";
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupCommonMedia();
  setupMobileNavigation();
  setupNewsletterForms();
  setupHomePage();
  setupArchivePage();
  setupToolsPages();
  setupSubmissionFlow();
  setupReviewerPortal();
  setupAuthPage();
});

