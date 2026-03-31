/* ========================
   NAVBAR — Scroll behavior
======================== */
const navbar = document.getElementById("navbar");
window.addEventListener(
  "scroll",
  () => {
    if (window.scrollY > 80) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  },
  { passive: true },
);

/* ========================
   SMOOTH SCROLL for nav links
======================== */
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    const offset = 80;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
    // Close mobile menu if open
    mobileMenu.classList.remove("open");
  });
});

/* ========================
   HAMBURGER / MOBILE MENU
======================== */
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");
const mobileClose = document.getElementById("mobileClose");

hamburger.addEventListener("click", () => mobileMenu.classList.add("open"));
mobileClose.addEventListener("click", () =>
  mobileMenu.classList.remove("open"),
);

/* ========================
   SCROLL REVEAL
======================== */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger children in grids
        const el = entry.target;
        setTimeout(() => el.classList.add("visible"), 0);
        revealObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
);

document.querySelectorAll(".reveal").forEach((el, i) => {
  // Add stagger delay for grid siblings
  const parent = el.parentElement;
  const siblings = parent.querySelectorAll(".reveal");
  const idx = Array.from(siblings).indexOf(el);
  el.style.transitionDelay = `${idx * 60}ms`;
  revealObserver.observe(el);
});

/* ========================
   STAT COUNTER ANIMATION
======================== */
const counters = document.querySelectorAll(".stat-num[data-target]");
let countersDone = false;

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !countersDone) {
        countersDone = true;
        counters.forEach((counter) => {
          const target = parseInt(counter.dataset.target, 10);
          const duration = 1200;
          const start = performance.now();
          const update = (now) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            counter.textContent = Math.floor(eased * target);
            if (progress < 1) requestAnimationFrame(update);
            else
              counter.textContent =
                target === 140 ? "$" + target + "k" : target + "+";
          };
          requestAnimationFrame(update);
        });
      }
    });
  },
  { threshold: 0.5 },
);

if (counters.length)
  counterObserver.observe(document.querySelector(".stat-row"));

/* ========================
   CAROUSEL
======================== */
const carousel = document.getElementById("carousel");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const dots = document.querySelectorAll(".dot");

let currentSlide = 0;
const totalSlides = document.querySelectorAll(".story-card").length;

function getVisibleCards() {
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 640) return 2;
  return 1;
}

function getCardWidth() {
  const card = document.querySelector(".story-card");
  if (!card) return 0;
  const style = window.getComputedStyle(card);
  return card.offsetWidth + parseInt(style.marginRight || 0) + 24; // gap = 24px
}

function goToSlide(index) {
  if (window.innerWidth >= 1024) return;
  const visible = getVisibleCards();
  const maxSlide = Math.max(0, totalSlides - visible);
  currentSlide = Math.max(0, Math.min(index, maxSlide));

  const offset = currentSlide * getCardWidth();
  carousel.style.transform = `translateX(-${offset}px)`;

  dots.forEach((dot, i) => dot.classList.toggle("active", i === currentSlide));
}

prevBtn.addEventListener("click", () => goToSlide(currentSlide - 1));
nextBtn.addEventListener("click", () => goToSlide(currentSlide + 1));
dots.forEach((dot, i) => dot.addEventListener("click", () => goToSlide(i)));

// Touch swipe support
let touchStartX = 0;
carousel.addEventListener(
  "touchstart",
  (e) => {
    touchStartX = e.touches[0].clientX;
  },
  { passive: true },
);
carousel.addEventListener("touchend", (e) => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) goToSlide(currentSlide + (diff > 0 ? 1 : -1));
});

window.addEventListener("resize", () => {
  if (window.innerWidth >= 1024) {
    carousel.style.transform = "translateX(0)";
  } else {
    goToSlide(currentSlide);
  }
});

/* ========================
   HOW IT WORKS — STEP SLIDER
======================== */
(function () {
  const track = document.getElementById("stepsTrack");
  const prevBtn = document.getElementById("stepsPrev");
  const nextBtn = document.getElementById("stepsNext");
  const navBtns = document.querySelectorAll(".step-nav-btn");
  const dots = document.querySelectorAll(".steps-dot");
  const lines = document.querySelectorAll(".snb-line");
  if (!track || !prevBtn || !nextBtn) return;

  let current = 0;
  const total = navBtns.length;

  function goTo(index) {
    current = Math.max(0, Math.min(index, total - 1));
    track.style.transform = `translateX(-${current * 100}%)`;

    navBtns.forEach((btn, i) => {
      btn.classList.toggle("active", i === current);
      btn.classList.toggle("done", i < current);
    });
    lines.forEach((line, i) => line.classList.toggle("done", i < current));
    dots.forEach((dot, i) => dot.classList.toggle("active", i === current));

    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === total - 1;
  }

  prevBtn.addEventListener("click", () => goTo(current - 1));
  nextBtn.addEventListener("click", () => goTo(current + 1));
  navBtns.forEach((btn, i) => btn.addEventListener("click", () => goTo(i)));
  dots.forEach((dot, i) => dot.addEventListener("click", () => goTo(i)));

  // Touch / swipe support
  let touchStartX = 0;
  const viewport = track.parentElement;
  viewport.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.touches[0].clientX;
    },
    { passive: true },
  );
  viewport.addEventListener("touchend", (e) => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) goTo(current + (diff > 0 ? 1 : -1));
  });

  goTo(0);
})();

