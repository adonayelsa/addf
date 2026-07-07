/* =========================================================
   ADONAY MICHALE — Portfolio  script.js
   Vanilla JS · theme toggle · scroll reveal · journey
   timeline · progress · certificates search/filter ·
   lazy load · lightbox · PDF viewer · form · fallback
   ========================================================= */
(function () {
  "use strict";

  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));

  /* ---------- Graceful image fallback ---------- */
  const FALLBACK = "assets/images/placeholder.svg";
  $$("img[data-fallback]").forEach((img) => {
    img.addEventListener("error", function handle() {
      img.removeEventListener("error", handle);
      img.src = FALLBACK;
    });
  });

  /* ---------- Theme toggle (dark default, persisted) ---------- */
  const root = document.documentElement;
  const saved = localStorage.getItem("theme");
  if (saved === "light" || saved === "dark") root.setAttribute("data-theme", saved);
  const themeBtn = $(".theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
    });
  }

  /* ---------- Sticky nav shadow ---------- */
  const nav = $(".nav");
  const onScroll = () => nav && nav.classList.toggle("scrolled", window.scrollY > 20);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile nav ---------- */
  const toggle = $(".nav-toggle");
  const links = $(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
    });
    $$("a", links).forEach((a) =>
      a.addEventListener("click", () => {
        links.classList.remove("open");
        toggle.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      })
    );
  }

  /* ---------- Active page indicator ---------- */
  const current = location.pathname.split("/").pop() || "index.html";
  $$(".nav-links a").forEach((a) => {
    const href = a.getAttribute("href");
    if (href === current || (current === "index.html" && href === "index.html")) {
      a.classList.add("active");
      a.setAttribute("aria-current", "page");
    }
  });

  /* ---------- Scroll reveal ---------- */
  const revealEls = $$(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  /* ---------- Progress bars (Current Learning) ---------- */
  const bars = $$(".progress-fill[data-pct]");
  if ("IntersectionObserver" in window && bars.length) {
    const bio = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.style.width = e.target.dataset.pct + "%";
            bio.unobserve(e.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    bars.forEach((b) => bio.observe(b));
  } else {
    bars.forEach((b) => (b.style.width = b.dataset.pct + "%"));
  }

  /* ---------- The Journey timeline animation ---------- */
  const journey = $(".journey");
  if (journey) {
    const progress = $(".journey-progress", journey);
    const glow = $(".journey-glow", journey);
    const steps = $$(".journey-step", journey);

    // Light each step as it enters view
    if ("IntersectionObserver" in window) {
      const jio = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) e.target.classList.add("lit");
          });
        },
        { threshold: 0.35 }
      );
      steps.forEach((s) => jio.observe(s));
    } else {
      steps.forEach((s) => s.classList.add("lit"));
    }

    // Draw the glowing path as the user scrolls through it
    const updatePath = () => {
      const rect = journey.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = rect.height;
      const passed = vh * 0.5 - rect.top;
      let ratio = passed / total;
      ratio = Math.max(0, Math.min(1, ratio));
      if (progress) progress.style.height = ratio * 100 + "%";
      if (glow) {
        glow.style.top = ratio * 100 + "%";
        if (ratio > 0.02 && ratio < 0.99) glow.style.opacity = "1";
        else glow.style.opacity = "0";
      }
    };
    window.addEventListener("scroll", updatePath, { passive: true });
    window.addEventListener("resize", updatePath);
    journey.classList.add("in-view");
    updatePath();
  }

  /* ---------- Generic lightbox (gallery + certificates) ---------- */
  const zoomables = $$(".zoomable");
  const lightbox = $("#lightbox");
  if (zoomables.length && lightbox) {
    const lbMedia = $("#lightbox-media");
    const lbCap = $("#lightbox-caption");
    let items = [];
    let index = 0;

    zoomables.forEach((z, i) => {
      z.addEventListener("click", () => open(i));
      z.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open(i);
        }
      });
    });

    const build = (i) => {
      index = (i + items.length) % items.length;
      const it = items[index];
      lbMedia.innerHTML = "";
      let el;
      if (it.type === "video") {
        el = document.createElement("video");
        el.src = it.full; el.controls = true; el.autoplay = true;
      } else {
        el = document.createElement("img");
        el.src = it.full; el.alt = it.caption || "";
      }
      lbMedia.appendChild(el);
      lbCap.textContent = it.caption || "";
    };
    const open = (i) => {
      items = zoomables.map((z) => ({
        full: z.dataset.full || (z.querySelector("img") || {}).src || "",
        caption: z.dataset.caption || (z.querySelector("img") || {}).alt || "",
        type: z.dataset.type || "image",
      }));
      build(i);
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      $(".lightbox-close", lightbox).focus();
    };
    const close = () => {
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      lbMedia.innerHTML = "";
    };
    $(".lightbox-close", lightbox).addEventListener("click", close);
    $(".lightbox-prev", lightbox).addEventListener("click", () => build(index - 1));
    $(".lightbox-next", lightbox).addEventListener("click", () => build(index + 1));
    lightbox.addEventListener("click", (e) => { if (e.target === lightbox) close(); });
    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") build(index - 1);
      if (e.key === "ArrowRight") build(index + 1);
    });
  }

  /* ---------- Certificates search + filter ---------- */
  const certGrid = $("#cert-grid");
  if (certGrid) {
    const cards = $$(".cert-card", certGrid);
    const search = $("#cert-search");
    const chips = $$(".filter-chip");
    const empty = $("#cert-empty");
    let activeCat = "all";

    const apply = () => {
      const q = (search ? search.value : "").trim().toLowerCase();
      let shown = 0;
      cards.forEach((card) => {
        const title = (card.dataset.title || "").toLowerCase();
        const issuer = (card.dataset.issuer || "").toLowerCase();
        const cat = card.dataset.category || "";
        const matchCat = activeCat === "all" || cat === activeCat;
        const matchQ = !q || title.includes(q) || issuer.includes(q);
        const ok = matchCat && matchQ;
        card.style.display = ok ? "" : "none";
        if (ok) shown++;
      });
      if (empty) empty.style.display = shown ? "none" : "block";
    };

    if (search) search.addEventListener("input", apply);
    chips.forEach((chip) =>
      chip.addEventListener("click", () => {
        chips.forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        activeCat = chip.dataset.filter || "all";
        apply();
      })
    );
    apply();
  }

  /* ---------- PDF viewer graceful handling ---------- */
  $$("iframe.pdf-frame[data-src]").forEach((frame) => {
    // Lazy-embed the PDF only when its section is near the viewport
    if ("IntersectionObserver" in window) {
      const po = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              frame.src = frame.dataset.src;
              po.unobserve(frame);
            }
          });
        },
        { threshold: 0.1 }
      );
      po.observe(frame);
    } else {
      frame.src = frame.dataset.src;
    }
  });

  /* ---------- Contact form validation ---------- */
  const form = $("#contact-form");
  if (form) {
    const alert = $("#form-alert");
    const setInvalid = (field, invalid) =>
      field.closest(".field").classList.toggle("invalid", invalid);
    const validators = {
      name: (v) => v.trim().length >= 2 || "Please enter your name.",
      email: (v) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || "Please enter a valid email address.",
      message: (v) => v.trim().length >= 10 || "Message must be at least 10 characters.",
    };
    Object.keys(validators).forEach((name) => {
      const input = form.elements[name];
      if (!input) return;
      input.addEventListener("blur", () =>
        setInvalid(input, validators[name](input.value) !== true)
      );
      input.addEventListener("input", () => {
        if (input.closest(".field").classList.contains("invalid"))
          setInvalid(input, validators[name](input.value) !== true);
      });
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let ok = true;
      Object.keys(validators).forEach((name) => {
        const input = form.elements[name];
        const invalid = validators[name](input.value) !== true;
        setInvalid(input, invalid);
        if (invalid) ok = false;
      });
      if (!ok) {
        alert.className = "form-alert";
        alert.textContent = "";
        ($(".field.invalid input, .field.invalid textarea") || form).focus();
        return;
      }
      // Demo mode — wire to Formspree / backend when ready.
      alert.className = "form-alert show";
      alert.textContent = "Thank you! Your message has been sent. I will reply soon.";
      form.reset();
    });
  }

  /* ---------- Smooth scroll for in-page anchors ---------- */
  $$('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
})();
