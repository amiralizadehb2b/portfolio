/* ============================================================
   EDIT YOUR INFORMATION HERE. Empty values ("" or []) are hidden.
   ============================================================ */
const profile = {
  name: "Amirmohammad Alizadeh",
  persianName: "امیرمحمد علیزاده",
  title: "Digital Marketing Specialist & B2B Market Researcher",
  intro: "Digital marketing specialist who helped rice brands widen their customer base and find demand at home and abroad.",
  about: [
    "I'm interested in international business, networking and finding new commercial opportunities.",
    "I spent a year working with several rice brands, expanding their customer base and finding domestic and international markets for their product. I'm building on that in B2B market and lead research, with the goal of growing into business development."
  ],
  email: "amiralizadehb2b@gmail.com",
  location: "Iran",
  website: "",
  profileImage: "assets/profile/profile.jpg",
  resume: ""          // e.g. "cv/resume.pdf"
};

// Paste full links (https://...)
const socialLinks = { LinkedIn: "", GitHub: "", Telegram: "", Instagram: "" };

const skills = [
  { category: "Marketing", items: ["Digital Marketing", "Brand Marketing"] },
  { category: "Research & Business Development", items: ["B2B Market Research", "Lead Research", "Ideal Customer Profile (ICP)"] },
  { category: "Tools", items: ["Excel / Google Sheets", "CRM Basics"] }
];

const projects = [
  {
    title: "B2B Distributor & Buyer Research",
    type: "Practice Project",
    status: "In Progress",
    description: "A practice project to identify 30 potential distributors or buyers in one industry and country.",
    deliverables: ["Company name", "Website", "Country", "Business area", "Reason for fit", "Information source", "Public business contact channel"],
    role: "", technologies: [], image: "", link: "", github: ""
  },
  {
    title: "Sales Preparation for Target Accounts",
    type: "Practice Project",
    status: "In Progress",
    description: "A practice project to define an ideal customer profile, prioritise 20 target companies, draft personalised messages and design a simple CRM follow-up.",
    deliverables: ["Ideal customer profile", "Prioritised company list", "Sample messages", "Follow-up plan"],
    role: "", technologies: [], image: "", link: "", github: ""
  }
];

const education = [ { title: "High School", detail: "Experimental Sciences", period: "" } ];

// Add items later and the section appears automatically.
const experiences = [
  { title: "Market Development & Marketing", detail: "Several rice brands (names confidential)", period: "1 year", points: [
    "Expanded the brands' customer base.",
    "Identified domestic and international markets with demand for their product.",
    "The brands' profit grew by 200% during the engagement."
  ] }
]; // { title: "Job title", detail: "Company", period: "2027 – Present", points: ["..."] }
const teaching = [];    // { title: "Course", detail: "Short description" }
const services = [];    // { title: "Service", detail: "Short description" }
const stats = [ // real, provable numbers only
  { title: "200%", detail: "Profit growth of the rice brands during the engagement" },
  { title: "1 Year", detail: "Working with rice brands on market development" },
  { title: "Local + Global", detail: "Markets researched: domestic and international" }
];

/* ============================================================
   You normally don't need to edit below this line.
   ============================================================ */
const $ = (s) => document.querySelector(s);
function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children.filter(Boolean));
  return node;
}
function show(id, list) {
  const section = document.getElementById(id);
  section.hidden = !list.length;
  return list;
}
const tags = (items) => items && items.length ? el("ul", { className: "tags" }, ...items.map((t) => el("li", { textContent: t }))) : null;
const link = (text, href, className = "") => {
  const a = el("a", { textContent: text, href, className });
  if (/^https?:/.test(href)) { a.target = "_blank"; a.rel = "noopener"; }
  return a;
};

document.querySelectorAll("[data-bind]").forEach((n) => (n.textContent = profile[n.dataset.bind]));
$("#year").textContent = new Date().getFullYear();
$("#aboutText").append(...profile.about.map((p) => el("p", { textContent: p })));

const actions = $("#heroActions");
if (projects.length) actions.append(link("View Projects", "#projects", "btn primary"));
actions.append(link("About Me", "#about", "btn"), link("Contact Me", "#contact", "btn"));
if (profile.resume) actions.append(el("a", { textContent: "Download CV", href: profile.resume, download: "", className: "btn" }));

