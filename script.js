/* ============================================================
   Surya Pratap Singh — Portfolio scripts (script.js)
   iOS 26 & macOS Tahoe Liquid Glass Edition
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  /* ---------- 1. MOBILE POPOVER SHEET ---------- */
  const menuBtn = document.getElementById("menu-btn");
  const mobileSheet = document.getElementById("mobile-sheet");

  function closeMobileMenu() {
    if (!menuBtn || !mobileSheet) return;
    mobileSheet.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Open menu");
  }

  if (menuBtn && mobileSheet) {
    menuBtn.addEventListener("click", () => {
      const opening = mobileSheet.hidden;
      mobileSheet.hidden = !opening;
      menuBtn.setAttribute("aria-expanded", String(opening));
      menuBtn.setAttribute("aria-label", opening ? "Close menu" : "Open menu");
    });

    mobileSheet.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("click", (event) => {
      if (!mobileSheet.hidden && !event.target.closest(".site-header")) {
        closeMobileMenu();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !mobileSheet.hidden) {
        closeMobileMenu();
        menuBtn.focus();
      }
    });
  }

  /* ---------- 2. THEME SWITCHER (DARK / LIGHT GLASS) ---------- */
  const themeBtn = document.getElementById("theme-btn");
  const root = document.documentElement;
  const metaThemeColor = document.getElementById("meta-theme-color");

  function syncThemeUI() {
    const isDark = root.getAttribute("data-theme") !== "light";
    if (themeBtn) {
      themeBtn.setAttribute("aria-checked", String(isDark));
      themeBtn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    }
    if (metaThemeColor) {
      metaThemeColor.setAttribute("content", isDark ? "#050811" : "#eef3fa");
    }
  }
  syncThemeUI();

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("surya-theme", next);
      } catch (e) {}
      syncThemeUI();
    });
  }

  /* ---------- 3. SLIDING NAV PILL INDICATOR ---------- */
  const nav = document.getElementById("main-nav");
  const navIndicator = nav ? nav.querySelector(".nav-pill-indicator") : null;
  const navLinks = nav ? Array.from(nav.querySelectorAll("a[data-section]")) : [];
  let activeNavLink = null;

  function moveNavPill(targetLink) {
    if (!nav || !navIndicator) return;
    if (!targetLink) {
      navIndicator.style.opacity = "0";
      return;
    }
    if (nav.offsetParent === null) return;
    const x = targetLink.offsetLeft;
    const w = targetLink.offsetWidth;
    navIndicator.style.width = `${w}px`;
    navIndicator.style.transform = `translateX(${x}px)`;
    navIndicator.style.opacity = "1";
  }

  function setActiveNavLink(targetLink) {
    activeNavLink = targetLink || null;
    navLinks.forEach((l) => l.classList.toggle("is-active", l === activeNavLink));
    moveNavPill(activeNavLink);
  }

  if (nav && navLinks.length) {
    navLinks.forEach((link) => {
      link.addEventListener("mouseenter", () => moveNavPill(link));
      link.addEventListener("focus", () => moveNavPill(link));
      link.addEventListener("click", () => setActiveNavLink(link));
    });

    nav.addEventListener("mouseleave", () => {
      moveNavPill(activeNavLink);
    });

    const observedSections = navLinks
      .map((l) => document.getElementById(l.dataset.section))
      .filter(Boolean);

    function updateNavFromScroll() {
      const marker = window.scrollY + window.innerHeight * 0.32;
      let current = null;
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
        current = navLinks[navLinks.length - 1] || null;
      } else {
        observedSections.forEach((sec) => {
          if (sec.offsetTop <= marker) {
            current = navLinks.find((l) => l.dataset.section === sec.id) || current;
          }
        });
      }
      if (current !== activeNavLink) {
        setActiveNavLink(current);
      }
    }

    let scrollTicking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (!scrollTicking) {
          requestAnimationFrame(() => {
            updateNavFromScroll();
            scrollTicking = false;
          });
          scrollTicking = true;
        }
      },
      { passive: true }
    );

    updateNavFromScroll();
    window.addEventListener("resize", () => moveNavPill(activeNavLink));
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => moveNavPill(activeNavLink));
    }
  }

  /* ---------- 4. CURSOR SPECULAR LIGHTING & HERO TILT ---------- */
  if (finePointer && !prefersReducedMotion) {
    document.querySelectorAll(".specular-track").forEach((surface) => {
      let rafId = null;

      surface.addEventListener("pointermove", (e) => {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          const rect = surface.getBoundingClientRect();
          const px = e.clientX - rect.left;
          const py = e.clientY - rect.top;
          surface.style.setProperty("--mx", `${px.toFixed(1)}px`);
          surface.style.setProperty("--my", `${py.toFixed(1)}px`);
          surface.style.setProperty("--spot", "1");
        });
      });

      surface.addEventListener("pointerleave", () => {
        if (rafId) cancelAnimationFrame(rafId);
        surface.style.setProperty("--spot", "0");
      });
    });

    const tiltCard = document.getElementById("tilt-card");
    if (tiltCard) {
      tiltCard.addEventListener("pointermove", (e) => {
        const r = tiltCard.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        tiltCard.style.transform = `perspective(1000px) rotateY(${(x * 5).toFixed(2)}deg) rotateX(${(-y * 5).toFixed(2)}deg) translateY(-3px)`;
      });
      tiltCard.addEventListener("pointerleave", () => {
        tiltCard.style.transform = "";
      });
    }
  }

  /* ---------- 5. TACTILE BUTTON PRESS FEEDBACK ---------- */
  document.querySelectorAll(".btn, .icon-btn, .contact-list a").forEach((el) => {
    el.addEventListener("pointerdown", () => el.classList.add("is-pressed"));
    el.addEventListener("pointerup", () => el.classList.remove("is-pressed"));
    el.addEventListener("pointerleave", () => el.classList.remove("is-pressed"));
    el.addEventListener("pointercancel", () => el.classList.remove("is-pressed"));
  });

  /* ---------- 6. INTERACTIVE QUERYNEST PREVIEW WIDGET ---------- */
  const queryPresets = {
    rag: {
      q: "“What does page 18 say about RAG?”",
      a: "Answers directly from your PDF, grounded in the source text — not guessed.",
      src: "Source: Page 18 • FastAPI + Gemini AI + RAG"
    },
    offline: {
      q: "“How does offline search work?”",
      a: "When no Gemini API key is set, QueryNest runs local TF-IDF ranking over extracted PDF pages.",
      src: "Source: Local TF-IDF Fallback • pypdf"
    },
    stack: {
      q: "“What stack powers QueryNest?”",
      a: "A FastAPI backend in Python paired with pypdf extraction, Gemini AI, RAG, and pytest tests.",
      src: "Source: FastAPI + Python + pytest"
    }
  };

  const queryChips = document.querySelectorAll(".query-chip[data-query]");
  const queryPreview = document.getElementById("query-preview");
  const queryQ = document.getElementById("query-q");
  const queryA = document.getElementById("query-a");
  const querySrc = document.getElementById("query-src");
  let queryTimer = null;

  queryChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const key = chip.dataset.query;
      const item = queryPresets[key];
      if (!item || !queryPreview || !queryQ || !queryA || !querySrc) return;

      queryChips.forEach((btn) => {
        const active = btn === chip;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });

      if (prefersReducedMotion) {
        queryQ.textContent = item.q;
        queryA.textContent = item.a;
        querySrc.textContent = item.src;
        return;
      }

      if (queryTimer) clearTimeout(queryTimer);
      queryPreview.classList.add("is-switching");
      queryTimer = setTimeout(() => {
        queryQ.textContent = item.q;
        queryA.textContent = item.a;
        querySrc.textContent = item.src;
        queryPreview.classList.remove("is-switching");
      }, 150);
    });
  });

  /* ---------- 7. SEGMENTED PROJECT FILTER ---------- */
  const filterGroup = document.getElementById("project-filter");
  const filterThumb = filterGroup ? filterGroup.querySelector(".segmented-thumb") : null;
  const filterButtons = filterGroup ? Array.from(filterGroup.querySelectorAll(".seg-btn[data-filter]")) : [];
  const projectCards = Array.from(document.querySelectorAll(".project-card[data-category]"));

  function positionSegmentedThumb(btn) {
    if (!filterGroup || !filterThumb || !btn) return;
    filterThumb.style.width = `${btn.offsetWidth}px`;
    filterThumb.style.transform = `translateX(${btn.offsetLeft}px)`;
  }

  function applyProjectFilter(filterKey, activeBtn) {
    filterButtons.forEach((btn) => {
      const isMatch = btn === activeBtn;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
    });
    positionSegmentedThumb(activeBtn);

    const visibleCards = [];
    projectCards.forEach((card) => {
      const show = filterKey === "all" || card.dataset.category === filterKey;
      card.classList.toggle("is-hidden", !show);
      card.classList.remove("is-solo", "is-entering");
      if (show) visibleCards.push(card);
    });

    if (visibleCards.length === 1) {
      visibleCards[0].classList.add("is-solo");
    }
    if (!prefersReducedMotion) {
      visibleCards.forEach((card) => {
        void card.offsetWidth;
        card.classList.add("is-entering");
      });
    }
  }

  if (filterGroup && filterButtons.length) {
    const initialFilterBtn = filterButtons.find((b) => b.classList.contains("is-active")) || filterButtons[0];
    positionSegmentedThumb(initialFilterBtn);

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => applyProjectFilter(btn.dataset.filter, btn));
    });

    window.addEventListener("resize", () => {
      const current = filterButtons.find((b) => b.classList.contains("is-active"));
      if (current) positionSegmentedThumb(current);
    });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        const current = filterButtons.find((b) => b.classList.contains("is-active"));
        if (current) positionSegmentedThumb(current);
      });
    }
  }

  /* ---------- 8. GENTLE SCROLL REVEAL ---------- */
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealTargets = document.querySelectorAll(
      ".section-head, .about-bento, .skill-card, .project-card, .timeline li, .edu-banner, .contact-grid, .faq-list details"
    );

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            el.classList.add("is-visible");
            setTimeout(() => {
              el.classList.remove("reveal-ready", "is-visible");
            }, 600);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px -20px 0px" }
    );

    revealTargets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add("is-visible");
      } else {
        el.classList.add("reveal-ready");
        revealObserver.observe(el);
      }
    });
  }

  /* ---------- 9. COPY EMAIL + DYNAMIC ISLAND TOAST ---------- */
  const copyBtn = document.getElementById("copy-email-btn");
  const copyLabel = document.getElementById("copy-email-label");
  const toast = document.getElementById("toast");
  const toastText = document.getElementById("toast-text");
  const EMAIL = "codesurya.io@gmail.com";
  let toastTimer = null;

  function showToast(message) {
    if (!toast || !toastText) return;
    toastText.textContent = message;
    toast.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(EMAIL);
        showToast("Email copied to clipboard");
        if (copyLabel) {
          copyLabel.textContent = "Copied ✓";
          setTimeout(() => {
            copyLabel.textContent = "Copy email";
          }, 2000);
        }
      } catch (err) {
        showToast("Email: " + EMAIL);
      }
    });
  }

  /* ---------- 10. CONTACT FORM (MAILTO, NO SERVER) ---------- */
  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("sender-name").value.trim();
      const topic = document.getElementById("sender-topic").value;
      const message = document.getElementById("sender-msg").value.trim();
      if (!name || !message) {
        showToast("Please add your name and message.");
        return;
      }
      const subject = encodeURIComponent(`${topic} — from ${name}`);
      const body = encodeURIComponent(`${message}\n\n— ${name}`);
      window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
      showToast("Opening your email app…");
    });
  }

  /* ---------- 11. FOOTER YEAR ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
