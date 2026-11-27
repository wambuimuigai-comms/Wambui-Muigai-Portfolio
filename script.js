/* ===== Edit your contact details here ===== */
const CONTACT = {
  email: "bethwmuigai1992@gmail.com",
  whatsapp: ""                      // international format, digits only, e.g. "2547XXXXXXXX". Leave "" to hide WhatsApp.
};
/* ========================================== */

const TOPICS = {
  general:   { subject: "Introduction via your website", body: "Hello Beth,\n\nI came across your portfolio and would like to talk about:\n\n" },
  protocol:  { subject: "Protocol support for a State or diplomatic visit", body: "Hello Beth,\n\nOrganisation:\nType of visit / engagement:\nDate(s):\nDelegation size:\nLocation:\n\n" },
  convening: { subject: "Multi-country convening enquiry", body: "Hello Beth,\n\nOrganisation:\nConvening / forum:\nCountries involved:\nDate(s):\nExpected participants:\n\n" },
  event:     { subject: "Event enquiry", body: "Hello Beth,\n\nOrganisation:\nEvent type:\nDate:\nNumber of guests (incl. VIPs):\nLocation / format (physical, hybrid, virtual):\n\n" },
  brand:     { subject: "Brand & communications strategy enquiry", body: "Hello Beth,\n\nOrganisation:\nWhat we need (identity, strategy, thought leadership):\nTimeline:\n\n" }
};

const mailto = (t) => {
  const x = TOPICS[t] || TOPICS.general;
  return `mailto:${CONTACT.email}?subject=${encodeURIComponent(x.subject)}&body=${encodeURIComponent(x.body)}`;
};
const hasEmail = /@/.test(CONTACT.email) && !/EXAMPLE/i.test(CONTACT.email);

// Contact block
const emailText = document.getElementById("emailText");
emailText.textContent = CONTACT.email;
emailText.href = mailto("general");
const mailBtn = document.getElementById("mailBtn");
let topic = "general";
const setTopic = (t) => {
  topic = t;
  mailBtn.href = mailto(t);
  document.querySelectorAll(".chip").forEach(c => c.classList.toggle("active", c.dataset.topic === t));
};
setTopic("general");
document.querySelectorAll(".chip").forEach(c => c.addEventListener("click", () => setTopic(c.dataset.topic)));

// Every data-mail link: scroll to contact with the right topic preselected, then open email on second click
document.querySelectorAll("[data-mail]").forEach(a => {
  a.addEventListener("click", (e) => {
    const t = a.dataset.mail;
    setTopic(t);
    if (hasEmail && a.closest(".mobile-bar")) { a.href = mailto(t); return; }
  });
});

// Copy email
document.getElementById("copyBtn").addEventListener("click", async (e) => {
  try { await navigator.clipboard.writeText(CONTACT.email); e.target.textContent = "Copied ✓"; }
  catch { e.target.textContent = "Select & copy"; }
  setTimeout(() => (e.target.textContent = "Copy"), 2000);
});

// WhatsApp
const waUrl = CONTACT.whatsapp ? `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent("Hello Beth, I found your portfolio and would like to talk about an engagement.")}` : "";
const waRow = document.getElementById("waRow"), waBar = document.getElementById("waBar");
if (waUrl) { document.getElementById("waLink").href = waUrl; waBar.href = waUrl; }
else {
  waRow.remove();
  waBar.textContent = "LinkedIn";
  waBar.href = "https://www.linkedin.com/in/beth-wambui-muigai-b8bb4b249/";
}

// Mobile menu
const menu = document.querySelector(".menu"), links = document.getElementById("navlinks");
menu.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  menu.setAttribute("aria-expanded", open);
  menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});
links.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
  links.classList.remove("open"); menu.setAttribute("aria-expanded", "false");
}));

// Nav shadow + active section
const nav = document.querySelector(".nav");
addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 8), { passive: true });
const navMap = new Map([...links.querySelectorAll("a")].map(a => [a.getAttribute("href").slice(1), a]));
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { navMap.forEach(a => a.classList.remove("on")); navMap.get(e.target.id)?.classList.add("on"); }
}), { rootMargin: "-45% 0px -50% 0px" });
navMap.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });

// Reveal on scroll
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduce && "IntersectionObserver" in window) {
  const els = document.querySelectorAll(".sec-head, .card, .tile, .results article, .about-copy, .about-side, .proof-grid > div");
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
  els.forEach((el, i) => { el.classList.add("reveal"); el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el); });

  // Count-up stats
  const counters = document.querySelectorAll("[data-count]");
  const co = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || "", t0 = performance.now();
    const step = (t) => { const p = Math.min((t - t0) / 1100, 1); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suf; if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step); co.unobserve(el);
  }), { threshold: .6 });
  counters.forEach(c => co.observe(c));
}

document.getElementById("yr").textContent = new Date().getFullYear();
