/* =====================================================
   KEPLER DIGITAL INSTITUTE — script.js
   ===================================================== */

document.documentElement.classList.add("js");

const CONFIG = {
  /* საკონტაქტო ფორმის ინტეგრაცია (მაგ. Formspree / Cloudflare Worker / API) */
  FORM_ENDPOINT: "",
  CONTACT_EMAIL: "",

  /* ონლაინ გადახდის და ბანკის განვადების Backend Endpoints (Server-side API) */
  PAYMENTS: {
    CARD_CHECKOUT_URL: "",      /* TBC eCommerce / BOG iPay ონლაინ ბარათით გადახდა */
    BOG_INSTALLMENT_URL: "",    /* საქართველოს ბანკის ონლაინ განვადების API */
    TBC_INSTALLMENT_URL: ""     /* თიბისი ბანკის ონლაინ განვადების API */
  },

  /* სტუდენტის კაბინეტის ავტორიზაცია (Backend API და დემო კოდი ტესტირებისთვის) */
  CABINET_AUTH_ENDPOINT: "",
  DEMO_ACCESS_CODE: "KEPLER-2026",

  /* კურსების კატალოგი და გარე სტრიმინგ-პლატფორმის ვიდეოები (Bunny Stream / Cloudflare Stream / Vimeo Private) */
  COURSES: {
    "ai-automation": {
      id: "ai-automation",
      title: "AI და ბიზნესპროცესების ავტომატიზაცია",
      meta: "8 კვირა · 16 ვიდეო გაკვეთილი · სერტიფიკატი",
      price: 119,
      oldPrice: 790,
      discount: "-85%",
      lessons: [
        {
          id: "ai-1",
          module: "მოდული 01 · 24 წთ",
          title: "AI ეკოსისტემა და პრომპტ-ინჟინერიის საფუძვლები",
          summary: "როგორ ავაწყოთ სტრუქტურირებული პრომპტები ბიზნეს-ანალიტიკის, დოკუმენტაციისა და გაყიდვების ამოცანებისთვის.",
          embedUrl: "" /* ჩასვი დაცული გარე embed URL, მაგ: https://iframe.mediadelivery.net/embed/... */
        },
        {
          id: "ai-2",
          module: "მოდული 02 · 32 წთ",
          title: "სამუშაო ნაკადების ავტომატიზაცია (No-Code + AI)",
          summary: "CRM-ის, ელ. ფოსტისა და რეპორტინგის ავტომატიზაცია კოდის წერის გარეშე.",
          embedUrl: ""
        },
        {
          id: "ai-3",
          module: "მოდული 03 · 28 წთ",
          title: "AI ასისტენტების დანერგვა კომპანიაში",
          summary: "შიდა ცოდნის ბაზის აწყობა, მონაცემთა უსაფრთხოება და ხარისხის კონტროლი.",
          embedUrl: ""
        }
      ]
    },
    "sql-databases": {
      id: "sql-databases",
      title: "SQL და მონაცემთა ბაზების პრაქტიკული კურსი",
      meta: "6 კვირა · 14 ვიდეო გაკვეთილი · სერტიფიკატი",
      price: 71,
      oldPrice: 890,
      discount: "-92%",
      lessons: [
        {
          id: "sql-1",
          module: "მოდული 01 · 30 წთ",
          title: "რელაციური ბაზები, SELECT, WHERE და აგრეგაცია",
          summary: "მონაცემთა ბაზების სტრუქტურა, ფილტრაცია, GROUP BY და საბაზისო ანალიტიკური მოთხოვნები.",
          embedUrl: ""
        },
        {
          id: "sql-2",
          module: "მოდული 02 · 36 წთ",
          title: "JOIN-ები, ქვემოთხოვნები (Subqueries) და CTE",
          summary: "რამდენიმე ცხრილის გაერთიანება, სუფთა კოდის წერა და საბანკო/CRM ქეისების გარჩევა.",
          embedUrl: ""
        },
        {
          id: "sql-3",
          module: "მოდული 03 · 32 წთ",
          title: "Window Functions, ოპტიმიზაცია და ბიზნეს-რეპორტინგი",
          summary: "რთული ანალიტიკური ფუნქციები, ინდექსები და ავტომატიზებული მენეჯერული რეპორტების აწყობა.",
          embedUrl: ""
        }
      ]
    },
    "operational-risk": {
      id: "operational-risk",
      title: "საოპერაციო რისკების მართვა და შიდა კონტროლი",
      meta: "6 კვირა · 12 ვიდეო გაკვეთილი · სერტიფიკატი",
      price: 212,
      oldPrice: 850,
      discount: "-75%",
      lessons: [
        {
          id: "risk-1",
          module: "მოდული 01 · 27 წთ",
          title: "საოპერაციო რისკების კლასიფიკაცია და RCSA მეთოდოლოგია",
          summary: "რისკების გამოვლენა, გავლენისა და ალბათობის შეფასება ბიზნესპროცესებში.",
          embedUrl: ""
        },
        {
          id: "risk-2",
          module: "მოდული 02 · 31 წთ",
          title: "KRI ინდიკატორები, ინციდენტების ბაზა და შიდა კონტროლი",
          summary: "როგორ შევქმნათ ადრეული გაფრთხილების სისტემა და ვაკონტროლოთ დანაკარგები.",
          embedUrl: ""
        },
        {
          id: "risk-3",
          module: "მოდული 03 · 26 წთ",
          title: "ბიზნესის უწყვეტობის გეგმა (BCP) და აუდიტის მზადყოფნა",
          summary: "კრიზისული სცენარების დაგეგმვა და მენეჯმენტის რეპორტინგი.",
          embedUrl: ""
        }
      ]
    },
    "digital-marketing": {
      id: "digital-marketing",
      title: "ციფრული მარკეტინგი, Meta/Google Ads & AI კონტენტი",
      meta: "8 კვირა · 18 ვიდეო გაკვეთილი · სერტიფიკატი",
      price: 148,
      oldPrice: 740,
      discount: "-80%",
      lessons: [
        {
          id: "mkt-1",
          module: "მოდული 01 · 25 წთ",
          title: "გაყიდვების ციფრული ძაბრი და პოზიციონირება",
          summary: "სამიზნე აუდიტორიის სეგმენტაცია, შეთავაზების აწყობა და კონვერსიის სტრუქტურა.",
          embedUrl: ""
        },
        {
          id: "mkt-2",
          module: "მოდული 02 · 34 წთ",
          title: "Meta Ads & Google Ads კამპანიების პრაქტიკული მართვა",
          summary: "ბიუჯეტირება, A/B ტესტირება, Pixel/GA4 ანალიტიკა და ROI-ის გაზრდა.",
          embedUrl: ""
        },
        {
          id: "mkt-3",
          module: "მოდული 03 · 29 წთ",
          title: "AI ვიზუალები, ვიდეო სცენარები და ბრენდის კონტენტ-სისტემა",
          summary: "მაღალი ჩართულობის კრეატივების წარმოება თანამედროვე AI ხელსაწყოებით.",
          embedUrl: ""
        }
      ]
    },
    "data-analytics": {
      id: "data-analytics",
      title: "მონაცემთა ანალიტიკა, Power BI & AI რეპორტინგი",
      meta: "6 კვირა · 14 ვიდეო გაკვეთილი · სერტიფიკატი",
      price: 234,
      oldPrice: 780,
      discount: "-70%",
      lessons: [
        {
          id: "da-1",
          module: "მოდული 01 · 28 წთ",
          title: "ბიზნეს-მონაცემების სტრუქტურირება და KPI სისტემები",
          summary: "მონაცემთა გაწმენდა, მოდელირება და გადაწყვეტილებებზე ორიენტირებული მეტრიკების აწყობა.",
          embedUrl: ""
        },
        {
          id: "da-2",
          module: "მოდული 02 · 34 წთ",
          title: "ინტერაქტიული Power BI დეშბორდები",
          summary: "ფინანსური, ოპერაციული და გაყიდვების დეშბორდების შექმნა ნულიდან.",
          embedUrl: ""
        },
        {
          id: "da-3",
          module: "მოდული 03 · 26 წთ",
          title: "AI რეპორტინგი და ანალიტიკის ავტომატიზაცია",
          summary: "მენეჯმენტის რეპორტების ავტომატური გენერირება და ხარჯების ოპტიმიზაციის ანალიზი.",
          embedUrl: ""
        }
      ]
    }
  }
};

/* ---------- 0. Hero Banner Carousel ---------- */
(() => {
  const carousel = document.getElementById("heroCarousel");
  const slides = Array.from(document.querySelectorAll("#heroCarousel .hero-slide"));
  const dots = Array.from(document.querySelectorAll("#heroDots .carousel-bar"));
  const prevBtn = document.getElementById("heroPrev");
  const nextBtn = document.getElementById("heroNext");

  if (!carousel || slides.length < 2) return;

  let current = 0;
  let timer = null;

  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === current;
      slide.hidden = !active;
      slide.classList.toggle("is-active", active);
    });
    dots.forEach((dot, i) => {
      const active = i === current;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-selected", String(active));
    });
  }

  function startAuto() {
    stopAuto();
    timer = setInterval(() => showSlide(current + 1), 7000);
  }

  function stopAuto() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  prevBtn?.addEventListener("click", () => { showSlide(current - 1); startAuto(); });
  nextBtn?.addEventListener("click", () => { showSlide(current + 1); startAuto(); });
  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      showSlide(Number(dot.dataset.slideTo || 0));
      startAuto();
    });
  });

  carousel.addEventListener("mouseenter", stopAuto);
  carousel.addEventListener("mouseleave", startAuto);

  showSlide(0);
  startAuto();
})();

/* ---------- 0.5 Popular Courses Slider (3-up + auto-rotation) ---------- */
(() => {
  const track = document.getElementById("coursesGrid");
  const prevBtn = document.getElementById("coursesPrev");
  const nextBtn = document.getElementById("coursesNext");
  const dotsWrap = document.getElementById("coursesDots");

  if (!track) return;

  let autoTimer = null;

  function getStepWidth() {
    const first = track.querySelector(".course-card");
    if (!first) return track.clientWidth;
    const style = window.getComputedStyle(track);
    const gap = parseFloat(style.columnGap || style.gap || "16") || 16;
    return first.getBoundingClientRect().width + gap;
  }

  function getMaxIndex() {
    const step = getStepWidth();
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    return Math.max(0, Math.round(maxScroll / step));
  }

  function scrollToIndex(idx) {
    const maxIdx = getMaxIndex();
    const targetIdx = maxIdx === 0 ? 0 : ((idx % (maxIdx + 1)) + (maxIdx + 1)) % (maxIdx + 1);
    track.scrollTo({ left: targetIdx * getStepWidth(), behavior: "smooth" });
  }

  function buildDots() {
    if (!dotsWrap) return;
    dotsWrap.innerHTML = "";
    const count = getMaxIndex() + 1;
    for (let idx = 0; idx < count; idx++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "carousel-bar" + (idx === 0 ? " is-active" : "");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(idx === 0));
      btn.setAttribute("aria-label", `სლაიდი ${idx + 1}`);
      btn.addEventListener("click", () => {
        scrollToIndex(idx);
        restartAuto();
      });
      dotsWrap.appendChild(btn);
    }
  }

  function syncSliderUI() {
    const step = getStepWidth();
    const maxIdx = getMaxIndex();
    const activeIdx = Math.min(maxIdx, Math.max(0, Math.round(track.scrollLeft / step)));

    dotsWrap?.querySelectorAll(".carousel-bar").forEach((dot, i) => {
      const active = i === activeIdx;
      dot.classList.toggle("is-active", active);
      dot.setAttribute("aria-selected", String(active));
    });
  }

  function stopAuto() {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  function restartAuto() {
    stopAuto();
    autoTimer = setInterval(() => {
      const step = getStepWidth();
      const maxIdx = getMaxIndex();
      if (maxIdx <= 0) return;
      const activeIdx = Math.round(track.scrollLeft / step);
      scrollToIndex(activeIdx >= maxIdx ? 0 : activeIdx + 1);
    }, 4500);
  }

  prevBtn?.addEventListener("click", () => {
    const activeIdx = Math.round(track.scrollLeft / getStepWidth());
    scrollToIndex(activeIdx - 1);
    restartAuto();
  });

  nextBtn?.addEventListener("click", () => {
    const activeIdx = Math.round(track.scrollLeft / getStepWidth());
    scrollToIndex(activeIdx + 1);
    restartAuto();
  });

  track.addEventListener("mouseenter", stopAuto);
  track.addEventListener("mouseleave", restartAuto);
  track.addEventListener("touchstart", stopAuto, { passive: true });
  track.addEventListener("touchend", restartAuto, { passive: true });
  track.addEventListener("scroll", syncSliderUI, { passive: true });
  window.addEventListener("resize", () => {
    buildDots();
    syncSliderUI();
  });

  window.refreshKeplerCoursesSlider = () => {
    buildDots();
    syncSliderUI();
    restartAuto();
  };

  buildDots();
  syncSliderUI();
  restartAuto();
})();

/* ---------- 1. Portfolio filter & service jump ---------- */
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
    const show =
      name === "all" ||
      card.dataset.category === name ||
      (name === "corporate" && card.dataset.group === "corporate");
    card.hidden = !show;
    if (show) {
      card.classList.remove("is-in");
      card.style.animationDelay = `${visible * 50}ms`;
      void card.offsetWidth;
      card.classList.add("is-in");
      visible++;
    }
  });

  if (filterStatus) {
    filterStatus.textContent = `ნაჩვენებია ${visible} მიმართულება`;
  }
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => applyFilter(btn.dataset.filter || "all"));
});

pillarCards.forEach((card) => {
  card.addEventListener("click", () => {
    const target = card.dataset.jump || "all";
    applyFilter(target);
    document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" });
  });
});

const navPills = document.querySelectorAll(".nav a.nav-pill");
navPills.forEach((link) => {
  link.addEventListener("click", () => {
    navPills.forEach((el) => el.classList.remove("is-active"));
    link.classList.add("is-active");
  });
});

document.querySelectorAll("[data-nav-filter]").forEach((link) => {
  link.addEventListener("click", () => {
    const category = link.getAttribute("data-nav-filter") || "all";
    applyFilter(category);
  });
});

document.querySelectorAll("[data-select-service]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const serviceName = btn.getAttribute("data-select-service") || "";
    const selectEl = document.getElementById("serviceSelect");
    if (selectEl && serviceName) {
      selectEl.value = serviceName;
      selectEl.classList.remove("invalid");
    }
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    setTimeout(() => document.getElementById("nameInput")?.focus(), 450);
  });
});

/* ---------- 2. Mobile menu ---------- */
const burgerBtn = document.getElementById("burgerBtn");
const navMenu = document.getElementById("navMenu");

function setMenu(open) {
  if (!navMenu || !burgerBtn) return;
  navMenu.classList.toggle("open", open);
  burgerBtn.setAttribute("aria-expanded", String(open));
  burgerBtn.setAttribute("aria-label", open ? "მენიუს დახურვა" : "მენიუს გახსნა");
}

burgerBtn?.addEventListener("click", () => setMenu(!navMenu.classList.contains("open")));
navMenu?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));

document.addEventListener("click", (e) => {
  if (!navMenu?.classList.contains("open")) return;
  if (!navMenu.contains(e.target) && !burgerBtn?.contains(e.target)) {
    setMenu(false);
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 1080) setMenu(false);
});

/* ---------- 3. Header state on scroll ---------- */
const header = document.querySelector(".header");
const onScroll = () => header?.classList.toggle("scrolled", window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* ---------- 4. Scroll reveal (IntersectionObserver + fallback) ---------- */
const revealEls = Array.from(document.querySelectorAll(".reveal"));

function revealVisibleNow() {
  const vh = window.innerHeight || document.documentElement.clientHeight;
  revealEls.forEach((el) => {
    if (el.classList.contains("in-view")) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < vh * 0.96) {
      el.classList.add("in-view");
    }
  });
}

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
    { threshold: 0.01, rootMargin: "120px 0px 120px 0px" }
  );
  revealEls.forEach((el) => io.observe(el));
  revealVisibleNow();
  window.addEventListener("hashchange", () => setTimeout(revealVisibleNow, 50));
  window.addEventListener("scroll", revealVisibleNow, { passive: true });
} else {
  revealEls.forEach((el) => el.classList.add("in-view"));
}

