/* ============================================================
   HOW TO EDIT THIS FILE
   - Each feature has its own labelled block below, e.g.
     "Scroll reveal", "Count-up stats", "Contact form".
   - To change the email the form writes to, search for
     "codesurya.io@gmail.com" and replace it.
   - To make animations faster or slower, change the numbers
     marked in the comments (they are in milliseconds).
   - You do not need to touch this file to change text or
     colours — those live in index.html and style.css.
   ============================================================ */

/* Tell CSS that JavaScript is available.
   Without JS, all content stays visible (no hidden sections). */
document.documentElement.classList.add("js");

var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

/* ---------- Mobile menu ---------- */
var menuBtn = document.getElementById("menuBtn");
var pillNav = document.getElementById("pillNav");

menuBtn.addEventListener("click", function () {
  var isOpen = pillNav.classList.toggle("open");
  menuBtn.classList.toggle("open", isOpen);
  menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
  menuBtn.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

/* Close the menu after tapping a link */
pillNav.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    pillNav.classList.remove("open");
    menuBtn.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

/* ---------- Scroll reveal ----------
   Elements with class "reveal" fade up when they enter the screen. */
var revealItems = document.querySelectorAll(".reveal");

if (reduceMotion || !("IntersectionObserver" in window)) {
  revealItems.forEach(function (item) { item.classList.add("in"); });
} else {
  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

  revealItems.forEach(function (item) { revealObserver.observe(item); });
}

/* ---------- Statement: words light up one by one on scroll ---------- */
var statement = document.getElementById("statement");

if (statement) {
  var words = statement.textContent.trim().split(/\s+/);
  statement.innerHTML = words.map(function (word) {
    return '<span class="word">' + word + "</span>";
  }).join(" ");

  var wordSpans = statement.querySelectorAll(".word");

  if (reduceMotion) {
    wordSpans.forEach(function (span) { span.classList.add("on"); });
  } else {
    /* As the statement scrolls through the screen, more words turn on. */
    var ticking = false;
    function updateStatement() {
      var rect = statement.getBoundingClientRect();
      var progress = (window.innerHeight * 0.85 - rect.top) / (rect.height + window.innerHeight * 0.35);
      progress = Math.max(0, Math.min(1, progress));
      var onCount = Math.floor(progress * wordSpans.length);
      wordSpans.forEach(function (span, index) {
        span.classList.toggle("on", index < onCount);
      });
      ticking = false;
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(updateStatement); }
    }, { passive: true });
    updateStatement();
  }
}

/* ---------- Count-up stats ---------- */
var counters = document.querySelectorAll(".count");

