/* ==========================================================
   MLA Gouthu Sireesha | Palasa  -  site script
   Everything you will normally edit is in the CONFIG section
   below. No other file needs to change.
   ========================================================== */

/* ----------------------------------------------------------
   1. IMAGES
   Put your photos in the "images" folder and list the file
   names here (or paste full https:// image URLs).
   Only use photos you own or have permission to publish.
   Leave a value empty ("") to show the elegant initials
   placeholder instead; nothing breaks if a file is missing.
   ---------------------------------------------------------- */
const IMAGES = {
  portrait: "images/images.jfif",   // e.g. "images/mla-portrait.jpg"  (best: vertical 4:5 photo)
  about:    "images/images (2).jfif",   // e.g. "images/mla-community.jpg" (vertical 4:5 photo)
  leader1:  "images/ncbn.jfif",   // e.g. "images/chandrababu-naidu.jpg"  (square crop)
  leader2:  "images/lokesh.jfif",   // e.g. "images/nara-lokesh.jpg"        (square crop)
  leader3:  "images/vc.jpg",   // e.g. "images/venkanna-choudary.jpg"  (square crop)
  tdpLogo:  "images/4f3d08331cfda164153c4408b15a1a61.jpg"     // e.g. "images/tdp-logo.png"  (official TDP logo, transparent PNG/SVG; shown in header, hero & footer)
};

/* ----------------------------------------------------------
   2. CONTACT DETAILS
   whatsapp: country code + number, digits only (e.g. "919876543210").
   If whatsapp is set, the contact form opens WhatsApp with the
   citizen's request pre-filled. Otherwise, if email is set, it
   opens the email app. If neither is set, the form tells the
   visitor that online submission is not available yet.
   ---------------------------------------------------------- */
const CONFIG = {
  address:  "MLA Office, Palasa, Srikakulam District, Andhra Pradesh",
  phone:    "+91 9440878090",   // e.g. "+91 98765 43210"
  email:    "sireeshavc@gmail.com",   // e.g. "office@example.com"
  hours:    "Mon - Sat, 10:00 AM - 5:00 PM",   // e.g. "Mon - Sat, 10:00 AM - 5:00 PM"
  whatsapp: "+91 9440878090",   // e.g. "919876543210"
  social: {       // paste full profile URLs; empty ones are hidden
    x: "https://x.com/gouthusireesha",
    facebook: "https://www.facebook.com/GouthuSireeshaOfficial/",
    instagram: "https://www.instagram.com/gouthusireeshaofficial/",
    youtube: ""
  }
};

/* ----------------------------------------------------------
   3. WORKS & UPDATES  (section is hidden while this is empty)
   Add confirmed projects / announcements, newest first.
   Example entry (remove the // to use):
   { date: "2026-10-12", title: "Health camp at Mandasa",
     text: "Free check-up camp for 300 residents.",
     image: "images/health-camp.jpg" }
   ---------------------------------------------------------- */
const UPDATES = [
  // { date: "2026-10-12", title: "Title here", text: "Short description.", image: "" }
];

/* ----------------------------------------------------------
   4. GALLERY  (section is hidden while this is empty)
   { src: "images/event-1.jpg", caption: "Public meeting, Palasa" }
   ---------------------------------------------------------- */
const GALLERY = [
  // { src: "images/event-1.jpg", caption: "Caption here" }
];

/* ==========================================================
   CODE BELOW - no need to edit
   ========================================================== */