/* ---------- 5. Protected Student Cabinet Modal (Auth + Registration + Purchased Courses + Streaming) ---------- */
const cabinetModal = document.getElementById("cabinetModal");
const cabinetModalDialog = document.getElementById("cabinetModalDialog");
const cabinetClose = document.getElementById("cabinetClose");
const cabinetAuthBox = document.getElementById("cabinetAuthBox");
const cabinetWorkspace = document.getElementById("cabinetWorkspace");
const cabinetTabLogin = document.getElementById("cabinetTabLogin");
const cabinetTabRegister = document.getElementById("cabinetTabRegister");
const cabinetLoginForm = document.getElementById("cabinetLoginForm");
const cabinetRegisterForm = document.getElementById("cabinetRegisterForm");
const cabinetEmailInput = document.getElementById("cabinetEmailInput");
const cabinetCodeInput = document.getElementById("cabinetCodeInput");
const cabinetAuthStatus = document.getElementById("cabinetAuthStatus");
const cabinetRegName = document.getElementById("cabinetRegName");
const cabinetRegEmail = document.getElementById("cabinetRegEmail");
const cabinetRegPassword = document.getElementById("cabinetRegPassword");
const cabinetRegPasswordConfirm = document.getElementById("cabinetRegPasswordConfirm");
const cabinetRegStatus = document.getElementById("cabinetRegStatus");
const cabinetLogoutBtn = document.getElementById("cabinetLogoutBtn");
const cabinetStudentBadge = document.getElementById("cabinetStudentBadge");
const cabinetCoursesCountTag = document.getElementById("cabinetCoursesCountTag");
const cabinetOverview = document.getElementById("cabinetOverview");
const cabinetEmptyState = document.getElementById("cabinetEmptyState");
const cabinetPurchasedGrid = document.getElementById("cabinetPurchasedGrid");
const cabinetBrowseCoursesBtn = document.getElementById("cabinetBrowseCoursesBtn");
const cabinetEmptyBrowseBtn = document.getElementById("cabinetEmptyBrowseBtn");
const cabinetPlayerView = document.getElementById("cabinetPlayerView");
const cabinetBackToCourses = document.getElementById("cabinetBackToCourses");
const cabinetEnrollmentBar = document.getElementById("cabinetEnrollmentBar");
const cabinetCourseList = document.getElementById("cabinetCourseList");
const cabinetLessonList = document.getElementById("cabinetLessonList");
const cabinetPlayerShell = document.getElementById("cabinetPlayerShell");
const cabinetVideoFrame = document.getElementById("cabinetVideoFrame");
const cabinetPlayerPlaceholder = document.getElementById("cabinetPlayerPlaceholder");
const cabinetPlaceholderTitle = document.getElementById("cabinetPlaceholderTitle");
const cabinetWatermark = document.getElementById("cabinetWatermark");
const cabinetLessonMeta = document.getElementById("cabinetLessonMeta");
const cabinetLessonTitle = document.getElementById("cabinetLessonTitle");
const cabinetLessonSummary = document.getElementById("cabinetLessonSummary");
const cabinetLessonResource = document.getElementById("cabinetLessonResource");
const cabinetLessonCompleteBtn = document.getElementById("cabinetLessonCompleteBtn");
const cabinetForgotBtn = document.getElementById("cabinetForgotBtn");
const cabinetAdminLink = document.getElementById("cabinetAdminLink");

/* ---------- Supabase Cloud Client (loaded from supabase-config.js) ---------- */
let _supabaseClient = null;
function getSupabaseClient() {
  if (_supabaseClient) return _supabaseClient;
  const cfg = window.KEPLER_SUPABASE_CONFIG || {};
  const url = String(cfg.URL || "").trim();
  const key = String(cfg.ANON_KEY || "").trim();
  if (!url || !key || !url.startsWith("https://") || !window.supabase?.createClient) {
    return null;
  }
  _supabaseClient = window.supabase.createClient(url, key);
  return _supabaseClient;
}

function isSupabaseEnabled() {
  return Boolean(getSupabaseClient());
}

async function syncCoursesCatalogFromSupabase() {
  const sb = getSupabaseClient();
  if (!sb) return;
  try {
    const { data, error } = await sb
      .from("courses")
      .select("*")
      .eq("is_published", true)
      .order("sort_order", { ascending: true });
    if (error || !Array.isArray(data) || !data.length) return;

    const updatedCatalog = {};
    data.forEach((row) => {
      const existing = CONFIG.COURSES[row.id];
      updatedCatalog[row.id] = {
        id: row.id,
        title: row.title,
        badge: row.badge || "კურსი",
        meta: row.meta || "",
        description: row.description || "",
        features: Array.isArray(row.features) ? row.features : [],
        price: Number(row.price_gel || 0),
        oldPrice: Number(row.old_price_gel || 0),
        discount: row.discount_label || "",
        lessons: existing?.lessons || []
      };
    });
    CONFIG.COURSES = updatedCatalog;

    const grid = document.getElementById("coursesGrid");
    if (!grid) return;
    const en = isEnLang();
    grid.innerHTML = "";

    data.forEach((row, idx) => {
      const price = Number(row.price_gel || 0);
      const oldPrice = Number(row.old_price_gel || 0);
      const monthly = Math.max(1, Math.ceil(price / 12));
      const badgeClass = idx === 0 ? "badge-popular" : idx === 3 ? "badge-new" : "badge-pro";
      const features = Array.isArray(row.features) ? row.features : [];

      const card = document.createElement("article");
      card.className = "course-card reveal in-view";
      card.innerHTML = `
        <div class="course-top">
          <span class="course-badge ${badgeClass}"></span>
          <span class="course-meta"></span>
        </div>
        <h3></h3>
        <p class="course-desc"></p>
        <ul class="course-features"></ul>
        <div class="course-pricing">
          <div>
            <div class="price-row">
              <span class="course-price">${price} ₾</span>
              ${oldPrice > price ? `<span class="course-price-old">${oldPrice} ₾</span>` : ""}
              ${row.discount_label ? `<span class="discount-tag">${row.discount_label}</span>` : ""}
            </div>
            <span class="course-installment">${en ? `From ${monthly} ₾/mo with 0% installments (BOG / TBC)` : `0% განვადებით ${monthly} ₾/თვე-დან (BOG / TBC)`}</span>
          </div>
          <button class="btn btn-primary" type="button" data-buy-course="">
            <span>${en ? "Buy / Installments" : "ყიდვა / განვადება"}</span> <span class="btn-arrow">→</span>
          </button>
        </div>
      `;
      card.querySelector(".course-badge").textContent = row.badge || "კურსი";
      card.querySelector(".course-meta").textContent = row.meta || "";
      card.querySelector("h3").textContent = row.title;
      card.querySelector(".course-desc").textContent = row.description || "";
      const ul = card.querySelector(".course-features");
      features.forEach((f) => {
        const li = document.createElement("li");
        li.textContent = f;
        ul.appendChild(li);
      });
      card.querySelector("[data-buy-course]").setAttribute("data-buy-course", row.id);
      grid.appendChild(card);
    });

    if (typeof window.refreshKeplerCoursesSlider === "function") {
      window.refreshKeplerCoursesSlider();
    }
  } catch (_) { /* keep static fallback on error */ }
}

async function loadCloudAccount(user) {
  const sb = getSupabaseClient();
  if (!sb || !user || !user.email) return null;
  const email = user.email.trim().toLowerCase();

  await syncCoursesCatalogFromSupabase();

  const [profileRes, ordersRes, progressRes, videosRes, lessonsRes] = await Promise.all([
    sb.from("profiles").select("full_name, is_admin").eq("id", user.id).maybeSingle(),
    sb.from("course_orders")
      .select("id, order_code, course_id, buyer_name, buyer_email, buyer_phone, payment_method, installment_months, amount_gel, status, created_at, activated_at")
      .eq("buyer_email", email)
      .order("created_at", { ascending: false }),
    sb.from("lesson_progress").select("course_id, lesson_id").eq("user_id", user.id),
    sb.from("course_videos").select("course_id, lesson_id, embed_url"),
    sb.from("course_lessons").select("*").order("sort_order", { ascending: true })
  ]);

  const enrollments = (ordersRes.data || [])
    .filter((row) => row.status !== "rejected")
    .map((row) => ({
      id: row.id,
      orderId: row.order_code,
      courseId: row.course_id,
      purchasedAt: row.created_at,
      paymentMethod: row.payment_method,
      months: row.installment_months || 1,
      amountPaid: Number(row.amount_gel || 0),
      phone: row.buyer_phone || "",
      status: row.status
    }));

  const completedLessons = {};
  (progressRes.data || []).forEach((row) => {
    if (!completedLessons[row.course_id]) completedLessons[row.course_id] = [];
    if (!completedLessons[row.course_id].includes(row.lesson_id)) {
      completedLessons[row.course_id].push(row.lesson_id);
    }
  });

  const videoUrls = {};
  (videosRes.data || []).forEach((row) => {
    if (row.embed_url) videoUrls[`${row.course_id}:${row.lesson_id}`] = row.embed_url;
  });

  /* Hydrate dynamic lessons per course from protected course_lessons table */
  if (!lessonsRes.error && Array.isArray(lessonsRes.data) && lessonsRes.data.length) {
    const grouped = {};
    lessonsRes.data.forEach((row) => {
      if (!grouped[row.course_id]) grouped[row.course_id] = [];
      grouped[row.course_id].push({
        id: row.id,
        module: row.module_label || `მოდული ${row.sort_order}`,
        title: row.title,
        summary: row.summary || "",
        embedUrl: row.embed_url || videoUrls[`${row.course_id}:${row.id}`] || "",
        resourceUrl: row.resource_url || ""
      });
      if (row.embed_url) videoUrls[`${row.course_id}:${row.id}`] = row.embed_url;
    });
    Object.entries(grouped).forEach(([courseId, list]) => {
      if (CONFIG.COURSES[courseId]) {
        CONFIG.COURSES[courseId].lessons = list;
      }
    });
  }

  return {
    id: user.id,
    email,
    name: profileRes.data?.full_name || user.user_metadata?.full_name || email.split("@")[0],
    isAdmin: Boolean(profileRes.data?.is_admin),
    enrollments,
    completedLessons,
    videoUrls
  };
}

if (isSupabaseEnabled()) {
  syncCoursesCatalogFromSupabase();
}