function runCounter(el) {
  var target = parseInt(el.getAttribute("data-count"), 10);
  if (reduceMotion) { el.textContent = target; return; }
  var start = null;
  var duration = 1600; /* milliseconds — bigger number = slower count */
  function step(now) {
    if (!start) start = now;
    var progress = Math.min(1, (now - start) / duration);
    var eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(target * eased);
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

if ("IntersectionObserver" in window) {
  var countObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        runCounter(entry.target);
        countObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(function (el) { countObserver.observe(el); });
} else {
  counters.forEach(runCounter);
}

/* ---------- Chrome blob follows the mouse a little (desktop) ---------- */
var blob = document.getElementById("chromeBlob");

if (blob && finePointer && !reduceMotion) {
  var blobX = 0, blobY = 0, targetX = 0, targetY = 0;
  document.querySelector(".hero").addEventListener("mousemove", function (event) {
    targetX = (event.clientX / window.innerWidth - 0.5) * 44;
    targetY = (event.clientY / window.innerHeight - 0.5) * 22;
  });
  (function moveBlob() {
    blobX += (targetX - blobX) * 0.045;
    blobY += (targetY - blobY) * 0.045;
    var breathe = 1 + Math.sin(Date.now() / 2600) * 0.022;
    var sway = Math.sin(Date.now() / 3400) * 1.4;
    var scrollLift = Math.min(window.scrollY, window.innerHeight) * 0.14;
    blob.style.transform = "translateX(calc(-50% + " + blobX + "px)) translateY(" + (blobY + scrollLift) + "px) rotate(" + sway + "deg) scale(" + breathe + ")";
    requestAnimationFrame(moveBlob);
  })();
}

/* ---------- Custom cursor dot + ring (desktop only) ---------- */
if (finePointer && !reduceMotion) {
  document.body.classList.add("cursor-on");
  var dot = document.querySelector(".cursor-dot");
  var ring = document.querySelector(".cursor-ring");
  var mouseX = -100, mouseY = -100, ringX = -100, ringY = -100;

  window.addEventListener("mousemove", function (event) {
    mouseX = event.clientX;
    mouseY = event.clientY;
    dot.style.transform = "translate(" + (mouseX - 3) + "px," + (mouseY - 3) + "px)";
  }, { passive: true });

  (function moveRing() {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    var half = ring.offsetWidth / 2;
    ring.style.transform = "translate(" + (ringX - half) + "px," + (ringY - half) + "px)";
    requestAnimationFrame(moveRing);
  })();

  /* Ring grows over anything clickable */
  document.querySelectorAll("a, button, input, textarea, .faq-question").forEach(function (el) {
    el.addEventListener("mouseenter", function () { document.body.classList.add("cursor-grow"); });
    el.addEventListener("mouseleave", function () { document.body.classList.remove("cursor-grow"); });
  });
}

/* ---------- Magnetic pill buttons (desktop only) ---------- */
if (finePointer && !reduceMotion) {
  document.querySelectorAll(".magnetic").forEach(function (btn) {
    btn.addEventListener("mousemove", function (event) {
      var rect = btn.getBoundingClientRect();
      var x = event.clientX - rect.left - rect.width / 2;
      var y = event.clientY - rect.top - rect.height / 2;
      btn.style.transform = "translate(" + x * 0.22 + "px," + y * 0.32 + "px)";
    });
    btn.addEventListener("mouseleave", function () {
      btn.style.transform = "";
    });
  });
}

/* ---------- Project cards: white arrow cursor + gentle parallax ---------- */
document.querySelectorAll("[data-project]").forEach(function (card) {
  var cursor = card.querySelector(".project-cursor");
  var visual = card.querySelector(".project-visual");

  if (finePointer && !reduceMotion) {
    card.addEventListener("mousemove", function (event) {
      var rect = card.getBoundingClientRect();
      cursor.style.left = (event.clientX - rect.left) + "px";
      cursor.style.top = (event.clientY - rect.top) + "px";
      card.classList.add("cursor-active");
    });
    card.addEventListener("mouseleave", function () {
      card.classList.remove("cursor-active");
    });
  }

  /* Visual drifts slowly as the card passes through the screen */
  if (!reduceMotion && visual) {
    var cardTicking = false;
    function parallax() {
      var rect = card.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        var progress = (rect.top + rect.height / 2 - window.innerHeight / 2) / window.innerHeight;
        visual.style.translate = "0 " + (progress * -26) + "px";
      }
      cardTicking = false;
    }
    window.addEventListener("scroll", function () {
      if (!cardTicking) { cardTicking = true; requestAnimationFrame(parallax); }
    }, { passive: true });
    parallax();
  }
});

/* ---------- FAQ accordion ---------- */
document.querySelectorAll(".faq-item").forEach(function (item) {
  var question = item.querySelector(".faq-question");
  var answer = item.querySelector(".faq-answer");

  question.addEventListener("click", function () {
    var isOpen = item.classList.contains("open");

    /* Close any other open answer first */
    document.querySelectorAll(".faq-item.open").forEach(function (other) {
      other.classList.remove("open");
      other.querySelector(".faq-answer").style.maxHeight = "0px";
      other.querySelector(".faq-question").setAttribute("aria-expanded", "false");
    });

    if (!isOpen) {
      item.classList.add("open");
      answer.style.maxHeight = answer.scrollHeight + "px";
      question.setAttribute("aria-expanded", "true");
    }
  });
});

/* ---------- Copy email button ---------- */
var copyBtn = document.getElementById("copyEmailBtn");
var copyFeedback = document.getElementById("copyFeedback");

copyBtn.addEventListener("click", function () {
  var email = "codesurya.io@gmail.com";
  function showCopied() {
    copyFeedback.textContent = "Email copied";
    setTimeout(function () { copyFeedback.textContent = ""; }, 2600);
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(email).then(showCopied, function () {
      copyFeedback.textContent = email;
    });
  } else {
    copyFeedback.textContent = email;
  }
});

/* ---------- Contact form ----------
   Validates the fields, then opens the visitor's email app
   with the message filled in. Nothing is sent to a server. */
var form = document.getElementById("contactForm");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  var name = document.getElementById("fieldName").value.trim();
  var email = document.getElementById("fieldEmail").value.trim();
  var message = document.getElementById("fieldMessage").value.trim();

  var errorName = document.getElementById("errorName");
  var errorEmail = document.getElementById("errorEmail");
  var errorMessage = document.getElementById("errorMessage");
  errorName.textContent = "";
  errorEmail.textContent = "";
  errorMessage.textContent = "";

  var valid = true;
  if (name.length < 2) {
    errorName.textContent = "Please enter your name.";
    valid = false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errorEmail.textContent = "Please enter a valid email address.";
    valid = false;
  }
  if (message.length < 10) {
    errorMessage.textContent = "Please write a few words about the opportunity (at least 10 characters).";
    valid = false;
  }
  if (!valid) return;

  var subject = encodeURIComponent("Portfolio enquiry from " + name);
  var body = encodeURIComponent(message + "\n\n— " + name + " (" + email + ")");
  window.location.href = "mailto:codesurya.io@gmail.com?subject=" + subject + "&body=" + body;
});

