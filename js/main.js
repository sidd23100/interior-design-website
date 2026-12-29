/* Rendering and interactions: navigation, services, portfolio, slider, form. */
(() => {
  "use strict";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------- Static images ---------- */
  $$("[data-img]").forEach(img => {
    const d = IMAGES[img.dataset.img];
    img.alt = d.alt;
    img.src = d.src;
  });

  /* ---------- Business details ---------- */
  $$("[data-config]").forEach(el => el.textContent = CONFIG[el.dataset.config]);
  $$("[data-tel]").forEach(a => { a.href = "tel:" + CONFIG.phoneLink; a.textContent = CONFIG.phoneDisplay; });
  $$("[data-mail]").forEach(a => { a.href = "mailto:" + CONFIG.email; a.textContent = CONFIG.email; });
  $("[data-whatsapp]").href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent("Hello, I would like to discuss an interior project.")}`;
  $$("[data-social]").forEach(ul => ul.innerHTML = Object.entries(CONFIG.social)
    .map(([n, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${n}</a></li>`).join(""));
  $("#hours").innerHTML = CONFIG.hours.map(([d, h]) => `<p>${d}: ${h}</p>`).join("");
  $("#year").textContent = new Date().getFullYear();
  $("#services-areas").textContent = CONFIG.servicesAreas

  /* ---------- Lists ---------- */
  const pairs = a => a.map(([t, d], i) => `<li data-reveal="up" style="--i:${i}"><h3>${t}</h3><p>${d}</p></li>`).join("");
  $("#highlights").innerHTML = pairs(HIGHLIGHTS);
  $("#timeline").innerHTML = pairs(PROCESS);
  $("#reasons").innerHTML = pairs(REASONS);

  /* ---------- Services ---------- */
  $("#serviceList").innerHTML = SERVICES.map((s, i) => `
    <li class="service" id="service-${s.id}" data-index="${i}" data-reveal="up">
      <img src="${s.image}" alt="${s.alt}" loading="lazy" width="1000" height="750">
      <div>
        <h3>${s.title}</h3>
        <p>${s.text}</p>
        <div class="more" id="more-${s.id}"><div>
          <p>${s.detail}</p>
          <a href="#contact" data-service="${s.title}">Ask about this service</a>
        </div></div>
        <button class="learn" aria-expanded="false" aria-controls="more-${s.id}">Learn More</button>
      </div>
    </li>`).join("");

  const preview = $("#servicePreview");
  const showPreview = i => { preview.src = SERVICES[i].image; };
  showPreview(0);

  const setService = (li, open) => {
    li.classList.toggle("open", open);
    const b = $(".learn", li);
    b.setAttribute("aria-expanded", open);
    b.textContent = open ? "Show less" : "Learn More";
  };
  $("#serviceList").addEventListener("click", e => {
    const b = e.target.closest(".learn");
    if (b) { const li = b.closest(".service"); setService(li, !li.classList.contains("open")); showPreview(li.dataset.index); }
  });
  ["pointerover", "focusin"].forEach(type => $("#serviceList").addEventListener(type, e => {
    const li = e.target.closest(".service");
    if (li) showPreview(li.dataset.index);
  }));

  $("#footerServices").innerHTML = SERVICES.map(s => `<a href="#service-${s.id}">${s.title}</a>`).join("");
  $("#service").insertAdjacentHTML("beforeend", SERVICES.map(s => `<option>${s.title}</option>`).join(""));

  /* Preselect the service when arriving from a "Ask about this service" link */
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-service]");
    if (a) $("#service").value = a.dataset.service;
  });

  /* ---------- Portfolio ---------- */
  const gallery = $("#gallery");
  $("#filters").innerHTML = FILTERS.map((f, i) => `<button aria-pressed="${i === 0}" data-filter="${f}">${f}</button>`).join("");

  const renderProjects = filter => {
    const list = projects.filter(p => filter === FILTERS[0] || p.tags.includes(filter));
    gallery.innerHTML = list.map((p, i) => `
      <button class="project" data-id="${p.id}" style="--i:${i}; --ratio:${p.ratio}">
        <span class="project-img"><img src="${p.image}" alt="${p.alt}" loading="lazy"><span class="overlay">View project</span></span>
        <span class="project-name">${p.title}</span>
        <span class="project-cat">${p.category}</span>
      </button>`).join("");
    $("#filterStatus").textContent = `${list.length} projects shown`;
  };
  renderProjects(FILTERS[0]);

  $("#filters").addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    $$("#filters button").forEach(x => x.setAttribute("aria-pressed", x === b));
    renderProjects(b.dataset.filter);
  });

  /* ---------- Project modal ---------- */
  const modal = $("#modal");
  gallery.addEventListener("click", e => {
    const card = e.target.closest(".project");
    if (!card) return;
    const p = projects.find(x => x.id === +card.dataset.id);
    Object.assign($("#modalImg"), { src: p.image, alt: p.alt });
    $("#modalTitle").textContent = p.title;
    $("#modalDesc").textContent = p.description;
    $("#modalCat").textContent = p.category;
    $("#modalArea").textContent = p.area;
    $("#modalTime").textContent = p.timeline;
    modal.showModal();
    modal.scrollTop = 0;
    document.body.classList.add("locked");
  });
  const closeModal = () => {
    modal.classList.add("closing");
    setTimeout(() => { modal.classList.remove("closing"); modal.close(); }, 220);
  };
  $("#modalClose").addEventListener("click", closeModal);
  $("#modalCta").addEventListener("click", closeModal);
  modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
  modal.addEventListener("cancel", e => { e.preventDefault(); closeModal(); });
  modal.addEventListener("close", () => document.body.classList.remove("locked"));

  /* ---------- Testimonials slider ---------- */
  const track = $("#track");
  track.innerHTML = testimonials.map(t => `
    <figure class="quote">
      <p class="stars" role="img" aria-label="${t.rating} out of 5 stars">${"★".repeat(t.rating)}${"☆".repeat(5 - t.rating)}</p>
      <blockquote>${t.text}</blockquote>
      <figcaption><strong>${t.name}</strong><span>${t.project}</span></figcaption>
    </figure>`).join("");
  let slide = 0;
  const go = n => {
    slide = (n + testimonials.length) % testimonials.length;
    track.style.transform = `translateX(-${slide * 100}%)`;
    $$(".quote").forEach((q, i) => q.inert = i !== slide);
    $("#count").textContent = `${slide + 1} of ${testimonials.length}`;
  };
  go(0);
  $("#prev").addEventListener("click", () => go(slide - 1));
  $("#next").addEventListener("click", () => go(slide + 1));
  let startX = null;
  track.addEventListener("touchstart", e => startX = e.touches[0].clientX, { passive: true });
  track.addEventListener("touchend", e => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) go(slide + (dx < 0 ? 1 : -1));
  });

  /* ---------- Navigation ---------- */
  const nav = $("#nav"), burger = $("#burger"), menu = $("#menu");
  const setMenu = open => {
    nav.classList.toggle("menu-open", open);
    document.body.classList.toggle("locked", open);
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  burger.addEventListener("click", () => setMenu(!nav.classList.contains("menu-open")));
  menu.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && nav.classList.contains("menu-open")) { setMenu(false); burger.focus(); }
  });
  matchMedia("(min-width: 1121px)").addEventListener("change", () => setMenu(false));

  const links = $$(".menu ul a");
  const sections = links.map(a => $(a.getAttribute("href")));
  const onScroll = () => {
    nav.classList.toggle("solid", scrollY > 40);
    let current = 0;
    sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= innerHeight * 0.4) current = i; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) current = sections.length - 1;
    links.forEach((a, i) => i === current ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Contact form ---------- */
  const form = $("#form"), status = $("#status");
  const rules = {
    name: v => v.length >= 2 || "Enter your full name.",
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || "Enter an email like name@example.com.",
    phone: v => (/^\+?[\d\s()-]+$/.test(v) && v.replace(/\D/g, "").length >= 10 && v.replace(/\D/g, "").length <= 15) || "Enter a phone number with 10 to 15 digits.",
    service: v => !!v || "Choose a service.",
    location: v => v.length >= 2 || "Enter the city or area.",
    budget: v => !!v || "Choose a budget range.",
    message: v => v.length >= 10 || "Tell us a little more (at least 10 characters)."
  };
  const validate = el => {
    const result = rules[el.name](el.value.trim());
    const ok = result === true;
    el.setAttribute("aria-invalid", !ok);
    el.setAttribute("aria-describedby", el.id + "-error");
    $(`#${el.id}-error`).textContent = ok ? "" : result;
    return ok;
  };
  const fields = Object.keys(rules).map(n => form.elements[n]);
  fields.forEach(el => {
    el.addEventListener("blur", () => { if (el.value) validate(el); });
    el.addEventListener("input", () => { if (el.getAttribute("aria-invalid") === "true") validate(el); });
  });

  /* Single place to connect a backend or form service: set CONFIG.formEndpoint */
  async function submitInquiry(data) {
    if (!CONFIG.formEndpoint) return false;          // demo mode: nothing is sent
    const res = await fetch(CONFIG.formEndpoint, { method: "POST", body: data, headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error(res.status);
    return true;
  }

  form.addEventListener("submit", async e => {
    e.preventDefault();
    status.className = "status";
    status.textContent = "";
    const invalid = fields.filter(el => !validate(el));
    if (invalid.length) { invalid[0].focus(); return; }
    const button = $("button[type=submit]", form);
    button.disabled = true;
    try {
      const sent = await submitInquiry(new FormData(form));
      status.textContent = sent
        ? "Inquiry sent. We'll be in touch soon."
        : "Your details look complete. This demo isn't connected to a form service yet, so nothing was sent. Please use WhatsApp or email.";
      status.classList.add("ok");
      if (sent) form.reset();
    } catch {
      status.textContent = "Your inquiry didn't go through. Please try again, or contact us on WhatsApp.";
      status.classList.add("fail");
    }
    button.disabled = false;
  });
})();