/* Local storage repository (designed to swap cleanly to Supabase / Backend API later) */
const CabinetStore = {
  ACCOUNTS_KEY: "kepler_cabinet_accounts_v1",
  SESSION_KEY: "kepler_cabinet_session_v1",

  normalizeEmail(email) {
    return String(email || "").trim().toLowerCase();
  },

  readAccounts() {
    try {
      const raw = localStorage.getItem(this.ACCOUNTS_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (_) {
      return {};
    }
  },

  writeAccounts(accounts) {
    try {
      localStorage.setItem(this.ACCOUNTS_KEY, JSON.stringify(accounts));
    } catch (_) { /* ignore storage quota errors */ }
  },

  getAccount(email) {
    const key = this.normalizeEmail(email);
    if (!key) return null;
    const accounts = this.readAccounts();
    return accounts[key] || null;
  },

  getSessionEmail() {
    try {
      return this.normalizeEmail(localStorage.getItem(this.SESSION_KEY) || "");
    } catch (_) {
      return "";
    }
  },

  setSessionEmail(email) {
    try {
      const key = this.normalizeEmail(email);
      if (key) localStorage.setItem(this.SESSION_KEY, key);
      else localStorage.removeItem(this.SESSION_KEY);
    } catch (_) { /* ignore */ }
  },

  register({ name, email, password }) {
    const key = this.normalizeEmail(email);
    const accounts = this.readAccounts();
    const existing = accounts[key];

    if (existing && existing.password) {
      return { ok: false, reason: "exists" };
    }

    const account = {
      email: key,
      name: String(name || "").trim(),
      password: String(password || ""),
      createdAt: existing?.createdAt || new Date().toISOString(),
      enrollments: Array.isArray(existing?.enrollments) ? existing.enrollments : [],
      completedLessons: existing?.completedLessons && typeof existing.completedLessons === "object"
        ? existing.completedLessons
        : {}
    };

    accounts[key] = account;
    this.writeAccounts(accounts);
    this.setSessionEmail(key);
    return { ok: true, account };
  },

  loginLocal({ email, password }) {
    const key = this.normalizeEmail(email);
    const account = this.getAccount(key);
    if (account && account.password && account.password === String(password || "")) {
      this.setSessionEmail(key);
      return { ok: true, account };
    }
    return { ok: false, accountExists: Boolean(account && account.password) };
  },

  generateOrderId() {
    const yy = String(new Date().getFullYear()).slice(-2);
    const num = Math.floor(1000 + Math.random() * 9000);
    return `KPL-${yy}-${num}`;
  },

  ensureDemoAccount(email) {
    const key = this.normalizeEmail(email);
    const accounts = this.readAccounts();
    const existing = accounts[key];
    const nowIso = new Date().toISOString();
    const defaultEnrollments = Object.values(CONFIG.COURSES).map((c, idx) => ({
      orderId: `KPL-DEMO-${101 + idx}`,
      courseId: c.id,
      purchasedAt: nowIso,
      paymentMethod: "card",
      months: 1,
      amountPaid: c.price,
      status: "active"
    }));

    const account = existing && Array.isArray(existing.enrollments) && existing.enrollments.length
      ? existing
      : {
          email: key,
          name: existing?.name || key.split("@")[0],
          password: existing?.password || "",
          createdAt: existing?.createdAt || nowIso,
          enrollments: defaultEnrollments,
          completedLessons: existing?.completedLessons || {}
        };

    accounts[key] = account;
    this.writeAccounts(accounts);
    this.setSessionEmail(key);
    return account;
  },

  addEnrollment({ email, name, phone, courseId, paymentMethod, months, amountPaid, status = "pending" }) {
    const key = this.normalizeEmail(email);
    if (!key || !CONFIG.COURSES[courseId]) return null;
    const accounts = this.readAccounts();
    const existing = accounts[key] || {
      email: key,
      name: String(name || "").trim() || key.split("@")[0],
      password: "",
      createdAt: new Date().toISOString(),
      enrollments: [],
      completedLessons: {}
    };

    if (name && (!existing.name || existing.name === key.split("@")[0])) {
      existing.name = String(name).trim();
    }
    if (!Array.isArray(existing.enrollments)) existing.enrollments = [];

    const idx = existing.enrollments.findIndex((item) => item.courseId === courseId);
    const prev = idx >= 0 ? existing.enrollments[idx] : null;

    const entry = {
      orderId: prev?.orderId || this.generateOrderId(),
      courseId,
      purchasedAt: new Date().toISOString(),
      paymentMethod: paymentMethod || "card",
      months: Number(months || 1),
      amountPaid: Number(amountPaid ?? CONFIG.COURSES[courseId].price),
      phone: String(phone || prev?.phone || "").trim(),
      status: prev?.status === "active" ? "active" : status
    };

    if (idx >= 0) {
      existing.enrollments[idx] = { ...prev, ...entry };
    } else {
      existing.enrollments.unshift(entry);
    }

    accounts[key] = existing;
    this.writeAccounts(accounts);
    return { account: existing, enrollment: entry };
  },

  approveEnrollment(email, courseId) {
    const key = this.normalizeEmail(email);
    const accounts = this.readAccounts();
    const account = accounts[key];
    if (!account || !Array.isArray(account.enrollments)) return null;
    const item = account.enrollments.find((e) => e.courseId === courseId);
    if (!item) return null;
    item.status = "active";
    item.activatedAt = new Date().toISOString();
    accounts[key] = account;
    this.writeAccounts(accounts);
    return account;
  },

  toggleLessonComplete(email, courseId, lessonId) {
    const key = this.normalizeEmail(email);
    const accounts = this.readAccounts();
    const account = accounts[key];
    if (!account) return false;
    if (!account.completedLessons || typeof account.completedLessons !== "object") {
      account.completedLessons = {};
    }
    const list = Array.isArray(account.completedLessons[courseId]) ? account.completedLessons[courseId] : [];
    const idx = list.indexOf(lessonId);
    let completed = false;
    if (idx >= 0) {
      list.splice(idx, 1);
      completed = false;
    } else {
      list.push(lessonId);
      completed = true;
    }
    account.completedLessons[courseId] = list;
    accounts[key] = account;
    this.writeAccounts(accounts);
    return completed;
  },

  getCompletedLessons(email, courseId) {
    const account = this.getAccount(email);
    const list = account?.completedLessons?.[courseId];
    return Array.isArray(list) ? list : [];
  }
};

const cabinetState = {
  userId: "",
  studentEmail: "",
  studentName: "",
  isAdmin: false,
  enrollments: [],
  completedLessons: {},
  videoUrls: {},
  activeView: "overview",
  activeCourseId: "",
  activeLessonId: ""
};

function isEnLang() {
  return document.documentElement.lang === "en";
}

function formatPurchaseDate(isoStr) {
  try {
    const d = isoStr ? new Date(isoStr) : new Date();
    if (Number.isNaN(d.getTime())) return "—";
    const dd = String(d.getDate()).padStart(2, "0");
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const yyyy = d.getFullYear();
    return `${dd}.${mm}.${yyyy}`;
  } catch (_) {
    return "—";
  }
}

function formatPaymentLabel(method, months) {
  const en = isEnLang();
  const m = Number(months || 12);
  if (method === "bog_installment") {
    return en ? `BOG 0% Installments · ${m} mo` : `BOG განვადება · ${m} თვე`;
  }
  if (method === "tbc_installment") {
    return en ? `TBC 0% Installments · ${m} mo` : `TBC განვადება · ${m} თვე`;
  }
  return en ? "Online Card Payment" : "ბარათით გადახდა";
}

function setAuthTab(mode) {
  const isRegister = mode === "register";
  if (cabinetLoginForm) cabinetLoginForm.hidden = isRegister;
  if (cabinetRegisterForm) cabinetRegisterForm.hidden = !isRegister;
  cabinetTabLogin?.classList.toggle("is-active", !isRegister);
  cabinetTabLogin?.setAttribute("aria-selected", String(!isRegister));
  cabinetTabRegister?.classList.toggle("is-active", isRegister);
  cabinetTabRegister?.setAttribute("aria-selected", String(isRegister));
  setCabinetAuthMessage("");
  setCabinetRegMessage("");
  setTimeout(() => (isRegister ? cabinetRegName : cabinetEmailInput)?.focus(), 40);
}

function setCabinetAuthMessage(text, isError = false) {
  if (!cabinetAuthStatus) return;
  cabinetAuthStatus.textContent = text;
  cabinetAuthStatus.classList.toggle("error", isError);
}

function setCabinetRegMessage(text, isError = false) {
  if (!cabinetRegStatus) return;
  cabinetRegStatus.textContent = text;
  cabinetRegStatus.classList.toggle("error", isError);
}

function updateWatermark() {
  if (!cabinetWatermark || !cabinetState.studentEmail) return;
  const stamp = formatPurchaseDate(new Date().toISOString());
  cabinetWatermark.textContent = `${cabinetState.studentEmail} · ${stamp} · KEPLER DRM`;
}

function getCourseProgress(courseId) {
  const course = CONFIG.COURSES[courseId];
  const total = course?.lessons?.length || 0;
  const doneIds = isSupabaseEnabled()
    ? (Array.isArray(cabinetState.completedLessons[courseId]) ? cabinetState.completedLessons[courseId] : [])
    : CabinetStore.getCompletedLessons(cabinetState.studentEmail, courseId);
  const done = course ? course.lessons.filter((l) => doneIds.includes(l.id)).length : 0;
  const pct = total ? Math.round((done / total) * 100) : 0;
  return { done, total, pct, doneIds };
}

function showCabinetOverview() {
  cabinetState.activeView = "overview";
  if (cabinetVideoFrame) {
    cabinetVideoFrame.src = "";
    cabinetVideoFrame.hidden = true;
  }
  if (cabinetOverview) cabinetOverview.hidden = false;
  if (cabinetPlayerView) cabinetPlayerView.hidden = true;
  renderPurchasedCoursesOverview();
}

function renderPurchasedCoursesOverview() {
  const en = isEnLang();
  const cloud = isSupabaseEnabled();
  const account = cloud ? null : CabinetStore.getAccount(cabinetState.studentEmail);
  const validEnrollments = (cloud ? cabinetState.enrollments : (account?.enrollments || cabinetState.enrollments || []))
    .filter((item) => Boolean(CONFIG.COURSES[item.courseId]));
  cabinetState.enrollments = validEnrollments;

  const count = validEnrollments.length;
  if (cabinetCoursesCountTag) {
    cabinetCoursesCountTag.textContent = en
      ? `${count} Purchased ${count === 1 ? "Course" : "Courses"}`
      : `${count} შეძენილი კურსი`;
  }

  if (cabinetEmptyState) cabinetEmptyState.hidden = count > 0;
  if (!cabinetPurchasedGrid) return;
  cabinetPurchasedGrid.innerHTML = "";

  validEnrollments.forEach((enrollment) => {
    const course = CONFIG.COURSES[enrollment.courseId];
    if (!course) return;
    const progress = getCourseProgress(course.id);
    const isPending = enrollment.status !== "active";
    const orderCode = enrollment.orderId || "KPL-ORDER";

    const card = document.createElement("article");
    card.className = "purchased-course-card";

    const top = document.createElement("div");
    top.innerHTML = `
      <div class="purchased-card-top">
        <span class="purchased-status-pill${isPending ? " is-pending" : ""}">
          ${isPending
            ? (en ? "Pending Verification" : "დადასტურების მოლოდინში")
            : (en ? "Active Access" : "აქტიური წვდომა")}
        </span>
        <span class="purchased-order-id">#${orderCode}</span>
        <span class="purchased-pay-pill">${formatPaymentLabel(enrollment.paymentMethod, enrollment.months)}</span>
      </div>
      <h5></h5>
      <p class="purchased-course-meta-line"></p>
    `;
    top.querySelector("h5").textContent = course.title;
    top.querySelector(".purchased-course-meta-line").textContent = course.meta;

    const metaGrid = document.createElement("div");
    metaGrid.className = "purchased-meta-grid";
    metaGrid.innerHTML = `
      <div class="purchased-meta-item">
        <span>${en ? "Order ID" : "შეკვეთის №"}</span>
        <strong>${orderCode}</strong>
      </div>
      <div class="purchased-meta-item">
        <span>${en ? "Order Date" : "შეძენის თარიღი"}</span>
        <strong>${formatPurchaseDate(enrollment.purchasedAt)}</strong>
      </div>
      <div class="purchased-meta-item">
        <span>${en ? "Amount" : "თანხა"}</span>
        <strong>${enrollment.amountPaid} ₾</strong>
      </div>
      <div class="purchased-meta-item">
        <span>${en ? "Access Status" : "წვდომის სტატუსი"}</span>
        <strong>${isPending
          ? (en ? "Awaiting Admin Approval" : "მოწმდება ადმინის მიერ")
          : (en ? "24/7 Protected" : "24/7 დაცული")}</strong>
      </div>
    `;

    const actions = document.createElement("div");
    actions.className = "purchased-card-actions";

    if (isPending) {
      const note = document.createElement("div");
      note.className = "purchased-pending-note";
      note.textContent = en
        ? `Once payment is verified for order #${orderCode}, the administrator will activate your course access.`
        : `გადახდის დადასტურებისთანავე ადმინისტრატორი გაააქტიურებს წვდომას შეკვეთის ნომრით #${orderCode}.`;

      const lockedBtn = document.createElement("button");
      lockedBtn.type = "button";
      lockedBtn.className = "btn btn-secondary btn-sm";
      lockedBtn.disabled = true;
      lockedBtn.textContent = en
        ? "Access Locked · Pending Approval"
        : "წვდომა დაბლოკილია · მოლოდინში";
      actions.appendChild(lockedBtn);

      if (!CONFIG.CABINET_AUTH_ENDPOINT && !isSupabaseEnabled()) {
        const approveBtn = document.createElement("button");
        approveBtn.type = "button";
        approveBtn.className = "demo-approve-btn";
        approveBtn.textContent = en
          ? "Demo: Simulate Admin Approval ✓"
          : "დემო: ადმინის დადასტურების სიმულაცია ✓";
        approveBtn.addEventListener("click", () => {
          const updated = CabinetStore.approveEnrollment(cabinetState.studentEmail, course.id);
          if (updated) {
            cabinetState.enrollments = updated.enrollments;
            renderPurchasedCoursesOverview();
          }
        });
        actions.appendChild(approveBtn);
      }

      card.append(top, metaGrid, note, actions);
    } else {
      const progWrap = document.createElement("div");
      progWrap.className = "purchased-progress-wrap";
      progWrap.innerHTML = `
        <div class="purchased-progress-head">
          <span>${en ? "Progress" : "სწავლის პროგრესი"}: ${progress.done}/${progress.total} ${en ? "modules" : "მოდული"}</span>
          <span>${progress.pct}%</span>
        </div>
        <div class="purchased-progress-bar">
          <div class="purchased-progress-fill" style="width: ${progress.pct}%"></div>
        </div>
      `;

      const openBtn = document.createElement("button");
      openBtn.type = "button";
      openBtn.className = "btn btn-primary btn-sm";
      openBtn.innerHTML = `${en ? "Open Course" : "კურსის გახსნა"} <span class="btn-arrow">→</span>`;
      openBtn.addEventListener("click", () => openCabinetCoursePlayer(course.id));
      actions.appendChild(openBtn);

      card.append(top, metaGrid, progWrap, actions);
    }

    cabinetPurchasedGrid.appendChild(card);
  });
}

function updateEnrollmentBar(courseId) {
  if (!cabinetEnrollmentBar) return;
  const en = isEnLang();
  const enrollment = cabinetState.enrollments.find((item) => item.courseId === courseId);
  const progress = getCourseProgress(courseId);
  if (!enrollment) {
    cabinetEnrollmentBar.hidden = true;
    return;
  }
  cabinetEnrollmentBar.hidden = false;
  const orderCode = enrollment.orderId || "KPL-ORDER";
  cabinetEnrollmentBar.innerHTML = `
    <span>${en ? "Order" : "შეკვეთა"}: <strong>#${orderCode}</strong></span>
    <span>${en ? "Purchased" : "თარიღი"}: <strong>${formatPurchaseDate(enrollment.purchasedAt)}</strong></span>
    <span>${en ? "Payment" : "გადახდა"}: <strong>${formatPaymentLabel(enrollment.paymentMethod, enrollment.months)} (${enrollment.amountPaid} ₾)</strong></span>
    <span>${en ? "Progress" : "პროგრესი"}: <strong>${progress.done}/${progress.total} (${progress.pct}%)</strong></span>
  `;
}

function renderCabinetLesson(course, lesson) {
  if (!course || !lesson) return;
  cabinetState.activeLessonId = lesson.id;
  const en = isEnLang();
  const doneIds = getCourseProgress(course.id).doneIds;
  const isDone = doneIds.includes(lesson.id);

  if (cabinetLessonMeta) cabinetLessonMeta.textContent = `${course.title} · ${lesson.module}`;
  if (cabinetLessonTitle) cabinetLessonTitle.textContent = lesson.title;
  if (cabinetLessonSummary) cabinetLessonSummary.textContent = lesson.summary;

  if (cabinetLessonResource) {
    if (lesson.resourceUrl && /^https?:\/\//i.test(lesson.resourceUrl)) {
      cabinetLessonResource.href = lesson.resourceUrl;
      cabinetLessonResource.textContent = en ? "📄 Course Material / Assignment ↗" : "📄 სასწავლო მასალა / დავალება ↗";
      cabinetLessonResource.hidden = false;
    } else {
      cabinetLessonResource.hidden = true;
      cabinetLessonResource.href = "#";
    }
  }

  if (cabinetLessonCompleteBtn) {
    cabinetLessonCompleteBtn.classList.toggle("is-done", isDone);
    cabinetLessonCompleteBtn.textContent = isDone
      ? (en ? "Completed ✓" : "გაკვეთილი გავლილია ✓")
      : (en ? "Mark as Completed" : "გავლილად მონიშვნა");
  }

  const protectedEmbedUrl = cabinetState.videoUrls[`${course.id}:${lesson.id}`] || lesson.embedUrl || "";
  if (cabinetVideoFrame && cabinetPlayerPlaceholder) {
    if (protectedEmbedUrl) {
      cabinetVideoFrame.src = protectedEmbedUrl;
      cabinetVideoFrame.hidden = false;
      cabinetPlayerPlaceholder.hidden = true;
    } else {
      cabinetVideoFrame.src = "";
      cabinetVideoFrame.hidden = true;
      cabinetPlayerPlaceholder.hidden = false;
      if (cabinetPlaceholderTitle) {
        cabinetPlaceholderTitle.textContent = `${lesson.title} — ${en ? "Protected External Stream" : "დაცული გარე ვიდეო-სტრიმი"}`;
      }
    }
  }

  cabinetLessonList?.querySelectorAll(".cabinet-lesson-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lessonId === lesson.id);
    btn.classList.toggle("is-done", doneIds.includes(btn.dataset.lessonId));
  });
}

function renderCabinetCourse(courseId) {
  const course = CONFIG.COURSES[courseId] || Object.values(CONFIG.COURSES)[0];
  if (!course) return;
  cabinetState.activeCourseId = course.id;
  const en = isEnLang();
  const doneIds = getCourseProgress(course.id).doneIds;

  updateEnrollmentBar(course.id);

  if (cabinetCourseList) {
    cabinetCourseList.innerHTML = "";
    const ownedIds = cabinetState.enrollments
      .filter((item) => item.status === "active")
      .map((item) => item.courseId);
    cabinetCourseList.hidden = ownedIds.length <= 1;
    ownedIds.forEach((id) => {
      const c = CONFIG.COURSES[id];
      if (!c) return;
      const tab = document.createElement("button");
      tab.type = "button";
      tab.className = "cabinet-course-tab";
      tab.setAttribute("role", "tab");
      tab.dataset.courseId = c.id;
      tab.textContent = c.title;
      const active = c.id === course.id;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
      tab.addEventListener("click", () => renderCabinetCourse(c.id));
      cabinetCourseList.appendChild(tab);
    });
  }

  if (cabinetLessonList) {
    cabinetLessonList.innerHTML = "";
    course.lessons.forEach((lesson) => {
      const done = doneIds.includes(lesson.id);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `cabinet-lesson-btn${done ? " is-done" : ""}`;
      btn.dataset.lessonId = lesson.id;

      const titleEl = document.createElement("strong");
      titleEl.textContent = `${done ? "✓ " : ""}${lesson.title}`;
      const metaEl = document.createElement("small");
      metaEl.textContent = `${lesson.module} · ${done ? (en ? "Completed" : "გავლილია") : (en ? "Streaming only" : "ჩამოტვირთვის გარეშე")}`;

      btn.append(titleEl, metaEl);
      btn.addEventListener("click", () => renderCabinetLesson(course, lesson));
      cabinetLessonList.appendChild(btn);
    });
  }

  if (course.lessons && course.lessons.length) {
    renderCabinetLesson(course, course.lessons[0]);
  } else {
    cabinetState.activeLessonId = "";
    if (cabinetLessonMeta) cabinetLessonMeta.textContent = course.title;
    if (cabinetLessonTitle) cabinetLessonTitle.textContent = en ? "Lessons coming soon" : "გაკვეთილები მალე დაემატება";
    if (cabinetLessonSummary) {
      cabinetLessonSummary.textContent = en
        ? "Course lessons are being uploaded by the instructor."
        : "კურსის ვიდეოგაკვეთილები მალე გამოჩნდება ამ სივრცეში.";
    }
    if (cabinetVideoFrame) {
      cabinetVideoFrame.src = "";
      cabinetVideoFrame.hidden = true;
    }
    if (cabinetPlayerPlaceholder) cabinetPlayerPlaceholder.hidden = false;
    if (cabinetLessonResource) cabinetLessonResource.hidden = true;
  }
}

function openCabinetCoursePlayer(courseId) {
  const enrollment = cabinetState.enrollments.find((item) => item.courseId === courseId);
  if (!enrollment || enrollment.status !== "active") {
    showCabinetOverview();
    return;
  }
  cabinetState.activeView = "player";
  if (cabinetOverview) cabinetOverview.hidden = true;
  if (cabinetPlayerView) cabinetPlayerView.hidden = false;
  renderCabinetCourse(courseId);
}

async function openCabinetAuthForOrder({ email, name, orderId }) {
  if (!cabinetModal) return;
  const en = isEnLang();
  const normEmail = CabinetStore.normalizeEmail(email);

  setMenu(false);
  cabinetModal.hidden = false;
  cabinetModal.classList.add("is-open");
  cabinetModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");

  if (isSupabaseEnabled()) {
    const sb = getSupabaseClient();
    const { data } = await sb.auth.getSession();
    const sessionUser = data?.session?.user;
    if (sessionUser && CabinetStore.normalizeEmail(sessionUser.email) === normEmail) {
      const cloudAccount = await loadCloudAccount(sessionUser);
      if (cloudAccount) {
        openStudentCabinet(cloudAccount);
        return;
      }
    }

    if (cabinetWorkspace) cabinetWorkspace.hidden = true;
    if (cabinetAuthBox) cabinetAuthBox.hidden = false;
    cabinetModalDialog?.classList.remove("kepler-modal-dialog--wide");
    setAuthTab("register");
    if (cabinetRegName && name) cabinetRegName.value = name;
    if (cabinetRegEmail) cabinetRegEmail.value = normEmail;
    if (cabinetEmailInput) cabinetEmailInput.value = normEmail;
    setCabinetRegMessage(
      en
        ? `Order #${orderId} is linked to ${normEmail}. Register with this email (or switch to Sign In if you already have an account).`
        : `შეკვეთა #${orderId} მიბმულია ელ. ფოსტაზე ${normEmail}. გაიარე რეგისტრაცია ამ მეილით (ან გადადი „ავტორიზაციაზე“, თუ უკვე გაქვს ანგარიში).`
    );
    setTimeout(() => cabinetRegPassword?.focus(), 60);
    return;
  }

  const currentSession = CabinetStore.getSessionEmail();
  const existingAccount = CabinetStore.getAccount(normEmail);

  if (currentSession && currentSession === normEmail && existingAccount) {
    openStudentCabinet(existingAccount);
    return;
  }

  if (cabinetWorkspace) cabinetWorkspace.hidden = true;
  if (cabinetAuthBox) cabinetAuthBox.hidden = false;
  cabinetModalDialog?.classList.remove("kepler-modal-dialog--wide");

  const hasRegisteredPassword = Boolean(existingAccount && existingAccount.password);
  if (hasRegisteredPassword) {
    setAuthTab("login");
    if (cabinetEmailInput) cabinetEmailInput.value = normEmail;
    setCabinetAuthMessage(
      en
        ? `Order #${orderId} is linked to ${normEmail}. Sign in with your password to view your course.`
        : `შეკვეთა #${orderId} მიბმულია ელ. ფოსტაზე ${normEmail}. კურსის სანახავად შეიყვანე პაროლი.`
    );
    setTimeout(() => cabinetCodeInput?.focus(), 60);
  } else {
    setAuthTab("register");
    if (cabinetRegName && name) cabinetRegName.value = name;
    if (cabinetRegEmail) cabinetRegEmail.value = normEmail;
    setCabinetRegMessage(
      en
        ? `Order #${orderId} is linked to ${normEmail}. Set a password below to access your personal space.`
        : `შეკვეთა #${orderId} მიბმულია ელ. ფოსტაზე ${normEmail}. შექმენი პაროლი კაბინეტში შესასვლელად.`
    );
    setTimeout(() => cabinetRegPassword?.focus(), 60);
  }
}

function openStudentCabinet(account) {
  if (!account || !account.email) return;
  cabinetState.userId = account.id || "";
  cabinetState.studentEmail = account.email;
  cabinetState.studentName = account.name || account.email;
  cabinetState.isAdmin = Boolean(account.isAdmin);
  cabinetState.enrollments = Array.isArray(account.enrollments) ? account.enrollments : [];
  cabinetState.completedLessons = account.completedLessons && typeof account.completedLessons === "object"
    ? account.completedLessons
    : {};
  cabinetState.videoUrls = account.videoUrls && typeof account.videoUrls === "object"
    ? account.videoUrls
    : {};

  if (cabinetStudentBadge) {
    cabinetStudentBadge.textContent = account.name && account.name !== account.email
      ? `${account.name} · ${account.email}`
      : account.email;
  }
  if (cabinetAdminLink) {
    cabinetAdminLink.hidden = !cabinetState.isAdmin;
  }
  updateWatermark();

  if (cabinetAuthBox) cabinetAuthBox.hidden = true;
  if (cabinetWorkspace) cabinetWorkspace.hidden = false;
  cabinetModalDialog?.classList.add("kepler-modal-dialog--wide");

  showCabinetOverview();
}

async function openCabinetModal() {
  if (!cabinetModal) return;
  setMenu(false);
  cabinetModal.hidden = false;
  cabinetModal.classList.add("is-open");
  cabinetModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");

  if (isSupabaseEnabled()) {
    const sb = getSupabaseClient();
    const { data } = await sb.auth.getSession();
    const sessionUser = data?.session?.user;
    if (sessionUser) {
      const cloudAccount = await loadCloudAccount(sessionUser);
      if (cloudAccount) {
        openStudentCabinet(cloudAccount);
        return;
      }
    }
    if (cabinetWorkspace) cabinetWorkspace.hidden = true;
    if (cabinetAuthBox) cabinetAuthBox.hidden = false;
    cabinetModalDialog?.classList.remove("kepler-modal-dialog--wide");
    setAuthTab("login");
    return;
  }

  const savedEmail = CabinetStore.getSessionEmail();
  const savedAccount = savedEmail ? CabinetStore.getAccount(savedEmail) : null;

  if (savedAccount) {
    openStudentCabinet(savedAccount);
  } else {
    if (cabinetWorkspace) cabinetWorkspace.hidden = true;
    if (cabinetAuthBox) cabinetAuthBox.hidden = false;
    cabinetModalDialog?.classList.remove("kepler-modal-dialog--wide");
    setAuthTab("login");
  }
}

function closeCabinetModal() {
  if (!cabinetModal) return;
  if (cabinetVideoFrame) cabinetVideoFrame.src = "";
  cabinetModal.classList.remove("is-open");
  cabinetModal.setAttribute("aria-hidden", "true");
  cabinetModal.hidden = true;
  document.body.classList.remove("modal-open");
}

async function closeStudentCabinet() {
  if (isSupabaseEnabled()) {
    try {
      await getSupabaseClient().auth.signOut();
    } catch (_) { /* ignore */ }
  }
  CabinetStore.setSessionEmail("");
  cabinetState.userId = "";
  cabinetState.studentEmail = "";
  cabinetState.studentName = "";
  cabinetState.isAdmin = false;
  cabinetState.enrollments = [];
  cabinetState.completedLessons = {};
  cabinetState.videoUrls = {};
  if (cabinetAdminLink) cabinetAdminLink.hidden = true;
  if (cabinetVideoFrame) {
    cabinetVideoFrame.src = "";
    cabinetVideoFrame.hidden = true;
  }
  if (cabinetWorkspace) cabinetWorkspace.hidden = true;
  if (cabinetAuthBox) cabinetAuthBox.hidden = false;
  cabinetModalDialog?.classList.remove("kepler-modal-dialog--wide");
  setAuthTab("login");
}

function goToCatalogFromCabinet() {
  closeCabinetModal();
  const coursesEl = document.getElementById("courses");
  if (coursesEl) {
    coursesEl.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

/* კაბინეტში ჩამოტვირთვისა და კონტექსტური მენიუს შეზღუდვა */
cabinetPlayerShell?.addEventListener("contextmenu", (e) => e.preventDefault());
cabinetPlayerShell?.addEventListener("dragstart", (e) => e.preventDefault());
cabinetWorkspace?.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && (e.key.toLowerCase() === "s" || e.key.toLowerCase() === "u")) {
    e.preventDefault();
  }
});

