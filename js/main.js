/* Renders the page from js/config.js. You don't need to edit this file. */
(() => {
  "use strict";

  const config = typeof portfolioConfig === "object" && portfolioConfig ? portfolioConfig : {};
  const $ = (selector) => document.querySelector(selector);
  const list = (value) => (Array.isArray(value) ? value : []);
  const isText = (value) => typeof value === "string" && value.trim() !== "";

  /* ---------- Icons (inline, so no external library is needed) ---------- */
  const stroke = (paths) =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${paths}</svg>`;
  const solid = (path) =>
    `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="${path}"/></svg>`;

  const ICONS = {
    github: solid("M12 .5C5.4.5 0 5.9 0 12.5c0 5.3 3.4 9.8 8.2 11.4.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 24 12.5C24 5.9 18.6.5 12 .5z"),
    linkedin: solid("M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.55V9h3.57v11.45z"),
    telegram: solid("M21.9 3.3 18.6 20c-.25 1.1-.9 1.38-1.83.86l-5.06-3.73-2.44 2.35c-.27.27-.5.5-1.02.5l.36-5.15 9.38-8.47c.41-.36-.09-.56-.63-.2L5.77 13.46.78 11.9c-1.08-.34-1.1-1.08.23-1.6L20.5 2.79c.9-.33 1.69.2 1.4.51z"),
    x: solid("M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64z"),
    email: stroke('<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7 8 6 8-6"/>'),
    youtube: stroke('<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10 9 5 3-5 3z"/>'),
    instagram: stroke('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>'),
    website: stroke('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18-3-3-3-15 0-18"/>'),
    link: stroke('<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.500-.5l-3 3a5 5 0 0 0 7 7l1.700-1.700"/>'),
    ai: stroke('<rect x="6" y="6" width="12" height="12" rx="2.5"/><path d="M9.5 9.5h5v5h-5zM9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>'),
    security: stroke('<path d="M12 3 4.5 6v5.500c0 4.600 3.100 8 7.500 9.500 4.400-1.500 7.500-4.900 7.500-9.500V6z"/><circle cx="12" cy="11" r="2"/><path d="M12 13v3"/>'),
    code: stroke('<path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>'),
  };
  const icon = (id, fallback = "link") =>
    Object.prototype.hasOwnProperty.call(ICONS, id) ? ICONS[id] : ICONS[fallback];

  /* ---------- Helpers ---------- */
  const create = (tag, className, text) => {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  };

  // Replace an element's text only if the config provides a value,
  // otherwise the fallback written in index.html stays.
  const setText = (selector, value) => {
    const element = $(selector);
    if (element && isText(value)) element.textContent = value;
  };

  // Returns a safe URL string, or null if the link is malformed.
  const safeUrl = (value) => {
    if (!isText(value)) return null;
    const url = value.trim();
    if (/\s/.test(url)) return null;
    if (/^mailto:/i.test(url)) return /^mailto:[^@?]+@[^@?]+\.[^@?]+(\?.*)?$/i.test(url) ? url : null;
    if (/^tel:/i.test(url)) return /^tel:\+?[\d\-().]{3,}$/i.test(url) ? url : null;
    if (!/^https?:\/\/[^/]/i.test(url)) return null;
    try {
      return new URL(url).hostname.includes(".") ? url : null;
    } catch {
      return null;
    }
  };

  const validSocials = list(config.socials).filter((social) => {
    if (!social || social.enabled === false) return false;
    const ok = isText(social.name) && safeUrl(social.url);
    if (!ok) console.warn("Skipped social link (check name and url in js/config.js):", social);
    return ok;
  });

  const socialLink = (social, className, withDetails) => {
    const link = create("a", className);
    link.href = safeUrl(social.url);
    if (/^https?:/i.test(link.href)) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
    const mark = create("span", "social-icon");
    mark.innerHTML = icon(social.id); // trusted markup from ICONS only
    link.append(mark);

    if (withDetails) {
      const details = create("span", "social-details");
      details.append(create("span", "social-name", social.name));
      if (isText(social.username)) details.append(create("span", "social-user", social.username));
      link.append(details);
    } else {
      link.setAttribute("aria-label", social.name);
    }
    return link;
  };

  /* ---------- Render ---------- */
  function renderText() {
    setText("[data-name]", config.name);
    if (isText(config.name) && isText(config.title)) document.title = `${config.name} | ${config.title}`;
    setText("#hero-label", config.label);
    setText("#hero-description", config.description);
    setText("#about-text", config.about);
    setText("#connect-text", config.connectText);
    setText("#footer-text", config.footer && config.footer.text);

    const lines = list(config.headline).filter(isText);
    if (lines.length) {
      const spans = lines.map((line, i) =>
        create("span", i === lines.length - 1 && i > 0 ? "line accent" : "line", line)
      );
      $("#hero-headline").replaceChildren(...spans.flatMap((s, i) => (i ? [" ", s] : [s])));
    }

    const availability = config.availability;
    if (availability && availability.enabled === true && isText(availability.text)) {
      setText("#availability-text", availability.text);
      $("#availability").hidden = false;
    }
  }

  function renderPortrait() {
    const image = $("#profile-image");
    // If your photo is missing or misspelled, show the placeholder instead.
    image.addEventListener("error", () => { image.src = "assets/profile.webp"; }, { once: true });
    if (isText(config.profileImageAlt)) image.alt = config.profileImageAlt;
    if (isText(config.profileImage) && config.profileImage !== image.getAttribute("src")) {
      image.src = config.profileImage;
    }
  }

  function renderExpertise() {
    const cards = list(config.expertise)
      .filter((area) => area && isText(area.title))
      .map((area) => {
        const card = create("article", `card reveal ${area.accent === "purple" ? "card-purple" : "card-blue"}`);
        const mark = create("span", "card-icon");
        mark.innerHTML = icon(area.icon, "code");
        const skills = create("ul", "skill-list");
        list(area.skills).filter(isText).forEach((skill) => skills.append(create("li", "", skill)));
        card.append(mark, create("h3", "", area.title), skills);
        return card;
      });
    if (cards.length) $("#expertise-grid").replaceChildren(...cards);
  }

  function renderSocials() {
    $("#social-list").replaceChildren(
      ...validSocials.map((social) => {
        const item = create("li");
        item.append(socialLink(social, "social-card", true));
        return item;
      })
    );
    if (!config.footer || config.footer.showSocials !== false) {
      $("#footer-socials").replaceChildren(
        ...validSocials.map((social) => socialLink(social, "footer-link", false))
      );
    }
  }

  /* ---------- Interactions ---------- */
  function setupMenu() {
    const toggle = $("#menu-toggle");
    const menu = $("#nav-menu");
    const setOpen = (open) => {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      menu.classList.toggle("is-open", open);
    };
    toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
    menu.addEventListener("click", (event) => { if (event.target.closest("a")) setOpen(false); });
    document.addEventListener("click", (event) => { if (!event.target.closest(".nav")) setOpen(false); });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menu.classList.contains("is-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function setupReveal() {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }),
      { threshold: 0.12 }
    );
    document.documentElement.classList.add("motion");
    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
  }

  renderText();
  renderPortrait();
  renderExpertise();
  renderSocials();
  setupMenu();
  setupReveal();
})();
