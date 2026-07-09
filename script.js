const socialLinks = {
  email: "mailto:kangraka18@gmail.com",
  linkedin: "https://www.linkedin.com/in/raka-guntur",
  instagram: "https://www.instagram.com/kangraka18"
};

// Edit this array to maintain portfolio content and replace image paths.
const portfolioItems = [
  {
    title: "Prospecting and Client Acquisition",
    category: "Business Development and Sales",
    year: "2023-2025",
    image: "assets/raka-portfolio-bds1.png",
    summary:
      "Successfully acquired 10+ new clients and managed 15+ existingclients, contributing to a 27% increase in annual sales opportunities through strategic prospecting and relationship management.",
    tags: ["Lead Generation", "Prospecting", "Customer Relationships"]
  },
  {
    title: "Business Research and Market Analysis",
    category: "Business Development and Sales",
    year: "2024-2025",
    image: "assets/raka-portfolio-bds2.png",
    summary:
      "Conducted comprehensive Business Requirement Documents and identified key opportunities for business growth and expansion.",
    tags: ["Market Research", "Analysis", "Strategy"]
  },
  {
    title: "Making Business Proposals and Presentations",
    category: "Business Development and Sales",
    year: "2023-2026",
    image: "assets/raka-portfolio-bds3.png",
    summary:
      "Developed and presented tailored business proposals that improved client conversion rates by 25% and accelerated deal closures.",
    tags: ["Proposal Writing", "Presentation Skills", "Client Engagement"]
  },
  {
    title: "Making Business Proposals and Presentations",
    category: "Intellectual Property Management",
    year: "2026",
    image: "assets/raka-portfolio-ip1.png",
    summary:
      "Conducted IP development and commercialization studies by creating a brand mascot, identifying multiple licensing opportunities and regulation that increased the monetization potential of company-owned intellectual assets.",
    tags: ["IP Strategy", "Commercialization", "Licensing"]
  },
  {
    title: "Technical Documentation and Guide ",
    category: "Technical Writing",
    year: "2024-2025",
    image: "assets/raka-portfolio-tw1.png",
    summary:
      "Translated complex business and technical requirements into clear documentation, improving communication between stakeholders and development teams.",
    tags: ["Documentation", "Technical Writing", "User Guides"]
  },
  {
    title: "Project Manager on Website Development",
    category: "Project Management",
    year: "2024-2025",
    image: "assets/raka-portfolio-pm1.png",
    summary:
      "Coordinated cross-functional teams including business, design, and technical stakeholders, improving project execution efficiency and communication.",
    tags: ["Projects", "Timeline", "Delivery"]
  },
];

const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

document.querySelectorAll("[data-social]").forEach((link) => {
  const key = link.getAttribute("data-social");
  if (key && socialLinks[key]) {
    link.setAttribute("href", socialLinks[key]);
  }
});

const currentPage = window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll("[data-nav-link]").forEach((link) => {
  const linkPage = link.getAttribute("href");
  if (linkPage === currentPage) {
    link.classList.add("is-active");
  }
});

function createPortfolioCard(item) {
  const article = document.createElement("article");
  article.className = "portfolio-card";
  article.dataset.category = item.category;

  const tags = item.tags.map((tag) => `<span>${tag}</span>`).join("");

  article.innerHTML = `
    <img src="${item.image}" alt="${item.title}" />
    <div class="portfolio-card-body">
      <div class="portfolio-card-meta">
        <span>${item.category}</span>
        <span>${item.year}</span>
      </div>
      <h3>${item.title}</h3>
      <p>${item.summary}</p>
      <div class="tag-list" aria-label="Project tags">${tags}</div>
    </div>
  `;

  return article;
}

function renderPortfolio(filter = "All") {
  document.querySelectorAll("[data-portfolio-grid]").forEach((grid) => {
    const limit = Number(grid.dataset.limit || 0);
    const filteredItems =
      filter === "All" ? portfolioItems : portfolioItems.filter((item) => item.category === filter);
    const items = limit > 0 ? filteredItems.slice(0, limit) : filteredItems;

    grid.replaceChildren(...items.map(createPortfolioCard));
  });
}

renderPortfolio();

document.querySelectorAll("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.getAttribute("data-filter") || "All";

    document.querySelectorAll("[data-filter]").forEach((item) => {
      item.classList.toggle("is-active", item === button);
    });

    renderPortfolio(filter);
  });
});