document.querySelectorAll("[data-auth-tab]").forEach((btn) => {
  btn.addEventListener("click", () => setAuthTab(btn.getAttribute("data-auth-tab")));
});

cabinetBackToCourses?.addEventListener("click", showCabinetOverview);
cabinetBrowseCoursesBtn?.addEventListener("click", goToCatalogFromCabinet);
cabinetEmptyBrowseBtn?.addEventListener("click", goToCatalogFromCabinet);

cabinetLessonCompleteBtn?.addEventListener("click", async () => {
  if (!cabinetState.studentEmail || !cabinetState.activeCourseId || !cabinetState.activeLessonId) return;
  const courseId = cabinetState.activeCourseId;
  const lessonId = cabinetState.activeLessonId;

  if (isSupabaseEnabled() && cabinetState.userId) {
    const sb = getSupabaseClient();
    const list = Array.isArray(cabinetState.completedLessons[courseId])
      ? cabinetState.completedLessons[courseId]
      : [];
    const alreadyDone = list.includes(lessonId);
    if (alreadyDone) {
      await sb.from("lesson_progress")
        .delete()
        .eq("user_id", cabinetState.userId)
        .eq("course_id", courseId)
        .eq("lesson_id", lessonId);
      cabinetState.completedLessons[courseId] = list.filter((id) => id !== lessonId);
    } else {
      await sb.from("lesson_progress").upsert({
        user_id: cabinetState.userId,
        course_id: courseId,
        lesson_id: lessonId
      });
      cabinetState.completedLessons[courseId] = [...list, lessonId];
    }
  } else {
    CabinetStore.toggleLessonComplete(cabinetState.studentEmail, courseId, lessonId);
  }

  const course = CONFIG.COURSES[courseId];
  const lesson = course?.lessons?.find((l) => l.id === lessonId);
  if (course && lesson) {
    renderCabinetCourse(course.id);
    renderCabinetLesson(course, lesson);
  }
});

cabinetForgotBtn?.addEventListener("click", async () => {
  const en = isEnLang();
  const email = cabinetEmailInput?.value.trim() || "";
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailOk) {
    cabinetEmailInput?.classList.add("invalid");
    setCabinetAuthMessage(
      en
        ? "Enter your email address first to receive a password reset link."
        : "პაროლის აღსადგენად ჯერ შეიყვანე შენი ელ. ფოსტა.",
      true
    );
    cabinetEmailInput?.focus();
    return;
  }

  if (!isSupabaseEnabled()) {
    setCabinetAuthMessage(
      en
        ? "Password recovery email activates automatically once Supabase is connected."
        : "პაროლის აღდგენა ელ. ფოსტით ავტომატურად ჩაირთვება Supabase ბაზის მიბმისთანავე."
    );
    return;
  }

  setCabinetAuthMessage(en ? "Sending reset link..." : "იგზავნება აღდგენის ბმული...");
  const { error } = await getSupabaseClient().auth.resetPasswordForEmail(email, {
    redirectTo: window.location.origin
  });
  if (error) {
    setCabinetAuthMessage(
      en ? "Could not send reset email. Please try again." : "ბმულის გაგზავნა ვერ მოხერხდა. სცადეთ თავიდან.",
      true
    );
    return;
  }
  setCabinetAuthMessage(
    en
      ? `Password reset link sent to ${email}. Please check your inbox.`
      : `პაროლის აღდგენის ბმული გაგზავნილია ელ. ფოსტაზე ${email}. შეამოწმე შემოსული წერილები.`
  );
});

cabinetRegisterForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const en = isEnLang();
  const name = cabinetRegName?.value.trim() || "";
  const email = cabinetRegEmail?.value.trim() || "";
  const password = cabinetRegPassword?.value || "";
  const confirm = cabinetRegPasswordConfirm?.value || "";
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  cabinetRegName?.classList.toggle("invalid", name.length < 2);
  cabinetRegEmail?.classList.toggle("invalid", !emailOk);
  cabinetRegPassword?.classList.toggle("invalid", password.length < 6);
  cabinetRegPasswordConfirm?.classList.toggle("invalid", confirm !== password || confirm.length < 6);

  if (name.length < 2 || !emailOk) {
    setCabinetRegMessage(
      en ? "Please enter your full name and a valid email address." : "გთხოვთ, შეიყვანოთ სახელი და სწორი ელ. ფოსტა.",
      true
    );
    return;
  }
  if (password.length < 6) {
    setCabinetRegMessage(
      en ? "Password must be at least 6 characters long." : "პაროლი უნდა შედგებოდეს მინიმუმ 6 სიმბოლოსგან.",
      true
    );
    return;
  }
  if (password !== confirm) {
    setCabinetRegMessage(
      en ? "Passwords do not match." : "პაროლები არ ემთხვევა ერთმანეთს.",
      true
    );
    return;
  }

  if (isSupabaseEnabled()) {
    setCabinetRegMessage(en ? "Creating your account..." : "მიმდინარეობს რეგისტრაცია...");
    const sb = getSupabaseClient();
    const { data, error } = await sb.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name },
        emailRedirectTo: window.location.origin
      }
    });
    if (error) {
      const msg = /already registered/i.test(error.message)
        ? (en ? "An account with this email already exists. Please sign in." : "ამ ელ. ფოსტით ანგარიში უკვე არსებობს. გაიარე ავტორიზაცია.")
        : (error.message || (en ? "Registration failed." : "რეგისტრაცია ვერ შესრულდა."));
      setCabinetRegMessage(msg, true);
      return;
    }
    if (data?.user && !data?.session) {
      cabinetRegisterForm.reset();
      setCabinetRegMessage(
        en
          ? `Account created! Please check ${email} and click the verification link, then sign in.`
          : `რეგისტრაცია წარმატებულია! შეამოწმე ელ. ფოსტა (${email}), დააჭირე დადასტურების ბმულს და შემდეგ გაიარე ავტორიზაცია.`
      );
      return;
    }
    if (data?.user) {
      cabinetRegisterForm.reset();
      setCabinetRegMessage("");
      const cloudAccount = await loadCloudAccount(data.user);
      if (cloudAccount) openStudentCabinet(cloudAccount);
    }
    return;
  }

  const result = CabinetStore.register({ name, email, password });
  if (!result.ok) {
    setCabinetRegMessage(
      en
        ? "An account with this email already exists. Please sign in."
        : "ამ ელ. ფოსტით ანგარიში უკვე არსებობს. გაიარე ავტორიზაცია.",
      true
    );
    return;
  }

  cabinetRegisterForm.reset();
  setCabinetRegMessage("");
  openStudentCabinet(result.account);
});

cabinetLoginForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const en = isEnLang();
  const email = cabinetEmailInput?.value.trim() || "";
  const code = cabinetCodeInput?.value.trim() || "";
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  cabinetEmailInput?.classList.toggle("invalid", !emailOk);
  cabinetCodeInput?.classList.toggle("invalid", code.length < 4);

  if (!emailOk || code.length < 4) {
    setCabinetAuthMessage(
      en ? "Please enter a valid email and password." : "გთხოვთ, შეიყვანოთ სწორი ელ. ფოსტა და პაროლი.",
      true
    );
    return;
  }

  if (isSupabaseEnabled()) {
    setCabinetAuthMessage(en ? "Signing in..." : "მიმდინარეობს ავტორიზაცია...");
    const sb = getSupabaseClient();
    const { data, error } = await sb.auth.signInWithPassword({ email, password: code });
    if (error) {
      const notConfirmed = /email not confirmed/i.test(error.message);
      setCabinetAuthMessage(
        notConfirmed
          ? (en
              ? "Please verify your email address first — check your inbox for the confirmation link."
              : "გთხოვთ, ჯერ დაადასტუროთ ელ. ფოსტა — შეამოწმეთ მეილზე გამოგზავნილი ბმული.")
          : (en ? "Invalid email or password." : "ელ. ფოსტა ან პაროლი არასწორია."),
        true
      );
      return;
    }
    if (data?.user) {
      cabinetLoginForm.reset();
      setCabinetAuthMessage("");
      const cloudAccount = await loadCloudAccount(data.user);
      if (cloudAccount) openStudentCabinet(cloudAccount);
    }
    return;
  }

  if (CONFIG.CABINET_AUTH_ENDPOINT) {
    setCabinetAuthMessage(en ? "Checking access..." : "მოწმდება წვდომა...");
    try {
      const res = await fetch(CONFIG.CABINET_AUTH_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.authorized) {
        setCabinetAuthMessage(
          data.message || (en ? "Invalid email or password." : "არასწორი ელ. ფოსტა ან პაროლი."),
          true
        );
        return;
      }
      const enrollments = (data.courses || []).map((courseId) => ({
        courseId,
        purchasedAt: new Date().toISOString(),
        paymentMethod: "card",
        months: 1,
        amountPaid: CONFIG.COURSES[courseId]?.price || 0,
        status: "active"
      }));
      openStudentCabinet({ email, name: data.name || email, enrollments });
      return;
    } catch (_) {
      setCabinetAuthMessage(
        en ? "Could not reach the server. Please try again." : "კაბინეტის სერვერთან კავშირი ვერ დამყარდა. სცადეთ თავიდან.",
        true
      );
      return;
    }
  }

  const localResult = CabinetStore.loginLocal({ email, password: code });
  if (localResult.ok) {
    cabinetLoginForm.reset();
    setCabinetAuthMessage("");
    openStudentCabinet(localResult.account);
    return;
  }

  if (code.toUpperCase() === CONFIG.DEMO_ACCESS_CODE) {
    cabinetLoginForm.reset();
    setCabinetAuthMessage("");
    const demoAccount = CabinetStore.ensureDemoAccount(email);
    openStudentCabinet(demoAccount);
    return;
  }

  setCabinetAuthMessage(
    localResult.accountExists
      ? (en ? "Incorrect password. Please try again." : "პაროლი არასწორია. სცადეთ თავიდან.")
      : (en
          ? "Account not found. Please register or use demo code KEPLER-2026."
          : "ანგარიში ვერ მოიძებნა. გაიარე რეგისტრაცია ან გამოიყენე სატესტო კოდი: KEPLER-2026"),
    true
  );
});

