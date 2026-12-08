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
/* ---------- 1. Portfolio filter ---------- */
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
      card.style.animationDelay = `${visible * 60}ms`;
      void card.offsetWidth;
      card.classList.add("is-in");
      visible++;
    }
  });

  if (filterStatus) {
    filterStatus.textContent = `ნაჩვენებია ${visible} მიმართულება`;
  }
}

filterBtns.forEach((btn) => btn.addEventListener("click", () => applyFilter(btn.dataset.filter)));

pillarCards.forEach((card) => {
  card.addEventListener("click", () => {
    applyFilter(card.dataset.jump);
    document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" });
  });
});

/* ---------- 3. Mobile menu ---------- */
const burgerBtn = document.getElementById("burgerBtn") || document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu") || document.getElementById("mainNav");

function setMenu(open) {
  if (!navMenu || !burgerBtn) return;
  navMenu.classList.toggle("open", open);
  burgerBtn.setAttribute("aria-expanded", String(open));
  burgerBtn.setAttribute("aria-label", open ? "მენიუს დახურვა" : "მენიუს გახსნა");
}

burgerBtn?.addEventListener("click", () => setMenu(!navMenu?.classList.contains("open")));
navMenu?.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
window.addEventListener("resize", () => { if (window.innerWidth > 760) setMenu(false); });

/* ---------- 4. Header state on scroll ---------- */
const header = document.querySelector(".header") || document.querySelector(".site-header");
const onScroll = () => header?.classList.toggle("scrolled", window.scrollY > 8);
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
    { threshold: 0, rootMargin: "0px 0px -8% 0px" }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("in-view"));
}

/* ---------- 6. Contact form ---------- */
const inquiryForm = document.getElementById("inquiryForm");
const formStatus = document.getElementById("formStatus");
const submitBtn = document.getElementById("submitBtn") || inquiryForm?.querySelector('button[type="submit"]');
const nameEl = document.getElementById("nameInput");
const emailEl = document.getElementById("emailInput");

function setStatus(message, type) {
  if (!formStatus) return;
  formStatus.textContent = message;
  formStatus.classList.toggle("error", type === "error");
}

[nameEl, emailEl].forEach((el) => el?.addEventListener("input", () => el.classList.remove("invalid")));

inquiryForm?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (inquiryForm.elements.website && inquiryForm.elements.website.value) return;

  const name = nameEl?.value.trim() || "";
  const email = emailEl?.value.trim() || "";
  const service = document.getElementById("serviceSelect")?.value || "ზოგადი მოთხოვნა";
  const message = document.getElementById("messageInput")?.value.trim() || "";

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  nameEl?.classList.toggle("invalid", !name);
  emailEl?.classList.toggle("invalid", !emailOk);
  if (!name || !emailOk) {
    setStatus("გთხოვთ, სწორად შეავსოთ სახელი და ელ. ფოსტა.", "error");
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
    } catch (err) {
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

  setStatus("დემო რეჟიმი: ფორმა ჯერ არ არის დაკავშირებული, მოთხოვნა არ გაიგზავნა. იხილეთ CONFIG script.js-ის თავში.", "error");
});

/* ---------- 7. Footer year ---------- */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// KEPLER AI COURSE ASSISTANT WIDGET
(() => {
  const KEPLER_CHAT_ENDPOINT = "https://tark-vak100.metreveliarve.workers.dev/";
  const WELCOME_MESSAGE =
    "გამარჯობა! მე ვარ ტარკ-ვაკ100. დაგეხმარებით კურსის შერჩევაში, ფორმატისა და პირობების გარკვევაში ან კურსზე ჩაწერაში.";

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

  function setOpen(open) {
    panel.classList.toggle("is-open", open);
    panel.setAttribute("aria-hidden", String(!open));
    toggleBtn.setAttribute("aria-expanded", String(open));
    if (open) {
      if (messagesEl.children.length === 0) {
        resetConversation();
      }
      setTimeout(() => input.focus(), 50);
    }
  }

  async function sendMessage(rawText) {
    const text = String(rawText || "").trim();
    if (!text || isSending) return;

    isSending = true;
    sendBtn.disabled = true;
    appendMessage(text, "user");

    const typingBubble = appendMessage("ბეჭდავს...", "assistant", "kepler-chat-msg--status");

    try {
      const res = await fetch(KEPLER_CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history: history.slice(-8)
        })
      });

      const data = await res.json().catch(() => ({}));
      typingBubble.remove();

      const replyText =
        res.ok && data && typeof data.reply === "string" && data.reply.trim()
          ? data.reply.trim()
          : "პასუხის მიღება ვერ მოხერხდა. სცადეთ თავიდან ან გადადით განაცხადის ფორმაზე.";

      appendMessage(replyText, "assistant");
      history.push({ role: "user", text }, { role: "assistant", text: replyText });
    } catch (_) {
      typingBubble.remove();
      appendMessage(
        "კავშირის შეფერხება დაფიქსირდა. სცადეთ თავიდან ან შეავსეთ საკონტაქტო/ჩაწერის ფორმა.",
        "assistant"
      );
    } finally {
      isSending = false;
      sendBtn.disabled = false;
      input.focus();
    }
  }

  toggleBtn.addEventListener("click", () => {
    const willOpen = !panel.classList.contains("is-open");
    setOpen(willOpen);
  });

  closeBtn?.addEventListener("click", () => setOpen(false));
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

  resetConversation();
})();