/* ============================================================
   3D DEPTH SYSTEM
   Scroll-linked perspective, tilt cards, phone showcase.
   Only transform/opacity are animated, so it stays smooth.
   ============================================================ */

/* ---------- Tilt cards: lean toward the mouse, glare follows ---------- */
if (finePointer && !reduceMotion) {
  document.querySelectorAll(".tilt-card").forEach(function (card) {
    card.addEventListener("mousemove", function (event) {
      var rect = card.getBoundingClientRect();
      var px = (event.clientX - rect.left) / rect.width;
      var py = (event.clientY - rect.top) / rect.height;
      card.classList.add("tilting");
      card.style.transition = "transform 0.12s ease-out";
      card.style.transform = "perspective(950px) rotateX(" + ((0.5 - py) * 11) + "deg) rotateY(" + ((px - 0.5) * 13) + "deg) translateY(-6px)";
      card.style.setProperty("--mx", (px * 100) + "%");
      card.style.setProperty("--my", (py * 100) + "%");
    });
    card.addEventListener("mouseleave", function () {
      card.classList.remove("tilting");
      card.style.transition = "transform 0.55s cubic-bezier(0.22,1,0.36,1)";
      card.style.transform = "";
    });
  });

  /* Project cards tilt gently too (their text sits at translateZ depth) */
  document.querySelectorAll("[data-project]").forEach(function (card) {
    card.addEventListener("mousemove", function (event) {
      var rect = card.getBoundingClientRect();
      var px = (event.clientX - rect.left) / rect.width;
      var py = (event.clientY - rect.top) / rect.height;
      card.dataset.tiltX = ((0.5 - py) * 4).toFixed(2);
      card.dataset.tiltY = ((px - 0.5) * 5).toFixed(2);
    });
    card.addEventListener("mouseleave", function () {
      card.dataset.tiltX = "0";
      card.dataset.tiltY = "0";
    });
  });
}

/* ---------- Phone showcase: screen states cycle scan -> booked -> break ---------- */
var phoneStates = document.querySelectorAll(".phone-state");
var phoneDots = document.querySelectorAll(".phone-dots span");
if (phoneStates.length && !reduceMotion) {
  var stateIndex = 0;
  var phoneVisible = false;
  function showState(next) {
    phoneStates[stateIndex].classList.remove("is-on");
    phoneDots[stateIndex].classList.remove("is-on");
    stateIndex = next % phoneStates.length;
    phoneStates[stateIndex].classList.add("is-on");
    phoneDots[stateIndex].classList.add("is-on");
  }
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      phoneVisible = entries[0].isIntersecting;
    }, { threshold: 0.25 }).observe(document.getElementById("phoneStage"));
  } else {
    phoneVisible = true;
  }
  setInterval(function () {
    if (phoneVisible && !document.hidden) showState(stateIndex + 1);
  }, 2100); /* milliseconds per phone screen */
}

