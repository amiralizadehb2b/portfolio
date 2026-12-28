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
const services = [
  {
    "slug": "market-research",
    "title": "B2B Market Research",
    "detail": "Know the market before you spend on it.",
    "what": "A structured look at a market: who buys, who sells, which segments show demand and which sources support each finding.",
    "why": [
      "Decide with verifiable information instead of guesses.",
      "Focus budget and time on the segments most likely to respond.",
      "Receive findings with sources you can check yourself."
    ],
    "steps": [
      "Define the product and the question",
      "Study the market and its players",
      "Record sources",
      "Summarise and recommend"
    ],
    "work": [
      "Over a one-year engagement with several rice brands (names confidential), I identified domestic and international markets with demand for their product."
    ],
    "result": "The brands' profit grew by 200% during the engagement as a whole."
  },
  {
    "slug": "buyer-research",
    "title": "Buyer & Distributor Research",
    "detail": "Find the companies worth contacting.",
    "what": "Identifying potential buyers, importers and distributors and explaining why each one fits your product.",
    "why": [
      "Start outreach with a focused list, not a random one.",
      "See the reason for fit and the source for every company.",
      "Save your sales team the search time."
    ],
    "steps": [
      "Describe the ideal customer",
      "Search for matching companies",
      "Verify information",
      "Deliver a prioritised list"
    ],
    "work": [
      "Current practice project (in progress): identifying 30 potential distributors or buyers in one industry and country."
    ],
    "result": ""
  },
  {
    "slug": "market-expansion",
    "title": "Market Expansion",
    "detail": "Look for demand at home and abroad.",
    "what": "Searching for new domestic and international markets where there is demand for your product.",
    "why": [
      "Reduce dependence on a single market.",
      "Compare opportunities before entering them.",
      "Get a clear next step for each promising market."
    ],
    "steps": [
      "Review where you sell today",
      "Shortlist new markets",
      "Check demand",
      "Plan the approach"
    ],
    "work": [
      "Over a one-year engagement with several rice brands (names confidential), I found markets for their product inside and outside the country."
    ],
    "result": "The brands' profit grew by 200% during the engagement as a whole."
  },
  {
    "slug": "customer-growth",
    "title": "Customer Base Growth",
    "detail": "Widen the circle of people who buy from you.",
    "what": "Work aimed at bringing new customers to a brand, beyond the ones it already serves.",
    "why": [
      "New customers lower the risk of relying on a few accounts.",
      "Understand which new groups are a realistic fit.",
      "Build growth on research rather than chance."
    ],
    "steps": [
      "Understand current customers",
      "Identify new segments",
      "Choose how to reach them",
      "Follow up and review"
    ],
    "work": [
      "Over a one-year engagement with several rice brands (names confidential), I expanded their customer base."
    ],
    "result": "The brands' profit grew by 200% during the engagement as a whole."
  },
  {
    "slug": "digital-marketing",
    "title": "Digital Marketing",
    "detail": "Put your brand in front of the right audience.",
    "what": "Using online channels to make a brand visible to the people it wants as customers and to start conversations with them.",
    "why": [
      "Buyers often look online before they make contact.",
      "A clear message helps the right audience recognise your offer.",
      "Online activity can be reviewed and adjusted."
    ],
    "steps": [
      "Set the goal and audience",
      "Shape the message",
      "Choose channels",
      "Review and improve"
    ],
    "work": [
      "Over a one-year engagement with several rice brands (names confidential), I did marketing work for them as part of growing their markets."
    ],
    "result": "The brands' profit grew by 200% during the engagement as a whole."
  },
  {
    "slug": "sales-preparation",
    "title": "Sales Preparation",
    "detail": "Be ready before the first message.",
    "what": "Preparing outreach: an ideal customer profile, prioritised target companies, personalised messages and a simple follow-up plan.",
    "why": [
      "Your team knows whom to contact first and why.",
      "Personalised messages are more relevant than mass ones.",
      "A follow-up plan keeps opportunities from being forgotten."
    ],
    "steps": [
      "Define the ideal customer",
      "Prioritise accounts",
      "Draft messages",
      "Plan follow-up in a CRM"
    ],
    "work": [
      "Current practice project (in progress): an ideal customer profile, 20 target companies, sample messages and a simple CRM follow-up."
    ],
    "result": ""
  }
];
const stats = [ // real, provable numbers only
  { title: "200%", detail: "Profit growth of the rice brands during the engagement" },
  { title: "1 Year", detail: "Working with rice brands on market development" },
  { title: "Local + Global", detail: "Markets researched: domestic and international" }
];

/* ============================================================
   You normally don't need to edit below this line.
   ============================================================ */
const lang = document.documentElement.lang === "fa" ? "fa" : "en";
const t = (s) => (lang === "fa" && FA[s]) || s;
const faDigits = (s) => String(s).replace(/\d/g, (n) => "۰۱۲۳۴۵۶۷۸۹"[n]);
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