/* ========================
   HOSPITAL TABS
======================== */
(function () {
  const tabs = document.querySelectorAll('.hosp-tab');
  const panels = document.querySelectorAll('.hosp-panel');
  if (!tabs.length) return;
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      if (panels[i]) panels[i].classList.add('active');
    });
  });
})();

/* ========================
   CONDITION TABS
======================== */
document.querySelectorAll(".cond-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document
      .querySelectorAll(".cond-tab")
      .forEach((t) => t.classList.remove("active"));
    document
      .querySelectorAll(".cond-panel")
      .forEach((p) => p.classList.add("hidden"));
    tab.classList.add("active");
    document
      .getElementById("panel-" + tab.dataset.panel)
      .classList.remove("hidden");
  });
});

/* ========================
   FAQ ACCORDION
======================== */
document.querySelectorAll(".acc-trigger").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const item = trigger.closest(".acc-item");
    const wasActive = item.classList.contains("active");
    // Close all
    document
      .querySelectorAll(".acc-item")
      .forEach((i) => i.classList.remove("active"));
    // Open clicked if it was closed
    if (!wasActive) item.classList.add("active");
  });
});

/* ========================
   FILE UPLOAD
======================== */
const uploadZone = document.getElementById("uploadZone");
const fileInput = document.getElementById("fileInput");
const fileList = document.getElementById("fileList");
let selectedFiles = [];

uploadZone.addEventListener("click", () => fileInput.click());

uploadZone.addEventListener("dragover", (e) => {
  e.preventDefault();
  uploadZone.classList.add("drag-over");
});
uploadZone.addEventListener("dragleave", () =>
  uploadZone.classList.remove("drag-over"),
);
uploadZone.addEventListener("drop", (e) => {
  e.preventDefault();
  uploadZone.classList.remove("drag-over");
  handleFiles(e.dataTransfer.files);
});

fileInput.addEventListener("change", () => handleFiles(fileInput.files));

function handleFiles(files) {
  Array.from(files).forEach((file) => {
    if (!selectedFiles.find((f) => f.name === file.name)) {
      selectedFiles.push(file);
    }
  });
  renderFileList();
}

function renderFileList() {
  fileList.innerHTML = selectedFiles
    .map(
      (f, i) => `
    <div class="file-item">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#27AE60" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
      <span>${f.name}</span>
      <button onclick="removeFile(${i})" style="background:none;border:none;cursor:pointer;color:rgba(255,255,255,0.5);margin-left:auto;font-size:16px;line-height:1;">×</button>
    </div>
  `,
    )
    .join("");
}

window.removeFile = (i) => {
  selectedFiles.splice(i, 1);
  renderFileList();
};

/* ========================
   FORM SUBMISSION
======================== */
const form = document.getElementById("caseForm");
const formSuccess = document.getElementById("formSuccess");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  // Basic validation
  const required = form.querySelectorAll("[required]");
  let valid = true;
  required.forEach((field) => {
    field.style.borderColor = "";
    if (!field.value.trim()) {
      field.style.borderColor = "#C0392B";
      valid = false;
    }
  });

  if (!valid) {
    const firstInvalid = form.querySelector(
      '[required]:invalid, [required][style*="C0392B"]',
    );
    if (firstInvalid)
      firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }

  // Simulate submission (replace with real endpoint)
  const btn = form.querySelector(".btn-submit");
  btn.innerHTML = '<span class="btn-spinner"></span> Reviewing your case…';
  btn.disabled = true;

  setTimeout(() => {
    form.style.display = "none";
    formSuccess.style.display = "block";
    formSuccess.scrollIntoView({ behavior: "smooth", block: "center" });
  }, 1200);
});

/* ========================
   ACTIVE NAV HIGHLIGHT
======================== */
const sections = document.querySelectorAll("section[id], footer[id]");
const navLinks = document.querySelectorAll(".nav-links a");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach((link) => {
          link.style.borderBottom =
            link.getAttribute("href") === `#${id}` ? "2px solid #1B7C8E" : "";
          link.style.paddingBottom =
            link.getAttribute("href") === `#${id}` ? "2px" : "";
        });
      }
    });
  },
  { threshold: 0.4 },
);

sections.forEach((s) => sectionObserver.observe(s));