/* ---------- Scroll-linked 3D: tilt eases with scroll position ---------- */
if (!reduceMotion) {
  var depthItems = document.querySelectorAll("[data-depth]");
  var watermark = document.querySelector("[data-parallax]");
  var showcasePhone = document.getElementById("showcasePhone");
  var phoneStage = document.getElementById("phoneStage");
  var glassChips = document.querySelectorAll(".glass-chip");
  var heroTitle = document.querySelector(".hero-title");
  var heroSide = document.querySelector(".hero-side");
  var heroBottom = document.querySelector(".hero-bottom");
  var touchCards = finePointer ? [] : document.querySelectorAll(".tilt-card");
  var depthTicking = false;

  /* 0 when the element is below the screen, 1 when settled in view */
  function enterProgress(rect) {
    var start = window.innerHeight * 1.02;
    var end = window.innerHeight * 0.52;
    return Math.max(0, Math.min(1, (start - rect.top) / (start - end)));
  }

  function updateDepth() {
    depthTicking = false;
    var vh = window.innerHeight;

    /* Headings rise tilted back; project cards unfold in 3D */
    depthItems.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.bottom < -80 || rect.top > vh + 80) return;
      var p = enterProgress(rect);
      var ease = 1 - Math.pow(1 - p, 3);
      if (el.dataset.depth === "heading") {
        el.style.opacity = 0.2 + ease * 0.8;
        el.style.transform = "perspective(1000px) rotateX(" + ((1 - ease) * 24) + "deg) translateY(" + ((1 - ease) * 56) + "px)";
        el.style.transformOrigin = "center bottom";
      } else {
        var tiltX = parseFloat(el.dataset.tiltX || 0);
        var tiltY = parseFloat(el.dataset.tiltY || 0);
        el.style.opacity = 0.35 + ease * 0.65;
        el.style.transform = "perspective(1300px) rotateX(" + ((1 - ease) * 11 + tiltX) + "deg) rotateY(" + tiltY + "deg) translateY(" + ((1 - ease) * 70) + "px) scale(" + (0.94 + ease * 0.06) + ")";
        el.style.transformOrigin = "center bottom";
      }
    });

    /* Phone rotates from -28deg to flat as it reaches centre screen;
       glass chips drift at different speeds for parallax depth */
    if (showcasePhone && phoneStage) {
      var stageRect = phoneStage.getBoundingClientRect();
      if (stageRect.bottom > 0 && stageRect.top < vh) {
        var centre = (stageRect.top + stageRect.height / 2 - vh / 2) / vh; /* -0.5..0.5 near centre */
        var settle = Math.max(0, Math.min(1, 1 - Math.abs(centre) * 1.7));
        var easePhone = 1 - Math.pow(1 - settle, 3);
        showcasePhone.style.transform =
          "rotateY(" + ((1 - easePhone) * -30 + centre * 10) + "deg)" +
          " rotateX(" + ((1 - easePhone) * 12) + "deg)" +
          " translateY(" + ((1 - easePhone) * 80) + "px)" +
          " scale(" + (0.92 + easePhone * 0.08) + ")";
        glassChips.forEach(function (chip) {
          var speed = parseFloat(chip.dataset.chip || 1);
          chip.style.transform = "translateY(" + (centre * speed * 90) + "px) translateZ(60px)";
        });
      }
    }

    /* Watermark drifts slower than the page */
    if (watermark) {
      var wRect = watermark.parentElement.getBoundingClientRect();
      if (wRect.bottom > 0 && wRect.top < vh) {
        var wCentre = (wRect.top + wRect.height / 2 - vh / 2) / vh;
        watermark.style.transform = "translateX(-50%) translateY(" + (wCentre * 90) + "px)";
      }
    }

    /* Hero layers separate at different speeds while scrolling away */
    var scrollY = window.scrollY;
    if (scrollY < vh) {
      if (heroTitle) heroTitle.style.transform = "translateY(" + (scrollY * 0.2) + "px)";
      if (heroSide) heroSide.style.transform = "translateY(" + (scrollY * 0.11) + "px)";
      if (heroBottom) heroBottom.style.transform = "translateY(" + (scrollY * 0.05) + "px)";
    }

    /* Touch devices: cards tilt gently based on scroll position instead */
    touchCards.forEach(function (card) {
      var rect = card.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > vh) return;
      var offset = (rect.top + rect.height / 2 - vh / 2) / vh;
      card.style.transform = "perspective(950px) rotateX(" + (offset * -7) + "deg)";
    });
  }

  window.addEventListener("scroll", function () {
    if (!depthTicking) { depthTicking = true; requestAnimationFrame(updateDepth); }
  }, { passive: true });
  window.addEventListener("resize", updateDepth, { passive: true });
  /* Project-card mouse tilt needs a repaint even without scrolling */
  if (finePointer) {
    document.querySelectorAll("[data-project]").forEach(function (card) {
      card.addEventListener("mousemove", function () {
        if (!depthTicking) { depthTicking = true; requestAnimationFrame(updateDepth); }
      });
    });
  }
  updateDepth();
}
