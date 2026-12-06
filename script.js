const portfolioItems = [
  {
    num: "01",
    title: "Kepler Academy",
    category: "education",
    categoryLabel: "Education",
    summary: "ონლაინკურსები, პროფესიული განათლება და ტრენინგები.",
    items: []
  },
  {
    num: "02",
    title: "Kepler Legal",
    category: "services",
    categoryLabel: "Services",
    summary: "სამართლებრივი მხარდაჭერა და იურიდიული კონსულტაციები.",
    items: []
  },
  {
    num: "03",
    title: "Kepler Contact Center",
    category: "services",
    categoryLabel: "Services",
    summary: "ქოლცენტრი, მომხმარებელთა მომსახურება და გაყიდვების მხარდაჭერა.",
    items: []
  },
  {
    num: "04",
    title: "Kepler Operational Risk",
    category: "services",
    categoryLabel: "Services",
    summary: "საოპერაციო რისკები, RCSA, KRI, შიდა კონტროლი და ბიზნესუწყვეტობა.",
    items: []
  },
  {
    num: "05",
    title: "Kepler AML & Compliance",
    category: "services",
    categoryLabel: "Services",
    summary: "AML/CFT, KYC/CDD, მონიტორინგი და შესაბამისობის მხარდაჭერა.",
    items: []
  },
  {
    num: "06",
    title: "Kepler Business Solutions",
    category: "services",
    categoryLabel: "Services",
    summary: "ბიზნესპროცესების ოპტიმიზაცია, აუთსორსინგი და ავტომატიზაცია.",
    items: []
  },
  {
    num: "07",
    title: "Kepler Corporate",
    category: "education",
    categoryLabel: "Education",
    summary: "კორპორაციული ტრენინგები და თანამშრომელთა განვითარება.",
    items: []
  },
  {
    num: "08",
    title: "Kepler Creative Studio",
    category: "creative",
    categoryLabel: "Creative",
    summary: "კრეატიული პროდუქტები და ვიზუალური წარმოება:",
    items: [
      "სოციალური მედიის კონტენტის შექმნა",
      "ვიდეოპროდუქცია და მონტაჟი",
      "AI-კონტენტის წარმოება",
      "გრაფიკული დიზაინი",
      "ბრენდინგი და ვიზუალური იდენტობა",
      "სარეკლამო ვიდეორგოლები"
    ]
  },
  {
    num: "09",
    title: "Kepler Marketing",
    category: "creative",
    categoryLabel: "Creative",
    summary: "მარკეტინგული სისტემები, ზრდა და ანალიტიკა:",
    items: [
      "ციფრული მარკეტინგის სტრატეგია",
      "სოციალური მედიის მართვა",
      "Meta და Google რეკლამები",
      "SEO და კონტენტმარკეტინგი",
      "ლიდების გენერაცია",
      "მარკეტინგული ანალიტიკა"
    ]
  }
];

const gridEl = document.getElementById("portfolioGrid");
const filterBtns = document.querySelectorAll(".filter-btn");
const pillarCards = document.querySelectorAll(".pillar-card");

function renderCards(filter = "all") {
  const filtered =
    filter === "all"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === filter);

  gridEl.innerHTML = filtered
    .map(
      (item) => `
      <article class="service-card">
        <div>
          <div class="card-top">
            <span class="service-num">${item.num}</span>
            <span class="category-pill pill-${item.category}">${item.categoryLabel}</span>
          </div>
          <h3>${item.title}</h3>
          <p class="service-summary">${item.summary}</p>
        </div>
        ${
          item.items.length
            ? <ul class="sub-items">${item.items.map((sub) => `<li>${sub}</li>).join("")}</ul>`
            : ""
        }
      </article>
    `
    )
    .join("");
}

function applyFilter(filterName) {
  filterBtns.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.filter === filterName);
  });
  renderCards(filterName);
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => applyFilter(btn.dataset.filter));
});

pillarCards.forEach((card) => {
  card.addEventListener("click", () => {
    const targetFilter = card.dataset.jump;
    applyFilter(targetFilter);
    document.getElementById("portfolio").scrollIntoView({ behavior: "smooth" });
  });
});

// Mobile menu toggle
const burgerBtn = document.getElementById("burgerBtn");
const navMenu = document.getElementById("navMenu");

burgerBtn.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => navMenu.classList.remove("open"));
});

// Contact form demo submission
const inquiryForm = document.getElementById("inquiryForm");
const formStatus = document.getElementById("formStatus");

inquiryForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("nameInput").value.trim();
  const service = document.getElementById("serviceSelect").value || "ზოგადი მოთხოვნა";
  formStatus.textContent = მადლობა, ${name}! თქვენი მოთხოვნა (${service}) მიღებულია.;
  inquiryForm.reset();
});

// Current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Initial render
renderCards("all");