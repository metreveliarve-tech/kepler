/* =====================================================
   KEPLER DIGITAL INSTITUTE — script.js
   Vanilla JS, no dependencies
   ===================================================== */

/* ---------- 0. კონფიგურაცია ----------
   GitHub Pages სტატიკურია, ამიტომ ფორმის გასაგზავნად ერთი ვარიანტი უნდა მიუთითოთ:
   1) FORM_ENDPOINT — Formspree / Web3Forms / Getform-ის მისამართი (რეკომენდებულია).
      მაგ.: "https://formspree.io/f/xxxxxxxx"
   2) CONTACT_EMAIL — თუ endpoint არ გაქვთ, ფორმა გახსნის ვიზიტორის ელ. ფოსტის
      აპლიკაციას წინასწარ შევსებული წერილით (mailto).
   თუ ორივე ცარიელია — ფორმა მუშაობს დემო რეჟიმში და ვიზიტორს პირდაპირ ეტყვის,
   რომ მოთხოვნა არ გაიგზავნა (რეალურად არ გაგზავნილ მოთხოვნას „მიღებულია" აღარ ვწერთ). */
const CONFIG = {
  FORM_ENDPOINT: "",
  CONTACT_EMAIL: ""
};

/* ---------- 1. Portfolio filter ----------
   ბარათები HTML-შია; აქ მხოლოდ ვაჩენთ/ვმალავთ [hidden] ატრიბუტით. */
const cards = document.querySelectorAll("#portfolioGrid .service-card");
const filterBtns = document.querySelectorAll(".filter-btn");
const pillarCards = document.querySelectorAll(".pillar-card");
const filterStatus = document.getElementById("filterStatus");

function applyFilter(name) {
  filterBtns.forEach((btn) => {
    const active = btn.dataset.filter === name;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  let visible = 0;
  cards.forEach((card) => {
    const show = name === "all" || card.dataset.category === name;
    card.hidden = !show;
    if (show) {
      // ანიმაციის გადატვირთვა + თანმიმდევრული შემოსვლა
      card.classList.remove("is-in");
      card.style.animationDelay = `${visible * 60}ms`;
      void card.offsetWidth;
      card.classList.add("is-in");
      visible++;
    }
  });

  // ეკრანის წამკითხველისთვის მოკლე შეტყობინება (მთელი სია აღარ იკითხება თავიდან)
  filterStatus.textContent = `ნაჩვენებია ${visible} მიმართულება`;
}

filterBtns.forEach((btn) => btn.addEventListener("click", () => applyFilter(btn.dataset.filter)));

// Hero ბარათები: ფილტრი + გადასვლა პორტფელზე
pillarCards.forEach((card) => {
  card.addEventListener("click", () => {
    applyFilter(card.dataset.jump);
    document.getElementById("portfolio").scrollIntoView({ behavior: "smooth" });
  });
});

/* ---------- 3. Mobile menu ---------- */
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

/* ---------- 4. Header state on scroll ---------- */
const header = document.querySelector(".header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- 5. Scroll reveal ---------- */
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
    // threshold 0: მაღალი ელემენტი (მობილურზე ბარათების ბადე) აუცილებლად გამოჩნდება
    { threshold: 0, rootMargin: "0px 0px -8% 0px" }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("in-view"));
}

/* ---------- 6. Contact form ---------- */
const inquiryForm = document.getElementById("inquiryForm");
const formStatus = document.getElementById("formStatus");
const submitBtn = document.getElementById("submitBtn");
const nameEl = document.getElementById("nameInput");
const emailEl = document.getElementById("emailInput");

function setStatus(message, type) {
  formStatus.textContent = message;
  formStatus.classList.toggle("error", type === "error");
}

[nameEl, emailEl].forEach((el) => el.addEventListener("input", () => el.classList.remove("invalid")));

inquiryForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  // Honeypot — თუ შევსებულია, სავარაუდოდ ბოტია
  if (inquiryForm.elements.website && inquiryForm.elements.website.value) return;

  const name = nameEl.value.trim();
  const email = emailEl.value.trim();
  const service = document.getElementById("serviceSelect").value || "ზოგადი მოთხოვნა";
  const message = document.getElementById("messageInput").value.trim();

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  nameEl.classList.toggle("invalid", !name);
  emailEl.classList.toggle("invalid", !emailOk);
  if (!name || !emailOk) {
    setStatus("გთხოვთ, სწორად შეავსოთ სახელი და ელ. ფოსტა.", "error");
    return;
  }

  // ვარიანტი 1: რეალური გაგზავნა endpoint-ზე
  if (CONFIG.FORM_ENDPOINT) {
    submitBtn.disabled = true;
    setStatus("იგზავნება...");
    try {
      const res = await fetch(CONFIG.FORM_ENDPOINT, {
        method: "POST",
        body: new FormData(inquiryForm),
        headers: { Accept: "application/json" }
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      setStatus(`მადლობა, ${name}! თქვენი მოთხოვნა (${service}) გაიგზავნა — დაგიკავშირდებით.`);
      inquiryForm.reset();
    } catch (err) {
      setStatus("გაგზავნა ვერ მოხერხდა. სცადეთ თავიდან ან მოგვწერეთ ელ. ფოსტით.", "error");
    } finally {
      submitBtn.disabled = false;
    }
    return;
  }

  // ვარიანტი 2: mailto (ვიზიტორის ელ. ფოსტის აპლიკაცია)
  if (CONFIG.CONTACT_EMAIL) {
    const subject = encodeURIComponent(`კონსულტაციის მოთხოვნა — ${service}`);
    const body = encodeURIComponent(`სახელი: ${name}\nელ. ფოსტა: ${email}\nმიმართულება: ${service}\n\n${message}`);
    window.location.href = `mailto:${CONFIG.CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setStatus("იხსნება თქვენი ელ. ფოსტის აპლიკაცია — დააჭირეთ „გაგზავნას“ წერილში.");
    return;
  }

  // ვარიანტი 3: დემო — არაფერი იგზავნება და ამას პირდაპირ ვწერთ
  setStatus("დემო რეჟიმი: ფორმა ჯერ არ არის დაკავშირებული, მოთხოვნა არ გაიგზავნა. იხილეთ CONFIG script.js-ის თავში.", "error");
});

/* ---------- 7. Footer year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
