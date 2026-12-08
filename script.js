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
      price: 790,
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
    "aml-compliance": {
      id: "aml-compliance",
      title: "AML / CFT და კომპლაენსის პრაქტიკული კურსი",
      meta: "6 კვირა · 14 ვიდეო გაკვეთილი · სერტიფიკატი",
      price: 890,
      lessons: [
        {
          id: "aml-1",
          module: "მოდული 01 · 30 წთ",
          title: "AML/CFT ჩარჩო, ეროვნული რეგულაციები და FATF სტანდარტები",
          summary: "კომპლაენს-სისტემის არქიტექტურა და საკანონმდებლო მოთხოვნების პრაქტიკული მიმოხილვა.",
          embedUrl: ""
        },
        {
          id: "aml-2",
          module: "მოდული 02 · 35 წთ",
          title: "KYC / CDD / EDD პროცედურები და კლიენტის რისკის შეფასება",
          summary: "ბენეფიციარი მესაკუთრეების იდენტიფიცირება, PEP/სანქციების სკრინინგი და რისკ-მატრიცა.",
          embedUrl: ""
        },
        {
          id: "aml-3",
          module: "მოდული 03 · 29 წთ",
          title: "ტრანზაქციების მონიტორინგი და საეჭვო ოპერაციების ანგარიშგება",
          summary: "რეალური ქეისების გარჩევა, წითელი ალმები და შიდა ესკალაციის პროტოკოლი.",
          embedUrl: ""
        }
      ]
    },
    "operational-risk": {
      id: "operational-risk",
      title: "საოპერაციო რისკების მართვა და შიდა კონტროლი",
      meta: "6 კვირა · 12 ვიდეო გაკვეთილი · სერტიფიკატი",
      price: 850,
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
      price: 740,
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
    }
  }
};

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
    const show = name === "all" || card.dataset.category === name;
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
  if (window.innerWidth > 860) setMenu(false);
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
    { threshold: 0.05, rootMargin: "0px 0px -4% 0px" }
  );
  revealEls.forEach((el) => io.observe(el));
  revealVisibleNow();
} else {
  revealEls.forEach((el) => el.classList.add("in-view"));
}

/* ---------- 5. Protected Student Cabinet (External Streaming, No Download) ---------- */
const cabinetAuthBox = document.getElementById("cabinetAuthBox");
const cabinetWorkspace = document.getElementById("cabinetWorkspace");
const cabinetLoginForm = document.getElementById("cabinetLoginForm");
const cabinetEmailInput = document.getElementById("cabinetEmailInput");
const cabinetCodeInput = document.getElementById("cabinetCodeInput");
const cabinetAuthStatus = document.getElementById("cabinetAuthStatus");
const cabinetDemoBtn = document.getElementById("cabinetDemoBtn");
const cabinetLogoutBtn = document.getElementById("cabinetLogoutBtn");
const cabinetStudentBadge = document.getElementById("cabinetStudentBadge");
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

const cabinetState = {
  studentEmail: "",
  unlockedCourseIds: [],
  activeCourseId: "ai-automation",
  activeLessonId: ""
};

function setCabinetAuthMessage(text, isError = false) {
  if (!cabinetAuthStatus) return;
  cabinetAuthStatus.textContent = text;
  cabinetAuthStatus.classList.toggle("error", isError);
}

function updateWatermark() {
  if (!cabinetWatermark || !cabinetState.studentEmail) return;
  const stamp = new Date().toLocaleDateString("ka-GE");
  cabinetWatermark.textContent = `${cabinetState.studentEmail} · ${stamp} · KEPLER DRM`;
}

