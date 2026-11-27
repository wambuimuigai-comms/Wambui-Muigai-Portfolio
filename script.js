/* ===== Edit your contact details here ===== */
const CONTACT = {
  email: "bethwmuigai1992@gmail.com",
  whatsapp: "",   // international format, digits only, e.g. "2547XXXXXXXX". Leave "" to hide WhatsApp.
  linkedin: "https://www.linkedin.com/in/beth-wambui-muigai-b8bb4b249/"
};
/* ========================================== */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const TOPICS = {
  general:   { subject: "Hello from your portfolio", body: "Hello Beth,\n\nI came across your portfolio and would like to talk about:\n\n" },
  protocol:  { subject: "Protocol support for a State or diplomatic visit", body: "Hello Beth,\n\nOrganisation:\nType of visit / engagement:\nDate(s):\nDelegation size:\nLocation:\n\n" },
  convening: { subject: "Multi-country convening enquiry", body: "Hello Beth,\n\nOrganisation:\nConvening / forum:\nCountries involved:\nDate(s):\nExpected participants:\n\n" },
  event:     { subject: "Event enquiry", body: "Hello Beth,\n\nOrganisation:\nEvent type:\nDate:\nNumber of guests (incl. VIPs):\nFormat (physical, hybrid, virtual):\n\n" },
  brand:     { subject: "Communications strategy enquiry", body: "Hello Beth,\n\nOrganisation:\nWhat we need (brand, strategy, thought leadership):\nTimeline:\n\n" }
};
const mailto = (t) => {
  const x = TOPICS[t] || TOPICS.general;
  return `mailto:${CONTACT.email}?subject=${encodeURIComponent(x.subject)}&body=${encodeURIComponent(x.body)}`;
};

// Contact topic chips drive the main email button
const mailBtn = $("#mailBtn");
const setTopic = (t) => {
  if (mailBtn) mailBtn.href = mailto(t);
  $$(".chip").forEach(c => {
    const on = c.dataset.topic === t;
    c.classList.toggle("active", on);
    c.setAttribute("aria-pressed", on);
  });
};
setTopic("general");
$$(".chip").forEach(c => c.addEventListener("click", () => setTopic(c.dataset.topic)));
// Service links preselect the matching topic
$$("[data-topic-link]").forEach(a => a.addEventListener("click", () => setTopic(a.dataset.topicLink)));

// Email links
const emailText = $("#emailText");
if (emailText) { emailText.textContent = CONTACT.email; emailText.href = mailto("general"); }
$$("[data-mail-icon], #barMail").forEach(a => (a.href = mailto("general")));

// Copy email
const copyBtn = $("#copyBtn");
copyBtn?.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(CONTACT.email); copyBtn.textContent = "Copied ✓"; }
  catch { copyBtn.textContent = "Select & copy"; }
  setTimeout(() => (copyBtn.textContent = "Copy"), 2000);
});

// WhatsApp (optional)
if (CONTACT.whatsapp) {
  const wa = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent("Hello Beth, I found your portfolio and would like to talk about an engagement.")}`;
  const icon = $("#waIcon"); if (icon) { icon.href = wa; icon.hidden = false; }
  const bar = $("#waBar"); if (bar) { bar.href = wa; bar.textContent = "WhatsApp"; }
}

// Mobile menu
const menu = $(".menu"), links = $("#navlinks");
menu?.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  menu.setAttribute("aria-expanded", open);
  menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});
$$("a", links).forEach(a => a.addEventListener("click", () => {
  links.classList.remove("open"); menu.setAttribute("aria-expanded", "false");
}));
document.addEventListener("keydown", e => { if (e.key === "Escape" && links.classList.contains("open")) menu.click(); });

// Nav border + active section
const nav = $(".nav");
addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 8), { passive: true });
const navMap = new Map($$("a", links).map(a => [a.getAttribute("href").slice(1), a]));
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { navMap.forEach(a => a.classList.remove("on")); navMap.get(e.target.id)?.classList.add("on"); }
}), { rootMargin: "-45% 0px -50% 0px" });
navMap.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });

// Reveal + count-up
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduce && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
  $$(".col-head, .project, .services li, .quote, .journey-grid > *, .proof-grid > div").forEach((el, i) => {
    el.classList.add("reveal"); el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el);
  });
  const co = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || "", t0 = performance.now();
    const step = t => { const p = Math.max(0, Math.min((t - t0) / 1100, 1)); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suf; if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step); co.unobserve(el);
  }), { threshold: .6 });
  $$("[data-count]").forEach(c => co.observe(c));
}

$("#yr").textContent = new Date().getFullYear();
