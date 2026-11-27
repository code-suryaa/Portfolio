/* ============================================================
   Surya Pratap Singh — Portfolio scripts (script.js)
   GLASS UI version — every button has a modern click effect.
   ------------------------------------------------------------
   WHAT THIS FILE DOES:
   1. Mobile menu — open / close on phones
   2. Theme toggle — dark glass (default) / light glass, remembered
   3. Press effect — every .btn / .icon-btn scales down briefly
     when clicked, so it feels tactile and modern
   4. Tilt effect — hero glass card tilts a little with the mouse
     (desktop only, turns off on touch / small screens)
   5. Copy email — copy + toast message
   6. Contact form — opens visitor's email app (no data stored)
   7. Footer year

   SECURITY:
   - No passwords, keys or secrets here.
   - External links in index.html use https:// + rel="noopener".
   - The form sends nothing to a server.
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {

  /* ---------- 1. MOBILE MENU ---------- */
  const menuBtn = document.getElementById("menu-btn");
  const nav = document.getElementById("main-nav");
  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
      menuBtn.textContent = isOpen ? "✕" : "☰";
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.textContent = "☰";
      });
    });
  }

  /* ---------- 2. THEME TOGGLE ---------- */
  // Default is dark glass (data-theme="dark" in index.html).
  const themeBtn = document.getElementById("theme-btn");
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("surya-theme");
  if (savedTheme) root.setAttribute("data-theme", savedTheme);

  function updateThemeButton() {
    if (!themeBtn) return;
    const isDark = root.getAttribute("data-theme") === "dark";
    themeBtn.textContent = isDark ? "☀️" : "🌙";
    themeBtn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  }
  updateThemeButton();

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      localStorage.setItem("surya-theme", next);
      updateThemeButton();
    });
  }

  /* ---------- 3. PRESS EFFECT FOR EVERY BUTTON ---------- */
  // CSS already does :active scale, this adds a tiny JS press
  // so even keyboard / touch clicks feel the same.
  document.querySelectorAll(".btn, .icon-btn, .contact-list a").forEach((el) => {
    el.addEventListener("pointerdown", () => { el.style.transform = "scale(0.96)"; });
    el.addEventListener("pointerup", () => { el.style.transform = ""; });
    el.addEventListener("pointerleave", () => { el.style.transform = ""; });
  });

  /* ---------- 4. TILT EFFECT — hero glass card ---------- */
  // Only on desktop with a mouse. On mobile it does nothing,
  // so it never breaks the layout.
  const tiltCard = document.getElementById("tilt-card");
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  if (tiltCard && finePointer) {
    tiltCard.addEventListener("mousemove", (e) => {
      const r = tiltCard.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;   // -0.5 to +0.5
      const y = (e.clientY - r.top) / r.height - 0.5;
      // Small tilt: max 4 degrees. Keep it subtle and premium.
      tiltCard.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-4px)`;
    });
    tiltCard.addEventListener("mouseleave", () => {
      tiltCard.style.transform = "";
    });
  }

  /* ---------- 5. COPY EMAIL + TOAST ---------- */
  const copyBtn = document.getElementById("copy-email-btn");
  const toast = document.getElementById("toast");
  const EMAIL = "codesurya.io@gmail.com";

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2500);
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(EMAIL);
        showToast("Email copied to clipboard ✓");
        copyBtn.textContent = "Copied ✓";
        setTimeout(() => { copyBtn.textContent = "⧉ Copy email"; }, 2000);
      } catch (err) {
        showToast("Email: " + EMAIL);
      }
    });
  }

  /* ---------- 6. CONTACT FORM (mailto, no server) ---------- */
  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("sender-name").value.trim();
      const topic = document.getElementById("sender-topic").value;
      const message = document.getElementById("sender-msg").value.trim();
      if (!name || !message) { showToast("Please add your name and message."); return; }
      const subject = encodeURIComponent(topic + " — from " + name);
      const body = encodeURIComponent(message + "\n\n— " + name);
      window.location.href = "mailto:" + EMAIL + "?subject=" + subject + "&body=" + body;
      showToast("Opening your email app…");
    });
  }

  /* ---------- 7. FOOTER YEAR ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