[
  cabinetEmailInput,
  cabinetCodeInput,
  cabinetRegName,
  cabinetRegEmail,
  cabinetRegPassword,
  cabinetRegPasswordConfirm
].forEach((el) => {
  el?.addEventListener("input", () => el.classList.remove("invalid"));
});

cabinetLogoutBtn?.addEventListener("click", closeStudentCabinet);
cabinetClose?.addEventListener("click", closeCabinetModal);

cabinetModal?.addEventListener("click", (e) => {
  if (e.target.closest('[data-close-cabinet="true"]')) closeCabinetModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && cabinetModal?.classList.contains("is-open")) {
    closeCabinetModal();
  }
});

document.querySelectorAll('[data-open-cabinet="true"]').forEach((btn) => {
  btn.addEventListener("click", openCabinetModal);
});

/* ---------- 6. Course Checkout & Bank Installments (BOG / TBC + Card) ---------- */
const checkoutModal = document.getElementById("checkoutModal");
const checkoutClose = document.getElementById("checkoutClose");
const checkoutCourseTitle = document.getElementById("checkoutCourseTitle");
const checkoutCourseMeta = document.getElementById("checkoutCourseMeta");
const checkoutCoursePrice = document.getElementById("checkoutCoursePrice");
const checkoutForm = document.getElementById("checkoutForm");
const checkoutName = document.getElementById("checkoutName");
const checkoutEmail = document.getElementById("checkoutEmail");
const checkoutPhone = document.getElementById("checkoutPhone");
const checkoutSubmitBtn = document.getElementById("checkoutSubmitBtn");
const checkoutStatus = document.getElementById("checkoutStatus");
const checkoutDemoUnlock = document.getElementById("checkoutDemoUnlock");
const installmentBox = document.getElementById("installmentBox");
const installmentMonths = document.getElementById("installmentMonths");
const installmentMonthly = document.getElementById("installmentMonthly");
const installmentBankNote = document.getElementById("installmentBankNote");

let activeCheckoutCourse = null;

function setCheckoutStatus(text, isError = false) {
  if (!checkoutStatus) return;
  checkoutStatus.textContent = text;
  checkoutStatus.classList.toggle("error", isError);
}

function getSelectedPaymentMethod() {
  const checked = checkoutForm?.querySelector('input[name="paymentMethod"]:checked');
  return checked ? checked.value : "card";
}

function updateInstallmentCalculator() {
  if (!activeCheckoutCourse || !installmentBox) return;
  const method = getSelectedPaymentMethod();
  const isInstallment = method === "bog_installment" || method === "tbc_installment";
  installmentBox.hidden = !isInstallment;

  if (isInstallment) {
    const months = Number(installmentMonths?.value || 12);
    const monthly = Math.ceil(activeCheckoutCourse.price / months);
    if (installmentMonthly) installmentMonthly.textContent = `~ ${monthly} ₾ / თვე`;
    if (installmentBankNote) {
      installmentBankNote.textContent = method === "bog_installment"
        ? "საქართველოს ბანკის ონლაინ განვადება (BOG)"
        : "თიბისი ბანკის ონლაინ განვადება (TBC)";
    }
    if (checkoutSubmitBtn) {
      checkoutSubmitBtn.innerHTML = `${method === "bog_installment" ? "BOG" : "TBC"} განვადებაზე გადასვლა <span class="btn-arrow">↗</span>`;
    }
  } else if (checkoutSubmitBtn) {
    checkoutSubmitBtn.innerHTML = 'ბარათით გადახდაზე გადასვლა <span class="btn-arrow">↗</span>';
  }
}

function openCheckoutModal(courseId) {
  const course = CONFIG.COURSES[courseId];
  if (!course || !checkoutModal) return;
  activeCheckoutCourse = course;

  if (checkoutCourseTitle) checkoutCourseTitle.textContent = course.title;
  if (checkoutCourseMeta) checkoutCourseMeta.textContent = course.meta;
  if (checkoutCoursePrice) {
    checkoutCoursePrice.innerHTML = course.oldPrice
      ? `<span class="course-price-old">${course.oldPrice} ₾</span> ${course.price} ₾ <span class="discount-tag">${course.discount || ""}</span>`
      : `${course.price} ₾`;
  }
  if (checkoutDemoUnlock) checkoutDemoUnlock.hidden = true;
  [checkoutName, checkoutEmail, checkoutPhone].forEach((el) => el?.classList.remove("invalid"));
  const loggedEmail = CabinetStore.getSessionEmail();
  const loggedAccount = loggedEmail ? CabinetStore.getAccount(loggedEmail) : null;
  const prefillName = cabinetState.studentName || loggedAccount?.name || "";
  const prefillEmail = cabinetState.studentEmail || loggedAccount?.email || "";
  if (prefillEmail) {
    if (checkoutName && !checkoutName.value.trim()) checkoutName.value = prefillName;
    if (checkoutEmail && !checkoutEmail.value.trim()) checkoutEmail.value = prefillEmail;
  }
  setCheckoutStatus("");
  updateInstallmentCalculator();

  checkoutModal.hidden = false;
  checkoutModal.classList.add("is-open");
  checkoutModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  setTimeout(() => checkoutName?.focus(), 60);
}

function closeCheckoutModal() {
  if (!checkoutModal) return;
  checkoutModal.classList.remove("is-open");
  checkoutModal.setAttribute("aria-hidden", "true");
  checkoutModal.hidden = true;
  document.body.classList.remove("modal-open");
}

document.addEventListener("click", (e) => {
  const buyBtn = e.target.closest("[data-buy-course]");
  if (buyBtn) openCheckoutModal(buyBtn.getAttribute("data-buy-course"));
});

checkoutClose?.addEventListener("click", closeCheckoutModal);
checkoutModal?.addEventListener("click", (e) => {
  if (e.target.closest('[data-close-modal="true"]')) closeCheckoutModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && checkoutModal?.classList.contains("is-open")) {
    closeCheckoutModal();
  }
});

checkoutForm?.querySelectorAll('input[name="paymentMethod"]').forEach((radio) => {
  radio.addEventListener("change", updateInstallmentCalculator);
});
installmentMonths?.addEventListener("change", updateInstallmentCalculator);

[checkoutName, checkoutEmail, checkoutPhone].forEach((el) => {
  el?.addEventListener("input", () => el.classList.remove("invalid"));
});

checkoutForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!activeCheckoutCourse) return;

  const name = checkoutName?.value.trim() || "";
  const email = checkoutEmail?.value.trim() || "";
  const phone = checkoutPhone?.value.trim() || "";
  const method = getSelectedPaymentMethod();
  const months = method === "card" ? 1 : Number(installmentMonths?.value || 12);

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const phoneOk = phone.replace(/[^\d]/g, "").length >= 9;

  checkoutName?.classList.toggle("invalid", name.length < 2);
  checkoutEmail?.classList.toggle("invalid", !emailOk);
  checkoutPhone?.classList.toggle("invalid", !phoneOk);

  if (name.length < 2 || !emailOk || !phoneOk) {
    setCheckoutStatus("გთხოვთ, სწორად შეავსოთ სახელი, ელ. ფოსტა და ტელეფონის ნომერი.", true);
    return;
  }

  const endpointMap = {
    card: CONFIG.PAYMENTS.CARD_CHECKOUT_URL,
    bog_installment: CONFIG.PAYMENTS.BOG_INSTALLMENT_URL,
    tbc_installment: CONFIG.PAYMENTS.TBC_INSTALLMENT_URL
  };
  const endpoint = endpointMap[method] || "";

  if (endpoint) {
    if (checkoutSubmitBtn) checkoutSubmitBtn.disabled = true;
    setCheckoutStatus("მიმდინარეობს ბანკის გადახდის სესიის შექმნა...");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          courseId: activeCheckoutCourse.id,
          courseTitle: activeCheckoutCourse.title,
          amount: activeCheckoutCourse.price,
          currency: "GEL",
          paymentMethod: method,
          months,
          customer: { name, email, phone }
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.redirectUrl) {
        throw new Error(data.message || "Payment init failed");
      }
      window.location.href = data.redirectUrl;
      return;
    } catch (_) {
      setCheckoutStatus("ბანკის სერვერთან დაკავშირება ვერ მოხერხდა. სცადეთ თავიდან ან დაგვიკავშირდით.", true);
    } finally {
      if (checkoutSubmitBtn) checkoutSubmitBtn.disabled = false;
    }
    return;
  }

  const providerLabel = method === "bog_installment"
    ? `საქართველოს ბანკის (BOG) ${months}-თვიანი განვადება`
    : method === "tbc_installment"
      ? `თიბისი ბანკის (TBC) ${months}-თვიანი განვადება`
      : "ბარათით ონლაინ გადახდა";

  let orderId = "KPL-ORDER";
  let alreadySignedInSameEmail = false;

  if (isSupabaseEnabled()) {
    if (checkoutSubmitBtn) checkoutSubmitBtn.disabled = true;
    setCheckoutStatus("მიმდინარეობს შეკვეთის დაფიქსირება...");
    try {
      const sb = getSupabaseClient();
      const { data: rpcData, error: rpcError } = await sb.rpc("create_course_order", {
        p_course_id: activeCheckoutCourse.id,
        p_buyer_name: name,
        p_buyer_email: email,
        p_buyer_phone: phone,
        p_payment_method: method,
        p_installment_months: months,
        p_amount_gel: activeCheckoutCourse.price
      });
      if (rpcError || !rpcData?.order_code) {
        throw new Error(rpcError?.message || "Order creation failed");
      }
      orderId = rpcData.order_code;
      const { data: sessData } = await sb.auth.getSession();
      alreadySignedInSameEmail = CabinetStore.normalizeEmail(sessData?.session?.user?.email) === CabinetStore.normalizeEmail(email);
    } catch (_) {
      setCheckoutStatus("შეკვეთის შენახვა ვერ მოხერხდა. სცადეთ თავიდან ან დაგვიკავშირდით.", true);
      if (checkoutSubmitBtn) checkoutSubmitBtn.disabled = false;
      return;
    } finally {
      if (checkoutSubmitBtn) checkoutSubmitBtn.disabled = false;
    }
  } else {
    const created = CabinetStore.addEnrollment({
      email,
      name,
      phone,
      courseId: activeCheckoutCourse.id,
      paymentMethod: method,
      months,
      amountPaid: activeCheckoutCourse.price,
      status: "pending"
    });
    orderId = created?.enrollment?.orderId || "KPL-ORDER";
    alreadySignedInSameEmail = CabinetStore.getSessionEmail() === CabinetStore.normalizeEmail(email);
  }

  checkoutForm.dataset.lastOrderId = orderId;
  checkoutForm.dataset.lastBuyerEmail = email;
  checkoutForm.dataset.lastBuyerName = name;

  setCheckoutStatus(
    `შეკვეთა დაფიქსირდა! შეკვეთის №: #${orderId} (${providerLabel} · ${activeCheckoutCourse.price} ₾). კურსზე წვდომისთვის გაიარე ავტორიზაცია იმავე ელ. ფოსტით (${email}).`
  );
  if (checkoutDemoUnlock) {
    checkoutDemoUnlock.textContent = alreadySignedInSameEmail
      ? (isEnLang() ? "Open My Space →" : "ჩემს სივრცეში გადასვლა →")
      : (isEnLang() ? "Sign In / Register to Access Course →" : "ავტორიზაცია / რეგისტრაცია წვდომისთვის →");
    checkoutDemoUnlock.hidden = false;
  }
});

checkoutDemoUnlock?.addEventListener("click", () => {
  if (!activeCheckoutCourse) return;
  const email = checkoutForm?.dataset.lastBuyerEmail || checkoutEmail?.value.trim() || "";
  const name = checkoutForm?.dataset.lastBuyerName || checkoutName?.value.trim() || "";
  const orderId = checkoutForm?.dataset.lastOrderId || "KPL-ORDER";
  closeCheckoutModal();
  openCabinetAuthForOrder({ email, name, orderId });
});

/* ---------- 7. Contact form ---------- */
const inquiryForm = document.getElementById("inquiryForm");
const formStatus = document.getElementById("formStatus");
const submitBtn = document.getElementById("submitBtn");
const nameEl = document.getElementById("nameInput");
const emailEl = document.getElementById("emailInput");
const serviceEl = document.getElementById("serviceSelect");

function setStatus(message, type) {
  if (!formStatus) return;
  formStatus.textContent = message;
  formStatus.classList.toggle("error", type === "error");
}

[nameEl, emailEl].forEach((el) => el?.addEventListener("input", () => el.classList.remove("invalid")));
serviceEl?.addEventListener("change", () => serviceEl.classList.remove("invalid"));

inquiryForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (inquiryForm.elements.website && inquiryForm.elements.website.value) return;

  const name = nameEl?.value.trim() || "";
  const email = emailEl?.value.trim() || "";
  const service = serviceEl?.value || "";
  const message = document.getElementById("messageInput")?.value.trim() || "";

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  nameEl?.classList.toggle("invalid", name.length < 2);
  emailEl?.classList.toggle("invalid", !emailOk);
  serviceEl?.classList.toggle("invalid", !service);

  if (name.length < 2 || !emailOk || !service) {
    setStatus("გთხოვთ, სწორად შეავსოთ სახელი, ელ. ფოსტა და აირჩიოთ მიმართულება.", "error");
    return;
  }

  if (CONFIG.FORM_ENDPOINT) {
    if (submitBtn) submitBtn.disabled = true;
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
    } catch (_) {
      setStatus("გაგზავნა ვერ მოხერხდა. სცადეთ თავიდან ან მოგვწერეთ ელ. ფოსტით.", "error");
    } finally {
      if (submitBtn) submitBtn.disabled = false;
    }
    return;
  }

  if (CONFIG.CONTACT_EMAIL) {
    const subject = encodeURIComponent(`კონსულტაციის მოთხოვნა — ${service}`);
    const body = encodeURIComponent(`სახელი: ${name}\nელ. ფოსტა: ${email}\nმიმართულება: ${service}\n\n${message}`);
    window.location.href = `mailto:${CONFIG.CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setStatus("იხსნება თქვენი ელ. ფოსტის აპლიკაცია — დააჭირეთ „გაგზავნას“ წერილში.");
    return;
  }

  setStatus("დემო რეჟიმი: ფორმა ჯერ არ არის დაკავშირებული (CONFIG.FORM_ENDPOINT / CONTACT_EMAIL ცარიელია), მოთხოვნა არ გაიგზავნა.", "error");
});

/* ---------- 8. Footer year ---------- */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

/* ---------- 10. Language Switcher (Georgian / English) ---------- */
(() => {
  const I18N = {
    ka: {
      skip: "შიგთავსზე გადასვლა",
      "nav.corporate": "კორპორაციული სერვისები",
      "nav.education": "განათლება",
      "nav.space": "ჩემი სივრცე",
      "slide1.title": "პრაქტიკული ცოდნა და გაზომვადი შედეგი",
      "slide1.desc": "სერტიფიცირებული ონლაინკურსები დაცულ პირად სივრცეში — ონლაინ გადახდითა და ბანკის განვადებით.",
      "slide1.cta": "ვრცლად",
      "slide2.kicker": "0% განვადება · BOG & TBC",
      "slide2.title": "შეიძინე კურსი ბარათით ან განვადებით",
      "slide2.desc": "საქართველოს ბანკისა და თიბისი ბანკის ონლაინ განვადება 3-დან 18 თვემდე, მომენტალური წვდომით.",
      "slide2.cta": "კურსების არჩევა",
      "slide3.title": "ბიზნესის მხარდაჭერა და AI კრეატივი",
      "slide3.desc": "AI ავტომატიზაცია, რისკები და შესაბამისობა, იურიდიული მხარდაჭერა და Kepler Creative Studio.",
      "slide3.cta": "სერვისების ნახვა",
      "hero.stat1": "პრაქტიკული კურსი",
      "hero.stat2": "ძირითადი მიმართულება",
      "hero.stat3Val": "2 ბანკი",
      "hero.stat3": "ონლაინ განვადება",
      "hero.stat4": "დაცული ვიდეო-სივრცე",
      "courses.eyebrow": "KEPLER DIGITAL INSTITUTE · მზა ონლაინკურსები",
      "courses.title": "პოპულარული კურსები — დაიწყე სწავლა დღესვე.",
      "courses.lead": "ყველა კურსი მოიცავს სტრუქტურირებულ ვიდეოგაკვეთილებს დაცულ პირად სივრცეში, პრაქტიკულ დავალებებსა და ორენოვან სერტიფიკატს.",
      "courses.buyBtn": "ყიდვა / განვადება",
      "pay.bog": "საქართველოს ბანკი (BOG)",
      "pay.tbc": "თიბისი ბანკი (TBC)",
      "c1.badge": "ყველაზე მოთხოვნადი",
      "c1.meta": "8 კვირა · 16 გაკვეთილი",
      "c1.title": "AI და ბიზნესპროცესების ავტომატიზაცია",
      "c1.desc": "ისწავლე ხელოვნური ინტელექტის პრაქტიკული გამოყენება ყოველდღიურ სამუშაოში, გაყიდვებში, ანალიტიკასა და ავტომატიზაციაში კოდის გარეშე.",
      "c1.f1": "პრომპტ-ინჟინერია და AI სამუშაო ნაკადები",
      "c1.f2": "CRM, დოკუმენტაციისა და რეპორტინგის ავტომატიზაცია",
      "c1.f3": "დაცული ვიდეო-სივრცე + ორენოვანი სერტიფიკატი",
      "c1.inst": "0% განვადებით 10 ₾/თვე-დან (BOG / TBC)",
      "c2.badge": "სერტიფიცირებული",
      "c2.meta": "6 კვირა · 14 გაკვეთილი",
      "c2.title": "SQL და მონაცემთა ბაზების პრაქტიკული კურსი",
      "c2.desc": "ისწავლე SQL ნულიდან პროფესიულ დონემდე: მონაცემთა ბაზების მართვა, რთული მოთხოვნები (JOIN, CTE, Window Functions) და რეალური ბიზნეს-რეპორტინგი.",
      "c2.f1": "SELECT, JOIN, აგრეგაცია, CTE და Window Functions პრაქტიკაში",
      "c2.f2": "რეალური საბანკო, ფინანსური და CRM მონაცემთა ბაზების ამოცანები",
      "c2.f3": "დაცული ვიდეო-სივრცე + ორენოვანი სერტიფიკატი",
      "c2.inst": "0% განვადებით 6 ₾/თვე-დან (BOG / TBC)",
      "c3.badge": "პრაქტიკული",
      "c3.meta": "6 კვირა · 12 გაკვეთილი",
      "c3.title": "საოპერაციო რისკების მართვა და შიდა კონტროლი",
      "c3.desc": "რისკების იდენტიფიცირება, RCSA მეთოდოლოგია, ინციდენტების მართვა და შიდა კონტროლის გამართვა ფინანსური და კორპორაციული გუნდებისთვის.",
      "c3.f1": "რისკების რუკისა და KRI ინდიკატორების აწყობა",
      "c3.f2": "ბიზნესის უწყვეტობისა და შიდა აუდიტის პრაქტიკა",
      "c3.f3": "დაცული ვიდეო-სივრცე + ორენოვანი სერტიფიკატი",
      "c3.inst": "0% განვადებით 18 ₾/თვე-დან (BOG / TBC)",
      "c4.badge": "განახლებული პროგრამა",
      "c4.meta": "8 კვირა · 18 გაკვეთილი",
      "c4.title": "ციფრული მარკეტინგი, Meta/Google Ads & AI კონტენტი",
      "c4.desc": "სრული ციფრული გაყიდვების ძაბრის აწყობა: სარეკლამო კამპანიები, ანალიტიკა, კონვერსიის ოპტიმიზაცია და AI-ვიზუალური/ვიდეო კონტენტის შექმნა.",
      "c4.f1": "Meta Ads, Google Ads და გაყიდვების ანალიტიკა",
      "c4.f2": "AI ვიზუალების, სცენარებისა და რეკლამის წარმოება",
      "c4.f3": "დაცული ვიდეო-სივრცე + პორტფოლიოს პროექტი",
      "c4.inst": "0% განვადებით 13 ₾/თვე-დან (BOG / TBC)",
      "c5.badge": "პოპულარული",
      "c5.meta": "6 კვირა · 14 გაკვეთილი",
      "c5.title": "მონაცემთა ანალიტიკა, Power BI & AI რეპორტინგი",
      "c5.desc": "ბიზნეს-მონაცემების დამუშავება, ავტომატიზებული დეშბორდების აწყობა, KPI ანალიტიკა და AI-ზე დაფუძნებული მენეჯერული რეპორტინგი.",
      "c5.f1": "Excel, Power BI და მონაცემთა ვიზუალიზაცია",
      "c5.f2": "რეპორტინგის ავტომატიზაცია და ხარჯების ანალიზი",
      "c5.f3": "დაცული ვიდეო-სივრცე + ორენოვანი სერტიფიკატი",
      "c5.inst": "0% განვადებით 20 ₾/თვე-დან (BOG / TBC)",
      "trust.t1": "ონლაინ გადახდა",
      "trust.d1": "Visa, Mastercard, Apple Pay და Google Pay — მომენტალური წვდომა",
      "trust.t2": "განვადება 2+ ბანკში",
      "trust.d2": "საქართველოს ბანკი (BOG) და თიბისი ბანკი (TBC) — 3-დან 18 თვემდე",
      "trust.t3": "დაცული ვიდეო-სივრცე",
      "trust.d3": "ვიდეოგაკვეთილები ხელმისაწვდომია 24/7 დაცულ სტრიმინგ-პლატფორმაზე",
      "trust.t4": "ორენოვანი სერტიფიკატი",
      "trust.d4": "კურსის დასრულების შემდეგ გაიცემა ვერიფიცირებული სერტიფიკატი",
      "portfolio.eyebrow": "სერვისები და პორტფელი",
      "portfolio.title": "ბიზნესის ოპტიმიზაცია, ტექნოლოგიები და პრაქტიკული განათლება.",
      "portfolio.lead": "შეარჩიე მიმართულება და აღმოაჩინე, როგორ ვეხმარებით კომპანიებს ხარჯების ოპტიმიზაციასა და ზრდაში — იმავე პრაქტიკულ გამოცდილებას კი სასწავლო პროგრამებით გაწვდით.",
      "portfolio.catalog": "→ სასერტიფიკაციო პროგრამების კატალოგი",
      "filter.all": "ყველა (06)",
      "filter.tech": "AI & Tech",
      "filter.operations": "ოპერაციები",
      "filter.risk": "რისკები და სამართალი",
      "filter.creative": "მარკეტინგი",
      "filter.education": "განათლება",
      "pill.tech": "AI & Tech",
      "pill.support": "CX & სერვისი",
      "pill.operations": "ოპერაციები",
      "pill.risk": "Risk & Legal",
      "pill.creative": "Marketing",
      "pill.education": "Education",
      "p1.title": "ტექნოლოგიები, AI და ციფრული ტრანსფორმაცია",
      "p1.i1": "ბიზნესპროცესების ციფრული ტრანსფორმაცია და სამუშაო ნაკადების (workflows) ავტომატიზაცია",
      "p1.i2": "ბიზნესზე მორგებული AI ინსტრუმენტებისა და ასისტენტების დანერგვა",
      "p1.i3": "კონკრეტულად კომპანიის მონაცემებსა და ამოცანებზე შექმნილი LLM მოდელების ინტეგრაცია",
      "p1.i4": "TECH გუნდების დატვირთვისა და ხარჯების ოპტიმიზაცია",
      "p1.i5": "მონაცემთა მართვა, რეპორტინგის ავტომატიზაცია და ანალიტიკა",
      "p2.title": "მომხმარებელთა მომსახურება, ქოლცენტრი და ჩატი",
      "p2.i1": "ქოლცენტრისა და ჩატის თანამშრომლების რესურსების, ცვლებისა და დატვირთვის ოპტიმიზაცია",
      "p2.i2": "AI/LLM ბოტებისა და ადამიანური მხარდაჭერის ჰიბრიდული მოდელის გამართვა",
      "p2.i3": "კომუნიკაციის სტანდარტების, სკრიპტების, SLA-ებისა და ხარისხის კონტროლის დანერგვა",
      "p3.title": "რისკები, შესაბამისობა და იურიდიული მიმართულება",
      "p3.i1": "საოპერაციო რისკების მართვა და შიდა კონტროლის სისტემები",
      "p3.i2": "AML/CFT და რეგულაციებთან შესაბამისობის (Compliance) პროცესების ოპტიმიზაცია",
      "p3.i3": "იურიდიული მხარდაჭერა, ხელშეკრულებები და სამართლებრივი დანახარჯების შემცირება",
      "p4.title": "ადმინისტრაციული და საოპერაციო რესურსები",
      "p4.i1": "ადმინისტრაციული და ბექ-ოფისის რესურსების ოპტიმიზაცია",
      "p4.i2": "დოკუმენტბრუნვისა და რუტინული ოპერაციების გამარტივება",
      "p5.title": "მარკეტინგი და ზრდა",
      "p5.i1": "მარკეტინგული დანახარჯების ოპტიმიზაცია, კონტენტი, ვიდეოპროდუქცია და ციფრული კამპანიები",
      "p6.title": "პრაქტიკული განათლება და სასწავლო პროგრამები",
      "p6.i1": "რეალურ გამოცდილებაზე დაფუძნებული კურსები, ტრენინგები და ვორქშოპები",
      "p6.i2": "0%-იანი ონლაინ განვადება",
      "model.eyebrow": "სტრატეგიული არქიტექტურა",
      "model.title": "ერთი ეკოსისტემა. სამი ძლიერი მიმართულება.",
      "model.lead": "განათლება ქმნის ცოდნასა და ნდობას, სერვისები ეხმარება ბიზნესს რთული ამოცანების გადაჭრაში, ხოლო კრეატივი ზრდის ბრენდის ცნობადობასა და მოთხოვნას.",
      "m1.sub": "ცოდნის გაზიარება და განვითარება",
      "m1.desc": "პრაქტიკული ცოდნისა და ექსპერტიზის გადაცემა ინდივიდუალური და კორპორაციული სეგმენტებისთვის.",
      "m1.l1": "ონლაინკურსები და დაცული პირადი სივრცე",
      "m1.l2": "კორპორაციული ტრენინგები და ვორქშოპები",
      "m1.l3": "ონლაინ გადახდა და ბანკის განვადება (BOG, TBC)",
      "m2.sub": "ბიზნესის კომპლექსური მხარდაჭერა",
      "m2.desc": "კრიტიკული ბიზნეს-, სამართლებრივი, რისკ-, კომპლაენს- და საოპერაციო ამოცანების პროფესიონალური შესრულება.",
      "m2.l1": "საოპერაციო რისკები და შიდა კონტროლი",
      "m2.l2": "AML/CFT და შესაბამისობის მხარდაჭერა",
      "m2.l3": "სამართლებრივი და ქოლცენტრის მხარდაჭერა",
      "m2.l4": "პროცესების ოპტიმიზაცია და ავტომატიზაცია",
      "m3.sub": "კრეატიული პროდუქტები და ზრდა",
      "m3.desc": "ვიზუალური, ვიდეო, AI-კონტენტისა და მარკეტინგული პროდუქტების შექმნა და ზრდის მართვა.",
      "m3.l1": "ვიდეოპროდუქცია და მონტაჟი",
      "m3.l2": "AI-კონტენტი, დიზაინი და ბრენდინგი",
      "m3.l3": "SMM, Meta & Google რეკლამები და ანალიტიკა",
      "contact.eyebrow": "დავიწყოთ თანამშრომლობა",
      "contact.title": "შენი შემდეგი ნაბიჯი აქ იწყება.",
      "contact.lead": "მოგვიყევი შენს მიზანზე, კურსზე ან ბიზნეს ამოცანაზე. ჩვენი გუნდი დაგიკავშირდება და შეგირჩევს ყველაზე ეფექტურ გადაწყვეტას.",
      "contact.p1": "სწრაფი კონსულტაცია კურსებსა და სერვისებზე",
      "contact.p2": "ინდივიდუალური და კორპორაციული პაკეტები",
      "contact.p3": "ონლაინ გადახდისა და განვადების მხარდაჭერა",
      "form.name": "სახელი და გვარი",
      "form.namePh": "მაგ. ნინო ბერიძე",
      "form.email": "ელ. ფოსტა",
      "form.service": "საინტერესო მიმართულება",
      "form.servicePh": "აირჩიე მიმართულება",
      "form.general": "ზოგადი თანამშრომლობა",
      "form.message": "მოკლედ აღწერე შენი მოთხოვნა",
      "form.messagePh": "რომელი კურსი ან ბიზნეს სერვისი გაინტერესებს?",
      "form.submit": "მოთხოვნის გაგზავნა",
      "footer.desc": "ინტეგრირებული ეკოსისტემა პროფესიული ონლაინგანათლების, ბიზნესის მხარდაჭერისა და კრეატიული ზრდისთვის.",
      "footer.contact": "კონტაქტი",
      "footer.rights": "ყველა უფლება დაცულია.",
      "footer.pay": "ონლაინ გადახდა: Visa · Mastercard · BOG განვადება · TBC განვადება",
      "footer.top": "თავში დაბრუნება ↑",
      "legal.terms": "მომსახურების ხელშეკრულება და წესები",
      "legal.consumer": "მომხმარებელთა უფლებების დაცვა და დაბრუნების პოლიტიკა",
      "legal.privacy": "კონფიდენციალურობის პოლიტიკა",
      "legal.copyright": "საავტორო უფლებები და წვდომის პირობები",
      "legal.termsShort": "მომსახურების ხელშეკრულებას",
      "legal.consumerShort": "მომხმარებელთა უფლებების დაცვის პირობებს",
      "checkout.legalPrefix": "გადახდაზე გადასვლით ეთანხმებით",
      "checkout.legalAnd": "და",
      "cabinet.eyebrow": "KEPLER DIGITAL INSTITUTE · ჩემი სივრცე",
      "cabinet.desc": "გაიარე ავტორიზაცია ან დარეგისტრირდი, რომ ნახო შენი შეძენილი კურსები და სასწავლო მასალები.",
      "cabinet.tabLogin": "ავტორიზაცია",
      "cabinet.tabRegister": "რეგისტრაცია",
      "cabinet.password": "პაროლი ან წვდომის კოდი",
      "cabinet.passwordPh": "შეიყვანე პაროლი",
      "cabinet.login": "ავტორიზაცია",
      "cabinet.forgot": "დამავიწყდა პაროლი?",
      "cabinet.adminPanel": "ადმინ-პანელი",
      "cabinet.noAccount": "ჯერ არ გაქვს ანგარიში?",
      "cabinet.goRegister": "დარეგისტრირდი",
      "cabinet.regPass": "პაროლი",
      "cabinet.regPassPh": "მინ. 6 სიმბოლო",
      "cabinet.regPassConfirm": "გაიმეორე პაროლი",
      "cabinet.regPassConfirmPh": "გაიმეორე პაროლი",
      "cabinet.registerBtn": "რეგისტრაცია",
      "cabinet.haveAccount": "უკვე გაქვს ანგარიში?",
      "cabinet.goLogin": "შესვლა",
      "cabinet.purchasedTitle": "ჩემი შეძენილი კურსები",
      "cabinet.purchasedSub": "აქ თავმოყრილია შენი აქტიური პროგრამები, შეძენის დეტალები და სწავლის პროგრესი.",
      "cabinet.browseCatalog": "+ კურსების კატალოგი",
      "cabinet.emptyTitle": "ჯერ არ გაქვს შეძენილი კურსი",
      "cabinet.emptyDesc": "შეარჩიე სასურველი კურსი კატალოგიდან — შეძენისთანავე ის ავტომატურად აისახება შენს სივრცეში შეძენის თარიღითა და მოდულებით.",
      "cabinet.emptyCta": "კურსების არჩევა",
      "cabinet.backToCourses": "← შეძენილ კურსებზე დაბრუნება",
      "cabinet.shield": "დაცული სტრიმინგი · ჩამოტვირთვა გამორთულია",
      "cabinet.logout": "გასვლა",
      "cabinet.badge": "დაცული სტრიმინგი",
      "cabinet.playerTitle": "ვიდეოგაკვეთილი იტვირთება დაცული პლატფორმიდან",
      "cabinet.playerDesc": "ეს გაკვეთილი ხელმისაწვდომია მხოლოდ ავტორიზებული სტუდენტებისთვის დაცულ სტრიმინგ-რეჟიმში, ჩამოტვირთვის გარეშე.",
      "cabinet.modules": "კურსის მოდულები",
      "checkout.eyebrow": "ონლაინ გადახდა და განვადება",
      "checkout.title": "კურსის შეძენა",
      "checkout.chooseMethod": "აირჩიე გადახდის მეთოდი",
      "checkout.cardTitle": "ბარათით ონლაინ გადახდა",
      "checkout.cardDesc": "Visa / Mastercard / Apple Pay — მომენტალური წვდომა",
      "checkout.bogTitle": "საქართველოს ბანკის ონლაინ განვადება (BOG)",
      "checkout.bogDesc": "სწრაფი ონლაინ დამტკიცება · 3-დან 18 თვემდე",
      "checkout.tbcTitle": "თიბისი ბანკის ონლაინ განვადება (TBC)",
      "checkout.tbcDesc": "ონლაინ განვადება და ნაწილ-ნაწილ · 3-დან 18 თვემდე",
      "checkout.term": "განვადების ვადა",
      "checkout.m3": "3 თვე",
      "checkout.m6": "6 თვე",
      "checkout.m12": "12 თვე",
      "checkout.m18": "18 თვე",
      "checkout.emailLabel": "ელ. ფოსტა (წვდომისთვის)",
      "checkout.phone": "მობილურის ნომერი",
      "checkout.goSpace": "ჩემს სივრცეში გადასვლა",
      "chat.fab": "AI მრჩეველი",
      "chat.subtitle": "კურსების შერჩევა, განვადება და კონსულტაცია",
      "chat.clear": "გასუფთავება",
      "chat.chip1": "რომელი კურსი შემეფერება?",
      "chat.chip2": "გადახდა და განვადება",
      "chat.chip3": "ჩემი სივრცე და სერტიფიკატი",
      "chat.cta": "კურსზე ჩაწერა / განაცხადი →",
      "chat.inputPh": "დაწერეთ კითხვა კურსებზე...",
      "chat.send": "გაგზავნა"
    },
    en: {
      skip: "Skip to content",
      "nav.corporate": "Corporate Services",
      "nav.education": "Education",
      "nav.space": "My Space",
      "slide1.title": "Practical Knowledge & Measurable Results",
      "slide1.desc": "Certified online courses inside your protected personal space — with instant card payment and bank installments.",
      "slide1.cta": "Learn More",
      "slide2.kicker": "0% INSTALLMENTS · BOG & TBC",
      "slide2.title": "Enroll by Card or Online Installments",
      "slide2.desc": "Bank of Georgia (BOG) and TBC Bank online installments from 3 to 18 months with instant access.",
      "slide2.cta": "Choose a Course",
      "slide3.title": "Business Support & AI Creative Studio",
      "slide3.desc": "AI automation, risk & compliance, legal advisory, and Kepler Creative Studio.",
      "slide3.cta": "Explore Services",
      "hero.stat1": "Practical Courses",
      "hero.stat2": "Core Directions",
      "hero.stat3Val": "2 Banks",
      "hero.stat3": "Online Installments",
      "hero.stat4": "Protected Video Space",
      "courses.eyebrow": "KEPLER DIGITAL INSTITUTE · ONLINE COURSES",
      "courses.title": "Popular Courses — Start Learning Today.",
      "courses.lead": "Every course includes structured video lessons inside your protected personal space, practical assignments, and a bilingual certificate.",
      "courses.buyBtn": "Buy / Installments",
      "pay.bog": "Bank of Georgia (BOG)",
      "pay.tbc": "TBC Bank (TBC)",
      "c1.badge": "Most Popular",
      "c1.meta": "8 Weeks · 16 Lessons",
      "c1.title": "AI & Business Process Automation",
      "c1.desc": "Learn practical AI workflows for daily operations, sales, analytics, and no-code business automation.",
      "c1.f1": "Prompt engineering and AI workflows",
      "c1.f2": "CRM, documentation, and reporting automation",
      "c1.f3": "Protected video space + bilingual certificate",
      "c1.inst": "From 10 ₾/mo with 0% installments (BOG / TBC)",
      "c2.badge": "Certified",
      "c2.meta": "6 Weeks · 14 Lessons",
      "c2.title": "SQL & Practical Database Mastery",
      "c2.desc": "Master SQL from zero to production: relational database management, advanced queries (JOIN, CTE, Window Functions), and real business reporting.",
      "c2.f1": "SELECT, JOIN, aggregations, CTEs, and Window Functions",
      "c2.f2": "Real banking, finance, and CRM database exercises",
      "c2.f3": "Protected video space + bilingual certificate",
      "c2.inst": "From 6 ₾/mo with 0% installments (BOG / TBC)",
      "c3.badge": "Hands-On",
      "c3.meta": "6 Weeks · 12 Lessons",
      "c3.title": "Operational Risk Management & Internal Control",
      "c3.desc": "Risk identification, RCSA methodology, incident management, and internal control frameworks for financial and corporate teams.",
      "c3.f1": "Building risk maps and KRI indicators",
      "c3.f2": "Business continuity and internal audit practice",
      "c3.f3": "Protected video space + bilingual certificate",
      "c3.inst": "From 18 ₾/mo with 0% installments (BOG / TBC)",
      "c4.badge": "Updated Program",
      "c4.meta": "8 Weeks · 18 Lessons",
      "c4.title": "Digital Marketing, Meta/Google Ads & AI Content",
      "c4.desc": "Build complete digital sales funnels: paid advertising, analytics, conversion optimization, and AI visual/video content production.",
      "c4.f1": "Meta Ads, Google Ads, and sales analytics",
      "c4.f2": "AI visuals, scripts, and ad creative production",
      "c4.f3": "Protected video space + portfolio project",
      "c4.inst": "From 13 ₾/mo with 0% installments (BOG / TBC)",
      "c5.badge": "Popular",
      "c5.meta": "6 Weeks · 14 Lessons",
      "c5.title": "Data Analytics, Power BI & AI Reporting",
      "c5.desc": "Business data modeling, automated interactive dashboards, KPI analytics, and AI-powered executive reporting.",
      "c5.f1": "Excel, Power BI, and data visualization",
      "c5.f2": "Automated reporting and cost analysis",
      "c5.f3": "Protected video space + bilingual certificate",
      "c5.inst": "From 20 ₾/mo with 0% installments (BOG / TBC)",
      "trust.t1": "Online Payment",
      "trust.d1": "Visa, Mastercard, Apple Pay & Google Pay — instant access",
      "trust.t2": "2+ Bank Installments",
      "trust.d2": "Bank of Georgia (BOG) & TBC Bank — 3 to 18 months",
      "trust.t3": "Protected Video Space",
      "trust.d3": "24/7 secure external video streaming with downloads disabled",
      "trust.t4": "Bilingual Certificate",
      "trust.d4": "Verified bilingual certificate upon course completion",
      "portfolio.eyebrow": "SERVICES & PORTFOLIO",
      "portfolio.title": "Business Optimization, Technology & Practical Education.",
      "portfolio.lead": "Choose a direction to see how we help companies cut costs and scale — while transferring that exact practical experience through our training programs.",
      "portfolio.catalog": "→ Certificate Programs Catalog",
      "filter.all": "All (06)",
      "filter.tech": "AI & Tech",
      "filter.operations": "Operations",
      "filter.risk": "Risk & Legal",
      "filter.creative": "Marketing",
      "filter.education": "Education",
      "pill.tech": "AI & Tech",
      "pill.support": "CX & Support",
      "pill.operations": "Operations",
      "pill.risk": "Risk & Legal",
      "pill.creative": "Marketing",
      "pill.education": "Education",
      "p1.title": "Technology, AI & Digital Transformation",
      "p1.i1": "Digital transformation of business processes and workflow automation",
      "p1.i2": "Rollout of tailored AI tools and assistants for your organization",
      "p1.i3": "Integration of custom LLM models built around your company data and tasks",
      "p1.i4": "TECH team workload and cost optimization",
      "p1.i5": "Data management, automated reporting, and analytics",
      "p2.title": "Customer Service, Call Center & Chat",
      "p2.i1": "Call center and chat staffing, shift planning, and workload optimization",
      "p2.i2": "Hybrid AI/LLM bot and human support operating models",
      "p2.i3": "Communication standards, scripts, SLAs, and quality assurance",
      "p3.title": "Risk, Compliance & Legal",
      "p3.i1": "Operational risk management and internal control frameworks",
      "p3.i2": "AML/CFT and regulatory compliance process optimization",
      "p3.i3": "Legal support, contracts, and legal cost reduction",
      "p4.title": "Administrative & Operational Resources",
      "p4.i1": "Administrative and back-office resource optimization",
      "p4.i2": "Document workflow and routine operations simplification",
      "p5.title": "Marketing & Growth",
      "p5.i1": "Marketing spend optimization, content, video production, and digital campaigns",
      "p6.title": "Practical Education & Training Programs",
      "p6.i1": "Real-world experience-driven courses, corporate trainings, and workshops",
      "p6.i2": "0% online bank installments",
      "model.eyebrow": "STRATEGIC ARCHITECTURE",
      "model.title": "One Ecosystem. Three Core Pillars.",
      "model.lead": "Education builds knowledge and trust, Services help businesses solve complex challenges, and Creative drives brand visibility and demand.",
      "m1.sub": "Knowledge Sharing & Growth",
      "m1.desc": "Delivering practical skills and expertise for both individual learners and corporate teams.",
      "m1.l1": "Online courses and protected personal space",
      "m1.l2": "Corporate training and workshops",
      "m1.l3": "Online payment and bank installments (BOG, TBC)",
      "m2.sub": "End-to-End Business Support",
      "m2.desc": "Professional execution of critical business, legal, risk, compliance, and operational tasks.",
      "m2.l1": "Operational risk and internal control",
      "m2.l2": "AML/CFT and regulatory compliance",
      "m2.l3": "Legal and contact center support",
      "m2.l4": "Process optimization and automation",
      "m3.sub": "Creative Products & Growth",
      "m3.desc": "Creating visual, video, AI-powered content and marketing systems that scale demand.",
      "m3.l1": "Video production and editing",
      "m3.l2": "AI content, design, and branding",
      "m3.l3": "SMM, Meta & Google Ads, and analytics",
      "contact.eyebrow": "START COLLABORATING",
      "contact.title": "Your next step starts here.",
      "contact.lead": "Tell us about your goal, course interest, or business challenge. Our team will get in touch with the most effective solution.",
      "contact.p1": "Fast consultation on courses and services",
      "contact.p2": "Individual and corporate packages",
      "contact.p3": "Online payment and installment assistance",
      "form.name": "Full Name",
      "form.namePh": "e.g. Nino Beridze",
      "form.email": "Email",
      "form.service": "Area of Interest",
      "form.servicePh": "Select a direction",
      "form.general": "General Partnership",
      "form.message": "Briefly describe your request",
      "form.messagePh": "Which course or business service are you interested in?",
      "form.submit": "Send Inquiry",
      "footer.desc": "An integrated ecosystem for professional online education, business support, and creative growth.",
      "footer.contact": "Contact",
      "footer.rights": "All rights reserved.",
      "footer.pay": "Online Payment: Visa · Mastercard · BOG Installments · TBC Installments",
      "footer.top": "Back to top ↑",
      "legal.terms": "Terms of Service & Agreement",
      "legal.consumer": "Consumer Rights & Refund Policy",
      "legal.privacy": "Privacy Policy",
      "legal.copyright": "Copyright & Access Terms",
      "legal.termsShort": "Terms of Service",
      "legal.consumerShort": "Consumer Rights Policy",
      "checkout.legalPrefix": "By proceeding to payment, you agree to the",
      "checkout.legalAnd": "and",
      "cabinet.eyebrow": "KEPLER DIGITAL INSTITUTE · MY SPACE",
      "cabinet.desc": "Sign in or create an account to view your purchased courses and learning materials.",
      "cabinet.tabLogin": "Sign In",
      "cabinet.tabRegister": "Register",
      "cabinet.password": "Password or Access Code",
      "cabinet.passwordPh": "Enter your password",
      "cabinet.login": "Sign In",
      "cabinet.forgot": "Forgot password?",
      "cabinet.adminPanel": "Admin Panel",
      "cabinet.noAccount": "Don't have an account yet?",
      "cabinet.goRegister": "Create account",
      "cabinet.regPass": "Password",
      "cabinet.regPassPh": "Min. 6 characters",
      "cabinet.regPassConfirm": "Confirm Password",
      "cabinet.regPassConfirmPh": "Repeat password",
      "cabinet.registerBtn": "Register",
      "cabinet.haveAccount": "Already have an account?",
      "cabinet.goLogin": "Sign In",
      "cabinet.purchasedTitle": "My Purchased Courses",
      "cabinet.purchasedSub": "All your active programs, purchase details, and learning progress in one place.",
      "cabinet.browseCatalog": "+ Course Catalog",
      "cabinet.emptyTitle": "No purchased courses yet",
      "cabinet.emptyDesc": "Choose a program from our catalog — once purchased, it will appear here automatically with purchase details and modules.",
      "cabinet.emptyCta": "Browse Courses",
      "cabinet.backToCourses": "← Back to Purchased Courses",
      "cabinet.shield": "Protected Stream · Downloads Disabled",
      "cabinet.logout": "Sign Out",
      "cabinet.badge": "Protected Stream",
      "cabinet.playerTitle": "Lesson streams from our protected external platform",
      "cabinet.playerDesc": "This lesson is available exclusively to authorized students in protected streaming mode with downloads disabled.",
      "cabinet.modules": "Course Modules",
      "checkout.eyebrow": "ONLINE PAYMENT & INSTALLMENTS",
      "checkout.title": "Course Enrollment",
      "checkout.chooseMethod": "Select payment method",
      "checkout.cardTitle": "Online Card Payment",
      "checkout.cardDesc": "Visa / Mastercard / Apple Pay — instant access",
      "checkout.bogTitle": "Bank of Georgia Installments (BOG)",
      "checkout.bogDesc": "Fast online approval · 3 to 18 months",
      "checkout.tbcTitle": "TBC Bank Installments (TBC)",
      "checkout.tbcDesc": "Online installments & split payments · 3 to 18 months",
      "checkout.term": "Installment Term",
      "checkout.m3": "3 months",
      "checkout.m6": "6 months",
      "checkout.m12": "12 months",
      "checkout.m18": "18 months",
      "checkout.emailLabel": "Email (for access)",
      "checkout.phone": "Mobile Number",
      "checkout.goSpace": "Open My Space",
      "chat.fab": "AI Advisor",
      "chat.subtitle": "Course selection, installments & support",
      "chat.clear": "Clear",
      "chat.chip1": "Which course fits me?",
      "chat.chip2": "Payment & installments",
      "chat.chip3": "My Space & certificate",
      "chat.cta": "Enroll / Contact Form →",
      "chat.inputPh": "Ask a question about courses...",
      "chat.send": "Send"
    }
  };

  const langToggleBtn = document.getElementById("langToggleBtn");
  const langMenu = document.getElementById("langMenu");
  const langCurrentLabel = document.getElementById("langCurrentLabel");
  const langOptions = document.querySelectorAll(".lang-option");

  if (!langToggleBtn || !langMenu || !langCurrentLabel) return;

  function setLangMenuOpen(open) {
    langMenu.hidden = !open;
    langToggleBtn.setAttribute("aria-expanded", String(open));
  }

  function applyLanguage(lang) {
    const code = lang === "en" ? "en" : "ka";
    const dict = I18N[code];
    document.documentElement.lang = code;
    langCurrentLabel.textContent = code === "en" ? "ENG" : "ქარ";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    langOptions.forEach((opt) => {
      const active = opt.dataset.lang === code;
      opt.classList.toggle("active", active);
      opt.setAttribute("aria-selected", String(active));
    });

    if (cabinetState.studentEmail) {
      if (cabinetState.activeView === "player" && cabinetState.activeCourseId) {
        renderCabinetCourse(cabinetState.activeCourseId);
      } else {
        renderPurchasedCoursesOverview();
      }
    }

    try {
      localStorage.setItem("kepler_lang", code);
    } catch (_) {}
  }

  langToggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    setLangMenuOpen(langMenu.hidden);
  });

  langOptions.forEach((opt) => {
    opt.addEventListener("click", () => {
      applyLanguage(opt.dataset.lang || "ka");
      setLangMenuOpen(false);
    });
  });

  document.addEventListener("click", (e) => {
    if (!langMenu.hidden && !langMenu.contains(e.target) && !langToggleBtn.contains(e.target)) {
      setLangMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !langMenu.hidden) {
      setLangMenuOpen(false);
    }
  });

  let savedLang = "ka";
  try {
    savedLang = localStorage.getItem("kepler_lang") || "ka";
  } catch (_) {}
  applyLanguage(savedLang);
})();

/* ---------- 11. Legal & Consumer Rights Modal ---------- */
(() => {
  const legalModal = document.getElementById("legalModal");
  const legalClose = document.getElementById("legalClose");
  const legalEyebrow = document.getElementById("legalModalEyebrow");
  const legalTitle = document.getElementById("legalModalTitle");
  const legalBody = document.getElementById("legalModalBody");

  if (!legalModal || !legalTitle || !legalBody) return;

  const LEGAL_DOCS = {
    ka: {
      eyebrow: "KEPLER ECOSYSTEM · სამართლებრივი დოკუმენტი",
      terms: {
        title: "მომსახურების ხელშეკრულება და წესები",
        sections: [
          {
            heading: "1. ზოგადი დებულებები",
            text: "წინამდებარე ხელშეკრულება არეგულირებს KEPLER ECOSYSTEM / KEPLER DIGITAL INSTITUTE-ის (keplerdigitalinstitute.com) ონლაინ სასწავლო პროგრამებისა და საკონსულტაციო სერვისების შეძენისა და გამოყენების წესებს საქართველოს მოქმედი კანონმდებლობის შესაბამისად."
          },
          {
            heading: "2. შეკვეთა, გადახდა და 0%-იანი განვადება",
            items: [
              "კურსის შეძენა შესაძლებელია საბანკო ბარათით (Visa / Mastercard / Apple Pay) ან პარტნიორი ბანკების (საქართველოს ბანკი — BOG, თიბისი ბანკი — TBC) ონლაინ განვადებით.",
              "გადახდის ან განვადების დადასტურების შემდეგ მომხმარებელს მითითებულ ელ. ფოსტაზე ეგზავნება პერსონალური წვდომის მონაცემები „ჩემი სივრცე“-ში შესასვლელად.",
              "ყველა ფასი მითითებულია საქართველოს ეროვნულ ვალუტაში (ლარი — ₾) და მოიცავს კანონმდებლობით გათვალისწინებულ გადასახადებს."
            ]
          },
          {
            heading: "3. მხარეთა ვალდებულებები",
            text: "ინსტიტუტი უზრუნველყოფს შეძენილ ვიდეომოდულებსა და მასალებზე უწყვეტ ონლაინ წვდომას და კურსის დასრულების შემდეგ სერტიფიკატის გაცემას. მომხმარებელი ვალდებულია არ გადასცეს პირადი წვდომის კოდი მესამე პირებს."
          }
        ]
      },
      consumer: {
        title: "მომხმარებელთა უფლებების დაცვა და დაბრუნების პოლიტიკა",
        sections: [
          {
            heading: "1. მომხმარებლის უფლებები (საქართველოს კანონი)",
            text: "„მომხმარებლის უფლებების დაცვის შესახებ“ საქართველოს კანონის შესაბამისად, მომხმარებელს აქვს უფლება მიიღოს სრული, უტყუარი და დროული ინფორმაცია კურსის შინაარსის, ფასის, განვადების პირობებისა და სერვისის ხანგრძლივობის შესახებ."
          },
          {
            heading: "2. ხელშეკრულებაზე უარის თქმა და თანხის დაბრუნება",
            items: [
              "მომხმარებელს უფლება აქვს ყოველგვარი საფუძვლის მითითების გარეშე თქვას უარი დისტანციურ ხელშეკრულებაზე მისი დადებიდან 14 კალენდარული დღის ვადაში, თუ ციფრული კურსის მოხმარება ჯერ არ დაწყებულა.",
              "იმ შემთხვევაში, თუ ტექნიკური ხარვეზის გამო კურსზე წვდომა არ განხორციელდა, თანხა სრულად ბრუნდება 5–10 სამუშაო დღეში იმავე გადახდის არხით (ან უქმდება ბანკის განვადება).",
              "განაცხადი თანხის დაბრუნებაზე ან პრეტენზიაზე მიიღება საიტის საკონტაქტო ფორმის ან ოფიციალური ელ. ფოსტის მეშვეობით და განიხილება არაუგვიანეს 5 სამუშაო დღისა."
            ]
          }
        ]
      },
      privacy: {
        title: "კონფიდენციალურობის და პერსონალურ მონაცემთა დაცვის პოლიტიკა",
        sections: [
          {
            heading: "1. მონაცემთა დამუშავების მიზანი",
            text: "„პერსონალურ მონაცემთა დაცვის შესახებ“ საქართველოს კანონის შესაბამისად, თქვენი სახელი, ელ. ფოსტა და ტელეფონის ნომერი მუშავდება მხოლოდ კურსზე რეგისტრაციის, „ჩემი სივრცე“-ში წვდომის გააქტიურების, გადახდის/განვადების დამუშავებისა და მომხმარებელთა მხარდაჭერის მიზნით."
          },
          {
            heading: "2. უსაფრთხოება და საბანკო მონაცემები",
            items: [
              "საბანკო ბარათის მონაცემები მუშავდება მხოლოდ პარტნიორი ბანკების (TBC / BOG) დაცულ PCI-DSS გვერდებზე და არ ინახება ჩვენს სერვერზე.",
              "მომხმარებელს ნებისმიერ დროს აქვს უფლება მოითხოვოს საკუთარი პერსონალური მონაცემების გასწორება, განახლება ან წაშლა."
            ]
          }
        ]
      },
      copyright: {
        title: "საავტორო უფლებები და დაცული წვდომის პირობები",
        sections: [
          {
            heading: "1. ინტელექტუალური საკუთრება",
            text: "პლატფორმაზე განთავსებული ყველა ვიდეოგაკვეთილი, სასწავლო მასალა, შაბლონი და ქეისი წარმოადგენს KEPLER ECOSYSTEM-ის ინტელექტუალურ საკუთრებას და დაცულია საავტორო უფლებების შესახებ კანონმდებლობით."
          },
          {
            heading: "2. ჩამოტვირთვისა და გავრცელების აკრძალვა",
            items: [
              "ვიდეოგაკვეთილები ხელმისაწვდომია მხოლოდ დაცულ გარე სტრიმინგ-პლატფორმაზე „ჩემი სივრცე“-ს მეშვეობით, ჩამოტვირთვის ფუნქციის გარეშე.",
              "აკრძალულია მასალების ჩაწერა, კოპირება, გადაყიდვა ან მესამე პირებისთვის გაზიარება. დარღვევის შემთხვევაში კაბინეტზე წვდომა ავტომატურად იბლოკება."
            ]
          }
        ]
      }
    },
    en: {
      eyebrow: "KEPLER ECOSYSTEM · LEGAL & COMPLIANCE",
      terms: {
        title: "Terms of Service & Agreement",
        sections: [
          {
            heading: "1. General Terms",
            text: "This agreement governs enrollment, online payments, bank installments, and access to KEPLER ECOSYSTEM / KEPLER DIGITAL INSTITUTE (keplerdigitalinstitute.com) courses and corporate services under Georgian law."
          },
          {
            heading: "2. Payments & 0% Bank Installments",
            items: [
              "Courses can be purchased via Visa / Mastercard / Apple Pay or 0% online installments through partner banks (Bank of Georgia — BOG, TBC Bank — TBC).",
              "Upon confirmation, personal access credentials for My Space are delivered to the email provided at checkout.",
              "All prices are listed in Georgian Lari (GEL / ₾) and include applicable taxes."
            ]
          }
        ]
      },
      consumer: {
        title: "Consumer Rights & Refund Policy",
        sections: [
          {
            heading: "1. Consumer Protection Law of Georgia",
            text: "In full compliance with the Law of Georgia on Consumer Rights Protection, customers receive transparent information on pricing, syllabus, duration, and installment terms prior to purchase."
          },
          {
            heading: "2. Withdrawal & Refunds",
            items: [
              "Customers may withdraw from a remote purchase within 14 calendar days if digital course consumption has not yet begun.",
              "If access cannot be delivered due to a technical issue, a full refund is processed within 5–10 business days via the original payment channel (or bank installment cancellation).",
              "Refund and support inquiries submitted via the contact form or official email are reviewed within 5 business days."
            ]
          }
        ]
      },
      privacy: {
        title: "Privacy & Personal Data Protection Policy",
        sections: [
          {
            heading: "1. Data Processing",
            text: "Under the Law of Georgia on Personal Data Protection, your name, email, and phone number are processed strictly for course enrollment, My Space access, payment/installment initiation, and student support."
          },
          {
            heading: "2. Payment Security",
            items: [
              "Card details are processed exclusively on partner banks' PCI-DSS certified gateways (TBC / BOG) and are never stored on our servers.",
              "You may request correction, update, or deletion of your personal data at any time."
            ]
          }
        ]
      },
      copyright: {
        title: "Copyright & Protected Access Terms",
        sections: [
          {
            heading: "1. Intellectual Property",
            text: "All video lessons, templates, case studies, and materials on KEPLER ECOSYSTEM are protected intellectual property."
          },
          {
            heading: "2. No Download or Redistribution",
            items: [
              "Video lessons stream exclusively from our protected external hosting inside My Space with downloads disabled.",
              "Screen recording, copying, credential sharing, or redistribution is prohibited and results in immediate access revocation."
            ]
          }
        ]
      }
    }
  };

  function openLegalModal(docKey) {
    const lang = document.documentElement.lang === "en" ? "en" : "ka";
    const bundle = LEGAL_DOCS[lang];
    const doc = bundle[docKey] || bundle.terms;

    if (legalEyebrow) legalEyebrow.textContent = bundle.eyebrow;
    legalTitle.textContent = doc.title;
    legalBody.innerHTML = "";

    doc.sections.forEach((sec) => {
      if (sec.heading) {
        const h4 = document.createElement("h4");
        h4.textContent = sec.heading;
        legalBody.appendChild(h4);
      }
      if (sec.text) {
        const p = document.createElement("p");
        p.textContent = sec.text;
        legalBody.appendChild(p);
      }
      if (sec.items) {
        const ul = document.createElement("ul");
        sec.items.forEach((item) => {
          const li = document.createElement("li");
          li.textContent = item;
          ul.appendChild(li);
        });
        legalBody.appendChild(ul);
      }
    });

    legalModal.hidden = false;
    legalModal.classList.add("is-open");
    legalModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    setTimeout(() => legalClose?.focus(), 40);
  }

  function closeLegalModal() {
    legalModal.classList.remove("is-open");
    legalModal.setAttribute("aria-hidden", "true");
    legalModal.hidden = true;
    const anyOtherOpen =
      document.getElementById("checkoutModal")?.classList.contains("is-open") ||
      document.getElementById("cabinetModal")?.classList.contains("is-open");
    if (!anyOtherOpen) document.body.classList.remove("modal-open");
  }

  document.querySelectorAll("[data-open-legal]").forEach((btn) => {
    btn.addEventListener("click", () => openLegalModal(btn.getAttribute("data-open-legal") || "terms"));
  });

  legalClose?.addEventListener("click", closeLegalModal);
  legalModal.addEventListener("click", (e) => {
    if (e.target.closest('[data-close-legal="true"]')) closeLegalModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && legalModal.classList.contains("is-open")) {
      closeLegalModal();
    }
  });
})();

/* ---------- 9. KEPLER AI COURSE ASSISTANT WIDGET ---------- */
(() => {
  const KEPLER_CHAT_ENDPOINT = "https://tark-vak100.metreveliarve.workers.dev/";
  const WELCOME_MESSAGE =
    "გამარჯობა! მე ვარ Kepler Digital Institute-ის AI მრჩეველი. დაგეხმარებით კურსის შერჩევაში, ონლაინ გადახდისა და განვადების (BOG / TBC) პირობების გარკვევაში ან კურსზე ჩაწერაში.";

  const toggleBtn = document.getElementById("keplerChatToggle");
  const panel = document.getElementById("keplerChatPanel");
  const closeBtn = document.getElementById("keplerChatClose");
  const clearBtn = document.getElementById("keplerChatClear");
  const chipsContainer = document.getElementById("keplerChatChips");
  const messagesEl = document.getElementById("keplerChatMessages");
  const form = document.getElementById("keplerChatForm");
  const input = document.getElementById("keplerChatInput");
  const sendBtn = document.getElementById("keplerChatSend");
  const contactLink = document.getElementById("keplerChatGoContact");

  if (!toggleBtn || !panel || !messagesEl || !form || !input || !sendBtn) return;

  let history = [];
  let isSending = false;

  function appendMessage(text, role, extraClass = "") {
    const bubble = document.createElement("div");
    bubble.className = `kepler-chat-msg kepler-chat-msg--${role}${extraClass ? ` ${extraClass}` : ""}`;
    bubble.textContent = text;
    messagesEl.appendChild(bubble);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return bubble;
  }

  function resetConversation() {
    history = [];
    messagesEl.innerHTML = "";
    appendMessage(WELCOME_MESSAGE, "assistant");
  }

  function setOpen(open, restoreFocus = false) {
    panel.classList.toggle("is-open", open);
    panel.setAttribute("aria-hidden", String(!open));
    toggleBtn.setAttribute("aria-expanded", String(open));
    if (open) {
      if (messagesEl.children.length === 0) {
        resetConversation();
      }
      setTimeout(() => input.focus(), 50);
    } else if (restoreFocus) {
      toggleBtn.focus();
    }
  }

  async function sendMessage(rawText) {
    const text = String(rawText || "").trim();
    if (!text || isSending) return;

    isSending = true;
    sendBtn.disabled = true;
    appendMessage(text, "user");

    const typingBubble = appendMessage("ბეჭდავს...", "assistant", "kepler-chat-msg--status");
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 25000);

    try {
      const res = await fetch(KEPLER_CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          message: text,
          history: history.slice(-8)
        })
      });

      const data = await res.json().catch(() => ({}));
      typingBubble.remove();

      const candidate =
        (typeof data?.reply === "string" && data.reply.trim()) ||
        (typeof data?.answer === "string" && data.answer.trim()) ||
        (typeof data?.response === "string" && data.response.trim()) ||
        "";

      const replyText = res.ok && candidate
        ? candidate
        : "პასუხის მიღება ვერ მოხერხდა. სცადეთ თავიდან ან გადადით საკონტაქტო ფორმაზე.";

      appendMessage(replyText, "assistant");
      if (res.ok && candidate) {
        history.push({ role: "user", text }, { role: "assistant", text: replyText });
      }
    } catch (_) {
      typingBubble.remove();
      appendMessage(
        "კავშირის შეფერხება დაფიქსირდა. სცადეთ თავიდან ან შეავსეთ საკონტაქტო/ჩაწერის ფორმა.",
        "assistant"
      );
    } finally {
      clearTimeout(timeoutId);
      isSending = false;
      sendBtn.disabled = false;
      if (panel.classList.contains("is-open")) {
        input.focus();
      }
    }
  }

  toggleBtn.addEventListener("click", () => {
    setOpen(!panel.classList.contains("is-open"));
  });

  closeBtn?.addEventListener("click", () => setOpen(false, true));
  clearBtn?.addEventListener("click", resetConversation);
  contactLink?.addEventListener("click", () => setOpen(false));

  chipsContainer?.addEventListener("click", (e) => {
    const chip = e.target.closest(".kepler-chat-chip");
    if (!chip) return;
    const prompt = chip.getAttribute("data-prompt");
    if (prompt) sendMessage(prompt);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    input.value = "";
    sendMessage(text);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && panel.classList.contains("is-open")) {
      setOpen(false, true);
    }
  });

  document.addEventListener("click", (e) => {
    if (!panel.classList.contains("is-open")) return;
    if (!panel.contains(e.target) && !toggleBtn.contains(e.target)) {
      setOpen(false);
    }
  });

  resetConversation();
})();