const isHome = !!$("#home");
document.querySelectorAll("[data-bind]").forEach((n) => (n.textContent = profile[n.dataset.bind]));
$("#year").textContent = lang === "fa" ? new Intl.DateTimeFormat("fa-IR", { year: "numeric" }).format(new Date()) : new Date().getFullYear();
const pageOf = (s) => "service-" + s.slug + ".html";

if (isHome) {
$("#aboutText").append(...profile.about.map((p) => el("p", { textContent: p })));

const actions = $("#heroActions");
if (projects.length) actions.append(link("View Projects", "#projects", "btn primary"));
actions.append(link("About Me", "#about", "btn"), link("Contact Me", "#contact", "btn"));
if (profile.resume) actions.append(el("a", { textContent: "Download CV", href: profile.resume, download: "", className: "btn" }));

// Hero emblem: photo, or a monogram
const initials = profile.name.split(" ").map((w) => w[0]).join("");
$("#record").append(
  profile.profileImage
    ? el("img", { src: profile.profileImage, alt: lang === "fa" ? "عکس " + t(profile.name) : "Portrait of " + profile.name, className: "portrait" })
    : el("div", { className: "monogram", textContent: initials, ariaHidden: "true" }),
  el("p", { className: "caption", textContent: profile.location })
);

show("skills", skills).forEach((g) => $("#skillsList").append(el("div", { className: "card" }, el("h3", { textContent: g.category }), tags(g.items))));

show("projects", projects).forEach((p, i) => {
  const cover = p.image
    ? el("img", { src: p.image, alt: t(p.title), loading: "lazy", className: "cover" })
    : el("div", { className: "cover", ariaHidden: "true", textContent: String(i + 1).padStart(2, "0") });
  $("#projectList").append(el("article", { className: "card project" },
    cover,
    el("div", { className: "body" },
      el("p", { className: "meta" }, el("span", { textContent: p.type }), p.status && el("span", { className: "badge", textContent: p.status })),
      el("h3", { textContent: p.title }),
      el("p", { textContent: p.description }),
      p.role && el("p", { textContent: (lang === "fa" ? "نقش: " : "Role: ") + t(p.role) }),
      p.deliverables?.length ? el("h4", { textContent: "Planned deliverable" }) : null,
      tags(p.deliverables), tags(p.technologies),
      el("p", { className: "links" }, p.link && link("View project", p.link), p.github && link("GitHub", p.github))
    )
  ));
});

const timeline = (id, listId, data) => show(id, data).forEach((x) => $(listId).append(el("li", {},
  el("h3", { textContent: x.title }),
  el("p", { textContent: [x.detail, x.period].filter(Boolean).map(t).join(" · ") }),
  x.points?.length && el("ul", {}, ...x.points.map((t) => el("li", { textContent: t })))
)));
timeline("experience", "#experienceList", experiences);
timeline("education", "#educationList", education);
[["teaching", "#teachingList", teaching], ["stats", "#statsList", stats]].forEach(([id, target, data]) =>
  show(id, data).forEach((x) => $(target).append(el("div", { className: "card" }, el("h3", { textContent: x.title }), el("p", { textContent: x.detail }))))
);
show("services", services).forEach((s) => $("#serviceList").append(
  el("a", { className: "card service", href: pageOf(s) }, el("h3", { textContent: s.title }), el("p", { textContent: s.detail }), el("span", { textContent: "Explore →" }))
));

}

const current = services.find((s) => s.slug === document.body.dataset.service);
if (current) {
  $("#sTitle").textContent = current.title;
  $("#sLead").textContent = current.detail;
  $("#sWhat").textContent = current.what;
  $("#sWhy").append(...current.why.map((t) => el("li", { className: "card", textContent: t })));
  $("#sSteps").append(...current.steps.map((t) => el("li", { textContent: t })));
  $("#sWork").append(...current.work.map((t) => el("p", { textContent: t })));
  if (current.result) $("#sResult").append(el("div", { className: "card result" }, el("strong", { textContent: "200%" }), el("p", { textContent: current.result })));
  $("#form [name=subject]").value = lang === "fa" ? "درخواست " + t(current.title) : current.title + " enquiry";
  $("#sOthers").append(...services.filter((s) => s !== current).map((s) => link(s.title, pageOf(s), "btn")));
}