function renderCabinetLesson(course, lesson) {
  if (!course || !lesson) return;
  cabinetState.activeLessonId = lesson.id;

  if (cabinetLessonMeta) cabinetLessonMeta.textContent = `${course.title} · ${lesson.module}`;
  if (cabinetLessonTitle) cabinetLessonTitle.textContent = lesson.title;
  if (cabinetLessonSummary) cabinetLessonSummary.textContent = lesson.summary;

  if (cabinetVideoFrame && cabinetPlayerPlaceholder) {
    if (lesson.embedUrl) {
      cabinetVideoFrame.src = lesson.embedUrl;
      cabinetVideoFrame.hidden = false;
      cabinetPlayerPlaceholder.hidden = true;
    } else {
      cabinetVideoFrame.src = "";
      cabinetVideoFrame.hidden = true;
      cabinetPlayerPlaceholder.hidden = false;
      if (cabinetPlaceholderTitle) {
        cabinetPlaceholderTitle.textContent = `${lesson.title} — დაცული გარე ვიდეო-სტრიმი`;
      }
    }
  }

  cabinetLessonList?.querySelectorAll(".cabinet-lesson-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lessonId === lesson.id);
  });
}

function renderCabinetCourse(courseId) {
  const course = CONFIG.COURSES[courseId] || Object.values(CONFIG.COURSES)[0];
  if (!course) return;
  cabinetState.activeCourseId = course.id;

  cabinetCourseList?.querySelectorAll(".cabinet-course-tab").forEach((tab) => {
    const active = tab.dataset.courseId === course.id;
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });

  if (cabinetLessonList) {
    cabinetLessonList.innerHTML = "";
    course.lessons.forEach((lesson) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cabinet-lesson-btn";
      btn.dataset.lessonId = lesson.id;

      const titleEl = document.createElement("strong");
      titleEl.textContent = lesson.title;
      const metaEl = document.createElement("small");
      metaEl.textContent = `${lesson.module} · ჩამოტვირთვის გარეშე`;

      btn.append(titleEl, metaEl);
      btn.addEventListener("click", () => renderCabinetLesson(course, lesson));
      cabinetLessonList.appendChild(btn);
    });
  }

  renderCabinetLesson(course, course.lessons[0]);
}

function openStudentCabinet(email, courseIds, preferredCourseId) {
  const validIds = (courseIds || []).filter((id) => Boolean(CONFIG.COURSES[id]));
  const unlocked = validIds.length ? validIds : Object.keys(CONFIG.COURSES);

  cabinetState.studentEmail = email;
  cabinetState.unlockedCourseIds = unlocked;

  if (cabinetStudentBadge) cabinetStudentBadge.textContent = email;
  updateWatermark();

  if (cabinetCourseList) {
    cabinetCourseList.innerHTML = "";
    unlocked.forEach((id) => {
      const course = CONFIG.COURSES[id];
      const tab = document.createElement("button");
      tab.type = "button";
      tab.className = "cabinet-course-tab";
      tab.setAttribute("role", "tab");
      tab.dataset.courseId = course.id;
      tab.textContent = course.title;
      tab.addEventListener("click", () => renderCabinetCourse(course.id));
      cabinetCourseList.appendChild(tab);
    });
  }

  if (cabinetAuthBox) cabinetAuthBox.hidden = true;
  if (cabinetWorkspace) cabinetWorkspace.hidden = false;

  const initialCourse = preferredCourseId && unlocked.includes(preferredCourseId)
    ? preferredCourseId
    : unlocked[0];
  renderCabinetCourse(initialCourse);
}

function closeStudentCabinet() {
  cabinetState.studentEmail = "";
  if (cabinetVideoFrame) {
    cabinetVideoFrame.src = "";
    cabinetVideoFrame.hidden = true;
  }
  if (cabinetWorkspace) cabinetWorkspace.hidden = true;
  if (cabinetAuthBox) cabinetAuthBox.hidden = false;
  setCabinetAuthMessage("");
}

/* კაბინეტში ჩამოტვირთვისა და კონტექსტური მენიუს შეზღუდვა */
cabinetPlayerShell?.addEventListener("contextmenu", (e) => e.preventDefault());
cabinetPlayerShell?.addEventListener("dragstart", (e) => e.preventDefault());
cabinetWorkspace?.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && (e.key.toLowerCase() === "s" || e.key.toLowerCase() === "u")) {
    e.preventDefault();
  }
});

cabinetLoginForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = cabinetEmailInput?.value.trim() || "";
  const code = cabinetCodeInput?.value.trim() || "";
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  cabinetEmailInput?.classList.toggle("invalid", !emailOk);
  cabinetCodeInput?.classList.toggle("invalid", code.length < 4);

  if (!emailOk || code.length < 4) {
    setCabinetAuthMessage("გთხოვთ, შეიყვანოთ სწორი ელ. ფოსტა და წვდომის კოდი.", true);
    return;
  }

  if (CONFIG.CABINET_AUTH_ENDPOINT) {
    setCabinetAuthMessage("მოწმდება წვდომა...");
    try {
      const res = await fetch(CONFIG.CABINET_AUTH_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.authorized) {
        setCabinetAuthMessage(data.message || "არასწორი ელ. ფოსტა ან წვდომის კოდი.", true);
        return;
      }
      openStudentCabinet(email, data.courses);
      return;
    } catch (_) {
      setCabinetAuthMessage("კაბინეტის სერვერთან კავშირი ვერ დამყარდა. სცადეთ თავიდან.", true);
      return;
    }
  }

  if (code.toUpperCase() === CONFIG.DEMO_ACCESS_CODE) {
    setCabinetAuthMessage("");
    openStudentCabinet(email, Object.keys(CONFIG.COURSES));
  } else {
    setCabinetAuthMessage(
      `დემო რეჟიმი: სტუდენტის კაბინეტის სანახავად გამოიყენეთ კოდი ${CONFIG.DEMO_ACCESS_CODE} ან დააჭირეთ „დემო კაბინეტის ნახვას“.`,
      true
    );
  }
});

[cabinetEmailInput, cabinetCodeInput].forEach((el) => {
  el?.addEventListener("input", () => el.classList.remove("invalid"));
});

cabinetDemoBtn?.addEventListener("click", () => {
  openStudentCabinet("demo.student@keplerdigitalinstitute.com", Object.keys(CONFIG.COURSES), "ai-automation");
});

cabinetLogoutBtn?.addEventListener("click", closeStudentCabinet);

document.querySelectorAll("[data-preview-course]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const courseId = btn.getAttribute("data-preview-course") || "ai-automation";
    openStudentCabinet(
      cabinetState.studentEmail || "demo.student@keplerdigitalinstitute.com",
      Object.keys(CONFIG.COURSES),
      courseId
    );
    document.getElementById("cabinet")?.scrollIntoView({ behavior: "smooth" });
  });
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
  if (checkoutCoursePrice) checkoutCoursePrice.textContent = `${course.price} ₾`;
  if (checkoutDemoUnlock) checkoutDemoUnlock.hidden = true;
  [checkoutName, checkoutEmail, checkoutPhone].forEach((el) => el?.classList.remove("invalid"));
  setCheckoutStatus("");
  updateInstallmentCalculator();

  checkoutModal.classList.add("is-open");
  checkoutModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  setTimeout(() => checkoutName?.focus(), 60);
}

function closeCheckoutModal() {
  if (!checkoutModal) return;
  checkoutModal.classList.remove("is-open");
  checkoutModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

document.querySelectorAll("[data-buy-course]").forEach((btn) => {
  btn.addEventListener("click", () => openCheckoutModal(btn.getAttribute("data-buy-course")));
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

  setCheckoutStatus(
    `დემო რეჟიმი: შეკვეთა მზადაა (${providerLabel} · ${activeCheckoutCourse.price} ₾). რეალური გადახდისთვის მიუთითეთ ბანკის API ბმული CONFIG.PAYMENTS-ში.`
  );
  if (checkoutDemoUnlock) checkoutDemoUnlock.hidden = false;
});

checkoutDemoUnlock?.addEventListener("click", () => {
  if (!activeCheckoutCourse) return;
  const email = checkoutEmail?.value.trim() || "student@keplerdigitalinstitute.com";
  closeCheckoutModal();
  openStudentCabinet(email, [activeCheckoutCourse.id], activeCheckoutCourse.id);
  document.getElementById("cabinet")?.scrollIntoView({ behavior: "smooth" });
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