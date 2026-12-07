/* =====================================================
   KEPLER DIGITAL INSTITUTE — script.js
   Vanilla JS, no dependencies
   ===================================================== */

/* ---------- 1. Data: portfolio items ---------- */
const portfolioItems = [
  { num: "01", title: "Kepler Academy", category: "education", categoryLabel: "Education",
    summary: "ონლაინკურსები, პროფესიული განათლება და ტრენინგები.", items: [] },
  { num: "02", title: "Kepler Legal", category: "services", categoryLabel: "Services",
    summary: "სამართლებრივი მხარდაჭერა და იურიდიული კონსულტაციები.", items: [] },
  { num: "03", title: "Kepler Contact Center", category: "services", categoryLabel: "Services",
    summary: "ქოლცენტრი, მომხმარებელთა მომსახურება და გაყიდვების მხარდაჭერა.", items: [] },
  { num: "04", title: "Kepler Operational Risk", category: "services", categoryLabel: "Services",
    summary: "საოპერაციო რისკები, RCSA, KRI, შიდა კონტროლი და ბიზნესუწყვეტობა.", items: [] },
  { num: "05", title: "Kepler AML & Compliance", category: "services", categoryLabel: "Services",
    summary: "AML/CFT, KYC/CDD, მონიტორინგი და შესაბამისობის მხარდაჭერა.", items: [] },
  { num: "06", title: "Kepler Business Solutions", category: "services", categoryLabel: "Services",
    summary: "ბიზნესპროცესების ოპტიმიზაცია, აუთსორსინგი და ავტომატიზაცია.", items: [] },
  { num: "07", title: "Kepler Corporate", category: "education", categoryLabel: "Education",
    summary: "კორპორაციული ტრენინგები და თანამშრომელთა განვითარება.", items: [] },
  { num: "08", title: "Kepler Creative Studio", category: "creative", categoryLabel: "Creative",
    summary: "კრეატიული პროდუქტები და ვიზუალური წარმოება:",
    items: [
      "სოციალური მედიის კონტენტის შექმნა",
      "ვიდეოპროდუქცია და მონტაჟი",
      "AI-კონტენტის წარმოება",
      "გრაფიკული დიზაინი",
      "ბრენდინგი და ვიზუალური იდენტობა",
      "სარეკლამო ვიდეორგოლები"
    ] },
  { num: "09", title: "Kepler Marketing", category: "creative", categoryLabel: "Creative",
    summary: "მარკეტინგული სისტემები, ზრდა და ანალიტიკა:",
    items: [
      "ციფრული მარკეტინგის სტრატეგია",
      "სოციალური მედიის მართვა",
      "Meta და Google რეკლამები",
      "SEO და კონტენტმარკეტინგი",
      "ლიდების გენერაცია",
      "მარკეტინგული ანალიტიკა"
    ] }
];

/* ---------- 2. Helpers ---------- */
const gridEl = document.getElementById("portfolioGrid");
const filterBtns = document.querySelectorAll(".filter-btn");
const pillarCards = document.querySelectorAll(".pillar-card");

// HTML-escape: უსაფრთხო ჩასმა innerHTML-ში
function esc(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/* ---------- 3. Portfolio rendering & filter ---------- */
function renderCards(filter = "all") {
  const filtered = filter === "all"
    ? portfolioItems
    : portfolioItems.filter((item) => item.category === filter);

  gridEl.innerHTML = filtered
    .map((item, i) => {
      const subList = item.items.length
        ? `<ul class="sub-items">${item.items.map((sub) => `<li>${esc(sub)}</li>`).join("")}</ul>`
        : "";

      return `
      <article class="service-card" style="animation-delay:${i * 60}ms">
        <div>
          <div class="card-top">
            <span class="service-num">${esc(item.num)}</span>
            <span class="category-pill pill-${esc(item.category)}">${esc(item.categoryLabel)}</span>
          </div>
          <h3>${esc(item.title)}</h3>
          <p class="service-summary">${esc(item.summary)}</p>
        </div>
        ${subList}
      </article>`;
    })
    .join("");
}

function applyFilter(filterName) {
  filterBtns.forEach((btn) => {
    const active = btn.dataset.filter === filterName;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
  renderCards(filterName);
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => applyFilter(btn.dataset.filter));
});

// Hero cards: filter portfolio + smooth scroll
pillarCards.forEach((card) => {
  card.addEventListener("click", () => {
    applyFilter(card.dataset.jump);
    document.getElementById("portfolio").scrollIntoView({ behavior: "smooth" });
  });
});

/* ---------- 4. Cursor-follow glow on cards (event delegation) ---------- */
function trackGlow(e) {
  const card = e.target.closest(".tilt, .service-card");
  if (!card) return;
  const rect = card.getBoundingClientRect();
  card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
  card.style.setProperty("--my", `${e.clientY - rect.top}px`);
}
document.addEventListener("pointermove", trackGlow, { passive: true });

/* ---------- 5. Mobile menu ---------- */
const burgerBtn = document.getElementById("burgerBtn");
const navMenu = document.getElementById("navMenu");

function setMenu(open) {
  navMenu.classList.toggle("open", open);
  burgerBtn.setAttribute("aria-expanded", String(open));
  burgerBtn.setAttribute("aria-label", open ? "მენიუს დახურვა" : "მენიუს გახსნა");
}

burgerBtn.addEventListener("click", () => setMenu(!navMenu.classList.contains("open")));
navMenu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
window.addEventListener("resize", () => { if (window.innerWidth > 760) setMenu(false); });

/* ---------- 6. Header state on scroll ---------- */
const header = document.querySelector(".header");
function onScroll() {
  header.classList.toggle("scrolled", window.scrollY > 8);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- 7. Scroll reveal ---------- */
const revealEls = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  // ძველი ბრაუზერები: ყველაფერი პირდაპირ ჩანს
  revealEls.forEach((el) => el.classList.add("in-view"));
}

/* ---------- 8. Contact form (demo) ---------- */
/* შენიშვნა: GitHub Pages სტატიკურია, ამიტომ ფორმა ახლა მხოლოდ ადასტურებს მიღებას ეკრანზე.
   რეალური გაგზავნისთვის შეგიძლიათ გამოიყენოთ Formspree / Getform / Web3Forms:
   fetch("https://formspree.io/f/YOUR_ID", { method: "POST", body: new FormData(inquiryForm), headers: { Accept: "application/json" } }) */
const inquiryForm = document.getElementById("inquiryForm");
const formStatus = document.getElementById("formStatus");

inquiryForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const nameEl = document.getElementById("nameInput");
  const emailEl = document.getElementById("emailInput");
  const name = nameEl.value.trim();
  const email = emailEl.value.trim();
  const service = document.getElementById("serviceSelect").value || "ზოგადი მოთხოვნა";

  // მარტივი ვალიდაცია
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  nameEl.classList.toggle("invalid", !name);
  emailEl.classList.toggle("invalid", !emailOk);

  if (!name || !emailOk) {
    formStatus.classList.add("error");
    formStatus.textContent = "გთხოვთ, სწორად შეავსოთ სახელი და ელ. ფოსტა.";
    return;
  }

  formStatus.classList.remove("error");
  formStatus.textContent = `მადლობა, ${name}! თქვენი მოთხოვნა (${service}) მიღებულია.`;
  inquiryForm.reset();
});

/* ---------- 9. Footer year & initial render ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
renderCards("all");