const socials = Object.entries(socialLinks).filter(([, url]) => url);
if (profile.website) socials.push(["Website", profile.website]);
const item = (label, node) => el("li", {}, el("span", { textContent: label }), node);
$("#contactList")?.append(
  item("Email", link(profile.email, "mailto:" + profile.email)),
  item("Location", el("b", { textContent: profile.location })),
  ...socials.map(([name, url]) => item(name, link(url.replace(/^https?:\/\//, ""), url)))
);
$("#footerLinks").append(link("Email", "mailto:" + profile.email), ...socials.map(([name, url]) => link(name, url)));

// Menu with Services dropdown
const menu = $("#menu");
const base = isHome ? "" : "index.html";
[["home", "Home", true], ["about", "About", true], ["services", "Services", services.length], ["skills", "Skills", skills.length], ["experience", "Experience", experiences.length], ["projects", "Projects", projects.length], ["teaching", "Teaching", teaching.length], ["contact", "Contact", true]]
  .forEach(([id, label, visible]) => {
    if (!visible) return;
    const li = el("li", {}, link(label, base + "#" + id));
    if (id === "services") {
      li.className = "has-drop";
      li.firstChild.append(el("i", { textContent: " ▾", ariaHidden: "true" }));
      li.append(el("ul", { className: "drop" }, ...services.map((s) => el("li", {}, link(s.title, pageOf(s))))));
    }
    menu.append(li);
  });

const burger = $("#burger");
function setMenu(open) {
  menu.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
  burger.setAttribute("aria-label", t(open ? "Close menu" : "Open menu"));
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

$("#form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const d = new FormData(e.target);
  const body = `${d.get("message")}\n\n${d.get("name")}\n${d.get("email")}`;
  location.href = `mailto:${profile.email}?subject=${encodeURIComponent(d.get("subject"))}&body=${encodeURIComponent(body)}`;
  $("#formNote").textContent = t("Your email app should open with a draft. It is not sent until you press send. If nothing opens, use this address:") + " " + profile.email;
});

// Language: keep the choice on links between pages
document.querySelectorAll('a[href*=".html"]').forEach((a) => {
  if (lang !== "fa" || /^https?:/.test(a.getAttribute("href"))) return;
  const [page, hash] = a.getAttribute("href").split("#");
  a.setAttribute("href", page + "?lang=fa" + (hash ? "#" + hash : ""));
});

// Language: replace every English text with its Persian version
if (lang === "fa") {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.parentElement.closest("script, style, noscript")) continue;
    const key = node.textContent.replace(/\s+/g, " ").trim();
    if (!key) continue;
    if (FA[key]) node.textContent = node.textContent.replace(node.textContent.trim(), FA[key]);
    else if (!/[a-z]/i.test(key)) node.textContent = faDigits(node.textContent);
  }
  document.querySelectorAll("[aria-label]").forEach((n) => n.setAttribute("aria-label", t(n.getAttribute("aria-label"))));
  document.title = document.title.split(" | ").map(t).join(" | ");
  const description = current ? current.detail : profile.intro;
  $('meta[name="description"]').content = t(description);
}
document.querySelectorAll('a[href^="mailto:"], input[type="email"]').forEach((n) => (n.dir = "ltr"));

const langButton = $("#lang");
langButton.textContent = lang === "fa" ? "EN" : "فا";
langButton.lang = lang === "fa" ? "en" : "fa";
langButton.setAttribute("aria-label", lang === "fa" ? "Switch to English" : "تغییر زبان به فارسی");
langButton.addEventListener("click", () => {
  const next = lang === "fa" ? "en" : "fa";
  try { localStorage.setItem("lang", next); } catch (e) {}
  const url = new URL(location.href);
  url.searchParams.set("lang", next);
  location.replace(url);
});

// Effects (switched off for people who prefer reduced motion)
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const bar = el("div", { className: "progress", ariaHidden: "true" });
  document.body.append(bar);
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    const photo = document.querySelector(".portrait, .monogram");
    if (photo && scrollY < innerHeight) photo.style.transform = `translateY(${scrollY * 0.05}px)`;
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const countUp = (node) => {
    const m = node.textContent.replace(/[۰-۹]/g, (c) => "۰۱۲۳۴۵۶۷۸۹".indexOf(c)).replace("٪", "%").match(/^(\d+)(%)$/);
    if (!m) return;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / 1400, 1);
      const value = Math.round(m[1] * (1 - Math.pow(1 - p, 3))) + "%";
      node.textContent = lang === "fa" ? faDigits(value).replace("%", "٪") : value;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      e.target.classList.add("in");
      e.target.querySelectorAll("#statsList h3, .result strong").forEach(countUp);
      // once shown, drop the reveal classes so hover effects stay snappy
      setTimeout(() => e.target.classList.remove("reveal", "in"), 1300);
    }), { threshold: 0.05 });
    document.querySelectorAll("main h2, .pillars > div, .card, .timeline > li, .prose p, .steps li, .contact-list li").forEach((n) => {
      n.style.setProperty("--delay", ([...n.parentElement.children].indexOf(n) % 4) * 0.1 + "s");
      n.classList.add("reveal");
      io.observe(n);
    });
  }

  if (matchMedia("(hover: hover)").matches) {
    document.querySelectorAll(".card:not(form), .pillars > div").forEach((card) => {
      card.classList.add("glow");
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const x = e.clientX - r.left, y = e.clientY - r.top;
        card.style.setProperty("--x", x + "px");
        card.style.setProperty("--y", y + "px");
        card.style.transform = `perspective(900px) rotateX(${(0.5 - y / r.height) * 4}deg) rotateY(${(x / r.width - 0.5) * 4}deg) translateY(-4px)`;
      });
      card.addEventListener("pointerleave", () => (card.style.transform = ""));
    });
  }
}