(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Photos: use the configured image, fall back to initials ---------- */
  $$("[data-photo]").forEach(frame => {
    const url = IMAGES[frame.dataset.photo];
    const img = $("img", frame);
    if (!url || !img) return;
    img.addEventListener("load", () => frame.classList.add("has-img"));
    img.addEventListener("error", () => frame.classList.remove("has-img"));
    img.src = url;
  });

  /* ---------- Party logo (shown only when tdpLogo is set and loads) ---------- */
  $$("[data-logo]").forEach(img => {
    if (!IMAGES.tdpLogo) return;
    const holder = img.parentElement.classList.contains("hero-badge") ? img.parentElement : img;
    img.addEventListener("load", () => holder.classList.add("has-img"));
    img.addEventListener("error", () => holder.classList.remove("has-img"));
    img.src = IMAGES.tdpLogo;
  });

  /* ---------- Header: shadow, progress bar, back-to-top ---------- */
  const header = $("#top-bar");
  const progress = $("#progress");
  const toTop = $("#toTop");
  function onScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    header.classList.toggle("scrolled", y > 40);
    toTop.classList.toggle("show", y > 700);
    progress.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

  /* ---------- Mobile menu ---------- */
  const menuBtn = $("#menuBtn");
  const navLinks = $("#navLinks");
  function setMenu(open) {
    navLinks.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
  }
  menuBtn.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
  $$("a", navLinks).forEach(a => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

  /* ---------- Highlight the current section in the menu ---------- */
  const sections = $$("main section[id]");
  const linkFor = id => $(`.nav-links a[href="#${id}"]`);
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const link = linkFor(entry.target.id);
      if (!link || link.classList.contains("nav-cta")) return;
      if (entry.isIntersecting) {
        $$(".nav-links a.active").forEach(a => a.classList.remove("active"));
        link.classList.add("active");
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(s => spy.observe(s));

  /* ---------- Scroll reveal, vote bars ---------- */
  function fillBars(el) {
    $$("[data-w]", el).forEach(bar => { bar.style.width = bar.dataset.w + "%"; });
  }
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add("show", "in-view");
      fillBars(el);
      revealObserver.unobserve(el);
    });
  }, { threshold: 0.18 });
  $$(".reveal").forEach(el => {
    if (reduceMotion) { el.classList.add("show", "in-view"); fillBars(el); }
    else revealObserver.observe(el);
  });

  /* ---------- Animated counters (Indian digit grouping) ---------- */
  function formatNumber(value, decimals) {
    return value.toLocaleString("en-IN", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  }
  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      counterObserver.unobserve(el);
      const target = Number(el.dataset.count);
      const decimals = Number(el.dataset.decimals || 0);
      if (reduceMotion) { el.textContent = formatNumber(target, decimals); return; }
      const start = performance.now();
      const duration = 1700;
      const tick = now => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = formatNumber(target * eased, decimals);
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = formatNumber(target, decimals);
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.5 });
  $$("[data-count]").forEach(el => counterObserver.observe(el));

  /* ---------- Works & Updates ---------- */
  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  if (UPDATES.length) {
    $("#updateGrid").innerHTML = UPDATES.map(u => {
      const d = u.date ? new Date(u.date) : null;
      const dateText = d && !isNaN(d) ? d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "";
      return `<article class="update reveal show">
        ${u.image ? `<img src="${escapeHtml(u.image)}" alt="${escapeHtml(u.title)}" loading="lazy">` : ""}
        <div class="update-body">
          ${dateText ? `<span class="update-date">${dateText}</span>` : ""}
          <h3>${escapeHtml(u.title)}</h3>
          <p>${escapeHtml(u.text || "")}</p>
        </div></article>`;
    }).join("");
    $("#updates").hidden = false;
  }

  /* ---------- Gallery ---------- */
  if (GALLERY.length) {
    $("#galleryGrid").innerHTML = GALLERY.map(g =>
      `<figure><img src="${escapeHtml(g.src)}" alt="${escapeHtml(g.caption || "Gallery photo")}" loading="lazy">
       ${g.caption ? `<figcaption>${escapeHtml(g.caption)}</figcaption>` : ""}</figure>`
    ).join("");
    $("#gallery").hidden = false;
  }

  /* ---------- Contact details ---------- */
  if (CONFIG.address) $("#ciAddress").textContent = CONFIG.address;
  if (CONFIG.phone) {
    const tel = CONFIG.phone.replace(/[^\d+]/g, "");
    $("#ciPhone").innerHTML = `<a href="tel:${escapeHtml(tel)}">${escapeHtml(CONFIG.phone)}</a>`;
  }
  if (CONFIG.email) $("#ciEmail").innerHTML = `<a href="mailto:${escapeHtml(CONFIG.email)}">${escapeHtml(CONFIG.email)}</a>`;
  if (CONFIG.hours) $("#ciHours").textContent = CONFIG.hours;

  const socialNames = { x: "X (Twitter)", facebook: "Facebook", instagram: "Instagram", youtube: "YouTube" };
  $("#socialRow").innerHTML = Object.entries(CONFIG.social)
    .filter(([, url]) => url)
    .map(([key, url]) => `<a href="${escapeHtml(url)}" target="_blank" rel="noopener">${socialNames[key] || key}</a>`)
    .join("");

  /* ---------- Contact form ---------- */
  const form = $("#contactForm");
  const msg = $("#formMsg");
  function showMsg(text, warn) {
    msg.textContent = text;
    msg.classList.toggle("warn", !!warn);
    msg.classList.add("show");
  }
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const f = new FormData(form);
    const text =
      `Request to MLA Office, Palasa\n` +
      `Name: ${f.get("name")}\nMobile: ${f.get("mobile")}\n` +
      `Village/Mandal: ${f.get("place") || "-"}\nTopic: ${f.get("topic")}\n\n${f.get("message")}`;

    if (CONFIG.whatsapp) {
      window.open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      showMsg("Thank you. WhatsApp has opened with your request. Please press send to deliver it to the office.");
      form.reset();
    } else if (CONFIG.email) {
      window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("Request: " + f.get("topic"))}&body=${encodeURIComponent(text)}`;
      showMsg("Thank you. Your email app has opened with your request. Please press send to deliver it to the office.");
      form.reset();
    } else {
      showMsg("Online submission is not available yet. Please visit the MLA office in Palasa to share your request.", true);
    }
  });

  /* ---------- Footer year ---------- */
  $("#year").textContent = new Date().getFullYear();
})();