// Hero emblem: photo, or a monogram
const initials = profile.name.split(" ").map((w) => w[0]).join("");
$("#record").append(
  profile.profileImage
    ? el("img", { src: profile.profileImage, alt: "Portrait of " + profile.name, className: "portrait" })
    : el("div", { className: "monogram", textContent: initials, ariaHidden: "true" }),
  el("p", { className: "caption", textContent: profile.location })
);

show("skills", skills).forEach((g) => $("#skillsList").append(el("div", { className: "card" }, el("h3", { textContent: g.category }), tags(g.items))));

show("projects", projects).forEach((p, i) => {
  const cover = p.image
    ? el("img", { src: p.image, alt: p.title, loading: "lazy", className: "cover" })
    : el("div", { className: "cover", ariaHidden: "true", textContent: String(i + 1).padStart(2, "0") });
  $("#projectList").append(el("article", { className: "card project" },
    cover,
    el("div", { className: "body" },
      el("p", { className: "meta" }, el("span", { textContent: p.type }), p.status && el("span", { className: "badge", textContent: p.status })),
      el("h3", { textContent: p.title }),
      el("p", { textContent: p.description }),
      p.role && el("p", { textContent: "Role: " + p.role }),
      p.deliverables?.length ? el("h4", { textContent: "Planned deliverable" }) : null,
      tags(p.deliverables), tags(p.technologies),
      el("p", { className: "links" }, p.link && link("View project", p.link), p.github && link("GitHub", p.github))
    )
  ));
});

const timeline = (id, listId, data) => show(id, data).forEach((x) => $(listId).append(el("li", {},
  el("h3", { textContent: x.title }),
  el("p", { textContent: [x.detail, x.period].filter(Boolean).join(" · ") }),
  x.points?.length && el("ul", {}, ...x.points.map((t) => el("li", { textContent: t })))
)));
timeline("experience", "#experienceList", experiences);
timeline("education", "#educationList", education);
[["teaching", "#teachingList", teaching], ["services", "#serviceList", services], ["stats", "#statsList", stats]].forEach(([id, target, data]) =>
  show(id, data).forEach((x) => $(target).append(el("div", { className: "card" }, el("h3", { textContent: x.title }), el("p", { textContent: x.detail }))))
);

const socials = Object.entries(socialLinks).filter(([, url]) => url);
if (profile.website) socials.push(["Website", profile.website]);
const item = (label, node) => el("li", {}, el("span", { textContent: label }), node);
$("#contactList").append(
  item("Email", link(profile.email, "mailto:" + profile.email)),
  item("Location", el("b", { textContent: profile.location })),
  ...socials.map(([name, url]) => item(name, link(url.replace(/^https?:\/\//, ""), url)))
);
$("#footerLinks").append(link("Email", "mailto:" + profile.email), ...socials.map(([name, url]) => link(name, url)));

// Menu: only sections that exist
const menu = $("#menu");
[["home", "Home"], ["about", "About"], ["skills", "Skills"], ["experience", "Experience"], ["projects", "Projects"], ["teaching", "Teaching"], ["services", "Services"], ["contact", "Contact"]]
  .forEach(([id, label]) => { if (!document.getElementById(id).hidden) menu.append(el("li", {}, link(label, "#" + id))); });

const burger = $("#burger");
function setMenu(open) {
  menu.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
burger.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("open")) { setMenu(false); burger.focus(); } });

$("#theme").addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch (e) {}
});

addEventListener("scroll", () => $("#nav").classList.toggle("scrolled", scrollY > 8), { passive: true });

$("#form").addEventListener("submit", (e) => {
  e.preventDefault();
  const d = new FormData(e.target);
  const body = `${d.get("message")}\n\n${d.get("name")}\n${d.get("email")}`;
  location.href = `mailto:${profile.email}?subject=${encodeURIComponent(d.get("subject"))}&body=${encodeURIComponent(body)}`;
  $("#formNote").textContent = "Your email app should open with a draft. It is not sent until you press send. If nothing opens, email " + profile.email + " directly.";
});

if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.08 });
  document.querySelectorAll("main > section:not(#home)").forEach((s) => { s.classList.add("reveal"); io.observe(s); });
}
